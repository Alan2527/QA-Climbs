# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: climbs/webadmin/markup-por-sucursal.spec.ts >> WebAdmin — markup por sucursal >> Mercado: el markup Manual de una sucursal mueve solo los precios de sus países y "Por defecto" vuelve al de la sucursal
- Location: tests/climbs/webadmin/markup-por-sucursal.spec.ts:172:7

# Error details

```
Error: Perú en Manual 0.5: en Inglés la ficha tiene que cobrar por persona techo((costo + recargo) / 0.5) (US 4739 y 5107)

expect(received).toBe(expected) // Object.is equality

Expected: 176
Received: 175
```

```
Error: Perú en Manual 0.5: el carrito tiene que cobrar techo((costo + recargo) / 0.5) x 2 pasajeros (US 4739 y 5107)

expect(received).toBe(expected) // Object.is equality

Expected: 352
Received: 350
```

# Page snapshot

```yaml
- generic [ref=f11e3]:
  - banner [ref=f11e4]:
    - generic [ref=f11e5]:
      - generic [ref=f11e7]:
        - link "+54 11 5031-3060" [ref=f11e8] [cursor=pointer]:
          - /url: tel:+54 11 5031-3060
        - link "facundo@amv.travel" [ref=f11e11] [cursor=pointer]:
          - /url: mailto:facundo@amv.travel
        - link "Emergencia 24hs +54 9 11 3256 2827" [ref=f11e14] [cursor=pointer]:
          - /url: https://api.whatsapp.com/send/?phone=5491132562827&text=Hola%20AMV%20Travel&type=phone_number&app_absent=0
          - text: Emergencia 24hs+54 9 11 3256 2827
        - generic [ref=f11e19]: Entorno de test
      - generic [ref=f11e22]:
        - generic [ref=f11e23]:
          - navigation "Menú principal" [ref=f11e24]:
            - link "Inicio" [ref=f11e25] [cursor=pointer]:
              - /url: /site
            - link "Multidestino" [ref=f11e26] [cursor=pointer]:
              - /url: /site/tours?country=10&city=5000&tour=0&resident=false
            - link "Tarifario" [ref=f11e27] [cursor=pointer]:
              - /url: /site/tariff?country=10&city=5000&from=04-12-2026&to=04-06-2028&tab=tour&tourId=0
            - link "Cruceros" [ref=f11e28] [cursor=pointer]:
              - /url: /site/cruises
            - link "Series" [ref=f11e29] [cursor=pointer]:
              - /url: /site/series
            - link "Reservas" [ref=f11e30] [cursor=pointer]:
              - /url: /site/bookings
            - link "Cotizaciones" [ref=f11e31] [cursor=pointer]:
              - /url: /site/quotes
          - generic [ref=f11e32]:
            - link "Carrito" [ref=f11e33] [cursor=pointer]:
              - /url: /site/cart
            - button [ref=f11e37] [cursor=pointer]:
              - strong [ref=f11e38]: AUTO-QA
            - button [ref=f11e42] [cursor=pointer]:
              - strong [ref=f11e43]: ES
        - button "Novedades" [ref=f11e47] [cursor=pointer]
  - main [ref=f11e51]:
    - generic [ref=f11e57]:
      - generic [ref=f11e58]: Tarifarios
      - heading "Todas las tarifas, en un solo lugar" [level=1] [ref=f11e61]
      - paragraph [ref=f11e62]: Elija país y destino, recorra cada sección y cotice en un clic.
    - generic [ref=f11e63]:
      - generic [ref=f11e64]:
        - tablist [ref=f11e66]:
          - tab "Paquetes" [ref=f11e67] [cursor=pointer]
          - tab "Programas" [ref=f11e68] [cursor=pointer]
          - tab "Excursiones" [selected] [ref=f11e69] [cursor=pointer]:
            - generic [ref=f11e70]: 
            - text: Excursiones
          - tab "Traslados" [ref=f11e71] [cursor=pointer]:
            - generic [ref=f11e72]: 
            - text: Traslados
          - tab "Cruceros" [ref=f11e73] [cursor=pointer]
          - tab "Ofertas" [ref=f11e74] [cursor=pointer]
          - tab "Hoteles" [ref=f11e75] [cursor=pointer]
        - generic [ref=f11e76]:
          - generic [ref=f11e77]:
            - generic [ref=f11e78]: País
            - combobox "País" [ref=f11e82] [cursor=pointer]: Perú
          - generic [ref=f11e83]:
            - generic [ref=f11e84]: Destino
            - combobox "Destino" [ref=f11e88] [cursor=pointer]: Cusco
          - button "Buscar" [ref=f11e89] [cursor=pointer]
      - generic [ref=f11e90]:
        - paragraph [ref=f11e92]:
          - strong [ref=f11e93]: 1 excursión
          - text: en Cusco
        - complementary [ref=f11e94]:
          - generic [ref=f11e95]: Filtrar resultados
          - generic [ref=f11e98]:
            - generic [ref=f11e99]: Tipo
            - combobox "Tipo" [ref=f11e101] [cursor=pointer]: Excursiones
          - generic [ref=f11e103]:
            - generic: AUTO-QA NO TOCAR - Valle Sagrado (Cusco)
            - combobox "Buscar excursiones por nombre" [ref=f11e104]
            - button "Limpiar" [ref=f11e105] [cursor=pointer]
        - article [ref=f11e109]:
          - generic [ref=f11e110]: 
          - generic [ref=f11e116]:
            - heading "AUTO-QA NO TOCAR - Valle Sagrado (Cusco) Día completo" [level=2] [ref=f11e117]:
              - text: AUTO-QA NO TOCAR - Valle Sagrado (Cusco)
              - generic [ref=f11e118]: Día completo
            - generic [ref=f11e119]: "SALIDAS: Diarias DURACIÓN: 12hs aproximadamente DIFICULTAD: Fácil HORARIO: De 6:40hs a 18:40 hs IDIOMA: Español / Inglés OBSERVACIONES: Se recomienda llevar mochila, vestimenta cálida, agua, sombrero, protector solar, lentes de sol, impermeable ligero, barras energéticas…"
            - generic [ref=f11e121]:
              - generic [ref=f11e122]: ES, EN
              - generic [ref=f11e125]: Todos los días del año
            - generic [ref=f11e130]:
              - button "Ver Detalle" [ref=f11e131] [cursor=pointer]
              - button "Ver Tarifario" [active] [ref=f11e134] [cursor=pointer]
    - button "Volver arriba"
  - contentinfo [ref=f11e137]:
    - generic [ref=f11e138]:
      - generic [ref=f11e139]: AUTO-QA NO TOCAR - Markups B
      - generic [ref=f11e140]:
        - generic [ref=f11e141]: Avenida Córdoba 673 1°B
        - link "54 11 50313060" [ref=f11e144] [cursor=pointer]:
          - /url: tel:54 11 50313060
```

