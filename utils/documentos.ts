import { test, expect, Download, Page } from '@playwright/test';
import * as fs from 'fs';
import { adjuntarTexto } from './pasos';

/**
 * Lectura del contenido de los documentos que baja o imprime el sistema (PDF, Word, Excel).
 *
 * Hasta el 03/12/2026 la suite solo miraba que el archivo bajara: la firma (%PDF, PK), el
 * tamanio y el nombre. Un PDF con el resumen de precios vacio pasaba igual. En la T-60 (HQ)
 * el Resumen de precios salia vacio en el PDF y en el Word cuando el multidestino no tenia
 * hotel, y con hotel "DBL 528 + SERVICIOS 1.566" daba "TOTAL 3.894". Desde entonces cada
 * descarga se abre y se compara contra el lugar de donde sale el dato, como pide la regla 11
 * de la skill de ejecucion: dato por dato, y los resumenes tienen que sumar.
 */

export type Documento = {
  /** Nombre con el que bajo (o la URL, si es una pagina para imprimir). */
  nombre: string;
  bytes: number;
  /** Texto del documento con los espacios colapsados a uno. */
  texto: string;
  /** Texto con los saltos de linea originales, para leer renglones. */
  lineas: string[];
};

const colapsar = (t: string) => t.replace(/[ \s]+/g, ' ').trim();

/** Texto de un PDF. */
export async function textoDePdf(contenido: Buffer): Promise<string> {
  const { extractText, getDocumentProxy } = await import('unpdf');
  const pdf = await getDocumentProxy(new Uint8Array(contenido));
  const { text } = await extractText(pdf, { mergePages: false });
  return (Array.isArray(text) ? text : [text]).join('\n');
}

/** Texto de un Word (.docx). Las tablas salen una celda por renglon. */
export async function textoDeDocx(contenido: Buffer): Promise<string> {
  const mod: any = await import('mammoth');
  const mammoth = mod.extractRawText ? mod : mod.default;
  const { value } = await mammoth.extractRawText({ buffer: contenido });
  return value;
}

/** Lectura minima de un .xlsx (hojas, filas y valores, con los textos compartidos) sin exceljs. */
async function textoDeXlsxCrudo(contenido: Buffer): Promise<string> {
  const mod: any = await import('jszip');
  const JSZip = mod.loadAsync ? mod : mod.default;
  const zip = await JSZip.loadAsync(contenido);
  const decodificar = (t: string) => t.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, '&');
  const compartidos: string[] = [];
  const sst = await zip.file('xl/sharedStrings.xml')?.async('string');
  for (const si of sst?.match(/<si>[\s\S]*?<\/si>/g) ?? []) {
    compartidos.push(decodificar((si.match(/<t[^>]*>([\s\S]*?)<\/t>/g) ?? []).map((t: string) => t.replace(/<[^>]+>/g, '')).join('')));
  }
  const renglones: string[] = [];
  const hojas = Object.keys(zip.files).filter((n) => /^xl\/worksheets\/sheet\d+\.xml$/.test(n)).sort();
  for (const nombre of hojas) {
    renglones.push(`[${nombre.replace(/^.*\//, '').replace('.xml', '')}]`);
    const xml = await zip.file(nombre)!.async('string');
    for (const fila of xml.match(/<row[\s\S]*?<\/row>/g) ?? []) {
      const celdas = (fila.match(/<c [^>]*?(?:\/>|>[\s\S]*?<\/c>)/g) ?? []).map((c: string) => {
        const tipo = c.match(/ t="([^"]+)"/)?.[1];
        const v = c.match(/<v>([\s\S]*?)<\/v>/)?.[1];
        if (tipo === 's' && v !== undefined) return compartidos[Number(v)] ?? '';
        if (tipo === 'inlineStr') return decodificar((c.match(/<t[^>]*>([\s\S]*?)<\/t>/)?.[1]) ?? '');
        if (v === undefined) return '';
        return tipo === 'str' || tipo === 'b' || isNaN(Number(v)) ? decodificar(v) : numeroConFormato(Number(v));
      });
      renglones.push(celdas.join(' | '));
    }
  }
  return renglones.join('\n');
}

