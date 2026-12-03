import { test, expect, Page } from '@playwright/test';
import * as fs from 'fs';
import { TarifarioPage } from '../../pages/tarifario.page';
import {
  paso, adjuntarTexto, precioMostrado, importeANumero, resaltarYCapturar,
  reiniciarNumeracionDePasos, conResaltado, alinearVigencias, alinearSalidas, sinSeparadorDeMiles,
} from '../../utils/pasos';
import { leerDescarga, exigirFichaEnDocumento, exigirPaqueteEnDocumento } from '../../utils/documentos';
import candidatos from '../../data/candidatos.json';
import lineaBase from '../../data/importes-lineabase.json';
import { conBackofficeNuevo, tarifasDelCrucero, exigirPreciosDelCrucero } from '../../utils/markups';

const T = candidatos.tarifario;

/** US 5097: "02:00" -> "2 hs", "01:30" -> "1 hs 30 min", "00:45" -> "45 min" (sin el 0 adelante). */
const enHorasYMinutos = (hhmm: string): string => {
  const [h, m] = hhmm.split(':').map(Number);
  return [h ? `${h} hs` : '', m ? `${m} min` : ''].filter(Boolean).join(' ');
};

/** US 5086: los nombres de los idiomas en el idioma de la ficha (Español), no en el propio. */
const NOMBRE_EN_ESPANOL: Record<string, string> = { English: 'Inglés', Portuguese: 'Portugués', Portugues: 'Portugués', French: 'Francés', Italian: 'Italiano', German: 'Alemán', Chinese: 'Chino' };
const idiomasEnElIdiomaDeLaFicha = (lista: string): string =>
  lista.split(',').map((x) => x.trim()).map((x) => NOMBRE_EN_ESPANOL[x] ?? x).join(', ');

/**
 * Bloque A — Tarifario.
 *
 * Recorrido natural, sin atajos por URL: se entra por el menu, se eligen los
 * filtros, se presiona Buscar, se abre la pestania y se busca el item por
 * nombre en el buscador de la pantalla.
 *
 * Un test por pestania: quedan diferenciados en Allure y el fallo de uno no
 * tapa el resultado de los demas.
 */