# Test source

```ts
  38  |  * markup de la sucursal y sigue sus cambios; "Manual" fija el del mercado en esa sucursal. El
  39  |  * markup que se aplica a un producto es el de la sucursal que cubre el país del destino: Perú cubre
  40  |  * Bolivia y Perú, Argentina (casa matriz) cubre Argentina, Brasil, Uruguay y los países sin sucursal.
  41  |  *
  42  |  * Se mira con `autoqa.markups` (agencia 6334, mercado 37, solo esa agencia) en el tarifario del
  43  |  * portal: un servicio de Cusco y uno de Buenos Aires. Línea base del 24/11/2026: en el mercado 37,
  44  |  * Perú en "Por defecto" (0,88 / 0,92 de la sucursal) y Argentina en Manual 0,80 / 0,60.
  45  |  *
  46  |  * Importes: cada precio del tarifario de Cusco tiene que ser exactamente techo(costo / markup de
  47  |  * servicios de Perú), con el costo de cada tarifa leído de la ficha del servicio en el BackOffice
  48  |  * (USD, markup del servicio y de la agencia en 1). Se exige con el markup heredado (0,92), con Perú
  49  |  * en Manual 0,50 y otra vez al volver a "Por defecto", y que todas las tarifas del servicio se
  50  |  * ofrezcan. El servicio de Buenos Aires tiene que quedar con los mismos precios, uno por uno.
  51  |  * El finally deja Perú en "Por defecto" aunque el test falle.
  52  |  */
  53  | test.describe('WebAdmin — markup por sucursal', () => {
  54  |   test.describe.configure({ retries: process.env.CI ? 2 : 0 });
  55  | 
  56  |   let contexto: BrowserContext;
  57  |   let portal: Page;
  58  | 
  59  |   test.beforeAll(async ({ browser, baseURL }) => {
  60  |     ({ contexto, pagina: portal } = await abrirSesionDeOtraAgencia(browser, baseURL));
  61  |   });
  62  | 
  63  |   test.afterAll(async () => {
  64  |     await contexto?.close();
  65  |   });
  66  | 
  67  |   test.beforeEach(() => reiniciarNumeracionDePasos());
  68  | 
  69  |   async function leer(item: ItemDelPortal, titulo: string): Promise<Map<string, number>> {
  70  |     // Sin la marca "Tarifa extendida": se comparan precios, no la marca.
  71  |     const filas = (await tarifasDelPortal(portal, item)).map((f) => f.map((c) => c.replace(/\s*Tarifa extendida/gi, '').trim()));
  72  |     const precios = porTarifa(filas);
  73  |     await adjuntarTexto(titulo, filas.map((f) => f.join(' | ')).join(SALTO));
  74  |     expect(precios.size, `${M.usuario.userName} tiene que ver tarifas con importe de "${item.nombre}"`).toBeGreaterThan(0);
  75  |     return precios;
  76  |   }
  77  | 
  78  |   /**
  79  |    * Ficha y carrito de Cusco en el idioma con recargo. US 4739: "el valor final tiene que calcularse
  80  |    * aplicando el markup de la agencia sobre costo + recargo en conjunto, nunca sobre el costo solo";
  81  |    * US 5107: el servicio toma el markup de la sucursal de su pais (Peru). Precio por persona de la
  82  |    * ficha = techo((costo + recargo) / markup de Peru), y el carrito cobra eso por los pasajeros.
  83  |    * Al final vacia el carrito.
  84  |    */
  85  |   async function fichaYCarritoEnIngles(costos: TarifaDeServicio[], markup: number, titulo: string) {
  86  |     const web = new PortalNuevoPage(portal);
  87  |     const valor = (t: string, que: string) => {
  88  |       const v = importe(t).valor;
  89  |       expect(v, `${que}: no se pudo leer un importe de "${t}"`).not.toBeNull();
  90  |       return v!;
  91  |     };
  92  |     try {
  93  |       await web.vaciarCarrito();
  94  |       await web.buscarServicios(FECHA_CUSCO, 'Excursión', { pais: PERU, ciudad: CUSCO.destino! });
  95  |       await web.elegirServicio(CUSCO.terminoBusqueda, CUSCO.nombre);
  96  |       const idioma = web.idiomaDeLaModalidad('Regular');
  97  |       await expect(idioma, 'La ficha de Cusco tiene que mostrar el selector "Idioma del servicio"').toBeVisible();
  98  |       const opciones = (await idioma.locator('option').allInnerTexts()).map((t) => t.trim());
  99  |       await adjuntarTexto(`${titulo}: idiomas de la ficha`, opciones.join(' | '));
  100 |       const ingles = opciones.find((o) => IDIOMA_CON_RECARGO.test(o));
  101 |       expect(ingles, `La ficha de Cusco tiene que ofrecer el idioma English. Ofrece: ${opciones.join(', ')}`).toBeDefined();
  102 |       await idioma.selectOption({ label: ingles! });
  103 | 
  104 |       const pax = Math.max(2, await web.minimoDePasajeros('Regular'));
  105 |       await web.elegirPasajeros('Regular', pax);
  106 |       // La ficha recalcula por API: se lee el total cuando deja de cambiar.
  107 |       let previo = '';
  108 |       let totalFicha = await web.totalDeLaFicha();
  109 |       for (let i = 0; i < 10 && totalFicha !== previo; i++) {
  110 |         await portal.waitForTimeout(1_000);
  111 |         previo = totalFicha;
  112 |         totalFicha = await web.totalDeLaFicha();
  113 |       }
  114 |       const precioFicha = valor(await web.precioDeLaModalidad('Regular'), 'Precio por persona de la ficha');
  115 | 
  116 |       const tarifa = tarifaVigente(costos, 'Regular', FECHA_CUSCO, pax);
  117 |       expect(tarifa, `Cusco tiene que tener una tarifa Regular vigente el ${FECHA_CUSCO.toLocaleDateString('es-AR')}`).toBeDefined();
  118 |       const recargo = tarifa!.recargos.find((r) => mismoIdioma(r.idioma, ingles!));
  119 |       expect(recargo, `La tarifa Regular de Cusco tiene que tener recargo para ${ingles}`).toBeDefined();
  120 |       const esperado = precioConIdioma(tarifa!, ingles!, markup, pax)!;
  121 | 
  122 |       await portal.getByRole('button', { name: 'Agregar al carrito' }).click();
  123 |       await expect(portal.getByRole('status').filter({ hasText: /Se agregó \d+ ítem al carrito/ }).last(), 'Agregar al carrito tiene que confirmar').toBeVisible();
  124 |       await web.irAlCarrito();
  125 |       const item = portal.locator('main article').filter({ hasText: CUSCO.terminoBusqueda });
  126 |       await expect(item, 'El carrito tiene que traer el servicio de Cusco').toHaveCount(1);
  127 |       const lineaTxt = (await item.innerText()).replace(/\s+/g, ' ').match(/[A-Z]{3}\s*[\d.,]+/g)?.at(-1) ?? '';
  128 |       const linea = valor(lineaTxt, 'Linea del carrito');
  129 |       await adjuntarTexto(`${titulo}: ficha y carrito en ${ingles}`, [
  130 |         `Tarifa del BackOffice: ${tarifa!.vigencia} | ${tarifa!.moneda} ${tarifa!.costo} | recargo ${JSON.stringify(recargo)}`,
  131 |         `Markup de Peru ${markup}`,
  132 |         `Esperado por persona: techo((costo + recargo) / ${markup}) = ${esperado}`,
  133 |         `Ficha: por persona ${precioFicha}, total ${totalFicha} (${pax} pax)`,
  134 |         `Carrito: ${lineaTxt}`,
  135 |       ].join(SALTO));
  136 |       await conResaltado(portal, item, `${titulo}: linea del carrito en ${ingles}`, () => {
  137 |         expect.soft(precioFicha, `${titulo}: en ${ingles} la ficha tiene que cobrar por persona techo((costo + recargo) / ${markup}) (US 4739 y 5107)`).toBe(esperado);
> 138 |         expect.soft(linea, `${titulo}: el carrito tiene que cobrar techo((costo + recargo) / ${markup}) x ${pax} pasajeros (US 4739 y 5107)`).toBe(esperado * pax);
      |                                                                                                                                               ^ Error: Perú en Manual 0.5: el carrito tiene que cobrar techo((costo + recargo) / 0.5) x 2 pasajeros (US 4739 y 5107)
  139 |       });
  140 |     } finally {
  141 |       await web.vaciarCarrito().catch(() => {});
  142 |     }
  143 |   }
  144 | 
  145 |   async function exigir(antes: Map<string, number>, despues: Map<string, number>, divAntes: number, divDespues: number, que: string) {
  146 |     const { lineas, fuera } = compararPrecios(antes, despues, divAntes, divDespues);
  147 |     await adjuntarTexto(`Comparacion: ${que}`, `markup ${divAntes} -> ${divDespues}` + SALTO + SALTO + lineas.join(SALTO));
  148 |     expect(fuera, `${que}: tarifas fuera de lo esperado` + SALTO + fuera.join(SALTO)).toEqual([]);
  149 |   }
  150 | 
  151 |   /** Cada precio del tarifario = techo(costo / markup), emparejando por vigencia, modalidad y pasajeros. */
  152 |   async function exigirPrecios(filas: string[][], costos: TarifaDeServicio[], markup: number, que: string) {
  153 |     const lineas: string[] = [];
  154 |     const fuera: string[] = [];
  155 |     const conPrecio = filas.filter((f) => /[A-Z]{3}\s*\d/.test(f.at(-1) ?? ''));
  156 |     for (const f of conPrecio) {
  157 |       const vigencia = f[0].match(/\d{2}\/\d{2}\/\d{4} - \d{2}\/\d{2}\/\d{4}/)?.[0] ?? '';
  158 |       const modalidad = f[1];
  159 |       // Regular muestra "Mínimo 2 pasajeros" y tiene una sola tarifa por vigencia; Privado, una por cantidad.
  160 |       const costo = costos.find((c) => c.vigencia === vigencia && c.modalidad === modalidad && (modalidad !== 'Privado' || c.pax === f[2]));
  161 |       const precio = numeroDelPortal(f.at(-1) ?? '');
  162 |       const esperado = costo?.costo == null ? null : Math.ceil(Number((costo.costo / markup).toFixed(6)));
  163 |       const ok = esperado !== null && precio === esperado;
  164 |       lineas.push(`${ok ? 'OK  ' : 'MAL '} ${vigencia} | ${modalidad} | ${f[2]}  ->  costo ${costo ? `${costo.moneda} ${costo.costo}` : 'sin tarifa'} / ${markup} = ${esperado ?? '?'}  /  portal ${f.at(-1)}`);
  165 |       if (!ok) fuera.push(f.join(' | '));
  166 |     }
  167 |     await adjuntarTexto(`Importes: ${que}`, `precio = techo(costo / ${markup})` + SALTO + SALTO + lineas.join(SALTO));
  168 |     expect(fuera, `${que}: precios que no son techo(costo / ${markup})` + SALTO + fuera.join(SALTO)).toEqual([]);
  169 |     expect(conPrecio.length, `${que}: el tarifario tiene que ofrecer las ${costos.length} tarifas del servicio`).toBe(costos.length);
  170 |   }
  171 | 
  172 |   test('Mercado: el markup Manual de una sucursal mueve solo los precios de sus países y "Por defecto" vuelve al de la sucursal', async ({ page }) => {
  173 |     test.setTimeout(600_000);
  174 |     const mercado = new MercadoNuevoPage(page);
  175 |     const manualPeru = 0.5;
  176 |     const r = { peru: { hotel: NaN, servicio: NaN }, argentina: { hotel: NaN, servicio: NaN } };
  177 |     let cuscoAntes = new Map<string, number>();
  178 |     let costos: TarifaDeServicio[] = [];
  179 |     const leerCusco = async (titulo: string) => {
  180 |       const filas = (await tarifasDelPortal(portal, CUSCO)).map((f) => f.map((c) => c.replace(/\s*Tarifa extendida/gi, '').trim()));
  181 |       await adjuntarTexto(titulo, filas.map((f) => f.join(' | ')).join(SALTO));
  182 |       return { filas, precios: porTarifa(filas) };
  183 |     };
  184 |     let baAntes = new Map<string, number>();
  185 | 
  186 |     await paso(page, `Mercado ${M.mercado.id}: Perú en "Por defecto" y Argentina en Manual`, async () => {
  187 |       await mercado.abrir(M.mercado.id);
  188 |       const peru = await mercado.markupDeLaSucursal(PERU);
  189 |       const argentina = await mercado.markupDeLaSucursal(ARGENTINA);
  190 |       await adjuntarTexto('Punto de partida', `Perú: ${peru.manual ? 'Manual' : 'Por defecto'} ${peru.hotel} / ${peru.servicio}` + SALTO +
  191 |         `Argentina: ${argentina.manual ? 'Manual' : 'Por defecto'} ${argentina.hotel} / ${argentina.servicio}`);
  192 |       expect(peru.manual, `Perú tiene que arrancar en "Por defecto" en el mercado ${M.mercado.id}`).toBe(false);
  193 |       expect(peru.servicio, 'Perú tiene que heredar un markup de servicios de su sucursal').toBeGreaterThan(0);
  194 |       expect(argentina, `Argentina tiene que arrancar en Manual ${M.mercado.hotelMarkup} / ${M.mercado.serviceMarkup}`)
  195 |         .toEqual({ manual: true, hotel: M.mercado.hotelMarkup, servicio: M.mercado.serviceMarkup });
  196 |       r.peru = { hotel: peru.hotel!, servicio: peru.servicio! };
  197 |       r.argentina = { hotel: argentina.hotel!, servicio: argentina.servicio! };
  198 |     });
  199 | 
  200 |     await paso(page, `BackOffice: leer los costos de las tarifas del servicio de Cusco (#${ID_CUSCO})`, async () => {
  201 |       const servicio = new ServicioNuevoPage(page);
  202 |       await servicio.abrir(ID_CUSCO);
  203 |       costos = (await servicio.tarifas()).filter((t) => t.costo !== null);
  204 |       await adjuntarTexto('Costos del servicio', costos.map((c) => `${c.vigencia} | ${c.modalidad} | ${c.pax} | ${c.moneda} ${c.costo}`).join(SALTO));
  205 |       expect(costos.length, `El servicio #${ID_CUSCO} tiene que tener tarifas vigentes con costo`).toBeGreaterThan(0);
  206 |     });
  207 | 
  208 |     await paso(portal, 'Portal: los precios de Cusco son techo(costo / markup de Perú) y se lee Buenos Aires', async () => {
  209 |       const cusco = await leerCusco('Cusco antes');
  210 |       cuscoAntes = cusco.precios;
  211 |       await exigirPrecios(cusco.filas, costos, r.peru.servicio, 'Cusco con el markup heredado de Perú');
  212 |       baAntes = await leer(BUENOS_AIRES, 'Buenos Aires antes');
  213 |     });
  214 | 
  215 |     await paso(portal, 'Portal: Cusco en English cobra techo((costo + recargo) / markup de Perú) en la ficha y en el carrito', async () => {
  216 |       await fichaYCarritoEnIngles(costos, r.peru.servicio, 'Perú por defecto');
  217 |     });
  218 | 
  219 |     try {
  220 |       await paso(page, `Mercado ${M.mercado.id}: llevar Perú a Manual con servicios ${manualPeru}`, async () => {
  221 |         await mercado.guardarMarkupDeLaSucursal(M.mercado.id, PERU, { hotel: r.peru.hotel, servicio: manualPeru });
  222 |       });
  223 | 
  224 |       await paso(portal, `Portal: el servicio de Cusco aplica el markup Manual de Perú (${manualPeru})`, async () => {
  225 |         const cusco = await leerCusco('Cusco con Perú en Manual');
  226 |         await exigirPrecios(cusco.filas, costos, manualPeru, `Cusco con Perú en Manual ${manualPeru}`);
  227 |         await exigir(cuscoAntes, cusco.precios, r.peru.servicio, manualPeru, 'Cusco (proporción)');
  228 |       });
  229 | 
  230 |       await paso(portal, `Portal: Cusco en English con Perú en Manual ${manualPeru}: el recargo también lleva ese markup`, async () => {
  231 |         await fichaYCarritoEnIngles(costos, manualPeru, `Perú en Manual ${manualPeru}`);
  232 |       });
  233 | 
  234 |       await paso(portal, 'Portal: el servicio de Buenos Aires no cambia', async () => {
  235 |         await exigir(baAntes, await leer(BUENOS_AIRES, 'Buenos Aires con Perú en Manual'), r.argentina.servicio, r.argentina.servicio, 'Buenos Aires');
  236 |       });
  237 | 
  238 |       await paso(page, `Mercado ${M.mercado.id}: volver Perú a "Por defecto"`, async () => {
```