/** Texto de un Excel (.xlsx): una fila por renglon, las celdas separadas por " | ". */
export async function textoDeXlsx(contenido: Buffer): Promise<string> {
  const mod: any = await import('exceljs');
  const ExcelJS = mod.Workbook ? mod : mod.default;
  const libro = new ExcelJS.Workbook();
  try {
    await libro.xlsx.load(contenido as any);
  } catch {
    // Algunos Excel del BO viejo (datatables) traen celdas combinadas que exceljs no abre: se leen a mano.
    return textoDeXlsxCrudo(contenido);
  }
  const renglones: string[] = [];
  libro.eachSheet((hoja: any) => {
    renglones.push(`[${hoja.name}]`);
    hoja.eachRow((fila: any) => {
      const celdas = (fila.values as any[]).slice(1).map((v) => {
        if (v == null) return '';
        if (typeof v === 'object' && 'result' in v) return String(v.result ?? '');
        if (typeof v === 'object' && 'richText' in v) return v.richText.map((r: any) => r.text).join('');
        if (typeof v === 'object' && 'text' in v) return String(v.text);
        if (v instanceof Date) return v.toISOString().slice(0, 10);
        if (typeof v === 'number') return numeroConFormato(v);
        return String(v);
      });
      renglones.push(celdas.join(' | '));
    });
  });
  return renglones.join('\n');
}

/** Lee un archivo segun su firma, no su extension: el sistema a veces baja un .doc que es un docx. */
export async function textoDeArchivo(contenido: Buffer, nombre: string): Promise<string> {
  const firma = contenido.subarray(0, 4).toString('latin1');
  if (firma === '%PDF') return textoDePdf(contenido);
  if (firma.startsWith('PK')) {
    if (/\.xlsx$/i.test(nombre)) return textoDeXlsx(contenido);
    return textoDeDocx(contenido);
  }
  // SpreadsheetML (el .xls de la app nueva, lib/sheet.ts), HTML, CSV o texto plano: un renglon
  // por fila y las celdas separadas por " | ", como textoDeXlsx.
  return contenido.toString('utf8')
    // Los numeros de la planilla van crudos ("1234.567"): se escriben con miles y coma decimal
    // para que numeroLeido no confunda tres decimales con un grupo de miles.
    .replace(/(<Data ss:Type="Number">)([^<]+)(<\/Data>)/g, (_, a, n, b) => a + numeroConFormato(Number(n)) + b)
    .replace(/<\/(Row|tr)>/gi, '\n')
    .replace(/<\/(Cell|td|th)>/gi, ' | ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&');
}

function armar(nombre: string, bytes: number, crudo: string): Documento {
  const lineas = crudo.split(/\r?\n/).map(colapsar).filter(Boolean);
  return { nombre, bytes, texto: colapsar(crudo), lineas };
}

/**
 * Abre una descarga, verifica que sea del tipo esperado y no venga vacia, y adjunta su
 * texto al reporte. Lo que tiene que traer adentro se valida despues con `exigirEnDocumento`.
 */
export async function leerDescarga(
  descarga: Download,
  tipo: 'pdf' | 'docx' | 'xlsx' | 'xls',
  etiqueta = tipo.toUpperCase(),
): Promise<Documento> {
  const ruta = await descarga.path();
  const contenido = fs.readFileSync(ruta!);
  const nombre = descarga.suggestedFilename();
  if (tipo === 'xls') {
    // El .xls de la app nueva es una planilla XML que abre Excel (lib/sheet.ts).
    expect(contenido.subarray(0, 200).toString('utf8'), `${etiqueta}: el archivo tiene que ser una planilla de Excel`).toMatch(/<\?xml|<Workbook|<table/i);
  } else {
    const firma = tipo === 'pdf' ? '%PDF' : 'PK';
    expect(contenido.subarray(0, firma.length).toString('latin1'), `${etiqueta}: el archivo tiene que ser un ${tipo} de verdad`).toBe(firma);
  }
  const doc = armar(nombre, contenido.length, await textoDeArchivo(contenido, nombre));
  await adjuntarTexto(`${etiqueta}: texto de ${nombre}`, `${contenido.length} bytes\n\n${doc.lineas.join('\n')}`);
  // El archivo mismo queda en el reporte, para abrirlo tal como lo bajo la persona.
  const tipos = {
    pdf: 'application/pdf',
    docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    xls: 'application/vnd.ms-excel',
  };
  await test.info().attach(`${etiqueta}: ${nombre}`, { body: contenido, contentType: tipos[tipo] });
  expect(doc.texto.length, `${etiqueta}: el documento no puede venir sin texto`).toBeGreaterThan(20);
  return doc;
}

