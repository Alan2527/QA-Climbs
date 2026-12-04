# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: climbs/webadmin/markups-mercado.spec.ts >> WebAdmin — markups de mercado y agencia >> Mercado: cambiar el markup de hoteles mueve solo los precios de hoteles
- Location: tests/climbs/webadmin/markups-mercado.spec.ts:102:7

# Error details

```
Error: Mercado 0.6: en Inglés la ficha tiene que cobrar por persona techo((costo + recargo) / cotizacion / 0.6) (US 4739)

expect(received).toBe(expected) // Object.is equality

Expected: 140
Received: 139
```

```
Error: Mercado 0.6: el carrito tiene que cobrar techo((costo + recargo) / cotizacion / 0.6) x 2 pasajeros (US 4739)

expect(received).toBe(expected) // Object.is equality

Expected: 280
Received: 278
```

# Page snapshot

```yaml
- generic [ref=f7e3]:
  - banner:
    - generic [ref=f7e4]:
      - generic [ref=f7e6]:
        - link "+54 11 5031-3060" [ref=f7e7] [cursor=pointer]:
          - /url: tel:+54 11 5031-3060
        - link "facundo@amv.travel" [ref=f7e10] [cursor=pointer]:
          - /url: mailto:facundo@amv.travel
        - link "Emergencia 24hs +54 9 11 3256 2827" [ref=f7e13] [cursor=pointer]:
          - /url: https://api.whatsapp.com/send/?phone=5491132562827&text=Hola%20AMV%20Travel&type=phone_number&app_absent=0
          - text: Emergencia 24hs+54 9 11 3256 2827
        - generic [ref=f7e18]: Entorno de test
      - generic [ref=f7e21]:
        - generic [ref=f7e22]:
          - navigation "Menú principal" [ref=f7e23]:
            - link "Inicio" [ref=f7e24] [cursor=pointer]:
              - /url: /site
            - link "Multidestino" [ref=f7e25] [cursor=pointer]:
              - /url: /site/tours?country=10&city=5000&tour=0&resident=false
            - link "Tarifario" [ref=f7e26] [cursor=pointer]:
              - /url: /site/tariff?country=10&city=5000&from=04-12-2026&to=04-06-2028&tab=tour&tourId=0
            - link "Cruceros" [ref=f7e27] [cursor=pointer]:
              - /url: /site/cruises
            - link "Series" [ref=f7e28] [cursor=pointer]:
              - /url: /site/series
            - link "Reservas" [ref=f7e29] [cursor=pointer]:
              - /url: /site/bookings
            - link "Cotizaciones" [ref=f7e30] [cursor=pointer]:
              - /url: /site/quotes
          - generic [ref=f7e31]:
            - link "Carrito" [ref=f7e32] [cursor=pointer]:
              - /url: /site/cart
            - button [ref=f7e36] [cursor=pointer]:
              - strong [ref=f7e37]: AUTO-QA
            - button [ref=f7e41] [cursor=pointer]:
              - strong [ref=f7e42]: ES
        - button "Novedades" [ref=f7e46] [cursor=pointer]
  - main [ref=f7e50]:
    - generic [ref=f7e53]:
      - generic [ref=f7e54]: TU OPERACIÓN, EN UN SOLO LUGAR
      - heading "Diseña, cotiza y reserva desde un solo lugar" [level=1] [ref=f7e57]
      - paragraph [ref=f7e58]: Paquetes, hoteles y servicios, con tarifas del día y disponibilidad en línea.
      - generic [ref=f7e59]:
        - tablist [ref=f7e61]:
          - tab "Multidestino" [ref=f7e62] [cursor=pointer]
          - tab "Hoteles" [ref=f7e65] [cursor=pointer]
          - tab "Servicios" [selected] [ref=f7e68] [cursor=pointer]
          - tab "Programas" [ref=f7e71] [cursor=pointer]
          - tab "Ofertas" [ref=f7e74] [cursor=pointer]
        - tabpanel "Servicios" [ref=f7e77]:
          - generic [ref=f7e78]:
            - generic [ref=f7e79]:
              - generic [ref=f7e80]: País
              - combobox "País" [ref=f7e84] [cursor=pointer]: Argentina
            - generic [ref=f7e85]:
              - generic [ref=f7e86]: Ciudad
              - combobox "Ciudad" [ref=f7e90] [cursor=pointer]: Buenos Aires
            - generic [ref=f7e91]:
              - generic [ref=f7e92]: Check-in
              - generic [ref=f7e95]:
                - textbox "Check-in" [ref=f7e96]:
                  - /placeholder: dd/mm/aaaa
                  - text: 13/01/2031
                - button "Abrir calendario" [ref=f7e97] [cursor=pointer]
            - generic [ref=f7e100]:
              - generic [ref=f7e101]: Tipo
              - combobox "Tipo" [ref=f7e105] [cursor=pointer]: Cena show
            - button "Buscar" [ref=f7e106] [cursor=pointer]
    - generic [ref=f7e107]:
      - generic [ref=f7e108]:
        - generic [ref=f7e109]: Destacados
        - heading "Hotsale" [level=2] [ref=f7e110]
        - paragraph [ref=f7e111]: Promos imperdibles 80% off
      - generic [ref=f7e112]:
        - link "EXCURSIÓN City Tour City Tour Mendoza MEDIO DÍA Desde USD30 por persona" [ref=f7e113] [cursor=pointer]:
          - /url: /site/tariff?country=10&city=5005&from=04-12-2026&to=04-06-2028&tab=excursion&service=1239
          - generic [ref=f7e114]:
            - generic [ref=f7e115]: EXCURSIÓN
            - img "City Tour" [ref=f7e118]
          - generic [ref=f7e119]:
            - heading "City Tour" [level=3] [ref=f7e120]
            - paragraph [ref=f7e121]: Mendoza
            - generic [ref=f7e124]: MEDIO DÍA
            - generic [ref=f7e127]:
              - generic [ref=f7e128]: Desde
              - generic [ref=f7e129]: USD30
              - generic [ref=f7e130]: por persona
        - link "HOTEL Sheraton Buenos Aires Buenos Aires 5* Desde A requerir USD414 por noche, 2 adultos" [ref=f7e134] [cursor=pointer]:
          - /url: /site/hotels/5008/landing
          - generic [ref=f7e135]: HOTEL
          - generic [ref=f7e143]:
            - heading "Sheraton Buenos Aires" [level=3] [ref=f7e144]
            - paragraph [ref=f7e145]: Buenos Aires
            - generic [ref=f7e148]: 5*
            - generic [ref=f7e151]:
              - generic [ref=f7e152]:
                - text: Desde
                - emphasis [ref=f7e153]: A requerir
              - generic [ref=f7e154]: USD414
              - generic [ref=f7e155]: por noche, 2 adultos
        - link "TRASLADO Aeropuerto / Hotel Cusco Desde USD6 por persona" [ref=f7e159] [cursor=pointer]:
          - /url: /site/tariff?country=165&city=5115&from=04-12-2026&to=04-06-2028&tab=transfer&service=2419
          - generic [ref=f7e160]: TRASLADO
          - generic [ref=f7e168]:
            - heading "Aeropuerto / Hotel" [level=3] [ref=f7e169]
            - paragraph [ref=f7e170]: Cusco
            - generic [ref=f7e174]:
              - generic [ref=f7e175]: Desde
              - generic [ref=f7e176]: USD6
              - generic [ref=f7e177]: por persona
    - generic [ref=f7e181]:
      - generic [ref=f7e182]:
        - generic [ref=f7e183]: Destinos
        - heading "Dónde estamos operando" [level=2] [ref=f7e184]
        - paragraph [ref=f7e185]: Elegí un país y abrí su tarifario completo.
      - generic [ref=f7e186]:
        - link [ref=f7e187] [cursor=pointer]:
          - /url: /site/tariff?country=10&city=0&from=04-12-2026&to=04-06-2028&tab=tour&tourId=0
          - img "Argentina" [ref=f7e188]
          - generic [ref=f7e189]:
            - heading "Argentina" [level=3] [ref=f7e190]
            - generic [ref=f7e191]: 34 destinos
        - link [ref=f7e194] [cursor=pointer]:
          - /url: /site/tariff?country=165&city=0&from=04-12-2026&to=04-06-2028&tab=tour&tourId=0
          - img "Perú" [ref=f7e195]
          - generic [ref=f7e196]:
            - heading "Perú" [level=3] [ref=f7e197]
            - generic [ref=f7e198]: 17 destinos
        - link [ref=f7e201] [cursor=pointer]:
          - /url: /site/tariff?country=43&city=0&from=04-12-2026&to=04-06-2028&tab=tour&tourId=0
          - img "Chile" [ref=f7e202]
          - generic [ref=f7e203]:
            - heading "Chile" [level=3] [ref=f7e204]
            - generic [ref=f7e205]: 13 destinos
        - link [ref=f7e208] [cursor=pointer]:
          - /url: /site/tariff?country=30&city=0&from=04-12-2026&to=04-06-2028&tab=tour&tourId=0
          - img "Brasil" [ref=f7e209]
          - generic [ref=f7e210]:
            - heading "Brasil" [level=3] [ref=f7e211]
            - generic [ref=f7e212]: 7 destinos
        - link [ref=f7e215] [cursor=pointer]:
          - /url: /site/tariff?country=26&city=0&from=04-12-2026&to=04-06-2028&tab=tour&tourId=0
          - img "Bolivia" [ref=f7e216]
          - generic [ref=f7e217]:
            - heading "Bolivia" [level=3] [ref=f7e218]
            - generic [ref=f7e219]: 5 destinos
        - link [ref=f7e222] [cursor=pointer]:
          - /url: /site/tariff?country=224&city=0&from=04-12-2026&to=04-06-2028&tab=tour&tourId=0
          - img "Uruguay" [ref=f7e223]
          - generic [ref=f7e224]:
            - heading "Uruguay" [level=3] [ref=f7e225]
            - generic [ref=f7e226]: 3 destinos
        - link [ref=f7e229] [cursor=pointer]:
          - /url: /site/tariff?country=164&city=0&from=04-12-2026&to=04-06-2028&tab=tour&tourId=0
          - img "Paraguay" [ref=f7e230]
          - generic [ref=f7e231]:
            - heading "Paraguay" [level=3] [ref=f7e232]
            - generic [ref=f7e233]: 2 destinos
        - link "Buscar en todo el tarifario Paquetes, hoteles, excursiones, traslados y cruceros en una sola pantalla." [ref=f7e236] [cursor=pointer]:
          - /url: /site/tariff?country=10&city=5000&from=04-12-2026&to=04-06-2028&tab=tour&tourId=0
          - generic [ref=f7e240]:
            - strong [ref=f7e241]: Buscar en todo el tarifario
            - generic [ref=f7e242]: Paquetes, hoteles, excursiones, traslados y cruceros en una sola pantalla.
  - contentinfo [ref=f7e246]:
    - generic [ref=f7e247]:
      - generic [ref=f7e248]: AUTO-QA NO TOCAR - Markups B
      - generic [ref=f7e249]:
        - generic [ref=f7e250]: Avenida Córdoba 673 1°B
        - link "54 11 50313060" [ref=f7e253] [cursor=pointer]:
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
      |                                                                                                                                                  ^ Error: Mercado 0.6: el carrito tiene que cobrar techo((costo + recargo) / cotizacion / 0.6) x 2 pasajeros (US 4739)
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