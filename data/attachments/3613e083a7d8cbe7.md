# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: webadmin/markups-mercado.spec.ts >> WebAdmin — markups de mercado y agencia >> Agencia: el markup propio de servicios gana sobre el del mercado y al vaciarlo vuelve al mercado
- Location: tests/webadmin/markups-mercado.spec.ts:147:7

# Error details

```
Error: Markup propio 0.4: en Inglés la ficha tiene que cobrar por persona techo((costo + recargo) / cotizacion / 0.4) (US 4739)

expect(received).toBe(expected) // Object.is equality

Expected: 210
Received: 186
```

```
Error: Markup propio 0.4: el carrito tiene que cobrar techo((costo + recargo) / cotizacion / 0.4) x 2 pasajeros (US 4739)

expect(received).toBe(expected) // Object.is equality

Expected: 420
Received: 372
```

# Page snapshot

```yaml
- generic [active] [ref=f28e1]:
  - generic [ref=f28e2]:
    - generic [ref=f28e5]:
      - link " facundo@amv.travel" [ref=f28e6] [cursor=pointer]:
        - /url: mailto:facundo@amv.travel
        - generic [ref=f28e7]: 
        - text: facundo@amv.travel
      - link "Emergencia 24hs  +54 9 11 3256 2827" [ref=f28e8] [cursor=pointer]:
        - /url: https://api.whatsapp.com/send/?phone=5491132562827&text=Hola%20AMV%20Travel&type=phone_number&app_absent=0
        - generic [ref=f28e9]: 
        - text: Emergencia 24hs
        - generic [ref=f28e10]: 
        - strong [ref=f28e11]: +54 9 11 3256 2827
      - generic:
        - generic: 
        - text: Entorno de test
    - complementary [ref=f28e12]:
      - generic [ref=f28e14]:
        - link [ref=f28e16] [cursor=pointer]:
          - /url: /online/Default.aspx
        - list [ref=f28e18]:
          - listitem [ref=f28e19]:
            - link "Inicio" [ref=f28e20] [cursor=pointer]:
              - /url: /online/Default.aspx
          - listitem [ref=f28e21]:
            - link "Multidestino" [ref=f28e22] [cursor=pointer]:
              - /url: /online/tourall.aspx?country=10&city=5000&tour=0&resident=false
          - listitem [ref=f28e23]:
            - link "Tarifario" [ref=f28e24] [cursor=pointer]:
              - /url: /online/defaulttariff.aspx?country=10&city=5000&from=04-12-2026&to=04-06-2028&resident=false&tab=tour&tourId=0
          - listitem [ref=f28e25]:
            - link "Cruceros" [ref=f28e26] [cursor=pointer]:
              - /url: /online/cruiseall.aspx
          - listitem [ref=f28e27]:
            - link "Series" [ref=f28e28] [cursor=pointer]:
              - /url: /online/serieAll.aspx
          - listitem [ref=f28e29]:
            - link "Reservas" [ref=f28e30] [cursor=pointer]:
              - /url: /online/bookinghistory.aspx
          - listitem [ref=f28e31]:
            - link "Cotizaciones" [ref=f28e32] [cursor=pointer]:
              - /url: /online/quotehistory.aspx
          - text: 
        - button "Novedades" [ref=f28e34] [cursor=pointer]
        - text:  
        - generic [ref=f28e38]:
          - list [ref=f28e39]:
            - listitem [ref=f28e40]:
              - link [ref=f28e41] [cursor=pointer]:
                - /url: https://qa.amv.travel/online/ShoppingCartPage.aspx
          - list [ref=f28e47]:
            - listitem [ref=f28e48]:
              - link "AUTO-QA " [ref=f28e49] [cursor=pointer]:
                - /url: "#"
                - text: AUTO-QA
                - generic [ref=f28e50]: 
          - list [ref=f28e51]:
            - listitem [ref=f28e52]:
              - link "ES " [ref=f28e53] [cursor=pointer]:
                - /url: "#"
                - generic [ref=f28e54]: ES
                - generic [ref=f28e55]: 
      - generic [ref=f28e58]:
        - generic:
          - generic:
            - generic:
              - generic:
                - generic:
                  - generic: 
                  - text: TARIFARIOS
                - heading "Todas las tarifas, en un solo lugar" [level=1]
                - paragraph: Elegí país y destino, recorré cada sección y cotizá en un clic.
      - generic "Scroll To Top" [ref=f28e66] [cursor=pointer]:
        - img [ref=f28e67]: 
      - generic [ref=f28e74]:
        - generic [ref=f28e76]:
          - list [ref=f28e78]:
            - listitem [ref=f28e79]:
              - link "PAQUETES" [ref=f28e80] [cursor=pointer]:
                - /url: "#tour"
            - listitem [ref=f28e81]:
              - link "EXCURSIONES" [ref=f28e82]:
                - /url: "#excursion"
            - listitem [ref=f28e83]:
              - link "HOTELES" [ref=f28e84] [cursor=pointer]:
                - /url: "#hotel"
            - listitem [ref=f28e85]:
              - link "TRASLADOS" [ref=f28e86] [cursor=pointer]:
                - /url: "#transfer"
            - listitem [ref=f28e87]:
              - link "CENA SHOW" [ref=f28e88] [cursor=pointer]:
                - /url: "#show"
            - listitem [ref=f28e89]:
              - link "CRUCEROS" [ref=f28e90] [cursor=pointer]:
                - /url: "#cruise"
            - listitem [ref=f28e91]:
              - link "OFERTAS" [ref=f28e92] [cursor=pointer]:
                - /url: "#opportunity"
          - generic [ref=f28e95]:
            - generic [ref=f28e96]:
              - paragraph [ref=f28e97]:
                - generic [ref=f28e98]: 
                - strong [ref=f28e99]: País
              - combobox [ref=f28e100]:
                - option "Todos"
                - option "Argentina"
                - option "Bolivia"
                - option "Brasil"
                - option "Chile"
                - option "Paraguay"
                - option "Perú"
                - option "Uruguay"
                - option
                - option "Argentina" [selected]
              - combobox [ref=f28e102] [cursor=pointer]:
                - text: 
                - generic [ref=f28e103]: Argentina
            - generic [ref=f28e104]:
              - paragraph [ref=f28e105]:
                - generic [ref=f28e106]: 
                - strong [ref=f28e107]: Destino
              - combobox [ref=f28e108]:
                - option "Buenos Aires"
                - option "Bariloche"
                - option "Cachi"
                - option "Cafayate"
                - option "El Calafate"
                - option "El Chaltén"
                - option "Esquel"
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
                - option
                - option "Buenos Aires" [selected]
              - generic [ref=f28e110] [cursor=pointer]:
                - text: 
                - generic [ref=f28e111]: Buenos Aires
                - combobox [ref=f28e112]
            - link "Buscar" [ref=f28e114] [cursor=pointer]:
              - /url: javascript:__doPostBack('ctl00$cphMainSlider$ctrlTariffFilterControl$lnkView','')
        - generic [ref=f28e115]:
          - complementary "Filtrar resultados" [ref=f28e116]:
            - generic [ref=f28e117]:
              - generic [ref=f28e118]: 
              - generic [ref=f28e119]: Filtrar resultados
            - generic [ref=f28e120]:
              - generic [ref=f28e121]: Tipo
              - combobox [ref=f28e122]:
                - option "Hoteles"
                - option "Traslados"
                - option "Cena show"
                - option "Cruceros"
                - option "Ofertas"
                - option "Paquetes"
                - option
                - option "Excursiones" [selected]
              - combobox "Tipo" [ref=f28e124] [cursor=pointer]:
                - text: 
                - generic [ref=f28e125]: Excursiones
            - generic [ref=f28e126]:
              - generic [ref=f28e128]:
                - generic: 
                - combobox [ref=f28e129]:
                  - option
                  - option "AUTO-QA NO TOCAR - Tigre y Delta" [selected]
                - generic [ref=f28e130]:
                  - generic [ref=f28e131] [cursor=pointer]:
                    - generic [ref=f28e132]:
                      - text: AUTO-QA NO TOCAR - Tigre y Delta
                      - generic [ref=f28e133]: AUTO-QA Gastronomía
                      - generic [ref=f28e134]: AUTO-QA Nocturno
                    - combobox "Buscar excursiones por nombre" [ref=f28e135]
                  - text: 
                - button "Limpiar" [ref=f28e136] [cursor=pointer]:
                  - generic [ref=f28e137]: 
              - generic [ref=f28e138]:
                - button "AUTO-QA Gastronomía" [ref=f28e139] [cursor=pointer]
                - button "AUTO-QA Nocturno" [ref=f28e140] [cursor=pointer]
                - button "QA4735 Gastronomía" [ref=f28e141] [cursor=pointer]
                - button "QA4735 Nieve" [ref=f28e142] [cursor=pointer]
                - button "Tag Test2" [ref=f28e143] [cursor=pointer]
          - generic [ref=f28e146]:
            - strong [ref=f28e147]: 1 excursión
            - text: en Buenos Aires
          - generic [ref=f28e149]:
            - generic [ref=f28e158]:
              - generic [ref=f28e160]:
                - generic [ref=f28e162]:
                  - img "AUTO-QA NO TOCAR - Tigre y Delta" [ref=f28e166]
                  - img "Tigre & Delta" [ref=f28e170]
                  - img "Tigre & Delta" [ref=f28e174]
                - text:  
                - generic [ref=f28e175]:
                  - generic [ref=f28e176] [cursor=pointer]
                  - generic [ref=f28e177] [cursor=pointer]
                  - generic [ref=f28e178] [cursor=pointer]
              - generic [ref=f28e179]:
                - generic [ref=f28e180]:
                  - heading "AUTO-QA NO TOCAR - Tigre y Delta Medio día" [level=2] [ref=f28e181]:
                    - text: AUTO-QA NO TOCAR - Tigre y Delta
                    - generic [ref=f28e182]: Medio día
                  - tabpanel [ref=f28e184]:
                    - generic [ref=f28e185]: "SALIDAS: Diarias HORARIO: 8.45/ 9 a 14hs aproximadamente DURACIÓN: 5hs OPERATIVIDAD: Todo el año. Excepto el 1 de Mayo, el 25 de diciembre y el 01 de enero MENORES: Consultar…"
                - generic [ref=f28e187]:
                  - generic [ref=f28e188]: AUTO-QA Gastronomía
                  - generic [ref=f28e189]: AUTO-QA Nocturno
                - generic [ref=f28e190]:
                  - generic [ref=f28e191]:
                    - generic [ref=f28e192]: 
                    - generic [ref=f28e193]: Sujeto a modificaciones según condiciones del río
                  - generic [ref=f28e194]:
                    - generic [ref=f28e195]: 
                    - generic [ref=f28e196]: Traer ropa cómoda y calzado antideslizante
                - generic [ref=f28e197]:
                  - generic [ref=f28e198]:
                    - generic [ref=f28e199]: 
                    - text: 2 hs (Regular) | 4 hs (Privado)
                  - generic [ref=f28e201]:
                    - generic [ref=f28e202]: 
                    - text: ES, EN, PT
                  - generic [ref=f28e204]:
                    - generic [ref=f28e205]: 
                    - generic [ref=f28e206]:
                      - text: Todos los dias
                      - generic [ref=f28e207]: Ene–May, Ago–Dic
                  - generic [ref=f28e209]:
                    - 'generic "Incluye: Bebidas" [ref=f28e210]':
                      - generic [ref=f28e211]: 
                      - text: 
                    - 'generic "No incluye: Almuerzo" [ref=f28e212]':
                      - generic [ref=f28e213]: 
                      - text: 
                - generic [ref=f28e214]:
                  - text: 
                  - generic [ref=f28e215]:
                    - link "Ver Detalle" [ref=f28e216] [cursor=pointer]:
                      - /url: javascript:void(0);
                      - generic [ref=f28e217]: 
                      - text: Ver Detalle
                    - link "Ver Tarifario" [ref=f28e218] [cursor=pointer]:
                      - /url: javascript:void(0);
                      - generic [ref=f28e219]: 
                      - text: Ver Tarifario
            - text:                                                                                                  
      - text:        
    - complementary
    - generic [ref=f28e223]:
      - generic [ref=f28e224]: AUTO-QA NO TOCAR - Markups
      - generic [ref=f28e225]:
        - generic [ref=f28e226]:
          - generic [ref=f28e227]: 
          - text: Avenida Córdoba 673 1°B
        - link " 54 11 50313060" [ref=f28e228] [cursor=pointer]:
          - /url: tel:54 11 50313060
          - generic [ref=f28e229]: 
          - text: 54 11 50313060
        - link [ref=f28e230] [cursor=pointer]:
          - /url: "mailto:"
    - text:         
  - dialog [ref=f28e234]:
    - generic [ref=f28e235]:
      - heading [level=2] [ref=f28e236]: Tu carrito
      - button [ref=f28e237] [cursor=pointer]:
        - generic [ref=f28e238]: 
    - generic [ref=f28e240]:
      - generic [ref=f28e241]: 
      - generic [ref=f28e242]: Tu carrito está vacío
      - generic [ref=f28e243]: Buscá hoteles, excursiones o traslados y los vas a ver acá.
    - text: 
  - text:                          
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