/**
 * Documento que la app nueva abre "para imprimir" en lugar de bajarlo (la cotizacion del
 * multidestino, la ficha del tarifario): se imprime la pagina a PDF como lo haria la persona
 * con "Guardar como PDF" y se lee ese PDF. Si el navegador no puede imprimir (solo Chromium
 * sin ventana puede), se lee el texto de la pagina.
 */
export async function leerPaginaImpresa(page: Page, etiqueta = 'Documento para imprimir'): Promise<Documento> {
  await page.emulateMedia({ media: 'print' });
  let doc: Documento;
  try {
    const pdf = await page.pdf({ printBackground: true, preferCSSPageSize: true });
    doc = armar(page.url(), pdf.length, await textoDePdf(pdf));
  } catch {
    doc = armar(page.url(), 0, await page.locator('body').innerText());
  } finally {
    await page.emulateMedia({ media: null });
  }
  await adjuntarTexto(`${etiqueta}: texto impreso`, `${page.url()}\n\n${doc.lineas.join('\n')}`);
  return doc;
}

/** Compara sin depender de mayusculas, espacios ni del separador de miles. */
export function normalizarParaComparar(t: string): string {
  let s = colapsar(t).toUpperCase();
  let previo: string;
  do {
    previo = s;
    s = s.replace(/(\d)[.,](\d{3})(?!\d)/g, '$1$2');
  } while (s !== previo);
  return s;
}

/**
 * Exige, como fallo blando, que el documento traiga cada dato. Cada falta queda con su
 * propio mensaje, asi el reporte muestra todo lo que falta y no solo lo primero.
 */
export function exigirEnDocumento(doc: Documento, etiqueta: string, esperados: Record<string, string | number | null | undefined>) {
  // Sin espacios: el lector de PDF parte palabras segun como el generador ubico cada letra
  // ("Guía de Turism o", "O tro servicio"; ficha del servicio 5, 03/12/2026). En pantalla el
  // texto se ve bien, asi que un espacio de mas o de menos no es una diferencia.
  const sinEspacios = (t: string) => normalizarParaComparar(t).replace(/\s+/g, '');
  const texto = sinEspacios(doc.texto);
  for (const [que, valor] of Object.entries(esperados)) {
    if (valor === null || valor === undefined || valor === '') {
      expect.soft(valor, `${etiqueta}: no se pudo leer de la pantalla "${que}" para buscarlo en el documento`).toBeTruthy();
      continue;
    }
    expect.soft(texto, `${etiqueta}: el documento tiene que traer ${que} = "${valor}"`).toContain(sinEspacios(String(valor)));
  }
}

/** Exige que un resumen sume: la suma de las partes tiene que dar el total que muestra. */
export function exigirSuma(etiqueta: string, partes: Record<string, number | null>, total: number | null) {
  const valores = Object.values(partes);
  const detalle = Object.entries(partes).map(([k, v]) => `${k} ${v}`).join(' + ');
  expect.soft(valores.every((v) => v !== null) && total !== null, `${etiqueta}: faltan importes para sumar (${detalle} = ${total})`).toBe(true);
  if (total === null || valores.some((v) => v === null)) return;
  const suma = Math.round((valores as number[]).reduce((a, b) => a + b, 0) * 100) / 100;
  expect.soft(suma, `${etiqueta}: ${detalle} tiene que dar el total ${total}`).toBeCloseTo(total, 2);
}

