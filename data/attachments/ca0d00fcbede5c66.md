# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: webadmin/markups-mercado.spec.ts >> WebAdmin — markups de mercado y agencia >> Mercado: cambiar el markup de hoteles mueve solo los precios de hoteles
- Location: tests/webadmin/markups-mercado.spec.ts:109:7

# Error details

```
Error: Mercado 0.6: en Inglés la ficha tiene que cobrar por persona techo((costo + recargo) / cotizacion / 0.6) (US 4739)

expect(received).toBe(expected) // Object.is equality

Expected: 140
Received: 129
```

```
Error: Mercado 0.6: el carrito tiene que cobrar techo((costo + recargo) / cotizacion / 0.6) x 2 pasajeros (US 4739)

expect(received).toBe(expected) // Object.is equality

Expected: 280
Received: 258
```

# Page snapshot

```yaml
- generic [active] [ref=f25e1]:
  - generic [ref=f25e2]:
    - generic [ref=f25e5]:
      - link " facundo@amv.travel" [ref=f25e6] [cursor=pointer]:
        - /url: mailto:facundo@amv.travel
        - generic [ref=f25e7]: 
        - text: facundo@amv.travel
      - link "Emergencia 24hs  +54 9 11 3256 2827" [ref=f25e8] [cursor=pointer]:
        - /url: https://api.whatsapp.com/send/?phone=5491132562827&text=Hola%20AMV%20Travel&type=phone_number&app_absent=0
        - generic [ref=f25e9]: 
        - text: Emergencia 24hs
        - generic [ref=f25e10]: 
        - strong [ref=f25e11]: +54 9 11 3256 2827
      - generic:
        - generic: 
        - text: Entorno de test
    - complementary [ref=f25e12]:
      - generic [ref=f25e14]:
        - link [ref=f25e16] [cursor=pointer]:
          - /url: /online/Default.aspx
        - list [ref=f25e18]:
          - listitem [ref=f25e19]:
            - link "Inicio" [ref=f25e20] [cursor=pointer]:
              - /url: /online/Default.aspx
          - listitem [ref=f25e21]:
            - link "Multidestino" [ref=f25e22] [cursor=pointer]:
              - /url: /online/tourall.aspx?country=10&city=5000&tour=0&resident=false
          - listitem [ref=f25e23]:
            - link "Tarifario" [ref=f25e24] [cursor=pointer]:
              - /url: /online/defaulttariff.aspx?country=10&city=5000&from=04-12-2026&to=04-06-2028&resident=false&tab=tour&tourId=0
          - listitem [ref=f25e25]:
            - link "Cruceros" [ref=f25e26] [cursor=pointer]:
              - /url: /online/cruiseall.aspx
          - listitem [ref=f25e27]:
            - link "Series" [ref=f25e28] [cursor=pointer]:
              - /url: /online/serieAll.aspx
          - listitem [ref=f25e29]:
            - link "Reservas" [ref=f25e30] [cursor=pointer]:
              - /url: /online/bookinghistory.aspx
          - listitem [ref=f25e31]:
            - link "Cotizaciones" [ref=f25e32] [cursor=pointer]:
              - /url: /online/quotehistory.aspx
          - text: 
        - button "Novedades" [ref=f25e34] [cursor=pointer]
        - text:  
        - generic [ref=f25e38]:
          - list [ref=f25e39]:
            - listitem [ref=f25e40]:
              - link [ref=f25e41] [cursor=pointer]:
                - /url: https://qa.amv.travel/online/ShoppingCartPage.aspx
          - list [ref=f25e47]:
            - listitem [ref=f25e48]:
              - link "AUTO-QA " [ref=f25e49] [cursor=pointer]:
                - /url: "#"
                - text: AUTO-QA
                - generic [ref=f25e50]: 
          - list [ref=f25e51]:
            - listitem [ref=f25e52]:
              - link "ES " [ref=f25e53] [cursor=pointer]:
                - /url: "#"
                - generic [ref=f25e54]: ES
                - generic [ref=f25e55]: 
      - generic [ref=f25e56]:
        - generic [ref=f25e57]:
          - generic [ref=f25e58]:
            - generic [ref=f25e59]: 
            - generic [ref=f25e60]: TU OPERACIÓN, EN UN SOLO LUGAR
          - heading "Diseña, cotiza y reserva desde un solo lugar" [level=1] [ref=f25e61]
          - paragraph [ref=f25e62]: Paquetes, hoteles y servicios, con tarifas del día y disponibilidad en línea.
        - generic [ref=f25e64]:
          - tablist [ref=f25e66]:
            - tab " MULTIDESTINO" [ref=f25e67] [cursor=pointer]:
              - text: 
              - generic [ref=f25e68]: MULTIDESTINO
            - tab " HOTELES" [ref=f25e69] [cursor=pointer]:
              - text: 
              - generic [ref=f25e70]: HOTELES
            - tab " SERVICIOS" [ref=f25e71]:
              - text: 
              - generic [ref=f25e72]: SERVICIOS
            - tab " OFERTAS" [ref=f25e73] [cursor=pointer]:
              - text: 
              - generic [ref=f25e74]: OFERTAS
          - generic [ref=f25e75]:
            - text:              
            - generic [ref=f25e76]:
              - generic [ref=f25e77]:
                - generic [ref=f25e80]:
                  - generic [ref=f25e81]:  País
                  - combobox [ref=f25e82]:
                    - option "Bolivia"
                    - option "Brasil"
                    - option "Chile"
                    - option "Paraguay"
                    - option "Perú"
                    - option "Uruguay"
                    - option "Argentina" [selected]
                  - combobox [ref=f25e84] [cursor=pointer]:
                    - text: 
                    - generic [ref=f25e85]: Argentina
                - generic [ref=f25e88]:
                  - generic [ref=f25e89]:  Ciudad
                  - combobox [ref=f25e90]:
                    - option "Bariloche"
                    - option "Caviahue"
                    - option "Cachi"
                    - option "Cafayate"
                    - option "El Calafate"
                    - option "El Chaltén"
                    - option "Esquel"
                    - option "Junín de los Andes"
                    - option "Jujuy"
                    - option "Mendoza"
                    - option "Iguazú"
                    - option "Puerto Madryn"
                    - option "Purmamarca"
                    - option "Salta"
                    - option "San Martín de los Andes"
                    - option "Tucumán"
                    - option "Ushuaia"
                    - option "Villa La Angostura"
                    - option "Buenos Aires" [selected]
                  - generic [ref=f25e92] [cursor=pointer]:
                    - text: 
                    - generic [ref=f25e93]: Buenos Aires
                    - combobox [ref=f25e94]
                - generic [ref=f25e97]:
                  - generic [ref=f25e98]:  Check-In
                  - paragraph [ref=f25e99]:
                    - textbox [ref=f25e100]: 13/01/2031
                    - text: 
              - generic [ref=f25e101]:
                - generic [ref=f25e104]:
                  - generic [ref=f25e105]:  Tipo
                  - combobox [ref=f25e106]:
                    - option "Excursión"
                    - option "Traslados"
                    - option "Cena Show" [selected]
                  - combobox [ref=f25e108] [cursor=pointer]:
                    - text: 
                    - generic [ref=f25e109]: Cena Show
                - button "Buscar" [ref=f25e112] [cursor=pointer]
            - text:        
    - complementary
    - generic [ref=f25e113]:
      - generic [ref=f25e115]:
        - generic [ref=f25e116]: Destacados
        - heading "Hotsale" [level=2] [ref=f25e117]
        - paragraph [ref=f25e118]: Promos imperdibles 80% off
      - generic [ref=f25e119]:
        - link "Excursión  City Tour Mendoza Medio día Desde USD30 por persona" [ref=f25e120] [cursor=pointer]:
          - /url: https://qa.amv.travel/online/defaulttariff.aspx?country=10&city=5005&from=04-12-2026&to=04-06-2028&tab=excursion&service=1239
          - generic [ref=f25e121]:
            - generic [ref=f25e122]:
              - generic [ref=f25e123]: 
              - text: Excursión
            - generic [ref=f25e124]: 
          - generic [ref=f25e127]:
            - heading "City Tour" [level=3] [ref=f25e128]
            - paragraph [ref=f25e129]:
              - generic [ref=f25e130]: 
              - text: Mendoza
            - generic [ref=f25e131]: Medio día
            - generic [ref=f25e133]:
              - generic [ref=f25e134]:
                - generic [ref=f25e135]: Desde
                - generic [ref=f25e137]: USD30
                - generic [ref=f25e138]: por persona
              - generic [ref=f25e139]: 
        - link "Hotel  Sheraton Buenos Aires Buenos Aires 5* Desde A requerir USD414 por noche, 2 adultos" [ref=f25e141] [cursor=pointer]:
          - /url: https://qa.amv.travel/online/hotellanding.aspx?hotel=5008
          - generic [ref=f25e142]:
            - generic [ref=f25e143]:
              - generic [ref=f25e144]: 
              - text: Hotel
            - generic [ref=f25e145]: 
          - generic [ref=f25e148]:
            - heading "Sheraton Buenos Aires" [level=3] [ref=f25e149]
            - paragraph [ref=f25e150]:
              - generic [ref=f25e151]: 
              - text: Buenos Aires
            - generic [ref=f25e152]: 5*
            - generic [ref=f25e154]:
              - generic [ref=f25e155]:
                - generic [ref=f25e156]:
                  - generic [ref=f25e157]: Desde
                  - generic [ref=f25e158]: A requerir
                - generic [ref=f25e159]: USD414
                - generic [ref=f25e160]: por noche, 2 adultos
              - generic [ref=f25e161]: 
        - link "Traslado  Aeropuerto / Hotel Cusco Desde USD6 por persona" [ref=f25e163] [cursor=pointer]:
          - /url: https://qa.amv.travel/online/defaulttariff.aspx?country=165&city=5115&from=04-12-2026&to=04-06-2028&tab=transfer&service=2419
          - generic [ref=f25e164]:
            - generic [ref=f25e165]:
              - generic [ref=f25e166]: 
              - text: Traslado
            - generic [ref=f25e167]: 
          - generic [ref=f25e170]:
            - heading "Aeropuerto / Hotel" [level=3] [ref=f25e171]
            - paragraph [ref=f25e172]:
              - generic [ref=f25e173]: 
              - text: Cusco
            - generic [ref=f25e174]:
              - generic [ref=f25e175]:
                - generic [ref=f25e176]: Desde
                - generic [ref=f25e178]: USD6
                - generic [ref=f25e179]: por persona
              - generic [ref=f25e180]: 
    - generic [ref=f25e182]:
      - generic [ref=f25e184]:
        - generic [ref=f25e185]: Destinos
        - heading "Dónde estamos operando" [level=2] [ref=f25e186]
        - paragraph [ref=f25e187]: Elegí un país y abrí su tarifario completo.
      - generic [ref=f25e188]:
        - link "Argentina Argentina 34 destinos" [ref=f25e189] [cursor=pointer]:
          - /url: /online/defaulttariff.aspx?country=10&city=0&from=04-12-2026&to=04-06-2028&tab=tour&tourId=0
          - img "Argentina" [ref=f25e190]
          - generic [ref=f25e191]:
            - heading "Argentina" [level=3] [ref=f25e192]
            - generic [ref=f25e193]:
              - generic [ref=f25e194]: 
              - generic [ref=f25e195]: 34 destinos
        - link "Perú Perú 17 destinos" [ref=f25e196] [cursor=pointer]:
          - /url: /online/defaulttariff.aspx?country=165&city=0&from=04-12-2026&to=04-06-2028&tab=tour&tourId=0
          - img "Perú" [ref=f25e197]
          - generic [ref=f25e198]:
            - heading "Perú" [level=3] [ref=f25e199]
            - generic [ref=f25e200]:
              - generic [ref=f25e201]: 
              - generic [ref=f25e202]: 17 destinos
        - link "Chile Chile 13 destinos" [ref=f25e203] [cursor=pointer]:
          - /url: /online/defaulttariff.aspx?country=43&city=0&from=04-12-2026&to=04-06-2028&tab=tour&tourId=0
          - img "Chile" [ref=f25e204]
          - generic [ref=f25e205]:
            - heading "Chile" [level=3] [ref=f25e206]
            - generic [ref=f25e207]:
              - generic [ref=f25e208]: 
              - generic [ref=f25e209]: 13 destinos
        - link "Brasil Brasil 7 destinos" [ref=f25e210] [cursor=pointer]:
          - /url: /online/defaulttariff.aspx?country=30&city=0&from=04-12-2026&to=04-06-2028&tab=tour&tourId=0
          - img "Brasil" [ref=f25e211]
          - generic [ref=f25e212]:
            - heading "Brasil" [level=3] [ref=f25e213]
            - generic [ref=f25e214]:
              - generic [ref=f25e215]: 
              - generic [ref=f25e216]: 7 destinos
        - link "Bolivia Bolivia 5 destinos" [ref=f25e217] [cursor=pointer]:
          - /url: /online/defaulttariff.aspx?country=26&city=0&from=04-12-2026&to=04-06-2028&tab=tour&tourId=0
          - img "Bolivia" [ref=f25e218]
          - generic [ref=f25e219]:
            - heading "Bolivia" [level=3] [ref=f25e220]
            - generic [ref=f25e221]:
              - generic [ref=f25e222]: 
              - generic [ref=f25e223]: 5 destinos
        - link "Uruguay Uruguay 3 destinos" [ref=f25e224] [cursor=pointer]:
          - /url: /online/defaulttariff.aspx?country=224&city=0&from=04-12-2026&to=04-06-2028&tab=tour&tourId=0
          - img "Uruguay" [ref=f25e225]
          - generic [ref=f25e226]:
            - heading "Uruguay" [level=3] [ref=f25e227]
            - generic [ref=f25e228]:
              - generic [ref=f25e229]: 
              - generic [ref=f25e230]: 3 destinos
        - link "Paraguay Paraguay 2 destinos" [ref=f25e231] [cursor=pointer]:
          - /url: /online/defaulttariff.aspx?country=164&city=0&from=04-12-2026&to=04-06-2028&tab=tour&tourId=0
          - img "Paraguay" [ref=f25e232]
          - generic [ref=f25e233]:
            - heading "Paraguay" [level=3] [ref=f25e234]
            - generic [ref=f25e235]:
              - generic [ref=f25e236]: 
              - generic [ref=f25e237]: 2 destinos
        - link "Buscar en todo el tarifario Paquetes, hoteles, excursiones, traslados y cruceros en una sola pantalla." [ref=f25e238] [cursor=pointer]:
          - /url: /online/defaulttariff.aspx?country=10&city=5000&from=04-12-2026&to=04-06-2028&tab=tour&tourId=0
          - generic [ref=f25e239]: 
          - generic [ref=f25e241]:
            - strong [ref=f25e242]: Buscar en todo el tarifario
            - generic [ref=f25e243]: Paquetes, hoteles, excursiones, traslados y cruceros en una sola pantalla.
          - generic [ref=f25e244]: 
    - generic [ref=f25e249]:
      - generic [ref=f25e250]: AUTO-QA NO TOCAR - Markups
      - generic [ref=f25e251]:
        - generic [ref=f25e252]:
          - generic [ref=f25e253]: 
          - text: Avenida Córdoba 673 1°B
        - link " 54 11 50313060" [ref=f25e254] [cursor=pointer]:
          - /url: tel:54 11 50313060
          - generic [ref=f25e255]: 
          - text: 54 11 50313060
        - link [ref=f25e256] [cursor=pointer]:
          - /url: "mailto:"
    - text:      
  - dialog [ref=f25e260]:
    - generic [ref=f25e261]:
      - heading [level=2] [ref=f25e262]: Tu carrito
      - button [ref=f25e263] [cursor=pointer]:
        - generic [ref=f25e264]: 
    - generic [ref=f25e266]:
      - generic [ref=f25e267]: 
      - generic [ref=f25e268]: Tu carrito está vacío
      - generic [ref=f25e269]: Buscá hoteles, excursiones o traslados y los vas a ver acá.
    - text: 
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