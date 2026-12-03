import { test, expect } from '@playwright/test';
import { InicioPage } from '../../pages/inicio.page';
import { LiquidacionPage } from '../../pages/liquidacion.page';
import {
  paso, adjuntarTexto, reiniciarNumeracionDePasos, conResaltado,
} from '../../utils/pasos';
import { SALTO, reservarServicioYGenerarFile } from './cobranzas-comun';
import { leerPdfDelModalDelBO, cerrarModalDelBO, exigirEnDocumento, exigirPatronEnDocumento } from '../../utils/documentos';

/**
 * BLOQUE C — Liquidacion del file.
 *
 * No viene de una historia: es parte de lo que el PM no pidio y conviene sumar,
 * para cerrar el recorrido de un file. Lo que se exige sale del propio file que
 * arma la precondicion, no de ningun texto inventado.
 *
 * La regla que vale la pena probar es que **una vez guardada, la liquidacion deja
 * de armarse desde el file** y muestra lo guardado, hasta que alguien la regenera
 * (`Tmpl/FileLiq.aspx.cs:88`).
 *
 * Se entra siempre por el boton "Liquidacion" del file, nunca por URL: ver el
 * comentario de `LiquidacionPage`.
 *
 * No deja rastro: el ultimo Regenerar borra lo guardado, y cambiar el idioma no
 * guarda nada.
 */