/**
 * Importe que sigue a un rotulo en el texto del documento ("TOTAL USD 3.894" -> 3894).
 * Lee el primer numero despues del rotulo; null si el rotulo no esta.
 */
export function importeEnDocumento(doc: Documento, rotulo: RegExp): number | null {
  const m = new RegExp(rotulo.source + String.raw`\s*:?\s*(?:[A-Z]{3}|\$|US\$|U\$S)?\s*(-?[\d.,]+)`, rotulo.flags.includes('i') ? 'i' : '').exec(doc.texto);
  if (!m) return null;
  return numeroLeido(m[1]);
}

/** Numero con punto o coma de miles y decimales opcionales (mismo criterio que numeroDelPortal). */
export function numeroLeido(texto: string): number | null {
  const limpio = (texto || '').replace(/[^\d.,-]/g, '');
  if (!/\d/.test(limpio)) return null;
  const ultimoPunto = limpio.lastIndexOf('.');
  const ultimaComa = limpio.lastIndexOf(',');
  let entero = limpio;
  let decimales = '';
  if (ultimoPunto >= 0 && ultimaComa >= 0) {
    const corte = Math.max(ultimoPunto, ultimaComa);
    entero = limpio.slice(0, corte);
    decimales = limpio.slice(corte + 1);
  } else if (ultimoPunto >= 0 || ultimaComa >= 0) {
    const sep = ultimoPunto >= 0 ? '.' : ',';
    const partes = limpio.split(sep);
    if (!partes.slice(1).every((p) => p.length === 3)) {
      entero = partes.slice(0, -1).join('');
      decimales = partes[partes.length - 1];
    }
  }
  const valor = Number(entero.replace(/[.,]/g, '') + (decimales ? '.' + decimales : ''));
  return Number.isFinite(valor) ? valor : null;
}

/**
 * Resumen de precios de la cotizacion del multidestino, leido del panel de la pantalla en el
 * orden en que se ve: un importe por hotel, la habitacion (SGL, DBL o TPL), SERVICIOS y TOTAL,
 * cada rotulo en su renglon y el importe en el siguiente.
 */
export type ResumenDeCotizacion = {
  hoteles: string[];
  habitacion: { rotulo: string; importe: string } | null;
  servicios: string;
  total: string;
};

export function resumenDeCotizacion(lineas: string[]): ResumenDeCotizacion {
  const esImporte = (l: string) => /^[A-Z]{3}\s*-?\d[\d.,]*$/.test(l);
  const iHab = lineas.findIndex((l) => /^(SGL|DBL|TPL)$/i.test(l));
  const despuesDe = (rotulo: RegExp) => {
    const i = lineas.findIndex((l) => rotulo.test(l));
    return i >= 0 && esImporte(lineas[i + 1] ?? '') ? lineas[i + 1] : '';
  };
  return {
    hoteles: (iHab >= 0 ? lineas.slice(0, iHab) : []).filter(esImporte),
    habitacion: iHab >= 0 && esImporte(lineas[iHab + 1] ?? '') ? { rotulo: lineas[iHab].toUpperCase(), importe: lineas[iHab + 1] } : null,
    servicios: despuesDe(/^SERVICIOS$/i),
    total: despuesDe(/^TOTAL$/i),
  };
}

/**
 * Exige que el resumen de precios sume: los hoteles dan la habitacion y habitacion + servicios
 * da el total (T-60: "DBL 528 + SERVICIOS 1.566" con "TOTAL 3.894" porque el programa no tenia
 * renglon). Se mide sobre la pantalla; `exigirResumenEnDocumento` exige despues que el
 * documento traiga esos mismos importes.
 */
export function exigirQueElResumenSume(etiqueta: string, r: ResumenDeCotizacion) {
  const n = (t: string) => numeroLeido(t);
  if (r.hoteles.length && r.habitacion) {
    exigirSuma(`${etiqueta}: hoteles`, Object.fromEntries(r.hoteles.map((h, i) => [`hotel ${i + 1}`, n(h)])), n(r.habitacion.importe));
  }
  exigirSuma(`${etiqueta}: total`, {
    [r.habitacion?.rotulo ?? 'habitacion']: r.habitacion ? n(r.habitacion.importe) : null,
    SERVICIOS: n(r.servicios),
  }, n(r.total));
}

