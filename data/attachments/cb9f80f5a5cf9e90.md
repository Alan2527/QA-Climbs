# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: webadmin/markup-por-sucursal.spec.ts >> WebAdmin — markup por sucursal >> Mercado: el markup Manual de una sucursal mueve solo los precios de sus países y "Por defecto" vuelve al de la sucursal
- Location: tests/webadmin/markup-por-sucursal.spec.ts:166:7

# Error details

```
Error: Perú por defecto: en Inglés la ficha tiene que cobrar por persona techo((costo + recargo) / 0.92) (US 4739 y 5107)

expect(received).toBe(expected) // Object.is equality

Expected: 96
Received: 94
```

```
Error: Perú por defecto: el carrito tiene que cobrar techo((costo + recargo) / 0.92) x 2 pasajeros (US 4739 y 5107)

expect(received).toBe(expected) // Object.is equality

Expected: 192
Received: 188
```

```
Error: Perú en Manual 0.5: en Inglés la ficha tiene que cobrar por persona techo((costo + recargo) / 0.5) (US 4739 y 5107)

expect(received).toBe(expected) // Object.is equality

Expected: 176
Received: 160
```

```
Error: Perú en Manual 0.5: el carrito tiene que cobrar techo((costo + recargo) / 0.5) x 2 pasajeros (US 4739 y 5107)

expect(received).toBe(expected) // Object.is equality

Expected: 352
Received: 320
```

# Page snapshot

