import { test, expect } from '@playwright/test';
import { LiquidacionNuevaPage } from '../../../pages/climbs/liquidacion.page';
import { paso, adjuntarTexto, reiniciarNumeracionDePasos } from '../../../utils/pasos';
import { bajarPdfDeLaVistaPrevia, exigirEnDocumento, exigirPatronEnDocumento } from '../../../utils/documentos';
import { reservarServicioYGenerarFile, SERVICIO_DE_REGRESION } from '../comun/precondiciones';

/**
 * COBRANZAS — app nueva (ClimbsApp).
 *
 * El mismo flujo que tests/bloque-c/liquidacion.spec.ts, con el mismo titulo: la
 * liquidacion se arma desde el file, una vez guardada se muestra tal cual hasta que se
 * regenera, y se puede ver en cada idioma. Igual que el test actual, no tilda nada: se
 * abre y se genera como viene. No deja rastro: el ultimo Regenerar borra lo guardado.
 */
test.describe('Cobranzas — liquidacion', () => {
  test.beforeEach(() => reiniciarNumeracionDePasos());

  test('Liquidacion: se arma desde el file, guarda lo editado y se regenera', async ({ page }) => {
    test.setTimeout(900_000);
    const erroresJS: string[] = [];
    page.on('pageerror', (e) => erroresJS.push(e.message));
    const liquidacion = new LiquidacionNuevaPage(page);

    const sello = new Date().toISOString().slice(0, 19).replace(/[-:T]/g, '');
    const marca = `AUTO-QA MARCA ${sello}`;
    // En English (US 4739): el file trae el servicio y su Adicional Idioma, y lo que se exige es la venta de los dos.
    const pre = await reservarServicioYGenerarFile(page, sello, { conIdioma: true });

    /** Lo que el documento tiene que traer del file recien generado. */
    const delFile = [pre.fileCode, pre.apellidoDelPax.toUpperCase(), SERVICIO_DE_REGRESION.nombre, 'PRECIO TOTAL NETO'];
    const exigirArmadoDesdeElFile = async (momento: string) => {
      const texto = await liquidacion.texto();
      await adjuntarTexto(`Documento ${momento}`, texto.slice(0, 3000));
      for (const dato of delFile) {
        expect(texto.toUpperCase(), `${momento}, la liquidacion tiene que traer "${dato}" del file`).toContain(dato.toUpperCase());
      }
      expect(texto, `${momento}, el total neto tiene que ser la venta del file (servicio + Adicional Idioma)`)
        .toMatch(new RegExp(`PRECIO TOTAL NETO\\s+[A-Z]{3}\\s*${pre.ventaDelFile.valor}(?![\\d])`));
    };

    await paso(page, 'Abrir la liquidacion con el boton del file', async () => {
      await liquidacion.abrirDesdeElFile(pre.fileId);
      await liquidacion.generarSiHaceFalta();
      await exigirArmadoDesdeElFile('al abrirla por primera vez');
    });

    await paso(page, 'Agregar una marca al documento y guardarlo', async () => {
      await liquidacion.agregarAlFinal(marca);
      await liquidacion.guardar();
      await liquidacion.cerrar();
    });

    await paso(page, 'Volver a abrirla desde el file: muestra lo guardado, no lo vuelve a armar', async () => {
      await liquidacion.abrirDesdeElFile(pre.fileId);
      await liquidacion.generarSiHaceFalta();
      const texto = await liquidacion.texto();
      await adjuntarTexto('Documento al reabrirla', texto.slice(0, 3000));
      expect(texto, 'Guardada la liquidacion, al reabrirla tiene que mostrar lo que se guardo').toContain(marca);
    });

    await paso(page, 'Guardar e Imprimir: el PDF trae el documento guardado', async () => {
      // Se baja el PDF de la vista previa y se compara con el file (regla 11 de la skill). Vuelve a
      // guardar lo mismo que ya estaba guardado; el Regenerar que sigue lo borra.
      await liquidacion.dialogo.getByRole('button', { name: 'Guardar e Imprimir', exact: true }).click();
      const vista = page.getByRole('dialog').filter({ has: page.getByRole('button', { name: 'Descargar PDF', exact: true }) });
      await expect(vista, 'Guardar e Imprimir tiene que abrir la vista previa del documento').toBeVisible({ timeout: 60_000 });
      const pdf = await bajarPdfDeLaVistaPrevia(page, vista, 'PDF de la liquidacion');
      exigirEnDocumento(pdf, 'PDF de la liquidacion', {
        'el codigo del file': pre.fileCode,
        'el pasajero': pre.apellidoDelPax.toUpperCase(),
        'el servicio': SERVICIO_DE_REGRESION.nombre,
        'lo que se agrego al documento': marca,
      });
      exigirPatronEnDocumento(pdf, 'PDF de la liquidacion', `el total neto = venta del file ${pre.ventaDelFile.valor}`,
        new RegExp(`PRECIOTOTALNETO[A-Z]{3}${pre.ventaDelFile.valor}(?!\\d)`));
      await vista.getByRole('button', { name: /^(Cerrar|Close)$/ }).first().click();
      await expect(vista).toBeHidden();
    });

    await paso(page, 'Regenerar: el documento se vuelve a armar desde el file y pierde la marca', async () => {
      await liquidacion.regenerar();
      expect(await liquidacion.texto(), 'Regenerada, la liquidacion no puede conservar lo editado').not.toContain(marca);
      await exigirArmadoDesdeElFile('despues de regenerar');
    });

    await paso(page, 'Recorrer los idiomas del documento', async () => {
      // No se exige ninguna traduccion: ninguna historia la define. Solo que se siga armando desde el file.
      const idiomas = await liquidacion.idiomas();
      await adjuntarTexto('Idiomas que ofrece la liquidacion', idiomas.join('\n'));
      expect(idiomas.length, 'La liquidacion tiene que ofrecer mas de un idioma').toBeGreaterThan(1);
      for (const idioma of [...idiomas.slice(1), idiomas[0]]) {
        await liquidacion.elegirIdioma(idioma);
        const texto = await liquidacion.texto();
        await adjuntarTexto(`Documento en ${idioma}`, texto.slice(0, 3000));
        expect(texto, `En ${idioma} la liquidacion tiene que seguir trayendo el file`).toContain(pre.fileCode);
      }
    });

    // Los otros dos documentos que salen del file. Se bajan y se comparan con el file
    // (regla 11 de la skill): antes de esto ningun test los imprimia.
    const delFileEnPdf = {
      'el codigo del file': pre.fileCode,
      'el pasajero': pre.apellidoDelPax.toUpperCase(),
      'el servicio': SERVICIO_DE_REGRESION.nombre,
    };
    const ficha = page.getByRole('dialog').first();
    const vistaPrevia = page.getByRole('dialog').filter({ has: page.getByRole('button', { name: 'Descargar PDF', exact: true }) });

    await paso(page, 'Vouchers: el PDF trae el file, el pasajero y el servicio', async () => {
      await liquidacion.cerrar();
      await ficha.getByRole('button', { name: 'Vouchers', exact: true }).click();
      const vouchers = page.getByRole('dialog', { name: 'Impresión de Vouchers' });
      await expect(vouchers, 'Vouchers tiene que abrir la eleccion de servicios').toBeVisible({ timeout: 60_000 });
      await expect(vouchers.getByRole('checkbox').nth(1), 'Tiene que listar los servicios del file').toBeVisible({ timeout: 60_000 });
      // Vienen todos tildados: se imprime como viene.
      await vouchers.getByRole('button', { name: 'Imprimir', exact: true }).click();
      await expect(vistaPrevia, 'Imprimir tiene que abrir la vista previa de los vouchers').toBeVisible({ timeout: 120_000 });
      const pdf = await bajarPdfDeLaVistaPrevia(page, vistaPrevia, 'Voucher del file');
      exigirEnDocumento(pdf, 'Voucher del file', delFileEnPdf);
      await vistaPrevia.getByRole('button', { name: /^(Cerrar|Close)$/ }).first().click();
      await vouchers.getByRole('button', { name: /^(Cerrar|Close)$/ }).first().click();
      await expect(vouchers).toBeHidden();
    });

    await paso(page, 'Hoja de Guia: el PDF trae el file, el pasajero y el servicio', async () => {
      await ficha.getByRole('button', { name: /^Hoja de gu[ií]a$/i }).click();
      const hoja = page.getByRole('dialog', { name: 'Hoja de Guía' });
      await expect(hoja, 'Hoja de Guia tiene que abrir el documento').toBeVisible({ timeout: 60_000 });
      await expect(hoja.locator('[contenteditable="true"]').first(), 'La hoja de guia tiene que cargar').not.toHaveText('', { timeout: 60_000 });
      await hoja.getByRole('button', { name: 'Imprimir', exact: true }).click();
      await expect(vistaPrevia, 'Imprimir tiene que abrir la vista previa de la hoja de guia').toBeVisible({ timeout: 120_000 });
      const pdf = await bajarPdfDeLaVistaPrevia(page, vistaPrevia, 'Hoja de Guia');
      exigirEnDocumento(pdf, 'Hoja de Guia', delFileEnPdf);
      await vistaPrevia.getByRole('button', { name: /^(Cerrar|Close)$/ }).first().click();
      await hoja.getByRole('button', { name: /^(Cerrar|Close)$/ }).first().click();
    });

    expect(erroresJS, 'La app nueva no tiene que tirar errores de JavaScript durante el flujo').toEqual([]);
  });
});