/** Exige que el documento traiga cada renglon del resumen de precios con el importe de la pantalla. */
export function exigirResumenEnDocumento(doc: Documento, etiqueta: string, r: ResumenDeCotizacion) {
  exigirEnDocumento(doc, etiqueta, {
    [`${r.habitacion?.rotulo ?? 'la habitacion'} del resumen`]: r.habitacion ? `${r.habitacion.rotulo} ${r.habitacion.importe}` : null,
    'SERVICIOS del resumen': r.servicios ? `SERVICIOS ${r.servicios}` : null,
    'TOTAL del resumen': r.total ? `TOTAL ${r.total}` : null,
  });
}

/**
 * Exige que la ficha de un servicio en PDF traiga lo que muestra la ficha "Ver detalle", con
 * los datos de la base que el test ya comparo contra la pantalla (`fichaDetalle` de
 * candidatos.json): nombre, Incluye, No incluye, punto de encuentro, drop-off,
 * observaciones y politicas.
 */
export function exigirFichaEnDocumento(doc: Documento, etiqueta: string, nombre: string, ficha: any) {
  const esperados: Record<string, string> = { 'el nombre del servicio': nombre };
  for (const a of ficha?.incluye ?? []) esperados[`Incluye: ${a.nombre}`] = a.nombre;
  for (const a of ficha?.noIncluye ?? []) esperados[`No incluye: ${a.nombre}`] = a.nombre;
  if (ficha?.puntoDeEncuentro) esperados['el punto de encuentro'] = ficha.puntoDeEncuentro;
  if (ficha?.dropOff) esperados['el drop-off'] = ficha.dropOff;
  for (const [i, o] of (ficha?.observaciones ?? []).entries()) esperados[`la observacion ${i + 1}`] = o.texto;
  if (ficha?.politicas) esperados['las politicas'] = ficha.politicas;
  exigirEnDocumento(doc, etiqueta, esperados);
}

/** Exige que el Word de un paquete u oferta traiga el nombre, las ciudades y la descripcion de la base. */
export function exigirPaqueteEnDocumento(doc: Documento, etiqueta: string, cfg: any) {
  const esperados: Record<string, string> = { 'el nombre': cfg.nombre };
  for (const c of cfg.ciudades ?? []) esperados[`la ciudad ${c.nombre}`] = c.nombre;
  for (const [i, d] of (cfg.detalleEsperado?.Detail ?? []).entries()) esperados[`la descripcion (${i + 1})`] = d;
  exigirEnDocumento(doc, etiqueta, esperados);
}

/**
 * PDF que el BO viejo muestra en su modal de impresion (`#modalPdfPrint`).
 *
 * Todos los "Imprimir" del BO viejo (vouchers, hoja de guia y liquidacion del file, cartas
 * emitidas, ordenes de pago y de cobro, cuenta corriente) piden el PDF a un servicio y
 * muestran en un iframe la URL que devuelve (`showPrintModal`, bomain.js:276). Se espera ese
 * modal y se baja la URL del iframe con la sesion del navegador: es el mismo archivo que la
 * persona ve y guarda desde el visor.
 */