```yaml
- generic [active] [ref=f37e1]:
  - generic [ref=f37e2]:
    - generic [ref=f37e5]:
      - link " facundo@amv.travel" [ref=f37e6] [cursor=pointer]:
        - /url: mailto:facundo@amv.travel
        - generic [ref=f37e7]: 
        - text: facundo@amv.travel
      - link "Emergencia 24hs  +54 9 11 3256 2827" [ref=f37e8] [cursor=pointer]:
        - /url: https://api.whatsapp.com/send/?phone=5491132562827&text=Hola%20AMV%20Travel&type=phone_number&app_absent=0
        - generic [ref=f37e9]: 
        - text: Emergencia 24hs
        - generic [ref=f37e10]: 
        - strong [ref=f37e11]: +54 9 11 3256 2827
      - generic:
        - generic: 
        - text: Entorno de test
    - complementary [ref=f37e12]:
      - generic [ref=f37e14]:
        - link [ref=f37e16] [cursor=pointer]:
          - /url: /online/Default.aspx
        - list [ref=f37e18]:
          - listitem [ref=f37e19]:
            - link "Inicio" [ref=f37e20] [cursor=pointer]:
              - /url: /online/Default.aspx
          - listitem [ref=f37e21]:
            - link "Multidestino" [ref=f37e22] [cursor=pointer]:
              - /url: /online/tourall.aspx?country=10&city=5000&tour=0&resident=false
          - listitem [ref=f37e23]:
            - link "Tarifario" [ref=f37e24] [cursor=pointer]:
              - /url: /online/defaulttariff.aspx?country=10&city=5000&from=04-12-2026&to=04-06-2028&resident=false&tab=tour&tourId=0
          - listitem [ref=f37e25]:
            - link "Cruceros" [ref=f37e26] [cursor=pointer]:
              - /url: /online/cruiseall.aspx
          - listitem [ref=f37e27]:
            - link "Series" [ref=f37e28] [cursor=pointer]:
              - /url: /online/serieAll.aspx
          - listitem [ref=f37e29]:
            - link "Reservas" [ref=f37e30] [cursor=pointer]:
              - /url: /online/bookinghistory.aspx
          - listitem [ref=f37e31]:
            - link "Cotizaciones" [ref=f37e32] [cursor=pointer]:
              - /url: /online/quotehistory.aspx
          - text: 
        - button "Novedades" [ref=f37e34] [cursor=pointer]
        - text:  
        - generic [ref=f37e38]:
          - list [ref=f37e39]:
            - listitem [ref=f37e40]:
              - link [ref=f37e41] [cursor=pointer]:
                - /url: https://qa.amv.travel/online/ShoppingCartPage.aspx
          - list [ref=f37e47]:
            - listitem [ref=f37e48]:
              - link "AUTO-QA " [ref=f37e49] [cursor=pointer]:
                - /url: "#"
                - text: AUTO-QA
                - generic [ref=f37e50]: 
          - list [ref=f37e51]:
            - listitem [ref=f37e52]:
              - link "ES " [ref=f37e53] [cursor=pointer]:
                - /url: "#"
                - generic [ref=f37e54]: ES
                - generic [ref=f37e55]: 
      - generic [ref=f37e58]:
        - generic:
          - generic:
            - generic:
              - generic:
                - generic:
                  - generic: 
                  - text: TARIFARIOS
                - heading "Todas las tarifas, en un solo lugar" [level=1]
                - paragraph: Elegí país y destino, recorré cada sección y cotizá en un clic.
      - generic "Scroll To Top" [ref=f37e69] [cursor=pointer]:
        - img [ref=f37e70]: 
      - generic [ref=f37e77]:
        - generic [ref=f37e79]:
          - list [ref=f37e81]:
            - listitem [ref=f37e82]:
              - link "PAQUETES" [ref=f37e83] [cursor=pointer]:
                - /url: "#tour"
            - listitem [ref=f37e84]:
              - link "EXCURSIONES" [ref=f37e85]:
                - /url: "#excursion"
            - listitem [ref=f37e86]:
              - link "HOTELES" [ref=f37e87] [cursor=pointer]:
                - /url: "#hotel"
            - listitem [ref=f37e88]:
              - link "TRASLADOS" [ref=f37e89] [cursor=pointer]:
                - /url: "#transfer"
            - listitem [ref=f37e90]:
              - link "CENA SHOW" [ref=f37e91] [cursor=pointer]:
                - /url: "#show"
            - listitem [ref=f37e92]:
              - link "CRUCEROS" [ref=f37e93] [cursor=pointer]:
                - /url: "#cruise"
            - listitem [ref=f37e94]:
              - link "OFERTAS" [ref=f37e95] [cursor=pointer]:
                - /url: "#opportunity"
          - generic [ref=f37e98]:
            - generic [ref=f37e99]:
              - paragraph [ref=f37e100]:
                - generic [ref=f37e101]: 
                - strong [ref=f37e102]: País
              - combobox [ref=f37e103]:
                - option "Todos"
                - option "Argentina"
                - option "Bolivia"
                - option "Brasil"
                - option "Chile"
                - option "Paraguay"
                - option "Perú"
                - option "Uruguay"
                - option
                - option "Perú" [selected]
              - combobox [ref=f37e105] [cursor=pointer]:
                - text: 
                - generic [ref=f37e106]: Perú
            - generic [ref=f37e107]:
              - paragraph [ref=f37e108]:
                - generic [ref=f37e109]: 
                - strong [ref=f37e110]: Destino
              - combobox [ref=f37e111]:
                - option "Lima"
                - option "Cusco"
                - option "Arequipa"
                - option "Puno"
                - option "Machu Picchu"
                - option "Valle Sagrado"
                - option "Paracas"
                - option "Ica"
                - option
                - option "Cusco" [selected]
              - generic [ref=f37e113] [cursor=pointer]:
                - text: 
                - generic [ref=f37e114]: Cusco
                - combobox [ref=f37e115]
            - link "Buscar" [ref=f37e117] [cursor=pointer]:
              - /url: javascript:__doPostBack('ctl00$cphMainSlider$ctrlTariffFilterControl$lnkView','')
        - generic [ref=f37e118]:
          - complementary "Filtrar resultados" [ref=f37e119]:
            - generic [ref=f37e120]:
              - generic [ref=f37e121]: 
              - generic [ref=f37e122]: Filtrar resultados
            - generic [ref=f37e123]:
              - generic [ref=f37e124]: Tipo
              - combobox [ref=f37e125]:
                - option "Hoteles"
                - option "Traslados"
                - option "Cena show"
                - option "Cruceros"
                - option "Ofertas"
                - option "Paquetes"
                - option
                - option "Excursiones" [selected]
              - combobox "Tipo" [ref=f37e127] [cursor=pointer]:
                - text: 
                - generic [ref=f37e128]: Excursiones
            - generic [ref=f37e131]:
              - generic: 
              - combobox [ref=f37e132]:
                - option
                - option "AUTO-QA NO TOCAR - Valle Sagrado (Cusco)" [selected]
              - generic [ref=f37e133]:
                - generic [ref=f37e134] [cursor=pointer]:
                  - generic [ref=f37e135]: AUTO-QA NO TOCAR - Valle Sagrado (Cusco)
                  - combobox "Buscar excursiones por nombre" [ref=f37e136]
                - text: 
              - button "Limpiar" [ref=f37e137] [cursor=pointer]:
                - generic [ref=f37e138]: 
          - generic [ref=f37e141]:
            - strong [ref=f37e142]: 1 excursión
            - text: en Cusco
          - generic [ref=f37e144]:
            - generic [ref=f37e153]:
              - generic [ref=f37e155]:
                - generic [ref=f37e156]: 
                - text:  
              - generic [ref=f37e164]:
                - generic [ref=f37e165]:
                  - heading "AUTO-QA NO TOCAR - Valle Sagrado (Cusco) Día completo" [level=2] [ref=f37e166]:
                    - text: AUTO-QA NO TOCAR - Valle Sagrado (Cusco)
                    - generic [ref=f37e167]: Día completo
                  - tabpanel [ref=f37e169]:
                    - generic [ref=f37e170]: "SALIDAS: Diarias DURACIÓN: 12hs aproximadamente DIFICULTAD: Fácil HORARIO: De 6:40hs a 18:40 hs IDIOMA: Español / Inglés OBSERVACIONES: Se recomienda llevar mochila, vestimenta cálida, agua, sombrero, protector solar, lentes de sol, impermeable ligero, barras energéticas…"
                - generic [ref=f37e172]:
                  - generic [ref=f37e173]:
                    - generic [ref=f37e174]: 
                    - text: ES, EN
                  - generic [ref=f37e176]:
                    - generic [ref=f37e177]: 
                    - generic [ref=f37e178]: Todos los días del año
                - generic [ref=f37e179]:
                  - text: 
                  - generic [ref=f37e180]:
                    - link "Ver Detalle" [ref=f37e181] [cursor=pointer]:
                      - /url: javascript:void(0);
                      - generic [ref=f37e182]: 
                      - text: Ver Detalle
                    - link "Ver Tarifario" [ref=f37e183] [cursor=pointer]:
                      - /url: javascript:void(0);
                      - generic [ref=f37e184]: 
                      - text: Ver Tarifario
            - text:                                        
      - text:        
    - complementary
    - generic [ref=f37e188]:
      - generic [ref=f37e189]: AUTO-QA NO TOCAR - Markups
      - generic [ref=f37e190]:
        - generic [ref=f37e191]:
          - generic [ref=f37e192]: 
          - text: Avenida Córdoba 673 1°B
        - link " 54 11 50313060" [ref=f37e193] [cursor=pointer]:
          - /url: tel:54 11 50313060
          - generic [ref=f37e194]: 
          - text: 54 11 50313060
        - link [ref=f37e195] [cursor=pointer]:
          - /url: "mailto:"
    - text:         
  - dialog [ref=f37e199]:
    - generic [ref=f37e200]:
      - heading [level=2] [ref=f37e201]: Tu carrito
      - button [ref=f37e202] [cursor=pointer]:
        - generic [ref=f37e203]: 
    - generic [ref=f37e205]:
      - generic [ref=f37e206]: 
      - generic [ref=f37e207]: Tu carrito está vacío
      - generic [ref=f37e208]: Buscá hoteles, excursiones o traslados y los vas a ver acá.
    - text: 
  - text:                          
```