test.describe('Cobranzas — liquidacion', () => {

  test.beforeEach(async ({ page }) => {
    reiniciarNumeracionDePasos();
    await new InicioPage(page).abrir();
  });

  test('Liquidacion: se arma desde el file, guarda lo editado y se regenera', async ({ page }) => {
    test.setTimeout(900_000);

    const sello = new Date().toISOString().slice(0, 19).replace(/[-:T]/g, '');
    const marca = `AUTO-QA MARCA ${sello}`;

    // En English (US 4739): el file trae el servicio y su Adicional Idioma, y lo que se exige es la venta de los dos.
    const pre = await reservarServicioYGenerarFile(page, sello, { conIdioma: true });

    /** Lo que el documento tiene que traer del file recien generado. */
    const delFile = [
      pre.fileCode,
      pre.apellidoDelPax.toUpperCase(),
      pre.servicio,
      'PRECIO TOTAL NETO',
    ];

    const exigirArmadoDesdeElFile = async (liq: LiquidacionPage, momento: string) => {
      const texto = await liq.texto();
      await adjuntarTexto(`Documento ${momento}`, texto.slice(0, 3000));
      await conResaltado(liq.pagina, liq.pagina.locator(liq.documento), `Documento ${momento}`, () => {
        for (const dato of delFile) {
          expect(texto.toUpperCase(), `${momento}, la liquidacion tiene que traer "${dato}" del file`)
            .toContain(dato.toUpperCase());
        }
        expect(texto, `${momento}, el total neto tiene que ser la venta del file (servicio + Adicional Idioma)`)
          .toMatch(new RegExp(`PRECIO TOTAL NETO\\s+[A-Z]{3}\\s*${pre.ventaDelFile.valor}(?![\\d])`));
      });
    };

    let liquidacion!: LiquidacionPage;

    await paso(page, 'Abrir la liquidacion con el boton del file', async () => {
      liquidacion = await LiquidacionPage.abrirDesdeElFile(page);
      await exigirArmadoDesdeElFile(liquidacion, 'al abrirla por primera vez');
    });

    await paso(page, 'Agregar una marca al documento y guardarlo', async () => {
      const editor = liquidacion.pagina.locator(liquidacion.documento);
      await editor.click();
      await liquidacion.pagina.keyboard.press('Control+End');
      await liquidacion.pagina.keyboard.type(` ${marca}`);
      await liquidacion.guardar();
      await liquidacion.pagina.close();
    });

    await paso(page, 'Volver a abrirla desde el file: muestra lo guardado, no lo vuelve a armar', async () => {
      liquidacion = await LiquidacionPage.abrirDesdeElFile(page);
      const texto = await liquidacion.texto();
      await adjuntarTexto('Documento al reabrirla', texto.slice(0, 3000));
      await conResaltado(liquidacion.pagina, liquidacion.pagina.locator(liquidacion.documento), 'Marca guardada', () => {
        expect(texto, 'Guardada la liquidacion, al reabrirla tiene que mostrar lo que se guardo')
          .toContain(marca);
      });
    });

    await paso(page, 'Guardar e Imprimir: el PDF trae el documento guardado', async () => {
      // Se abre el PDF que muestra el visor y se compara con el file (regla 11 de la skill). Vuelve
      // a guardar lo mismo que ya estaba guardado; el Regenerar que sigue lo borra.
      await liquidacion.pagina.locator(liquidacion.btnGuardarEImprimir).click();
      const pdf = await leerPdfDelModalDelBO(liquidacion.pagina, 'PDF de la liquidacion');
      exigirEnDocumento(pdf, 'PDF de la liquidacion', {
        'el codigo del file': pre.fileCode,
        'el pasajero': pre.apellidoDelPax.toUpperCase(),
        'el servicio': pre.servicio,
        'lo que se agrego al documento': marca,
      });
      exigirPatronEnDocumento(pdf, 'PDF de la liquidacion', `el total neto = venta del file ${pre.ventaDelFile.valor}`,
        new RegExp(`PRECIOTOTALNETO[A-Z]{3}${pre.ventaDelFile.valor}(?!\\d)`));
      await cerrarModalDelBO(liquidacion.pagina);
    });

    await paso(page, 'Regenerar: el documento se vuelve a armar desde el file y pierde la marca', async () => {
      await liquidacion.regenerar();
      const texto = await liquidacion.texto();
      await conResaltado(liquidacion.pagina, liquidacion.pagina.locator(liquidacion.documento), 'Sin la marca', () => {
        expect(texto, 'Regenerada, la liquidacion no puede conservar lo editado').not.toContain(marca);
      });
      await exigirArmadoDesdeElFile(liquidacion, 'despues de regenerar');
    });

    await paso(page, 'Recorrer los idiomas del documento', async () => {
      // Se adjunta el documento de cada idioma y se exige que se siga armando
      // desde el file. No se exige ninguna traduccion: ninguna historia la define.
      const idiomas = await liquidacion.idiomas();
      await adjuntarTexto('Idiomas que ofrece la liquidacion', idiomas.join(SALTO));
      expect(idiomas.length, 'La liquidacion tiene que ofrecer mas de un idioma').toBeGreaterThan(1);

      for (const idioma of [...idiomas.slice(1), idiomas[0]]) {
        await liquidacion.elegirIdioma(idioma);
        const texto = await liquidacion.texto();
        await adjuntarTexto(`Documento en ${idioma}`, texto.slice(0, 3000));
        expect(texto, `En ${idioma} la liquidacion tiene que seguir trayendo el file`).toContain(pre.fileCode);
      }
    });

    // Los otros dos documentos que salen del file. Se abren y se comparan con el file
    // (regla 11 de la skill): antes de esto ningun test los imprimia.
    await paso(page, 'Vouchers: el PDF trae el file, el pasajero y el servicio', async () => {
      await liquidacion.pagina.close();
      await page.locator('#btnVoucher').click();
      const modal = page.locator('#modalVoucher');
      await expect(modal, 'Vouchers tiene que abrir la eleccion de servicios').toBeVisible({ timeout: 60_000 });
      // Vienen todos tildados: se imprime como viene.
      await modal.getByRole('link', { name: 'Imprimir', exact: true }).or(modal.locator("a[onclick*='createServicePDF']")).first().click();
      const pdf = await leerPdfDelModalDelBO(page, 'Voucher del file');
      exigirEnDocumento(pdf, 'Voucher del file', {
        'el codigo del file': pre.fileCode,
        'el pasajero': pre.apellidoDelPax.toUpperCase(),
        'el servicio': pre.servicio,
      });
      await cerrarModalDelBO(page);
    });

    await paso(page, 'Hoja de Guia: el PDF trae el file, el pasajero y el servicio', async () => {
      const [hoja] = await Promise.all([
        page.context().waitForEvent('page', { timeout: 60_000 }),
        page.locator("a[href*='booking/files/roadmap/']").first().click(),
      ]);
      await hoja.waitForLoadState('domcontentloaded');
      await hoja.locator('#btnPrintRoadmap').click();
      const pdf = await leerPdfDelModalDelBO(hoja, 'Hoja de Guia');
      exigirEnDocumento(pdf, 'Hoja de Guia', {
        'el codigo del file': pre.fileCode,
        'el pasajero': pre.apellidoDelPax.toUpperCase(),
        'el servicio': pre.servicio,
      });
      await hoja.close();
    });
  });

});
