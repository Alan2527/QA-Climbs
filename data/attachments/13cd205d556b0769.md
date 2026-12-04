# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: climbs/webadmin/markups-mercado.spec.ts >> WebAdmin — markups de mercado y agencia >> Agencia: el markup propio de servicios gana sobre el del mercado y al vaciarlo vuelve al mercado
- Location: tests/climbs/webadmin/markups-mercado.spec.ts:142:7

# Error details

```
Error: Markup propio 0.4: en Inglés la ficha tiene que cobrar por persona techo((costo + recargo) / cotizacion / 0.4) (US 4739)

expect(received).toBe(expected) // Object.is equality

Expected: 210
Received: 208
```

```
Error: Markup propio 0.4: el carrito tiene que cobrar techo((costo + recargo) / cotizacion / 0.4) x 2 pasajeros (US 4739)

expect(received).toBe(expected) // Object.is equality

Expected: 420
Received: 416
```

# Page snapshot

```yaml
- generic [ref=f8e3]:
  - banner [ref=f8e4]:
    - generic [ref=f8e5]:
      - generic [ref=f8e7]:
        - link "+54 11 5031-3060" [ref=f8e8] [cursor=pointer]:
          - /url: tel:+54 11 5031-3060
        - link "facundo@amv.travel" [ref=f8e11] [cursor=pointer]:
          - /url: mailto:facundo@amv.travel
        - link "Emergencia 24hs +54 9 11 3256 2827" [ref=f8e14] [cursor=pointer]:
          - /url: https://api.whatsapp.com/send/?phone=5491132562827&text=Hola%20AMV%20Travel&type=phone_number&app_absent=0
          - text: Emergencia 24hs+54 9 11 3256 2827
        - generic [ref=f8e19]: Entorno de test
      - generic [ref=f8e22]:
        - generic [ref=f8e23]:
          - navigation "Menú principal" [ref=f8e24]:
            - link "Inicio" [ref=f8e25] [cursor=pointer]:
              - /url: /site
            - link "Multidestino" [ref=f8e26] [cursor=pointer]:
              - /url: /site/tours?country=10&city=5000&tour=0&resident=false
            - link "Tarifario" [ref=f8e27] [cursor=pointer]:
              - /url: /site/tariff?country=10&city=5000&from=04-12-2026&to=04-06-2028&tab=tour&tourId=0
            - link "Cruceros" [ref=f8e28] [cursor=pointer]:
              - /url: /site/cruises
            - link "Series" [ref=f8e29] [cursor=pointer]:
              - /url: /site/series
            - link "Reservas" [ref=f8e30] [cursor=pointer]:
              - /url: /site/bookings
            - link "Cotizaciones" [ref=f8e31] [cursor=pointer]:
              - /url: /site/quotes
          - generic [ref=f8e32]:
            - link "Carrito" [ref=f8e33] [cursor=pointer]:
              - /url: /site/cart
            - button [ref=f8e37] [cursor=pointer]:
              - strong [ref=f8e38]: AUTO-QA
            - button [ref=f8e42] [cursor=pointer]:
              - strong [ref=f8e43]: ES
        - button "Novedades" [ref=f8e47] [cursor=pointer]
  - main [ref=f8e51]:
    - generic [ref=f8e57]:
      - generic [ref=f8e58]: Tarifarios
      - heading "Todas las tarifas, en un solo lugar" [level=1] [ref=f8e61]
      - paragraph [ref=f8e62]: Elija país y destino, recorra cada sección y cotice en un clic.
    - generic [ref=f8e63]:
      - generic [ref=f8e64]:
        - tablist [ref=f8e66]:
          - tab "Paquetes" [ref=f8e67] [cursor=pointer]
          - tab "Programas" [ref=f8e68] [cursor=pointer]
          - tab "Excursiones" [selected] [ref=f8e69] [cursor=pointer]:
            - generic [ref=f8e70]: 
            - text: Excursiones
          - tab "Traslados" [ref=f8e71] [cursor=pointer]:
            - generic [ref=f8e72]: 
            - text: Traslados
          - tab "Cena show" [ref=f8e73] [cursor=pointer]:
            - generic [ref=f8e74]: 
            - text: Cena show
          - tab "Cruceros" [ref=f8e75] [cursor=pointer]
          - tab "Ofertas" [ref=f8e76] [cursor=pointer]
          - tab "Hoteles" [ref=f8e77] [cursor=pointer]
        - generic [ref=f8e78]:
          - generic [ref=f8e79]:
            - generic [ref=f8e80]: País
            - combobox "País" [ref=f8e84] [cursor=pointer]: Argentina
          - generic [ref=f8e85]:
            - generic [ref=f8e86]: Destino
            - combobox "Destino" [ref=f8e90] [cursor=pointer]: Buenos Aires
          - button "Buscar" [ref=f8e91] [cursor=pointer]
      - generic [ref=f8e92]:
        - paragraph [ref=f8e94]:
          - strong [ref=f8e95]: 1 excursión
          - text: en Buenos Aires
        - complementary [ref=f8e96]:
          - generic [ref=f8e97]: Filtrar resultados
          - generic [ref=f8e100]:
            - generic [ref=f8e101]: Tipo
            - combobox "Tipo" [ref=f8e103] [cursor=pointer]: Excursiones
          - generic [ref=f8e104]:
            - generic [ref=f8e105]:
              - generic:
                - text: AUTO-QA NO TOCAR - Tigre y Delta
                - generic: AUTO-QA Gastronomía
                - generic: AUTO-QA Nocturno
              - combobox "Buscar excursiones por nombre" [ref=f8e106]
              - button "Limpiar" [ref=f8e107] [cursor=pointer]
            - generic [ref=f8e110]:
              - button "AUTO-QA Gastronomía" [ref=f8e111] [cursor=pointer]
              - button "AUTO-QA Nocturno" [ref=f8e112] [cursor=pointer]
              - button "QA4735 Gastronomía" [ref=f8e113] [cursor=pointer]
              - button "QA4735 Nieve" [ref=f8e114] [cursor=pointer]
              - button "Tag Test2" [ref=f8e115] [cursor=pointer]
        - article [ref=f8e117]:
          - generic [ref=f8e118]:
            - generic [ref=f8e120]:
              - generic [ref=f8e121]: 
              - generic [ref=f8e124]: 
              - generic [ref=f8e127]: 
            - generic [ref=f8e130]:
              - button "Foto 1" [ref=f8e131] [cursor=pointer]
              - button "Foto 2" [ref=f8e132] [cursor=pointer]
              - button "Foto 3" [ref=f8e133] [cursor=pointer]
          - generic [ref=f8e134]:
            - heading "AUTO-QA NO TOCAR - Tigre y Delta Medio día" [level=2] [ref=f8e135]:
              - text: AUTO-QA NO TOCAR - Tigre y Delta
              - generic [ref=f8e136]: Medio día
            - generic [ref=f8e137]: "SALIDAS: Diarias HORARIO: 8.45/ 9 a 14hs aproximadamente DURACIÓN: 5hs OPERATIVIDAD: Todo el año. Excepto el 1 de Mayo, el 25 de diciembre y el 01 de enero MENORES: Consultar…"
            - generic [ref=f8e139]:
              - generic [ref=f8e140]: AUTO-QA Gastronomía
              - generic [ref=f8e141]: AUTO-QA Nocturno
            - generic [ref=f8e142]:
              - generic [ref=f8e143]: Sujeto a modificaciones según condiciones del río
              - generic [ref=f8e147]: Traer ropa cómoda y calzado antideslizante
            - generic [ref=f8e151]:
              - generic [ref=f8e152]: 02:00
              - generic [ref=f8e155]: ES, EN, PT
              - generic [ref=f8e161]:
                - text: Todos los dias
                - generic [ref=f8e162]: Ene–May, Ago–Dic
              - generic [ref=f8e163]:
                - 'generic "Incluye: Bebidas" [ref=f8e164]': 
                - 'generic "No incluye: Almuerzo" [ref=f8e166]': 
            - generic [ref=f8e169]:
              - button "Ver Detalle" [ref=f8e170] [cursor=pointer]
              - button "Ver Tarifario" [active] [ref=f8e173] [cursor=pointer]
    - button "Volver arriba"
  - contentinfo [ref=f8e176]:
    - generic [ref=f8e177]:
      - generic [ref=f8e178]: AUTO-QA NO TOCAR - Markups B
      - generic [ref=f8e179]:
        - generic [ref=f8e180]: Avenida Córdoba 673 1°B
        - link "54 11 50313060" [ref=f8e183] [cursor=pointer]:
          - /url: tel:54 11 50313060
```