# Test source

```ts
  52  |  * heredado, con Peru en Manual 0,50 y otra vez al volver a "Por defecto". Buenos Aires tiene que ser
  53  |  * techo(costo / cotizacion / markup de servicios de Argentina) y no cambiar, precio por precio.
  54  |  * El finally deja Peru en "Por defecto" aunque el test falle.
  55  |  */
  56  | test.describe('WebAdmin — markup por sucursal', () => {
  57  |   test.describe.configure({ retries: process.env.CI ? 2 : 0 });
  58  | 
  59  |   let contexto: BrowserContext;
  60  |   let portal: Page;
  61  |   let costosCusco: CostosDelItem;
  62  |   let costosBA: CostosDelItem;
  63  |   let tarifasCusco: TarifaDeServicio[];
  64  | 
  65  |   test.beforeAll(async ({ browser, baseURL }) => {
  66  |     ({ contexto, pagina: portal } = await abrirSesionDeMarkups(browser, baseURL));
  67  |     costosCusco = await leerCostos(browser, { servicio: ID_CUSCO });
  68  |     costosBA = await leerCostos(browser, { servicio: T.excursiones.id });
  69  |     tarifasCusco = await conBackofficeNuevo(browser, (bo) => costosDelServicio(bo, ID_CUSCO));
  70  |   });
  71  | 
  72  |   test.afterAll(async () => {
  73  |     await contexto?.close();
  74  |   });
  75  | 
  76  |   test.beforeEach(() => reiniciarNumeracionDePasos());
  77  | 
  78  |   /** Lee el tarifario y exige techo(costo / cotizacion / markup) en cada precio. */
  79  |   async function leer(item: ItemDelTarifario, costos: CostosDelItem, markup: number, titulo: string): Promise<Map<string, number>> {
  80  |     const filas = (await tarifasDe(portal, item)).map((f) => f.map((c) => c.replace(/\s*Tarifa extendida/gi, '').trim()));
  81  |     await adjuntarTexto(titulo, filas.map((f) => f.join(' | ')).join(SALTO));
  82  |     const precios = porTarifa(filas);
  83  |     expect(precios.size, `${M.usuario.userName} tiene que ver tarifas con importe de "${item.nombre}"`).toBeGreaterThan(0);
  84  |     await exigirImportes(filas, costos, markup * M.usuario.customMarkup, titulo);
  85  |     return precios;
  86  |   }
  87  | 
  88  |   /**
  89  |    * Ficha y carrito de Cusco en el idioma con recargo. US 4739: "el valor final tiene que calcularse
  90  |    * aplicando el markup de la agencia sobre costo + recargo en conjunto, nunca sobre el costo solo";
  91  |    * US 5107: el servicio toma el markup de la sucursal de su pais (Peru). Precio por persona de la
  92  |    * ficha = techo((costo + recargo) / markup de Peru / markup del usuario), y el carrito cobra eso
  93  |    * por los pasajeros. Al final vacia el carrito.
  94  |    */
  95  |   async function fichaYCarritoEnIngles(markup: number, titulo: string) {
  96  |     const inicio = new InicioPage(portal);
  97  |     const servicio = new ServicioPage(portal);
  98  |     const carrito = new CarritoPage(portal);
  99  |     const divisor = markup * M.usuario.customMarkup;
  100 |     const regular = () => servicio.bloquesDeTarifa()
  101 |       .filter({ has: portal.locator('.sd-rate__name', { hasText: /^\s*Regular\s*$/i }) }).first();
  102 |     const valor = (t: string, que: string) => {
  103 |       const v = importeDelPortal(t).valor;
  104 |       expect(v, `${que}: no se pudo leer un importe de "${t}"`).not.toBeNull();
  105 |       return v!;
  106 |     };
  107 |     try {
  108 |       await inicio.abrir();
  109 |       await carrito.vaciar();
  110 |       await inicio.abrir();
  111 |       const panel = await inicio.abrirSolapa('servicios');
  112 |       await servicio.buscar({ panel, pais: PERU, ciudad: CUSCO.destino!, tipo: 'Excursión', fecha: FECHA_CUSCO });
  113 |       await servicio.buscarPorNombre(CUSCO.terminoBusqueda, CUSCO.nombre);
  114 |       await servicio.abrirFicha(CUSCO.nombre.slice(0, 24));
  115 | 
  116 |       const opciones = await portal.locator('#sdLangSelect option').evaluateAll(
  117 |         (os) => os.map((o) => ({ valor: (o as HTMLOptionElement).value, texto: (o.textContent ?? '').trim() })));
  118 |       await adjuntarTexto(`${titulo}: idiomas de la ficha`, opciones.map((o) => `${o.valor}=${o.texto}`).join(' | '));
  119 |       const ingles = opciones.find((o) => IDIOMA_CON_RECARGO.test(o.texto));
  120 |       expect(ingles, `La ficha de Cusco tiene que ofrecer el idioma English. Ofrece: ${opciones.map((o) => o.texto).join(', ')}`).toBeDefined();
  121 |       await portal.locator('#sdLangSelect').selectOption(ingles!.valor);
  122 |       await esperarFinDeCarga(portal);
  123 | 
  124 |       const minimo = Number((await regular().innerText()).match(/M[ií]nimo\s+(\d+)/i)?.[1] ?? 1);
  125 |       const pax = Math.max(2, minimo);
  126 |       await regular().locator(servicio.comboPax).selectOption(String(pax));
  127 |       await esperarFinDeCarga(portal);
  128 |       const totalFicha = await servicio.esperarTotal();
  129 |       const precioFicha = valor(await regular().locator('.sd-rate__price-val').first().innerText(), 'Precio por persona de la ficha');
  130 | 
  131 |       const tarifa = tarifaVigente(tarifasCusco, 'Regular', FECHA_CUSCO, pax);
  132 |       expect(tarifa, `Cusco tiene que tener una tarifa Regular vigente el ${FECHA_CUSCO.toLocaleDateString('es-AR')}`).toBeDefined();
  133 |       const recargo = tarifa!.recargos.find((r) => mismoIdioma(r.idioma, ingles!.texto));
  134 |       expect(recargo, `La tarifa Regular de Cusco tiene que tener recargo para ${ingles!.texto}`).toBeDefined();
  135 |       const esperado = precioConIdioma(tarifa!, ingles!.texto, divisor, pax)!;
  136 | 
  137 |       await servicio.agregarAlCarrito();
  138 |       await carrito.irAlCarrito();
  139 |       const fila = portal.locator(carrito.filas).filter({ hasText: CUSCO.terminoBusqueda });
  140 |       await expect(fila, 'El carrito tiene que traer el servicio de Cusco').toHaveCount(1);
  141 |       const lineaTxt = await fila.locator('.ct-row__total').innerText();
  142 |       const linea = valor(lineaTxt, 'Linea del carrito');
  143 |       await adjuntarTexto(`${titulo}: ficha y carrito en ${ingles!.texto}`, [
  144 |         `Tarifa del BO: ${tarifa!.vigencia} | ${tarifa!.moneda} ${tarifa!.costo} | recargo ${JSON.stringify(recargo)}`,
  145 |         `Markup de Peru ${markup} x usuario ${M.usuario.customMarkup} = ${divisor}`,
  146 |         `Esperado por persona: techo((costo + recargo) / ${divisor}) = ${esperado}`,
  147 |         `Ficha: por persona ${precioFicha}, total ${totalFicha} (${pax} pax)`,
  148 |         `Carrito: ${lineaTxt.trim()}`,
  149 |       ].join(SALTO));
  150 |       await conResaltado(portal, fila, `${titulo}: linea del carrito en ${ingles!.texto}`, () => {
  151 |         expect.soft(precioFicha, `${titulo}: en ${ingles!.texto} la ficha tiene que cobrar por persona techo((costo + recargo) / ${divisor}) (US 4739 y 5107)`).toBe(esperado);
> 152 |         expect.soft(linea, `${titulo}: el carrito tiene que cobrar techo((costo + recargo) / ${divisor}) x ${pax} pasajeros (US 4739 y 5107)`).toBe(esperado * pax);
      |                                                                                                                                                ^ Error: Perú en Manual 0.5: el carrito tiene que cobrar techo((costo + recargo) / 0.5) x 2 pasajeros (US 4739 y 5107)
  153 |       });
  154 |     } finally {
  155 |       await inicio.abrir().catch(() => {});
  156 |       await carrito.vaciar().catch(() => {});
  157 |     }
  158 |   }
  159 | 
  160 |   async function mismosPrecios(antes: Map<string, number>, despues: Map<string, number>, que: string) {
  161 |     const { lineas, fuera } = compararPrecios(antes, despues, 1, 1);
  162 |     await adjuntarTexto(`Comparacion: ${que}`, lineas.join(SALTO));
  163 |     expect(fuera, `${que}: tarifas que cambiaron` + SALTO + fuera.join(SALTO)).toEqual([]);
  164 |   }
  165 | 
  166 |   test('Mercado: el markup Manual de una sucursal mueve solo los precios de sus países y "Por defecto" vuelve al de la sucursal', async ({ page }) => {
  167 |     test.setTimeout(600_000);
  168 |     const admin = new WebAdminMarkupsPage(page);
  169 |     const manualPeru = 0.5;
  170 |     let peru = { manual: false, hotel: null as number | null, servicio: null as number | null };
  171 |     let argentina = { ...peru };
  172 |     let cuscoAntes = new Map<string, number>();
  173 |     let baAntes = new Map<string, number>();
  174 | 
  175 |     await paso(page, `Mercado ${M.mercado.id}: Perú en "Por defecto" y Argentina en Manual`, async () => {
  176 |       await admin.abrirMercado(M.mercado.id);
  177 |       peru = await admin.markupDeLaSucursalDelMercado(PERU);
  178 |       argentina = await admin.markupDeLaSucursalDelMercado(ARGENTINA);
  179 |       await adjuntarTexto('Punto de partida', `Perú: ${JSON.stringify(peru)}` + SALTO + `Argentina: ${JSON.stringify(argentina)}`);
  180 |       expect(peru.manual, `Perú tiene que arrancar en "Por defecto" en el mercado ${M.mercado.id}`).toBe(false);
  181 |       expect(peru.servicio, 'Perú tiene que mostrar el markup de servicios que hereda de su sucursal').toBeGreaterThan(0);
  182 |       expect(argentina, `Argentina tiene que arrancar en Manual ${M.mercado.hotelMarkup} / ${M.mercado.serviceMarkup}`)
  183 |         .toEqual({ manual: true, hotel: M.mercado.hotelMarkup, servicio: M.mercado.serviceMarkup });
  184 |     });
  185 | 
  186 |     await paso(portal, 'Portal: Cusco es techo(costo / markup de Perú) y Buenos Aires techo(costo / markup de Argentina)', async () => {
  187 |       cuscoAntes = await leer(CUSCO, costosCusco, peru.servicio!, 'Cusco con el markup heredado de Perú');
  188 |       baAntes = await leer(BUENOS_AIRES, costosBA, argentina.servicio!, 'Buenos Aires antes');
  189 |     });
  190 | 
  191 |     await paso(portal, 'Portal: Cusco en English cobra techo((costo + recargo) / markup de Perú) en la ficha y en el carrito', async () => {
  192 |       await fichaYCarritoEnIngles(peru.servicio!, 'Perú por defecto');
  193 |     });
  194 | 
  195 |     try {
  196 |       await paso(page, `Mercado ${M.mercado.id}: llevar Perú a Manual con servicios ${manualPeru}`, async () => {
  197 |         await admin.guardarSucursalDelMercado(M.mercado.id, PERU, { hotel: peru.hotel!, servicio: manualPeru });
  198 |       });
  199 | 
  200 |       await paso(portal, `Portal: Cusco aplica el markup Manual de Perú (${manualPeru})`, async () => {
  201 |         await leer(CUSCO, costosCusco, manualPeru, `Cusco con Perú en Manual ${manualPeru}`);
  202 |       });
  203 | 
  204 |       await paso(portal, `Portal: Cusco en English con Perú en Manual ${manualPeru}: el recargo también lleva ese markup`, async () => {
  205 |         await fichaYCarritoEnIngles(manualPeru, `Perú en Manual ${manualPeru}`);
  206 |       });
  207 | 
  208 |       await paso(portal, 'Portal: Buenos Aires no cambia', async () => {
  209 |         await mismosPrecios(baAntes, await leer(BUENOS_AIRES, costosBA, argentina.servicio!, 'Buenos Aires con Perú en Manual'), 'Buenos Aires');
  210 |       });
  211 | 
  212 |       await paso(page, `Mercado ${M.mercado.id}: volver Perú a "Por defecto"`, async () => {
  213 |         await admin.guardarSucursalDelMercado(M.mercado.id, PERU, 'Por defecto');
  214 |         expect(await admin.markupDeLaSucursalDelMercado(PERU), `En "Por defecto" Perú tiene que volver a heredar ${peru.hotel} / ${peru.servicio}`)
  215 |           .toEqual(peru);
  216 |       });
  217 | 
  218 |       await paso(portal, 'Portal: Cusco vuelve al markup de la sucursal', async () => {
  219 |         await mismosPrecios(cuscoAntes, await leer(CUSCO, costosCusco, peru.servicio!, 'Cusco con Perú otra vez en Por defecto'), 'Cusco');
  220 |       });
  221 |     } finally {
  222 |       await paso(page, `Restaurar Perú en "Por defecto" en el mercado ${M.mercado.id}`, async () => {
  223 |         await admin.guardarSucursalDelMercado(M.mercado.id, PERU, 'Por defecto');
  224 |       });
  225 |     }
  226 |   });
  227 | });
  228 | 
```