export async function leerPdfDelModalDelBO(
  page: Page, etiqueta: string,
  visor: { modal: string; marco: string } = { modal: '#modalPdfPrint', marco: '#iframePdfPrint' },
): Promise<Documento> {
  const modal = page.locator(visor.modal);
  const marco = modal.locator(visor.marco);
  await expect(modal, `${etiqueta}: tiene que abrirse el visor del documento`).toBeVisible({ timeout: 120_000 });
  await expect.poll(async () => (await marco.getAttribute('src')) ?? '', { message: `${etiqueta}: el visor tiene que cargar el documento`, timeout: 120_000 }).not.toBe('');
  const src = new URL((await marco.getAttribute('src'))!, page.url()).toString();
  const respuesta = await page.request.get(src);
  expect(respuesta.ok(), `${etiqueta}: el documento del visor tiene que poder abrirse (HTTP ${respuesta.status()})`).toBe(true);
  const contenido = await respuesta.body();
  const nombre = decodeURIComponent(src.split('/').pop()!.split('?')[0]) || 'documento';
  let doc: Documento;
  if (contenido.subarray(0, 4).toString('latin1') === '%PDF') {
    doc = armar(nombre, contenido.length, await textoDePdf(contenido));
    await test.info().attach(`${etiqueta}: ${nombre}`, { body: contenido, contentType: 'application/pdf' });
  } else {
    // Algunos visores muestran el documento como pagina para imprimir (la carta de cobranza,
    // tmpl/invoicepdf.aspx): se lee lo que el marco dibuja.
    const cuerpo = page.frameLocator(`${visor.modal} ${visor.marco}`).locator('body');
    await expect(cuerpo, `${etiqueta}: el documento del visor tiene que cargar`).not.toHaveText('', { timeout: 60_000 });
    doc = armar(nombre, contenido.length, await cuerpo.innerText());
  }
  await adjuntarTexto(`${etiqueta}: texto de ${nombre}`, `${contenido.length} bytes\n\n${doc.lineas.join('\n')}`);
  expect(doc.texto.length, `${etiqueta}: el documento no puede venir sin texto`).toBeGreaterThan(20);
  return doc;
}

/** Cierra el visor de impresion del BO viejo. */
export async function cerrarModalDelBO(page: Page, selector = '#modalPdfPrint') {
  const modal = page.locator(selector);
  if (!(await modal.isVisible())) return;
  await modal.locator('[data-dismiss="modal"], .close, button:has-text("Cerrar")').first().click().catch(() => {});
  await expect(modal).toBeHidden({ timeout: 15_000 }).catch(() => {});
}

/**
 * Exige un patron sobre el texto del documento ya normalizado y SIN espacios (ver
 * exigirEnDocumento): mayusculas, sin separador de miles. El patron tiene que escribirse
 * asi, por ejemplo /PRECIOTOTALNETO[A-Z]{3}1234(?!\d)/.
 */
export function exigirPatronEnDocumento(doc: Documento, etiqueta: string, que: string, patron: RegExp) {
  const texto = normalizarParaComparar(doc.texto).replace(/\s+/g, '');
  expect.soft(texto, `${etiqueta}: el documento tiene que traer ${que}`).toMatch(patron);
}

/**
 * Baja el PDF de una vista previa de la app nueva con su boton "Descargar PDF" (componente
 * comun `DownloadPdfButton`, packages/ui DocumentDownload.tsx): el servidor arma el PDF con el
 * documento de la vista previa (`POST /api/documents/pdf`) y el navegador lo guarda.
 *
 * En Chrome ese boton primero abre el "Guardar como" del sistema (`showSaveFilePicker`), una
 * ventana del sistema operativo que Playwright no puede manejar. Se quita esa funcion de la
 * pagina antes del clic: la app cae en la descarga comun, la de los navegadores que no la
 * tienen (Firefox, Safari). El archivo que sale es el mismo: lo arma el servidor.
 */
export async function bajarPdfDeLaVistaPrevia(page: Page, contenedor: import('@playwright/test').Locator, etiqueta: string): Promise<Documento> {
  await page.evaluate(() => { (window as any).showSaveFilePicker = undefined; });
  const boton = contenedor.getByRole('button', { name: 'Descargar PDF', exact: true });
  await expect(boton, `${etiqueta}: la vista previa tiene que ofrecer Descargar PDF`).toBeEnabled({ timeout: 60_000 });
  const [descarga] = await Promise.all([
    page.waitForEvent('download', { timeout: 180_000 }),
    boton.click(),
  ]);
  expect(descarga.suggestedFilename(), `${etiqueta}: tiene que bajar un .pdf`).toMatch(/\.pdf$/i);
  return leerDescarga(descarga, 'pdf', etiqueta);
}

/**
 * Patron (para exigirPatronEnDocumento) de un importe tal como puede venir escrito en un
 * documento: sin separador de miles y con o sin decimales en cero. 2578 -> "2578", "2578,00";
 * 2578.5 -> "2578,50", "2578.5".
 */