test.describe('Tarifario', () => {

  const SALTO = String.fromCharCode(10);

  type Config = {
    tab: string; container: string; nombre: string; id: number;
    cityIdBusqueda: number; terminoBusqueda: string;
    // El titulo de la card puede no ser el nombre completo de la base: en Paquetes
    // se corta en el primer parentesis y la duracion pasa a una pastilla.
    nombreEnLaCard?: string; pastillaDelTitulo?: string;
    botonTarifario: {
      textoInicial: string; textoDesplegado?: string; abreModal?: boolean; _nota?: string; _hallazgoConocido?: string;
    };
  };

  /**
   * Ciudad a filtrar por pestania: el crucero sale de Punta Arenas/Ushuaia,
   * el resto de los candidatos son de Buenos Aires.
   */
  const CIUDAD: Record<string, string> = {
    'a-cruises': 'Ushuaia',
    // La oferta se lista bajo Ushuaia; con Buenos Aires la pestania ni se renderiza
    // (es un PlaceHolder condicional que solo aparece si hay ofertas para esa ciudad).
    'a-opportunities': 'Ushuaia',
  };

  test.beforeEach(async ({ page }) => {
    reiniciarNumeracionDePasos();
    // Landing del portal despues del login; desde ahi se navega por el menu.
    await page.goto('/online/');
    await new TarifarioPage(page).irDesdeElMenu();
  });


  /** Normaliza para comparar: el front cambia mayusculas ("Pick Up" -> "Pick up"). */
  const norm = (x: string) => x.trim().toLowerCase();


  /**
   * Compara el texto del detalle que muestra la pantalla contra el que tiene la
   * base, linea por linea.
   *
   * Se exige que cada linea de la base este presente, en vez de comparar la
   * cadena entera: el campo guarda HTML y el navegador lo renderiza con sus
   * propios saltos y espacios, asi que una igualdad estricta daria rojo por
   * diferencias de formato que no le importan a nadie. Con este criterio, en
   * cambio, un parrafo que falta o que cambio si falla.
   */
  async function compararTextoDelDetalle(
    page: Page, t: TarifarioPage, cfg: any, campo: 'Detail' | 'TechnicalSheet',
  ) {
    const esperadas: string[] = cfg.detalleEsperado?.[campo];
    if (!esperadas?.length) return;

    const enPantalla = await t.textoDelDetalleAbierto(campo);

    // Se compara en los dos sentidos. Solo con "cada linea de la base esta en
    // pantalla" no se detectan los AGREGADOS: si a una linea se le antepone una
    // palabra, la original sigue contenida y la comparacion pasaba igual.
    const compacto = (x: string) => norm(x.replace(/\s+/g, ' '));
    const enLineas = (x: string) =>
      x.split(String.fromCharCode(10)).map((l) => l.trim()).filter(Boolean);

    const pantallaPlano = compacto(enPantalla);
    const basePlano = compacto(esperadas.join(' '));

    const lineasPantalla = enLineas(enPantalla);
    const faltantes = esperadas.filter((linea) => !pantallaPlano.includes(compacto(linea)));
    const sobrantes = lineasPantalla.filter((linea) => !basePlano.includes(compacto(linea)));

    await adjuntarTexto(`Detalle ${campo}: base vs pantalla`,
      'fuente: ' + (cfg.detalleEsperado._fuente ?? '(sin documentar)') + SALTO +
      `lineas esperadas: ${esperadas.length}` + SALTO +
      `lineas ausentes:  ${faltantes.length}` + SALTO +
      `lineas de mas:    ${sobrantes.length}` + SALTO + SALTO +
      'ESPERADO (base):' + SALTO + esperadas.join(SALTO) + SALTO + SALTO +
      'EN PANTALLA:' + SALTO + enPantalla.slice(0, 4000));

    const zona = (await t.locatorPanelDeSolapa(campo === 'TechnicalSheet' ? 'technical' : 'description')
      .count()) > 0
      ? t.locatorPanelDeSolapa(campo === 'TechnicalSheet' ? 'technical' : 'description')
      : t.locatorCuerpoDelModal();

    await conResaltado(page, zona, `el detalle ${campo} no coincide con la base`, () => {
      // Se comparan las dos listas de lineas, no un contador contra vacio: asi el
      // diff del reporte muestra la linea de la base y la de la pantalla una
      // debajo de la otra, y se ve donde esta la diferencia. Comparar
      // `sobrantes.join()` contra '' daba un diff ilegible, del estilo
      // Expected: "" / Received: "<parrafo entero>".
      expect(lineasPantalla.map(compacto),
        `El detalle ${campo} tiene que coincidir con la base ` +
        `(faltan ${faltantes.length}, sobran ${sobrantes.length})`,
      ).toEqual(esperadas.map(compacto));
    });
  }


  /**
   * Valida el popup "Ver Detalle" contra lo que hay en la base.
   * Las solapas son condicionales: si el dato no esta cargado, no se renderiza.
   */
  async function validarFichaDetalle(page: Page, t: TarifarioPage, cfg: any) {
    const ficha = cfg.fichaDetalle;

    await paso(page, 'Abrir el popup Ver Detalle', async () => {
      await t.abrirFichaDetalle(cfg.container);
      const solapas = await t.solapasDeLaFicha();
      await adjuntarTexto('Solapas de la ficha',
        'esperadas: ' + ficha.solapas.join(', ') + SALTO +
        'en pantalla: ' + solapas.join(', '));
      // Exactas: si apareciera una solapa de mas, tambien es un hallazgo.
      expect(solapas, 'La ficha tiene que mostrar exactamente las solapas de la base')
        .toEqual(ficha.solapas);
    });

    await paso(page, 'Incluye / No incluye coincide con la base', async () => {
      const { incluye, noIncluye } = await t.amenitiesDeLaFicha();

      // Se compara nombre Y descripcion: la descripcion es un span aparte dentro
      // del mismo <li> y antes se descartaba, asi que un texto mal cargado o
      // pisado no lo detectaba nadie.
      type Amenity = { nombre: string; descripcion: string };
      const comoTexto = (a: Amenity) =>
        a.descripcion ? `${a.nombre} -- ${a.descripcion}` : a.nombre;

      const lista = (xs: Amenity[]) => xs.map(comoTexto).join(SALTO + '  ');

      await adjuntarTexto('Amenities: base vs pantalla',
        'fuente: ' + (ficha._fuenteAmenities ?? '(sin documentar)') + SALTO + SALTO +
        'INCLUYE esperado:' + SALTO + '  ' + lista(ficha.incluye) + SALTO +
        'INCLUYE pantalla:' + SALTO + '  ' + lista(incluye) + SALTO + SALTO +
        'NO INCLUYE esperado:' + SALTO + '  ' + lista(ficha.noIncluye) + SALTO +
        'NO INCLUYE pantalla:' + SALTO + '  ' + lista(noIncluye));

      const comparar = (esperadas: Amenity[], enPantalla: Amenity[], bloque: string) => {
        const vistas = enPantalla.map((a) => norm(comoTexto(a)));
        for (const a of esperadas) {
          const buscada = norm(comoTexto(a));
          expect(vistas,
            a.descripcion
              ? `${bloque} tiene que mostrar "${a.nombre}" con su descripcion "${a.descripcion}"`
              : `${bloque} tiene que mostrar "${a.nombre}"`,
          ).toContain(buscada);
        }
        expect(enPantalla.length, `${bloque} tiene que mostrar exactamente los ${esperadas.length} items de la base`)
          .toBe(esperadas.length);
      };

      comparar(ficha.incluye, incluye, 'INCLUYE');
      comparar(ficha.noIncluye, noIncluye, 'NO INCLUYE');
    });

    await paso(page, 'La descripcion coincide con la de la base', async () => {
      await compararTextoDelDetalle(page, t, cfg, 'Detail');
    });

    await paso(page, 'La ficha tecnica coincide con la base', async () => {
      const { observaciones, campos } = await t.fichaTecnicaEstructurada();
      const valorDe = (etiqueta: string) =>
        campos.find((c) => norm(c.etiqueta).includes(norm(etiqueta)))?.valor ?? '';

      await adjuntarTexto('Ficha tecnica: base vs pantalla',
        'fuente: ' + (ficha._fuenteFicha ?? '(sin documentar)') + SALTO + SALTO +
        'OBSERVACIONES esperadas:' + SALTO +
        (ficha.observaciones ?? []).map((o: any) =>
          `  ${o.prioritaria ? '[destacada] ' : '             '}${o.texto}`).join(SALTO) + SALTO +
        'OBSERVACIONES en pantalla:' + SALTO +
        observaciones.map((o) =>
          `  ${o.prioritaria ? '[destacada] ' : '             '}${o.texto}`).join(SALTO) + SALTO + SALTO +
        'CAMPOS en pantalla:' + SALTO +
        campos.map((c) => `  ${c.etiqueta}: ${c.valor}`).join(SALTO));

      // Observaciones: exactas, en orden y con su marca de prioridad. Se compara
      // la lista entera y no cada una por separado, para que una observacion de
      // mas o un texto agregado tambien falle.
      if (ficha.observaciones) {
        await conResaltado(page, t.locatorPanelDeSolapa('technical'),
          'las observaciones de la ficha tecnica no coinciden', () => {
            expect(observaciones.map((o) => `${o.prioritaria ? '*' : '-'} ${norm(o.texto)}`),
              'Las observaciones tienen que coincidir con las de la base',
            ).toEqual(ficha.observaciones.map((o: any) =>
              `${o.prioritaria ? '*' : '-'} ${norm(o.texto)}`));
          });
      }

      // Los idiomas se muestran unidos por coma: se compara el campo completo.
      if (ficha.idiomasEnFicha) {
        // US 5086: "Los idiomas se tienen que ver en el mismo idioma": Español, Inglés, Portugués.
        const idiomasEnEspanol = idiomasEnElIdiomaDeLaFicha(ficha.idiomasEnFicha);
        expect(norm(valorDe('Idiomas')),
          `El campo Idiomas tiene que ser exactamente "${idiomasEnEspanol}" (US 5086)`,
        ).toBe(norm(idiomasEnEspanol));
      }
      if (ficha.puntoDeEncuentro) {
        expect(norm(valorDe('Punto de encuentro')),
          'El punto de encuentro tiene que ser exactamente el de la base',
        ).toBe(norm(ficha.puntoDeEncuentro));
      }
      if (ficha.dropOff) {
        expect(norm(valorDe('Drop')),
          'El drop-off tiene que ser exactamente el de la base',
        ).toBe(norm(ficha.dropOff));
      }

      // US 5097: la duracion va en horas y minutos ("4 hs", "3 hs 30 min", sin el 0 adelante) y,
      // si Regular y Privado duran lo mismo, se muestra una sola vez. Se comparan los valores, que
      // son el dato de la base, y no la etiqueta de la modalidad que los rodea.
      if (ficha.duraciones) {
        const enPantalla = (valorDe('Duracion') || valorDe('Duración')).match(/\d+ hs(?: \d+ min)?|\d+ min/g) ?? [];
        const esperadas = [...new Set((ficha.duraciones as string[]).map(enHorasYMinutos))];
        expect(enPantalla,
          `La duracion tiene que mostrar exactamente ${esperadas.join(' y ')} (US 5097, horas y minutos)`,
        ).toEqual(esperadas);
      }
    });

    if (ficha.mesesConSalida) {
      await paso(page, 'La solapa Salidas coincide con la operatividad de la base', async () => {
        const { mesesConSalida, modalidades } = await t.calendarioDeSalidas();
        await adjuntarTexto('Salidas: base vs pantalla',
          'fuente: ' + (ficha._fuenteOperatividad ?? '(sin documentar)') + SALTO + SALTO +
          'meses esperados: ' + ficha.mesesConSalida.join(', ') + SALTO +
          'meses en pantalla: ' + mesesConSalida.join(', ') + SALTO +
          'modalidades: ' + modalidades.join(' | '));

        expect(mesesConSalida,
          'Los meses con salida tienen que coincidir con ServiceMonth',
        ).toEqual(ficha.mesesConSalida);

        // Con una sola modalidad el control no dibuja subsolapas: renderiza el
        // contenido pelado (RenderModalities en ServiceSheetControl.ascx.cs).
        const solapasEsperadas = ficha.modalidadesCalendario > 1 ? ficha.modalidadesCalendario : 0;
        expect(modalidades.length,
          `La base tiene ${ficha.modalidadesCalendario} modalidad(es) con reglas de calendario, ` +
          `asi que se esperaban ${solapasEsperadas} subsolapas y hay ${modalidades.length}`,
        ).toBe(solapasEsperadas);
      });
    }

    if (ficha.politicas) {
      await paso(page, 'Las politicas coinciden con las de la base', async () => {
        const politicas = await t.contenidoDeSolapa('policies');
        await adjuntarTexto('Politicas: base vs pantalla',
          'ESPERADO (ServiceInfo.CancellationPolicy):' + SALTO + ficha.politicas + SALTO + SALTO +
          'EN PANTALLA:' + SALTO + politicas);

        // El panel contiene solo la politica, asi que se compara completa.
        await conResaltado(page, t.locatorPanelDeSolapa('policies'),
          'las politicas no coinciden', () => {
            expect(norm(politicas.replace(/\s+/g, ' ')),
              'La solapa Politicas tiene que mostrar exactamente el texto de la base',
            ).toBe(norm(ficha.politicas));
          });
      });
    }

    // Va ultimo y con el popup todavia abierto: el boton vive adentro de la
    // ficha, y si fallara antes taparia la validacion de la ficha tecnica.
    if (cfg.elementos?.descargaPdf) {
      await paso(page, 'El boton Descargar PDF baja la ficha', async () => {
        let descarga;
        try {
          descarga = await t.descargarPdfFicha(cfg.container);
        } catch (error) {
          await resaltarYCapturar(page, t.locatorBotonPdf(cfg.container),
            'FALLA: el boton Descargar PDF no bajo ningun archivo',
            t.locatorCard(cfg.container));
          throw error;
        }

        const nombre = descarga.suggestedFilename();
        const ruta = await descarga.path();
        const bytes = ruta ? fs.statSync(ruta).size : 0;
        // Un PDF valido empieza con "%PDF".
        const firma = ruta ? fs.readFileSync(ruta).subarray(0, 4).toString('latin1') : '';

        await adjuntarTexto('Ficha en PDF descargada',
          'nombre: ' + nombre + SALTO +
          'bytes:  ' + bytes + SALTO +
          'firma:  ' + JSON.stringify(firma) + '  (un PDF valido empieza con %PDF)');

        expect(nombre, `El archivo descargado tiene que ser un .pdf (bajo "${nombre}")`).toMatch(/\.pdf$/i);
        expect(bytes, 'El PDF descargado tiene que tener contenido').toBeGreaterThan(0);
        expect(firma, 'El archivo descargado tiene que empezar con %PDF').toBe('%PDF');
        // El archivo se abre y se compara con la ficha de la base (regla 11 de la skill).
        const doc = await leerDescarga(descarga, 'pdf', 'Ficha en PDF');
        exigirFichaEnDocumento(doc, 'Ficha en PDF', cfg.nombre, ficha);
      });
    }


    await t.cerrarFichaDetalle();
  }


  /**
   * Valida el modal "Ver detalle" de paquetes, hoteles, cruceros y ofertas.
   * El titulo se compara siempre; la descripcion solo si esta cargado el
   * texto esperado desde la base (ver _modalDetalle en candidatos.json).
   */
  async function validarModalDetalle(page: Page, t: TarifarioPage, cfg: any) {
    const esperado = cfg.modalDetalle;

    await paso(page, 'Abrir el modal Ver detalle y validar su contenido', async () => {
      // El fallo tipico es que el modal no llegue a abrirse. Sin este resaltado
      // el paso quedaba en rojo sin imagen y no se veia sobre que boton se
      // habia hecho clic ni que mostraba la pantalla en ese momento.
      let modal;
      try {
        modal = await t.abrirModalDetalle(cfg.container);
      } catch (error) {
        await resaltarYCapturar(
          page,
          t.locatorBotonVerDetalle(cfg.container),
          'FALLA: el boton "Ver detalle" no abrio el modal',
          t.locatorCard(cfg.container),
        );
        throw error;
      }
      const texto = (await modal.innerText()).replace(/\s+/g, ' ').trim();
      await adjuntarTexto('Contenido del modal', texto.slice(0, 2000));

      // El titulo se compara contra su propio h3 y por igualdad, no buscandolo
      // dentro del texto completo del modal.
      const titulo = (await modal.locator('.modal-header .tariff-header-title-h3')
        .first().innerText()).replace(/\s+/g, ' ').trim();
      expect(norm(titulo), `El titulo del modal tiene que ser "${esperado.titulo}"`)
        .toBe(norm(esperado.titulo));

      // La descripcion no se comprueba aparte: compararTextoDelDetalle compara el
      // cuerpo completo en los dos sentidos unas lineas mas abajo.

      // Cuerpo completo contra la base. En Hoteles son dos solapas: la
      // descripcion sale de HotelDetail.Detail y la ficha tecnica de
      // HotelTechnicalSheet.Content, que es otra tabla.
      await compararTextoDelDetalle(page, t, cfg, 'Detail');
      if (cfg.detalleEsperado?.TechnicalSheet) {
        await compararTextoDelDetalle(page, t, cfg, 'TechnicalSheet');
      }

      await t.cerrarModalDetalle(modal);
    });
  }


  /**
   * Abre el modal de Proveedores y compara su tabla con la base.
   *
   * Solo corre en las pestanias que tienen el boton segun la matriz (los tres
   * servicios y Hoteles). Antes se verificaba unicamente que el boton existiera:
   * el modal no se abria nunca y las cuatro columnas de la tabla no se
   * comparaban con nada.
   */
  async function validarProveedores(page: Page, t: TarifarioPage, cfg: any) {
    const esperado = cfg.proveedoresEsperados;
    if (!cfg.elementos?.proveedores || !esperado?.filas) return;

    await paso(page, 'El modal de Proveedores muestra los datos de la base', async () => {
      let filas: string[][];
      try {
        filas = await t.abrirModalProveedores(cfg.container);
      } catch (error) {
        await resaltarYCapturar(page, t.locatorBotonProveedores(cfg.container),
          'FALLA: el boton de Proveedores no abrio el modal',
          t.locatorCard(cfg.container));
        throw error;
      }

      // El endpoint devuelve [] si el usuario no es WebUserTypeID = 1, y ahi la
      // tabla queda vacia. Se distingue de "no hay proveedores cargados".
      const comoTexto = (f: any[]) => f.map((c) => String(c).trim()).join(' | ');
      const enPantalla = filas.map(comoTexto);
      const deLaBase = esperado.filas.map(comoTexto);

      await adjuntarTexto('Proveedores: base vs pantalla',
        'fuente: ' + esperado._fuente + SALTO +
        'columnas: ' + esperado._columnas.join(' | ') + SALTO + SALTO +
        'ESPERADO (' + deLaBase.length + '):' + SALTO + deLaBase.join(SALTO) + SALTO + SALTO +
        'EN PANTALLA (' + enPantalla.length + '):' + SALTO + enPantalla.join(SALTO));

      await conResaltado(page, t.locatorTablaProveedores(),
        'la tabla de proveedores no coincide', () => {
          expect(enPantalla.length,
            `El modal tiene que mostrar ${deLaBase.length} proveedores`,
          ).toBe(deLaBase.length);
        });

      // Fila por fila y en orden: la aplicacion las ordena por DisplayOrder, asi
      // que un cambio de orden tambien es un hallazgo.
      for (let i = 0; i < deLaBase.length; i++) {
        expect(enPantalla[i], `La fila ${i + 1} del modal de Proveedores tiene que coincidir con la base`)
          .toBe(deLaBase[i]);
      }

      await t.cerrarModalProveedores();
    });
  }


  /**
   * Valida que el boton de descarga Word baje un archivo de verdad.
   *
   * Solo corre en las pestanias que tienen el boton segun la matriz (Paquetes y
   * Ofertas). Antes se verificaba unicamente que el onclick estuviera en el
   * markup: el boton podia estar y el archivo no bajar nunca.
   */
  async function validarDescargaWord(page: Page, t: TarifarioPage, cfg: any) {
    if (!cfg.elementos?.descargaWord) return;

    await paso(page, 'El boton de descarga Word baja el archivo', async () => {
      let descarga;
      try {
        descarga = await t.descargarWord(cfg.container);
      } catch (error) {
        await resaltarYCapturar(
          page,
          t.locatorBotonWord(cfg.container),
          'FALLA: el boton de descarga Word no bajo ningun archivo',
          t.locatorCard(cfg.container),
        );
        throw error;
      }

      const nombre = descarga.suggestedFilename();
      const ruta = await descarga.path();
      const bytes = ruta ? fs.statSync(ruta).size : 0;

      // Un .docx es un ZIP: tiene que empezar con "PK". Sin esto, un endpoint
      // que devuelve una pagina de error con nombre .docx pasaria como valido.
      const firma = ruta ? fs.readFileSync(ruta).subarray(0, 2).toString('latin1') : '';

      await adjuntarTexto('Archivo descargado',
        'nombre: ' + nombre + SALTO +
        'bytes:  ' + bytes + SALTO +
        'firma:  ' + JSON.stringify(firma) + '  (un .docx es un ZIP, empieza con PK)');

      expect(nombre, `El archivo descargado tiene que ser un .docx (bajo "${nombre}")`).toMatch(/\.docx$/i);
      expect(bytes, 'El archivo descargado tiene que tener contenido').toBeGreaterThan(0);
      expect(firma, 'El archivo descargado tiene que empezar con PK').toBe('PK');
      // El archivo se abre y se compara con el paquete de la base (regla 11 de la skill).
      const doc = await leerDescarga(descarga, 'docx', 'Word');
      exigirPaqueteEnDocumento(doc, 'Word del tarifario', cfg);
    });
  }


  /**
   * La descripcion de la card tiene que ser el COMIENZO del texto de la base.
   *
   * La card muestra el mismo campo que el modal pero recortado: TruncateDetail
   * corta en 250 o 400 caracteres y agrega "..." (ServiceTariffControl.ascx.cs:206),
   * y en los otros controles el recorte viene hecho de antes. Por eso no se puede
   * comparar por igualdad y se compara por prefijo, que detecta lo mismo: una
   * palabra agregada adelante deja de ser el comienzo, y un cambio en el medio
   * deja de coincidir, sin depender de donde corta.
   */
  async function validarDescripcionDeLaCard(page: Page, t: TarifarioPage, cfg: any) {
    const esperadas: string[] = cfg.detalleEsperado?.Detail;
    if (!esperadas?.length) return;

    await paso(page, 'La descripcion de la card coincide con la base', async () => {
      const enPantalla = await t.descripcionDeLaCard(cfg.container);
      const compacto = (x: string) => norm(x.replace(/\s+/g, ' '));
      // El recorte deja puntos suspensivos al final que no son parte del dato.
      const recortada = compacto(enPantalla).replace(/[.\s]+$/, '');
      const completa = compacto(esperadas.join(' '));

      await adjuntarTexto('Descripcion de la card: base vs pantalla',
        'EN LA BASE (completa, ' + completa.length + ' car):' + SALTO +
        esperadas.join(' ').slice(0, 1200) + SALTO + SALTO +
        'EN LA CARD (recortada, ' + recortada.length + ' car):' + SALTO +
        enPantalla.slice(0, 1200));

      await conResaltado(page, t.locatorDescripcionDeLaCard(cfg.container),
        'la descripcion de la card no coincide', () => {
          expect(enPantalla, 'La card tiene que mostrar una descripcion').not.toBe('');
          expect(completa.startsWith(recortada),
            'La descripcion de la card tiene que ser el comienzo de la de la base.' + SALTO +
            'en la base: ' + completa.slice(0, 160) + SALTO +
            'en la card: ' + recortada.slice(0, 160),
          ).toBe(true);
        });
    });
  }


  /**
   * Valida los elementos de la card contra la base:
   *   - observaciones destacadas -> ServiceObservation con IsPriority = 1
   *   - leyenda "Mas observaciones disponibles en el detalle"
   *   - tooltips (duracion, idiomas, operatividad y amenity destacada)
   *   - tag RECOMENDADO -> Hotel.Great = 1
   *   - tags de servicio del pie (US 4735) -> ServiceTag + TagDetail en espanol
   */
  async function validarCard(page: Page, t: TarifarioPage, cfg: any) {
    const card = cfg.card;
    if (!card) return;

    await paso(page, 'La card muestra los datos destacados de la base', async () => {
      const obs = await t.observacionesDestacadas(cfg.container);
      const mas = await t.textoMasObservaciones(cfg.container);
      const tips = await t.tooltips(cfg.container);
      const tag = await t.tagRecomendado(cfg.container);

      await adjuntarTexto('Elementos de la card',
        'observaciones destacadas: ' + JSON.stringify(obs) + SALTO +
        'mas observaciones: ' + JSON.stringify(mas) + SALTO +
        'tooltips (' + tips.length + '): ' + JSON.stringify(tips) + SALTO +
        'tag: ' + JSON.stringify(tag));

      if (card.observacionesDestacadas) {
        await conResaltado(page, t.locatorObservaciones(cfg.container),
          'las observaciones destacadas no coinciden', () => {
            expect(obs.map((x: string) => norm(x)),
              'La card tiene que mostrar exactamente las observaciones destacadas de la base',
            ).toEqual(card.observacionesDestacadas.map((x: string) => norm(x)));
          });
      }

      // La leyenda "Mas observaciones disponibles en el detalle" depende de
      // op.HasMoreObservations, cuyo criterio vive en ServiceOperativityData y no
      // esta en el repo del WEB. Se deja informativa: se adjunta pero no se exige.
      if (card.hayMasObservaciones) {
        expect(mas, 'La card tiene que mostrar la leyenda de mas observaciones').not.toBeNull();
      }

      // --- Barra de operatividad: duracion, idiomas y calendario ---
      if (card.duracionRegular) {
        const barra = await t.barraDeOperatividad(cfg.container);
        const idiomas: string[] = cfg.fichaDetalle?.idiomas ?? [];
        const meses: number[] = cfg.fichaDetalle?.mesesConSalida ?? [];

        await adjuntarTexto('Barra de operatividad de la card',
          barra.map((x, i) =>
            `[${i}] ${x.esCalendario ? 'calendario' : 'item'}` + SALTO +
            `    texto:   ${x.texto}` + SALTO +
            `    meses:   ${x.meses}` + SALTO +
            `    tooltip: ${x.tooltip}`).join(SALTO));

        // Todo lo que sigue se compara por IGUALDAD y no por contencion: con
        // contencion, agregarle una palabra a un tooltip no se detectaba, porque
        // el texto esperado seguia estando adentro.

        const zonaBarra = t.locatorBarraOperatividad(cfg.container);
        // Resalta un item puntual si se sabe cual fallo; si no, la barra entera.
        const zonaItem = (indice: number) =>
          indice >= 0 ? t.locatorItemDeOperatividad(cfg.container, indice) : zonaBarra;

        // La card muestra la duracion de la modalidad Regular. El item de duracion
        // es el unico sin lista en el tooltip y que no es el calendario.
        const iDuracion = barra.findIndex((x) => !x.esCalendario && x.items.length === 0);
        await conResaltado(page, zonaItem(iDuracion), 'la duracion no coincide', () => {
        // US 5097: "4 hs (Regular) - 3 hs (Privado)" o, si coinciden, "4 hs 30 min (Regular y Privado)".
        const duracion = enHorasYMinutos(card.duracionRegular);
        const espacios = (s: string) => (s ?? '').replace(/\s+/g, ' ').trim();
        // Las dos modalidades van en el mismo item ("2 hs (Regular) | 4 hs (Privado)"): se parte por el separador.
        const itemDuracion = barra.find((x) => espacios(x.texto).split(/\s+[|\-–]\s+/)
          .some((parte) => [`${duracion} (Regular)`, `${duracion} (Regular y Privado)`].includes(parte)));
        expect(itemDuracion,
          `La barra de operatividad tiene que mostrar la duracion "${duracion} (Regular)" (US 5097) ` +
          `y muestra: ${barra.map((x) => x.texto).filter(Boolean).join(' | ')}`,
        ).toBeDefined();
        });

        // El tooltip de idiomas trae la lista completa, un <li> por idioma.
        // Como conjunto, no por orden: el orden de la lista no es algo que salga
        // de la base, asi que exigirlo seria fijar un detalle de la implementacion.
        const mismoConjunto = (a: string[], b: string[]) =>
          a.length === b.length &&
          a.map(norm).sort().join('|') === b.map(norm).sort().join('|');
        // El de idiomas es el que lista tantos items como idiomas espera la base.
        const iIdiomas = barra.findIndex((x) => !x.esCalendario && x.items.length > 1);
        await conResaltado(page, zonaItem(iIdiomas), 'el tooltip de idiomas no coincide', () => {
          const itemIdiomas = barra.find((x) => mismoConjunto(x.items, idiomas));
          expect(itemIdiomas,
            `El tooltip de idiomas tiene que listar exactamente ${idiomas.join(', ')}. ` +
            `Listas en pantalla: ${JSON.stringify(barra.map((x) => x.items))}`,
          ).toBeDefined();
        });

        // Los tooltips de amenities destacadas: nombre y observacion, exactos y
        // sin que sobre ninguno. Solo aparecen las de ServiceAmenity.IsPriority = 1.
        //
        // Desde el 2026-10-06 no viven en la barra sino aparte (`.tariff-amenity`), y
        // el tooltip agrega si la amenity esta incluida o no. Ver amenitiesDestacadas.
        const destacadas: { nombre: string; descripcion: string }[] = card.tooltipsAmenities ?? [];
        if (destacadas.length) {
          const amenities = await t.amenitiesDestacadas(cfg.container);
          await adjuntarTexto('Amenities destacadas en pantalla',
            amenities.map((a) => `${a.estado} | ${a.nombre} -- ${a.nota}`).join(SALTO) || '(ninguna)');

          const enPantalla = amenities.map((a) => `${a.nombre} -- ${a.nota}`.trim());
          const deLaBase = destacadas.map((a) =>
            `${a.nombre} -- ${a.descripcion}`.trim());

          // Se resalta el primer tooltip de amenity que no este en la base, en vez
          // de la zona entera: con cinco tooltips marcados habia que mirarlos todos
          // para encontrar cual era el que no coincidia.
          const esperadosNorm = deLaBase.map(norm);
          const iMalo = enPantalla.findIndex((x) => !esperadosNorm.includes(norm(x)));
          const zonaAmenity = iMalo >= 0 ? t.locatorAmenityDestacada(cfg.container, iMalo) : zonaBarra;

          await conResaltado(page, zonaAmenity, 'un tooltip de amenity no coincide', () => {
            expect(enPantalla.map(norm).sort(),
              'Los tooltips de amenities destacadas tienen que coincidir con la base',
            ).toEqual(esperadosNorm.sort());
          });

          // El estado del tooltip tiene que ser el de la ficha: la base dice que
          // incluye y que no (fichaDetalle.incluye / noIncluye del candidato).
          const incluye = new Set(((cfg as any).fichaDetalle?.incluye ?? []).map((a: any) => norm(a.nombre)));
          const noIncluye = new Set(((cfg as any).fichaDetalle?.noIncluye ?? []).map((a: any) => norm(a.nombre)));
          if (incluye.size || noIncluye.size) {
            const iEstadoMalo = amenities.findIndex((a) => {
              const n = norm(a.nombre);
              const esperaIncluida = incluye.has(n) ? true : noIncluye.has(n) ? false : null;
              if (esperaIncluida === null) return false;
              return esperaIncluida !== !/^no\b/i.test(a.estado);
            });
            await conResaltado(page,
              iEstadoMalo >= 0 ? t.locatorAmenityDestacada(cfg.container, iEstadoMalo) : zonaBarra,
              'el estado de una amenity no coincide', () => {
                expect(iEstadoMalo,
                  'Cada amenity destacada tiene que decir "Incluye" o "No incluye" segun la base' +
                  (iEstadoMalo >= 0 ? `: ${amenities[iEstadoMalo].nombre} dice "${amenities[iEstadoMalo].estado}"` : ''),
                ).toBe(-1);
              });
          }
        }

        // El resumen de temporada no puede nombrar un mes que la base no opera.
        // No se compara la cadena entera porque el control la abrevia en rangos
        // ("Ene-Mar, May-Jul"), y reconstruir ese formato seria reimplementarlo.
        const calendario = barra.find((x) => x.esCalendario);
        const iCalendario = barra.findIndex((x) => x.esCalendario);
        await conResaltado(page, zonaItem(iCalendario), 'falta el item de operatividad', () => {
          expect(calendario, 'La card tiene que mostrar el item de operatividad').toBeDefined();
        });
        if (calendario && meses.length) {
          const ABREV = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun',
                         'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
          const fuera = ABREV.filter((_, i) => !meses.includes(i + 1));
          await conResaltado(page, zonaItem(iCalendario), 'la temporada no coincide', () => {
            for (const mes of fuera) {
              expect(norm(calendario.meses),
                `La temporada no tiene que nombrar "${mes}", que la base no opera`,
              ).not.toContain(norm(mes));
            }
          });
        }
      }

      if (card.tagRecomendado) {
        expect(tag, 'La card tiene que mostrar el tag RECOMENDADO').not.toBeNull();
        // Se sacan los caracteres que no son letras: el tag lleva el glifo de
        // una corona adelante, que innerText devuelve junto con el texto.
        const soloLetras = (x: string) => x.replace(/[^\p{L} ]/gu, '').trim().toUpperCase();
        await conResaltado(page, t.locatorTag(cfg.container), 'el tag no coincide', () => {
          expect(soloLetras(tag ?? ''), 'El tag tiene que decir exactamente RECOMENDADO')
            .toBe(card.tagRecomendado.toUpperCase());
        });
      }

      // US 4735: "deben visualizarse todos los tags asociados a ese servicio en el pie
      // de la tarjeta". Se compara como conjunto y en los dos sentidos: que esten todos
      // los de la base y que no sobre ninguno. El orden no se exige: sale del codigo
      // (alfabetico), no de la historia.
      if (card.tagsDeServicio) {
        const tags = await t.tagsDeServicio(cfg.container);
        await adjuntarTexto('Tags de servicio de la card',
          'en pantalla: ' + JSON.stringify(tags) + SALTO +
          'de la base:  ' + JSON.stringify(card.tagsDeServicio));

        // Si la card no dibujo el bloque de tags, se resalta la card entera.
        const zonaTags = t.locatorTagsDeServicio(cfg.container);
        const donde = (await zonaTags.count()) ? zonaTags : page.locator(cfg.container).first();
        await conResaltado(page, donde, 'los tags de servicio no coinciden', () => {
          expect(tags.map(norm).sort(),
            'La card tiene que mostrar en el pie exactamente los tags asignados al servicio',
          ).toEqual((card.tagsDeServicio as string[]).map(norm).sort());
        });
      }
    });
  }


  /**
   * Valida los componentes de la card contra la matriz tomada del markup de
   * cada *TariffControl.ascx (ver _elementos en candidatos.json):
   * imagen, texto, boton de tarifario, proveedores, descarga Word, tag y chips.
   *
   * "Cotizar y reservar" se verifica por presencia y NO se clickea: navega al
   * carrito y saca al test del tarifario.
   */
  async function validarElementos(page: Page, t: TarifarioPage, cfg: any) {
    await paso(page, 'La card muestra los componentes que corresponden', async () => {
      const esperados = cfg.elementos;
      const hay = (await t.elementosDeLaCard(cfg.container)) as Record<string, boolean>;
      const src = await t.srcImagen(cfg.container);

      await adjuntarTexto('Componentes de la card',
        Object.keys(esperados)
          .map((k) => `${k.padEnd(18)} esperado: ${String(esperados[k]).padEnd(6)} en pantalla: ${hay[k]}`)
          .join(SALTO) + SALTO + SALTO + 'src de la imagen: ' + src);

      for (const clave of Object.keys(esperados)) {
        if (hay[clave] !== esperados[clave]) {
          await resaltarYCapturar(
            page,
            t.locatorDeComponente(cfg.container, clave),
            `FALLA: componente "${clave}"`,
            t.locatorCard(cfg.container),
          );
        }
        expect(hay[clave],
          esperados[clave]
            ? `El componente "${clave}" tiene que estar en la card`
            : `El componente "${clave}" no tiene que estar en esta pestania`,
        ).toBe(esperados[clave]);
      }

      // La imagen tiene que ser la cargada en la base, no el placeholder.
      if (cfg.imagen) {
        expect(src, 'La card tiene que mostrar una imagen').not.toBeNull();
        // Anclado al final: el src es una ruta, asi que se exige que termine con
        // el archivo esperado y no que lo contenga en cualquier posicion.
        const archivo = (src ?? '').split('?')[0];
        expect(archivo.endsWith(cfg.imagen),
          `La imagen tiene que ser ${cfg.imagen} y el src es "${src}"`,
        ).toBe(true);
      }
    });
  }


  /**
   * Compara los importes con la linea base capturada: si un cambio del sistema
   * altera un precio, el recargo por idioma o la marca TARIFA EXTENDIDA, falla.
   * Se recorren todas las solapas de idioma, porque el precio cambia entre ellas.
   */
  async function validarImportes(page: Page, t: TarifarioPage, clave: string, cfg: any) {
    const original = (lineaBase.items as Record<string, any>)[clave];
    if (!original) return;
    // Copia: la alineacion de vigencias la modifica, y el JSON importado se comparte
    // entre tests y reintentos del mismo worker.
    const esperado = structuredClone(original);

    await paso(page, 'Los importes coinciden con la linea base', async () => {
      const actual = await t.capturarTarifas(cfg.container);

      // En Hoteles la clave de cada tabla es el rotulo de la categoria, que trae su
      // precio "desde" ("King Deluxe .. Desde USD 430 por persona(base doble)"). Ese
      // minimo se recalcula solo cuando vence la ventana mas barata (el 2026-10-10
      // ya decia USD 500) y la tabla dejaba de encontrarse aunque sus precios no
      // cambiaran. Se saca de la clave; los precios se comparan fila por fila igual.
      const sinPrecioDesde = (x: { porIdioma: Record<string, string[][]> }) => {
        x.porIdioma = Object.fromEntries(Object.entries(x.porIdioma).map(([clave, filas]) =>
          [clave.replace(/\s+Desde\s+[A-Z]{3}\s*[\d.,]+[^·]*/, ' '), filas]));
      };
      sinPrecioDesde(esperado);
      sinPrecioDesde(actual);

      // US 4999 (en produccion): "Los cortes no muestran la etiqueta de dias que opera". La linea
      // base es del 21/09 y cada corte de hotel terminaba en "Todos los dias": se le saca al esperado.
      // Precios, fechas y minimo de noches se siguen comparando igual.
      if (clave === 'hoteles') {
        for (const filas of Object.values(esperado.porIdioma) as string[][][]) {
          for (const f of filas.slice(1)) f[0] = f[0].replace(/\s+Todos los d[ií]as\s*$/i, '');
        }
      }

      // Tarifario por temporadas (la oferta): las dos tablas se llevan al tramo que
      // va de hoy al fin de lo que conocia la linea base, para que una ventana que
      // termina no haga fallar el test. Ver alinearVigencias en utils/pasos.
      if (cfg.alinearVigencias) {
        const captura = new Date(`${lineaBase._capturada}T00:00:00`);
        const hoy = new Date();
        const horizonte = new Date(captura);
        horizonte.setMonth(horizonte.getMonth() + 18);
        for (const idioma of Object.keys(esperado.porIdioma)) {
          esperado.porIdioma[idioma] = alinearVigencias(esperado.porIdioma[idioma], captura, hoy, horizonte);
          if (actual.porIdioma[idioma]) {
            actual.porIdioma[idioma] = alinearVigencias(actual.porIdioma[idioma], hoy, hoy, horizonte);
          }
          // Pasados los 18 meses de la captura no queda nada que comparar: hay que recapturar.
          expect(esperado.porIdioma[idioma].length,
            `La linea base de la solapa "${idioma}" ya no cubre ninguna vigencia vigente: recapturarla con npm run lineabase`,
          ).toBeGreaterThan(1);
        }
      }

      // Cruceros: una tabla por salida y ninguna dice de que fecha es. Se saltean
      // las salidas de la linea base que ya pasaron. Ver alinearSalidas en utils/pasos.
      if (cfg.alinearSalidas) {
        for (const idioma of Object.keys(esperado.porIdioma)) {
          if (actual.porIdioma[idioma]) {
            esperado.porIdioma[idioma] = alinearSalidas(esperado.porIdioma[idioma], actual.porIdioma[idioma]);
          }
        }
      }

      const resumen = (x: any) =>
        Object.entries(x.porIdioma)
          .map(([idioma, filas]: any) => `[${idioma}] ` + filas.map((f: string[]) => f.join(' | ')).join(SALTO))
          .join(SALTO);

      await adjuntarTexto('Importes esperados (linea base)', resumen(esperado).slice(0, 4000));
      await adjuntarTexto('Importes en pantalla', resumen(actual).slice(0, 4000));

      expect(actual.solapasIdioma,
        `Tiene que haber ${esperado.solapasIdioma} solapas de idioma`,
      ).toBe(esperado.solapasIdioma);

      expect(actual.tarifaExtendida,
        `Tiene que haber ${esperado.tarifaExtendida} marcas TARIFA EXTENDIDA`,
      ).toBe(esperado.tarifaExtendida);

      for (const [idioma, filasEsperadas] of Object.entries(esperado.porIdioma) as [string, string[][]][]) {
        const filasActuales = actual.porIdioma[idioma];
        expect(filasActuales, `Tiene que existir la solapa de idioma "${idioma}"`).toBeDefined();

        // Se compara fila por fila para poder senalar cual difiere, en vez de
        // decir "cambiaron los importes" sin precisar donde.
        //
        // Los importes se comparan sin separador de miles: el 2026-10-10 el portal
        // paso de "USD 4,870" a "USD 4.870" sin que cambiara ninguna tarifa, y la
        // linea base no tiene por que depender del formato del dia.
        const maximo = Math.max(filasEsperadas.length, filasActuales.length);
        for (let i = 0; i < maximo; i++) {
          const esp = filasEsperadas[i] ? sinSeparadorDeMiles(filasEsperadas[i].join(' | ')) : '(no existe)';
          const act = filasActuales[i] ? sinSeparadorDeMiles(filasActuales[i].join(' | ')) : '(no existe)';
          if (esp !== act) {
            // Al capturar se recorrieron todas las solapas: hay que volver a la
            // que fallo para que la captura muestre el dato correcto.
            await t.volverASolapaIdioma(idioma);
            await resaltarYCapturar(page, t.locatorFilaTarifa(cfg.container, i),
              `FALLA: fila ${i} de la solapa "${idioma}"`);
            expect(act,
              `La fila ${i} de la solapa "${idioma}" tiene que coincidir con la linea base.` + SALTO +
              `esperado: ${esp}` + SALTO + `en pantalla: ${act}`,
            ).toBe(esp);
          }
        }
        expect(filasActuales.length,
          `La cantidad de filas de la solapa "${idioma}" tiene que ser ${filasEsperadas.length}`,
        ).toBe(filasEsperadas.length);
      }
    });

    // Desde el rediseno `c9f4074b` el tarifario se abre en el explorador en casi
    // todas las pestanias, y el modal tapa la card: los pasos que siguen —el modal
    // de proveedores, "Ver detalle", las descargas— no llegan a hacer clic. Cerrarlo
    // aca vale para todas; en Cruceros, que no abre explorador, no hace nada.
    await t.cerrarExplorador();
  }

  // Cruceros (rediseno US 4517): chequeo liviano del modal de precios/salidas, en vez de
  // la comparacion contra la linea base (que era de la tabla inline, ya desaparecida).
  async function validarPreciosCrucero(page: Page, cfg: any) {
    await paso(page, 'Cada cabina del crucero muestra su "Desde" y sus salidas con importes', async () => {
      const modal = page.locator('#cruiseDeparturesModal');
      await expect(modal, 'El modal de precios del crucero tiene que estar abierto').toBeVisible();
      const botones = modal.locator('button.cruise-tariff__cabin');
      await expect(botones, `Tiene que mostrar las ${cfg.cabinas.length} cabinas del crucero`).toHaveCount(cfg.cabinas.length);

      // Scope B: se recorre CABINA por CABINA; al tildarla, la tabla de salidas muestra
      // sus importes. Se verifica que cada cabina traiga su "Desde" en USD y salidas con
      // importes positivos, y que todas tengan la misma cantidad de salidas (completitud).
      const resumen: string[] = [];
      // Importe exacto de cada salida: techo(tarifa por persona del BO nuevo / divisor). US 5107: el
      // markup vale para "tarifario: servicios, hoteles, paquetes, cruceros, ..." y el crucero pertenece
      // a la sucursal "de su ciudad de salida" (Chile, 0,95 de hoteles); el tarifario suma el
      // CustomMarkup del usuario.
      const costos = await conBackofficeNuevo(page.context().browser()!, (bo) => tarifasDelCrucero(bo, cfg.id));
      const divisor = candidatos.tarifario.cruceros.markupHotelesDeLaSucursal * candidatos._formulaPrecio.markupPorDefecto;
      const detalle: string[] = [];
      const fuera: string[] = [];
      let salidasEsperadas = -1;
      for (let i = 0; i < cfg.cabinas.length; i++) {
        const boton = botones.nth(i);
        const nombre = (await boton.locator('span.cruise-tariff__cabin-name').innerText()).trim();
        const desde = (await boton.locator('span.cruise-tariff__cabin-from').innerText()).replace(/\s+/g, ' ').trim();
        expect(desde, `La cabina ${i + 1} tiene que mostrar su precio "Desde" en USD`).toMatch(/USD\s*[\d.]+/);
        await boton.click();
        const filas = modal.locator('[data-departures-content] table tr', { hasText: /USD/ });
        await expect(filas.first(), `La cabina ${i + 1} tiene que mostrar salidas con importe`).toBeVisible({ timeout: 15_000 });

        // Cada salida visible tiene que traer al menos un importe USD positivo.
        const celdasPorFila = await filas.evaluateAll((trs) => trs.map((tr) =>
          Array.from(tr.querySelectorAll('td')).map((td) => (td.textContent || '').replace(/\s+/g, ' ').trim())));
        const aUSD = (c: string) => Number((c.match(/USD\s*([\d.]+)/)?.[1] ?? '0').replace(/\./g, ''));
        let salidasOk = 0;
        for (const celdas of celdasPorFila) {
          const importes = celdas.map(aUSD).filter((n) => n > 0);
          if (importes.length) salidasOk++;
        }
        expect(salidasOk, `La cabina ${i + 1} tiene que traer salidas con importes USD positivos`).toBeGreaterThan(0);
        // "Desde" es el menor precio por persona entre las salidas de la cabina (sin el impuesto).
        const menor = Math.min(...celdasPorFila.flat().map(aUSD).filter((n) => n > 0));
        expect(aUSD(desde), `El "Desde" de la cabina ${i + 1} tiene que ser el menor precio de sus salidas (USD ${menor})`).toBe(menor);
        if (salidasEsperadas === -1) salidasEsperadas = salidasOk;
        else expect(salidasOk, 'Todas las cabinas tienen que tener la misma cantidad de salidas').toBe(salidasEsperadas);
        resumen.push(`Cabina ${i + 1} (${desde}): ${salidasOk} salidas con importe`);
        const tabla = await modal.locator('[data-departures-content] table').first().evaluate((t) => Array.from(t.querySelectorAll('tr')).map((tr) =>
          Array.from(tr.querySelectorAll('th, td')).map((c) => ((c as HTMLElement).innerText ?? '').replace(/\s+/g, ' ').trim())));
        const r = exigirPreciosDelCrucero(nombre, tabla, costos, divisor);
        detalle.push(...r.lineas);
        fuera.push(...r.fuera);
      }
      await adjuntarTexto('Precios por cabina del crucero', resumen.join(SALTO));
      await adjuntarTexto('Importes del crucero contra las tarifas del Backoffice', detalle.join(SALTO));
      expect.soft(fuera, 'Cada salida de cada cabina tiene que costar techo(tarifa por persona / markup), y estar todas las del Backoffice').toEqual([]);
    });
  }

  // Cruceros (rediseno US 4517): "Ver detalle" ([data-cruise-sheet-detail]) abre el modal
  // #cruiseDetailModal. Chequeo liviano: que abra con el nombre del crucero y descripcion.
  async function validarDetalleCrucero(page: Page, cfg: any) {
    await paso(page, 'El modal "Ver detalle" del crucero abre con su nombre y descripcion', async () => {
      await page.locator(`#${cfg.container} [data-cruise-sheet-detail]`).first().click();
      const modal = page.locator('#cruiseDetailModal');
      await expect(modal, 'El modal de detalle del crucero tiene que abrirse').toBeVisible({ timeout: 30_000 });
      const nombre = (await modal.locator('[data-detail-name]').first().innerText()).replace(/\s+/g, ' ').trim();
      const texto = (await modal.locator('[data-detail-text]').first().innerText()).replace(/\s+/g, ' ').trim();
      await adjuntarTexto('Detalle del crucero', `${nombre}` + SALTO + texto.slice(0, 800));
      expect(nombre, `El modal tiene que abrir con el nombre del crucero (contiene "${cfg.terminoBusqueda}")`).toContain(cfg.terminoBusqueda);
      expect(texto.length, 'El detalle del crucero tiene que traer una descripcion').toBeGreaterThan(20);
      await modal.locator('[data-dismiss="modal"], .close').first().click().catch(() => {});
    });
  }

  async function validarItem(page: Page, cfg: Config, titulo: string) {
    const tarifario = new TarifarioPage(page);
    const ciudad = CIUDAD[cfg.tab] ?? 'Buenos Aires';

    // Desde la US 5034 (WEB d165a413, 01/11/2026) el combo de destino ofrece solo las ciudades
    // con producto de la pestania activa, y Ushuaia no tiene excursiones: para Cruceros y Ofertas
    // primero se abre la pestania y despues se elige el destino, como lo hace la persona.
    if (ciudad !== 'Buenos Aires') {
      await paso(page, `Abrir la pestania ${titulo} para que el destino ofrezca ${ciudad}`, async () => {
        await tarifario.seleccionarPais('Argentina');
        const disponible = await tarifario.pestaniaEstaDisponible(cfg.tab);
        expect(disponible, `La pestania ${titulo} tiene que estar visible`).toBe(true);
        await tarifario.abrirPestania(cfg.tab, cfg.container);
      });
    }

    await paso(page, `Filtrar por Argentina / ${ciudad} y buscar`, async () => {
      await tarifario.seleccionarPais('Argentina');
      await tarifario.seleccionarCiudad(ciudad);
      const filtros = await tarifario.filtrosActuales();
      await adjuntarTexto('Filtros aplicados',
        `Pais: ${filtros.pais}\nCiudad: ${filtros.ciudad}`);
      await tarifario.buscar();
    });

    await paso(page, `Abrir la pestania ${titulo} y esperar tarifas`, async () => {
      const disponible = await tarifario.pestaniaEstaDisponible(cfg.tab);
      expect(disponible, `La pestania ${titulo} tiene que estar visible`).toBe(true);
      await tarifario.abrirPestania(cfg.tab, cfg.container);
    });

    await paso(page, `Buscar "${cfg.terminoBusqueda}" en el buscador de la pantalla`, async () => {
      await tarifario.buscarPorNombre(cfg.terminoBusqueda, cfg.nombre);
    });

    await paso(page, 'El item aparece con su nombre exacto', async () => {
      // Contra el <h2> de la card y por IGUALDAD. Antes se buscaba el nombre
      // dentro del texto completo de la pestania: agregarle una palabra adelante
      // no se detectaba porque el nombre original seguia estando adentro.
      const nombre = await tarifario.nombreDelItem(cfg.container);
      const pastillas = await tarifario.pastillasDeLaCard(cfg.container);
      const texto = await tarifario.textoDe(cfg.container);

      // Desde el rediseno `c9f4074b` el titulo puede llevar pastillas al lado del
      // nombre —la categoria del hotel, la duracion del servicio, las noches del
      // paquete—, que se comparan aparte. En Paquetes el nombre ademas se corta en
      // el primer parentesis y la duracion pasa a la pastilla, asi que el esperado
      // de la card no es el nombre completo de la base: va en `nombreEnLaCard`.
      const esperado = cfg.nombreEnLaCard ?? cfg.nombre;
      await adjuntarTexto('Esperado', `ID: ${cfg.id}\nNombre: ${cfg.nombre}\nEn la card: ${esperado}`);
      await adjuntarTexto('Obtenido en pantalla',
        'titulo de la card: ' + nombre + SALTO +
        'pastillas: ' + JSON.stringify(pastillas) + SALTO + SALTO + texto.slice(0, 3000));

      await conResaltado(page, tarifario.locatorTituloDeLaCard(cfg.container),
        'el nombre del item no coincide', () => {
          expect(norm(nombre), `El titulo de la card tiene que ser "${esperado}"`)
            .toBe(norm(esperado));
        });

      const pastillaEsperada = cfg.pastillaDelTitulo;
      if (pastillaEsperada) {
        await conResaltado(page, tarifario.locatorTituloDeLaCard(cfg.container),
          'la pastilla del titulo no coincide', () => {
            expect(pastillas.map(norm),
              `El titulo de la card tiene que mostrar la pastilla "${pastillaEsperada}"`)
              .toContain(norm(pastillaEsperada));
          });
      }
    });

    await validarElementos(page, tarifario, cfg);
    await validarDescripcionDeLaCard(page, tarifario, cfg);

    // El estado del boton se guarda para validarlo en su propio paso.
    let botonesAntes: string[] = [];
    let botonesDespues: string[] = [];

    await paso(page, 'Desplegar el tarifario del item', async () => {
      // Se guarda el texto del boton antes y despues para validarlo en el paso
      // siguiente: en todas las pestanias tiene que alternar "Ver Tarifario" ->
      // "Cerrar Tarifario", salvo en Paquetes, donde abre el explorador modal.
      botonesAntes = await tarifario.textosBotonesTarifario(cfg.container);
      await tarifario.verTarifario(cfg.container);
      botonesDespues = await tarifario.textosBotonesTarifario(cfg.container);
      const filas = await tarifario.leerTablaTarifas(cfg.container);
      await adjuntarTexto(
        'Tarifas que muestra la pantalla',
        filas.map((f) => f.join(' | ')).join(SALTO),
      );
      expect(filas.length, 'El tarifario tiene que mostrar filas').toBeGreaterThan(1);

      const precios = await tarifario.preciosDelTarifario(cfg.container);
      expect(precios.length, 'El tarifario tiene que mostrar importes').toBeGreaterThan(0);
    });

    // Cruceros (rediseno US 4517): "Ver precios" abre el modal de salidas, no alterna un
    // boton ni usa el explorador modal. verTarifario ya verifico que el modal abrio con
    // precios, asi que se saltean las dos ramas siguientes (explorador / transicion de boton).
    if (await page.locator('#cruiseDeparturesModal').isVisible().catch(() => false)) {
      return tarifario;
    }

    // El paso exige la misma transicion en todas las pestanias. Antes, en
    // Cruceros se invertia la validacion y se daba por bueno que el boton
    // siguiera diciendo "Ver Tarifario": el paso salia en verde con el defecto
    // a la vista en la captura. Lo que la aplicacion hace no define lo esperado.
    // Paquetes: desde el rediseno del 09/09 el boton no alterna su texto, abre el
    // explorador modal. Se exige que abra y que lo haga con el paquete de la card.
    if ((cfg as any).botonTarifario?.abreModal) {
      await paso(page, 'El boton "Ver Tarifario" abre el explorador de tarifas', async () => {
        const soloLetras = (x: string) => x.replace(/[^\p{L} ]/gu, '').trim();
        expect(botonesAntes.map(soloLetras),
          `Antes de abrir, la card tiene que ofrecer "${cfg.botonTarifario.textoInicial}"`,
        ).toContain(cfg.botonTarifario.textoInicial);
        await expect(page.locator('#tariffExplorerModal'), 'El explorador de tarifas tiene que estar abierto')
          .toBeVisible();
        // El titulo es el nombre y, al lado, una pastilla aparte (`.tariff-category-tag`):
        // la categoria en Hoteles, la duracion en Paquetes. `innerText` junta las dos
        // cosas sin espacio ("...Ushuaia6 dias / 5 noches") aunque en pantalla se vean
        // separadas, asi que el nombre se lee sin las pastillas y cada cosa se compara
        // por su lado.
        const $titulo = page.locator('#tariffExplorerTitle');
        const nombreEnTitulo = await $titulo.evaluate((el) => {
          const copia = el.cloneNode(true) as HTMLElement;
          copia.querySelectorAll('.tariff-category-tag').forEach((x) => x.remove());
          return (copia.textContent ?? '').replace(/\s+/g, ' ').trim();
        });
        const pastillas = (await $titulo.locator('.tariff-category-tag').allInnerTexts())
          .map((x) => x.replace(/\s+/g, ' ').trim());
        await adjuntarTexto('Titulo del explorador',
          'nombre:    ' + nombreEnTitulo + SALTO + 'pastillas: ' + (pastillas.join(' | ') || '(ninguna)'));
        const esperado = (cfg as any).nombreEnLaCard ?? cfg.nombre;
        expect(nombreEnTitulo, 'El explorador tiene que abrirse con el nombre del item de la card')
          .toBe(esperado);
        const pastillaEsperada = (cfg as any).pastillaDelTitulo as string | undefined;
        if (pastillaEsperada) {
          expect(pastillas, `Al lado del nombre tiene que ir la pastilla "${pastillaEsperada}", como en la card`)
            .toEqual([pastillaEsperada]);
        }
      });
      return tarifario;
    }

    await paso(page, 'El boton pasa de "Ver Tarifario" a "Cerrar Tarifario"', async () => {
      const btn = cfg.botonTarifario;
      const hayCerrar = botonesDespues.some((t) => t.includes(btn.textoDesplegado ?? ''));

      await adjuntarTexto('Transicion del boton',
        'antes de desplegar:   ' + botonesAntes.join(' | ') + SALTO +
        'despues de desplegar: ' + botonesDespues.join(' | ') + SALTO +
        'esperado antes:       ' + btn.textoInicial + SALTO +
        'esperado despues:     ' + btn.textoDesplegado +
        (btn._hallazgoConocido ? SALTO + SALTO + 'HALLAZGO CONOCIDO: ' + btn._hallazgoConocido : ''));

      // Igual que el tag: el boton trae el chevron adelante o atras del texto.
      const soloLetras = (x: string) => x.replace(/[^\p{L} ]/gu, '').trim();
      expect(botonesAntes.map(soloLetras),
        `Antes de desplegar, el boton tiene que decir exactamente "${btn.textoInicial}"`,
      ).toEqual(botonesAntes.map(() => btn.textoInicial));

      if (!hayCerrar) {
        await resaltarYCapturar(page, tarifario.locatorDeComponente(cfg.container, 'botonTarifario'),
          `FALLA: el boton sigue diciendo "${botonesDespues.join(' | ')}" y deberia decir "${btn.textoDesplegado}"`);
      }

      // Soft: el tarifario ya quedo desplegado y con filas (paso anterior), asi
      // que las validaciones que siguen tienen sentido igual. Con un expect duro
      // el test cortaba aca y tapaba el resto de los hallazgos de la pestania.
      expect.soft(hayCerrar,
        `Al desplegar, el boton deberia pasar a "${btn.textoDesplegado}". ` +
        `En pantalla dice: ${botonesDespues.join(' | ')}`,
      ).toBe(true);
    });

    return tarifario;
  }

  test('Paquetes: trae tarifas y muestra el paquete esperado', async ({ page }) => {
    const t = await validarItem(page, T.paquetes as Config, 'Paquetes');
    await validarImportes(page, t, 'paquetes', T.paquetes);
    // El explorador tapa la card: se cierra antes de seguir con Ver detalle y Word.
    await t.cerrarExplorador();
    await validarModalDetalle(page, t, T.paquetes);
    await validarDescargaWord(page, t, T.paquetes);
    await paso(page, 'El paquete muestra sus dos ciudades', async () => {
      const texto = await t.textoDe(T.paquetes.container);
      for (const c of T.paquetes.ciudades) {
        expect(texto, `Tiene que aparecer la ciudad ${c.nombre}`).toContain(c.nombre);
      }
    });
  });

  test('Excursiones: trae tarifas y muestra la excursion esperada', async ({ page }) => {
    const t = await validarItem(page, T.excursiones as Config, 'Excursiones');
    await validarImportes(page, t, 'excursiones', T.excursiones);
    await validarCard(page, t, T.excursiones);
    await validarProveedores(page, t, T.excursiones);
    await validarFichaDetalle(page, t, T.excursiones);
  });

  test('Hoteles: trae tarifas y muestra el hotel esperado', async ({ page }) => {
    const thoteles = await validarItem(page, T.hoteles as Config, 'Hoteles');
    await validarImportes(page, thoteles, 'hoteles', T.hoteles);
    await validarCard(page, thoteles, T.hoteles);
    await validarProveedores(page, thoteles, T.hoteles);
    await validarModalDetalle(page, thoteles, T.hoteles);
  });

  test('Traslados: trae tarifas y muestra el traslado esperado', async ({ page }) => {
    const t = await validarItem(page, T.traslados as Config, 'Traslados');
    await validarImportes(page, t, 'traslados', T.traslados);
    await validarCard(page, t, T.traslados);
    await validarProveedores(page, t, T.traslados);
    await validarFichaDetalle(page, t, T.traslados);
  });

  test('Cena Show: trae tarifas y coinciden con las de la base', async ({ page }) => {
    const cfg = T.cenaShow;
    const t = await validarItem(page, cfg as Config, 'Cena Show');
    await validarImportes(page, t, 'cenaShow', cfg);

    await paso(page, 'Las tarifas coinciden con las de la base de datos', async () => {
      // Se lee de la pantalla para no dar falso positivo si alguien lo cambia;
      // si no se puede leer, se cae al valor documentado en candidatos.json.
      const leido = await t.markupActivo();
      const markup = leido ?? candidatos._formulaPrecio.markupPorDefecto;
      await adjuntarTexto(
        'Markup aplicado',
        leido !== null ? `leido de la pantalla: ${leido}` : `no se pudo leer; se usa el documentado: ${markup}`,
      );
      expect(markup, 'Tiene que haber un markup con el que calcular').toBeGreaterThan(0);

      // Precio mostrado = Math.ceil(TotalRate / markup)  -- ver utils/pasos.ts
      const esperados = cfg.tarifasBase.map((x) => ({
        tipo: x.tipo,
        base: x.totalRate,
        esperado: precioMostrado(x.totalRate, markup),
      }));

      // El tarifario se abre de nuevo: la comparacion con la linea base lo cierra,
      // porque el explorador tapa la card y los pasos que siguen no podrian clickear.
      await t.verTarifario(cfg.container);
      const filas = await t.leerTablaTarifas(cfg.container);

      // Cada fila es: FECHAS | TIPO DE SERVICIO | [PAX] | PRECIO
      // Se empareja tipo con precio y no solo el conjunto de importes: si un
      // cambio intercambiara los precios entre tipos, el conjunto seria el mismo
      // y el test pasaria igual.
      const enPantalla = filas.slice(1).map((f) => ({
        tipo: (f[1] ?? '').trim(),
        precio: importeANumero((f[f.length - 1] ?? '').replace(/[^0-9.,]/g, '')),
      }));

      await adjuntarTexto(
        'Comparacion base vs pantalla',
        `markup: ${markup}` + SALTO + SALTO +
          esperados
            .map((e) => `${e.tipo.padEnd(20)} base ${e.base}  ->  esperado ${e.esperado}`)
            .join(SALTO) +
          SALTO + SALTO + 'en pantalla:' + SALTO +
          enPantalla.map((x) => `${x.tipo.padEnd(20)} ${x.precio}`).join(SALTO),
      );

      // Cada tarifa de la base tiene que estar en pantalla con SU tipo y su precio.
      for (const e of esperados) {
        const coincide = enPantalla.some(
          (x) => x.tipo.toLowerCase() === e.tipo.toLowerCase() && x.precio === e.esperado,
        );
        expect(
          coincide,
          `Tiene que haber una fila "${e.tipo}" con precio ${e.esperado} (base ${e.base}). ` +
            `Pantalla: ${enPantalla.map((x) => `${x.tipo}=${x.precio}`).join(', ')}`,
        ).toBe(true);
      }

      // Y la pantalla no debe mostrar tarifas que la base no tenga.
      expect(
        enPantalla.length,
        'La pantalla tiene que mostrar las mismas tarifas que la base',
      ).toBe(esperados.length);

      await t.cerrarExplorador();
    });

    await validarCard(page, t, cfg);
    await validarProveedores(page, t, cfg);
    await validarFichaDetalle(page, t, cfg);
  });

  // Las cabinas no figuran en la card del listado: se ven al abrir el detalle
  // ("Ver Tarifario"). Esa validacion queda para el test de detalle.
  //
  // Cruceros arrastraba dos defectos de la aplicacion, los dos corregidos en QA al
  // 28/09/2026: el boton no pasaba a "Cerrar Tarifario" y el modal "Ver detalle" no
  // abria por un onclick con las comillas mal cerradas. Los pasos siguen exigiendo
  // las dos cosas.
  //
  // Las tarifas solo se ven si estan asociadas a una salida (`CruiseDepartureID`,
  // WholesalerRateService.GetCruiseRatesReport). El deploy de la US 4517 dejo
  // `CruiseDeparture` vacia; el 28/09 se recargaron las 41 salidas del crucero 14,
  // una por cada `DateTo` de sus tarifas.
  test('Cruceros: trae tarifas y muestra el crucero esperado', async ({ page }) => {
    const t = await validarItem(page, T.cruceros as Config, 'Cruceros');
    // Rediseno US 4517: los precios del crucero viven en el modal de salidas, no en la
    // tabla inline, asi que no se comparan contra la linea base vieja. Se verifica que el
    // modal muestre las cabinas con su "Desde" y la tabla de salidas con importes.
    await validarPreciosCrucero(page, T.cruceros);
    await t.cerrarExplorador();
    await validarDetalleCrucero(page, T.cruceros);
  });

  test('Ofertas: trae tarifas y muestra la oferta esperada', async ({ page }) => {
    const t = await validarItem(page, T.ofertas as Config, 'Ofertas');
    await validarImportes(page, t, 'ofertas', T.ofertas);
    await validarModalDetalle(page, t, T.ofertas);
    await validarDescargaWord(page, t, T.ofertas);
    await paso(page, 'La oferta muestra sus dos ciudades', async () => {
      const texto = await t.textoDe(T.ofertas.container);
      for (const c of T.ofertas.ciudades) {
        expect(texto, `Tiene que aparecer la ciudad ${c.nombre}`).toContain(c.nombre);
      }
    });
  });

});