# Test source

```ts
  1   | import { Page, expect } from '@playwright/test';
  2   | import { InicioPage } from '../pages/inicio.page';
  3   | import { ServicioPage } from '../pages/servicio.page';
  4   | import { CarritoPage } from '../pages/carrito.page';
  5   | import { PortalNuevoPage } from '../pages/climbs/portal.page';
  6   | import { TarifaDeServicio } from '../pages/climbs/servicio.page';
  7   | import { adjuntarTexto, conResaltado, esperarFinDeCarga, importeANumero } from './pasos';
  8   | import { precioConIdioma, tarifaVigente, mismoIdioma } from './markups';
  9   | 
  10  | /**
  11  |  * Recargo por idioma con el markup que corresponda (agencia, mercado, sucursal), de la ficha al
  12  |  * carrito, en el portal viejo y en el nuevo.
  13  |  *
  14  |  * US 4739: "el valor final tiene que calcularse aplicando el markup de la agencia sobre costo +
  15  |  * recargo en conjunto, nunca sobre el costo solo". Precio por persona de la ficha =
  16  |  * techo((costo + recargo) / cotizacion / divisor), y el carrito cobra eso por los pasajeros.
  17  |  * Las comparaciones son soft: el test sigue y restaura lo que haya tocado. Al final vacia el carrito.
  18  |  */
  19  | export type ServicioConRecargo = {
  20  |   pais: string; ciudad: string; termino: string; nombre: string; modalidad: string; fecha: Date;
  21  |   /** Tipo del buscador: etiqueta (portal nuevo) y, en el viejo, el value del combo (la etiqueta sale de un recurso traducible). */
  22  |   tipo: string; tipoValor: string;
  23  |   /** Las tarifas del servicio leidas en el BackOffice nuevo (costosDelServicio). */
  24  |   tarifas: TarifaDeServicio[];
  25  |   /** Cotizacion de cada moneda contra el dolar (por defecto la del pais: ARS 1000). */
  26  |   cotizaciones?: Record<string, number>;
  27  | };
  28  | 
  29  | const IDIOMA_CON_RECARGO = /^(English|Ingl[eé]s)$/i;
  30  | const SALTO = String.fromCharCode(10);
  31  | 
  32  | const valor = (texto: string, que: string): number => {
  33  |   const v = importeANumero(texto.replace(/[A-Z]{3}/, '').trim());
  34  |   expect(v, `${que}: no se pudo leer un importe de "${texto}"`).not.toBeNull();
  35  |   return v as number;
  36  | };
  37  | 
  38  | function esperadoPorPersona(s: ServicioConRecargo, idioma: string, divisor: number, pax: number) {
  39  |   const tarifa = tarifaVigente(s.tarifas, s.modalidad, s.fecha, pax);
  40  |   expect(tarifa, `${s.nombre} tiene que tener una tarifa ${s.modalidad} vigente el ${s.fecha.toLocaleDateString('es-AR')}`).toBeDefined();
  41  |   const recargo = tarifa!.recargos.find((r) => mismoIdioma(r.idioma, idioma));
  42  |   expect(recargo, `La tarifa ${s.modalidad} de ${s.nombre} tiene que tener recargo para ${idioma}`).toBeDefined();
  43  |   return { tarifa: tarifa!, recargo: recargo!, esperado: precioConIdioma(tarifa!, idioma, divisor, pax, s.cotizaciones)!, cotizaciones: s.cotizaciones };
  44  | }
  45  | 
  46  | async function exigir(page: Page, fila: ReturnType<Page['locator']>, titulo: string, idioma: string, divisor: number, pax: number,
  47  |   datos: ReturnType<typeof esperadoPorPersona>, precioFicha: number, totalFicha: string, lineaTxt: string): Promise<number> {
  48  |   const linea = valor(lineaTxt, 'Linea del carrito');
  49  |   await adjuntarTexto(`${titulo}: ficha y carrito en ${idioma}`, [
  50  |     `Tarifa del BackOffice: ${datos.tarifa.vigencia} | ${datos.tarifa.modalidad} | ${datos.tarifa.moneda} ${datos.tarifa.costo} | recargo ${JSON.stringify(datos.recargo)}`,
  51  |     `Markup: ${divisor}${datos.cotizaciones ? ` | cotizaciones ${JSON.stringify(datos.cotizaciones)}` : ''}`,
  52  |     `Esperado por persona: techo((costo + recargo) / cotizacion / ${divisor}) = ${datos.esperado}`,
  53  |     `Ficha: por persona ${precioFicha}, total ${totalFicha} (${pax} pax)`,
  54  |     `Carrito: ${lineaTxt}`,
  55  |   ].join(SALTO));
  56  |   await conResaltado(page, fila, `${titulo}: linea del carrito en ${idioma}`, () => {
  57  |     expect.soft(precioFicha, `${titulo}: en ${idioma} la ficha tiene que cobrar por persona techo((costo + recargo) / cotizacion / ${divisor}) (US 4739)`).toBe(datos.esperado);
> 58  |     expect.soft(linea, `${titulo}: el carrito tiene que cobrar techo((costo + recargo) / cotizacion / ${divisor}) x ${pax} pasajeros (US 4739)`).toBe(datos.esperado * pax);
      |                                                                                                                                                  ^ Error: Markup propio 0.4: el carrito tiene que cobrar techo((costo + recargo) / cotizacion / 0.4) x 2 pasajeros (US 4739)
  59  |   });
  60  |   return linea;
  61  | }
  62  | 
  63  | /** Portal viejo (ServiceDetail.aspx y ShoppingCartPage.aspx). */
  64  | /** conservarCarrito: no vacia el carrito ni antes ni despues (para sumar el item a un carrito ya armado). */
  65  | export async function recargoEnFichaYCarritoViejo(page: Page, s: ServicioConRecargo, divisor: number, titulo: string, conservarCarrito = false): Promise<number> {
  66  |   const inicio = new InicioPage(page);
  67  |   const servicio = new ServicioPage(page);
  68  |   const carrito = new CarritoPage(page);
  69  |   const bloque = () => servicio.bloquesDeTarifa()
  70  |     .filter({ has: page.locator('.sd-rate__name', { hasText: new RegExp(`^\\s*${s.modalidad}\\s*$`, 'i') }) }).first();
  71  |   try {
  72  |     await inicio.abrir();
  73  |     if (!conservarCarrito) await carrito.vaciar();
  74  |     await inicio.abrir();
  75  |     const panel = await inicio.abrirSolapa('servicios');
  76  |     await page.locator(servicio.comboPais).selectOption({ label: s.pais });
  77  |     await esperarFinDeCarga(page);
  78  |     await page.locator(servicio.comboCiudad).selectOption({ label: s.ciudad });
  79  |     await page.locator(servicio.comboTipo).selectOption({ value: s.tipoValor });
  80  |     await servicio.elegirFecha(servicio.campoFecha, servicio.hiddenFecha, s.fecha);
  81  |     await panel.locator(servicio.btnBuscar).first().click();
  82  |     await page.waitForURL(/serviceall/i, { timeout: 90_000 });
  83  |     await esperarFinDeCarga(page);
  84  |     // Con el nombre exacto: las copias AUTO-QA de Tigre y Delta heredaron su nombre y el termino solo elige la primera.
  85  |     await servicio.buscarPorNombre(s.termino, s.nombre).catch(() => servicio.buscarPorNombre(s.termino));
  86  |     await servicio.abrirFicha(s.nombre.slice(0, 24));
  87  | 
  88  |     const opciones = await page.locator('#sdLangSelect option').evaluateAll(
  89  |       (os) => os.map((o) => ({ valor: (o as HTMLOptionElement).value, texto: (o.textContent ?? '').trim() })));
  90  |     await adjuntarTexto(`${titulo}: idiomas de la ficha`, opciones.map((o) => `${o.valor}=${o.texto}`).join(' | '));
  91  |     const ingles = opciones.find((o) => IDIOMA_CON_RECARGO.test(o.texto));
  92  |     expect(ingles, `La ficha tiene que ofrecer el idioma English. Ofrece: ${opciones.map((o) => o.texto).join(', ')}`).toBeDefined();
  93  |     await page.locator('#sdLangSelect').selectOption(ingles!.valor);
  94  |     await esperarFinDeCarga(page);
  95  | 
  96  |     const minimo = Number((await bloque().innerText()).match(/M[ií]nimo\s+(\d+)/i)?.[1] ?? 1);
  97  |     const pax = Math.max(2, minimo);
  98  |     await bloque().locator(servicio.comboPax).selectOption(String(pax));
  99  |     await esperarFinDeCarga(page);
  100 |     const totalFicha = await servicio.esperarTotal();
  101 |     const precioFicha = valor(await bloque().locator('.sd-rate__price-val').first().innerText(), 'Precio por persona de la ficha');
  102 |     const datos = esperadoPorPersona(s, ingles!.texto, divisor, pax);
  103 | 
  104 |     await servicio.agregarAlCarrito();
  105 |     await carrito.irAlCarrito();
  106 |     const fila = page.locator(carrito.filas).filter({ hasText: s.termino });
  107 |     await expect(fila, `El carrito tiene que traer ${s.nombre}`).toHaveCount(1);
  108 |     const lineaTxt = (await fila.locator('.ct-row__total').innerText()).trim();
  109 |     return await exigir(page, fila, titulo, ingles!.texto, divisor, pax, datos, precioFicha, totalFicha, lineaTxt);
  110 |   } finally {
  111 |     if (!conservarCarrito) {
  112 |       await inicio.abrir().catch(() => {});
  113 |       await carrito.vaciar().catch(() => {});
  114 |     }
  115 |   }
  116 | }
  117 | 
  118 | /** Portal nuevo (ClimbsApp, /site/services). */
  119 | export async function recargoEnFichaYCarritoNuevo(page: Page, s: ServicioConRecargo, divisor: number, titulo: string, conservarCarrito = false): Promise<number> {
  120 |   const web = new PortalNuevoPage(page);
  121 |   try {
  122 |     if (!conservarCarrito) await web.vaciarCarrito();
  123 |     const enBuenosAires = s.pais === 'Argentina' && s.ciudad === 'Buenos Aires';
  124 |     await web.buscarServicios(s.fecha, s.tipo, enBuenosAires ? undefined : { pais: s.pais, ciudad: s.ciudad });
  125 |     await web.elegirServicio(s.termino, s.nombre);
  126 |     const idioma = web.idiomaDeLaModalidad(s.modalidad);
  127 |     await expect(idioma, 'La ficha tiene que mostrar el selector "Idioma del servicio"').toBeVisible();
  128 |     const opciones = (await idioma.locator('option').allInnerTexts()).map((t) => t.trim());
  129 |     await adjuntarTexto(`${titulo}: idiomas de la ficha`, opciones.join(' | '));
  130 |     const ingles = opciones.find((o) => IDIOMA_CON_RECARGO.test(o));
  131 |     expect(ingles, `La ficha tiene que ofrecer el idioma English. Ofrece: ${opciones.join(', ')}`).toBeDefined();
  132 |     await idioma.selectOption({ label: ingles! });
  133 | 
  134 |     const pax = Math.max(2, await web.minimoDePasajeros(s.modalidad));
  135 |     await web.elegirPasajeros(s.modalidad, pax);
  136 |     // La ficha recalcula por API: se lee el total cuando deja de cambiar.
  137 |     let previo = '';
  138 |     let totalFicha = await web.totalDeLaFicha();
  139 |     for (let i = 0; i < 10 && totalFicha !== previo; i++) {
  140 |       await page.waitForTimeout(1_000);
  141 |       previo = totalFicha;
  142 |       totalFicha = await web.totalDeLaFicha();
  143 |     }
  144 |     const precioFicha = valor(await web.precioDeLaModalidad(s.modalidad), 'Precio por persona de la ficha');
  145 |     const datos = esperadoPorPersona(s, ingles!, divisor, pax);
  146 | 
  147 |     await page.getByRole('button', { name: 'Agregar al carrito' }).click();
  148 |     await expect(page.getByRole('status').filter({ hasText: /Se agregó \d+ ítem al carrito/ }).last(), 'Agregar al carrito tiene que confirmar').toBeVisible();
  149 |     await web.irAlCarrito();
  150 |     const item = page.locator('main article').filter({ hasText: s.termino });
  151 |     await expect(item, `El carrito tiene que traer ${s.nombre}`).toHaveCount(1);
  152 |     const lineaTxt = (await item.innerText()).replace(/\s+/g, ' ').match(/[A-Z]{3}\s*[\d.,]+/g)?.at(-1) ?? '';
  153 |     return await exigir(page, item, titulo, ingles!, divisor, pax, datos, precioFicha, totalFicha, lineaTxt);
  154 |   } finally {
  155 |     if (!conservarCarrito) await web.vaciarCarrito().catch(() => {});
  156 |   }
  157 | }
  158 | 
```