export function patronDeImporte(n: number): string {
  const [entero, dec] = Math.abs(n).toFixed(2).split('.');
  const signo = n < 0 ? '-?' : '';
  if (dec === '00') return String.raw`${signo}${entero}(?:[.,]0{1,2})?(?!\d)`;
  return String.raw`${signo}${entero}[.,]${dec.replace(/0$/, '')}0?(?!\d)`;
}

/** Todos los importes que aparecen escritos en el documento, como numeros. */
export function importesDelDocumento(doc: Documento | string): number[] {
  const texto = typeof doc === 'string' ? doc : doc.texto;
  const salida: number[] = [];
  for (const crudo of texto.match(/-?\d[\d.,]*\d|-?\d/g) ?? []) {
    const n = numeroLeido(crudo);
    if (n !== null) salida.push(n);
    // Los PDF del BO viejo dibujan cada texto dos veces (negrita simulada): "24.60024.600" son dos 24.600.
    const mitad = crudo.length / 2;
    if (crudo.length % 2 === 0 && crudo.slice(0, mitad) === crudo.slice(mitad)) {
      const m = numeroLeido(crudo.slice(0, mitad));
      if (m !== null) salida.push(m);
    }
    // "106,000" o "106.000" con un solo separador y tres cifras despues es ambiguo: la carta de la app
    // nueva escribe 106 asi (tres decimales). Se suman las dos lecturas.
    if (/^-?\d{1,3}[.,]\d{3}$/.test(crudo)) salida.push(Number(crudo.replace(',', '.')));
  }
  return salida;
}

/**
 * Exige que el documento traiga un importe, sin depender de como lo escribe (separador de
 * miles, cantidad de decimales): alcanza con que algun numero del documento este a menos de
 * `tolerancia` del valor.
 */
export function exigirImporteEnDocumento(doc: Documento | string, etiqueta: string, que: string, valor: number | null, tolerancia = 0.01) {
  if (valor === null || !Number.isFinite(valor)) {
    expect.soft(valor, `${etiqueta}: no se pudo leer de la pantalla ${que} para buscarlo en el documento`).not.toBeNull();
    return;
  }
  const encontrados = importesDelDocumento(doc);
  let esta = encontrados.some((n) => Math.abs(Math.abs(n) - Math.abs(valor)) <= tolerancia);
  if (!esta) {
    // unpdf mete espacios dentro de los numeros de algunos PDF ("2 4 .6 0 0"): se busca el importe
    // escrito en sus formas habituales dentro del texto sin espacios.
    const plano = (typeof doc === 'string' ? doc : doc.texto).replace(/\s+/g, '');
    const v = Math.abs(valor);
    const conMiles = (n: number, miles: string, dec: string, decimales: number) => {
      const [e, d] = n.toFixed(decimales).split('.');
      return e.replace(/\B(?=(\d{3})+(?!\d))/g, miles) + (d ? dec + d : '');
    };
    const formas = new Set([
      conMiles(v, '.', ',', 0), conMiles(v, '.', ',', 2), conMiles(v, ',', '.', 2), conMiles(v, '', ',', 2), conMiles(v, '', '.', 2),
    ]);
    if (Number.isInteger(v)) formas.add(String(v));
    esta = [...formas].some((f) => new RegExp(`(?<![\\d.,])${f.replace(/[.,]/g, (c) => '\\' + c)}(?![\\d]|[.,]\\d{1,2}(?!\\d))`).test(plano)
      || plano.includes(f + f));
  }
  expect.soft(esta, `${etiqueta}: el documento tiene que traer ${que} = ${valor}`).toBe(true);
}

/**
 * Un numero crudo de planilla con coma decimal y sin separador de miles (1234.567 -> "1234,567"):
 * asi un ID o un numero de file (31302) se busca tal como se ve en la pantalla.
 */
function numeroConFormato(n: number): string {
  if (!Number.isFinite(n)) return String(n);
  return n.toLocaleString('es-AR', { maximumFractionDigits: 6, useGrouping: false });
}
