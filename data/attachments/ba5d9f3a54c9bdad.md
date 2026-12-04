# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: bloque-b/multiidioma-reservas.spec.ts >> Reservas — multiidioma >> Carrito y checkout: el servicio se muestra en el idioma elegido
- Location: tests/bloque-b/multiidioma-reservas.spec.ts:85:7

# Error details

```
Error: En Inglés el carrito tiene que mostrar el nombre de ese idioma, el que tiene cargado ServiceDetail

expect(received).toContain(expected) // indexOf

Expected substring: "AUTO-QA NO TOCAR - Tigre and Delta"
Received string:    "AUTO-QA NO TOCAR - Tigre y Delta"

expect(received).toBe(expected) // Object.is equality

Expected: true
Received: false
```

```
Error: En Inglés el checkout tiene que mostrar el nombre de ese idioma

expect(received).toContain(expected) // indexOf

Expected substring: "AUTO-QA NO TOCAR - Tigre and Delta"
Received string:    "AUTO-QA NO TOCAR - Tigre y Delta"

expect(received).toBe(expected) // Object.is equality

Expected: true
Received: false
```

```
Error: En Portugués el carrito tiene que mostrar el nombre de ese idioma, el que tiene cargado ServiceDetail

expect(received).toContain(expected) // indexOf

Expected substring: "AUTO-QA NO TOCAR - TIGRE E DELTA"
Received string:    "AUTO-QA NO TOCAR - Tigre y Delta"

expect(received).toBe(expected) // Object.is equality

Expected: true
Received: false
```

```
Error: En Portugués el checkout tiene que mostrar el nombre de ese idioma

expect(received).toContain(expected) // indexOf

Expected substring: "AUTO-QA NO TOCAR - TIGRE E DELTA"
Received string:    "AUTO-QA NO TOCAR - Tigre y Delta"

expect(received).toBe(expected) // Object.is equality

Expected: true
Received: false
```

# Page snapshot

```yaml
- generic [active] [ref=f20e1]:
  - generic [ref=f20e2]:
    - generic [ref=f20e4]:
      - generic [ref=f20e5]:
        - link " hello@amv.travel" [ref=f20e6] [cursor=pointer]:
          - /url: mailto:hello@amv.travel
          - generic [ref=f20e7]: 
          - text: hello@amv.travel
        - link "Emergencia 24hs  +54 9 11 3256 2827" [ref=f20e8] [cursor=pointer]:
          - /url: https://api.whatsapp.com/send/?phone=5491132562827&text=Hola%20AMV%20Travel&type=phone_number&app_absent=0
          - generic [ref=f20e9]: 
          - text: Emergencia 24hs
          - generic [ref=f20e10]: 
          - strong [ref=f20e11]: +54 9 11 3256 2827
        - generic:
          - generic: 
          - text: Entorno de test
      - generic [ref=f20e13]:
        - combobox [ref=f20e14]:
          - option "Buscar agencia..." [selected]
        - generic [ref=f20e16]:
          - combobox "Buscar agencia..." [ref=f20e17]
          - generic "Volver a mi agencia" [ref=f20e18] [cursor=pointer]: ⨯
        - combobox [ref=f20e19]:
          - option "Usuario" [selected]
        - combobox [ref=f20e21] [cursor=pointer]:
          - text: 
          - generic [ref=f20e22]: Usuario
        - text:  
    - complementary [ref=f20e23]:
      - generic [ref=f20e25]:
        - link [ref=f20e27] [cursor=pointer]:
          - /url: /online/Default.aspx
        - list [ref=f20e29]:
          - listitem [ref=f20e30]:
            - link "Inicio" [ref=f20e31] [cursor=pointer]:
              - /url: /online/Default.aspx
          - listitem [ref=f20e32]:
            - link "Multidestino" [ref=f20e33] [cursor=pointer]:
              - /url: /online/tourall.aspx?country=10&city=5000&tour=0&resident=false
          - listitem [ref=f20e34]:
            - link "Tarifario" [ref=f20e35] [cursor=pointer]:
              - /url: /online/defaulttariff.aspx?country=10&city=5000&from=04-12-2026&to=04-06-2028&resident=false&tab=tour&tourId=0
          - listitem [ref=f20e36]:
            - link "Cruceros" [ref=f20e37] [cursor=pointer]:
              - /url: /online/cruiseall.aspx
          - listitem [ref=f20e38]:
            - link "Series" [ref=f20e39] [cursor=pointer]:
              - /url: /online/serieAll.aspx
          - listitem [ref=f20e40]:
            - link "Reservas" [ref=f20e41] [cursor=pointer]:
              - /url: /online/bookinghistory.aspx
          - listitem [ref=f20e42]:
            - link "Cotizaciones" [ref=f20e43] [cursor=pointer]:
              - /url: /online/quotehistory.aspx
          - text: 
        - button "Novedades" [ref=f20e45] [cursor=pointer]
        - text:  
        - generic [ref=f20e49]:
          - list [ref=f20e50]:
            - listitem [ref=f20e51]:
              - link [ref=f20e52] [cursor=pointer]:
                - /url: https://qa.amv.travel/online/ShoppingCartPage.aspx
          - list [ref=f20e58]:
            - listitem [ref=f20e59]:
              - link "M 0,50 " [ref=f20e60] [cursor=pointer]:
                - /url: "#"
                - generic [ref=f20e61]:
                  - generic [ref=f20e62]: M 0,50
                  - generic [ref=f20e63]: 
          - list [ref=f20e64]:
            - listitem [ref=f20e65]:
              - link "AUTO-QA " [ref=f20e66] [cursor=pointer]:
                - /url: "#"
                - text: AUTO-QA
                - generic [ref=f20e67]: 
          - list [ref=f20e68]:
            - listitem [ref=f20e69]:
              - link "ES " [ref=f20e70] [cursor=pointer]:
                - /url: "#"
                - generic [ref=f20e71]: ES
                - generic [ref=f20e72]: 
      - generic [ref=f20e73]:
        - generic [ref=f20e74]:
          - generic [ref=f20e75]:
            - generic [ref=f20e76]: 
            - generic [ref=f20e77]: TU OPERACIÓN, EN UN SOLO LUGAR
          - heading "Diseña, cotiza y reserva desde un solo lugar" [level=1] [ref=f20e78]
          - paragraph [ref=f20e79]: Paquetes, hoteles y servicios, con tarifas del día y disponibilidad en línea.
        - generic [ref=f20e81]:
          - tablist [ref=f20e83]:
            - tab " MULTIDESTINO" [ref=f20e84] [cursor=pointer]:
              - text: 
              - generic [ref=f20e85]: MULTIDESTINO
            - tab " HOTELES" [ref=f20e86] [cursor=pointer]:
              - text: 
              - generic [ref=f20e87]: HOTELES
            - tab " SERVICIOS" [ref=f20e88]:
              - text: 
              - generic [ref=f20e89]: SERVICIOS
            - tab " OFERTAS" [ref=f20e90] [cursor=pointer]:
              - text: 
              - generic [ref=f20e91]: OFERTAS
          - generic [ref=f20e92]:
            - text:               
            - generic [ref=f20e93]:
              - generic [ref=f20e94]:
                - generic [ref=f20e97]:
                  - generic [ref=f20e98]:  País
                  - combobox [ref=f20e99]:
                    - option "Bolivia"
                    - option "Brasil"
                    - option "Chile"
                    - option "Paraguay"
                    - option "Perú"
                    - option "Uruguay"
                    - option "Argentina" [selected]
                  - combobox [ref=f20e101] [cursor=pointer]:
                    - text: 
                    - generic [ref=f20e102]: Argentina
                - generic [ref=f20e105]:
                  - generic [ref=f20e106]:  Ciudad
                  - combobox [ref=f20e107]:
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
                  - generic [ref=f20e109] [cursor=pointer]:
                    - text: 
                    - generic [ref=f20e110]: Buenos Aires
                    - combobox [ref=f20e111]
                - generic [ref=f20e114]:
                  - generic [ref=f20e115]:  Check-In
                  - paragraph [ref=f20e116]:
                    - textbox [ref=f20e117]: 04/12/2026
                    - text: 
              - generic [ref=f20e118]:
                - generic [ref=f20e121]:
                  - generic [ref=f20e122]:  Tipo
                  - combobox [ref=f20e123]:
                    - option "Traslados"
                    - option "Cena Show"
                    - option "Excursión" [selected]
                  - combobox [ref=f20e125] [cursor=pointer]:
                    - text: 
                    - generic [ref=f20e126]: Excursión
                - text: 
                - button "Buscar" [ref=f20e129] [cursor=pointer]
            - text:         
    - complementary
    - generic [ref=f20e130]:
      - generic [ref=f20e132]:
        - generic [ref=f20e133]: Destacados
        - heading "Hotsale" [level=2] [ref=f20e134]
        - paragraph [ref=f20e135]: Promos imperdibles 80% off
      - generic [ref=f20e136]:
        - link "Excursión  City Tour Mendoza Medio día Desde USD36 por persona" [ref=f20e137] [cursor=pointer]:
          - /url: https://qa.amv.travel/online/defaulttariff.aspx?country=10&city=5005&from=04-12-2026&to=04-06-2028&tab=excursion&service=1239
          - generic [ref=f20e138]:
            - generic [ref=f20e139]:
              - generic [ref=f20e140]: 
              - text: Excursión
            - generic [ref=f20e141]: 
          - generic [ref=f20e144]:
            - heading "City Tour" [level=3] [ref=f20e145]
            - paragraph [ref=f20e146]:
              - generic [ref=f20e147]: 
              - text: Mendoza
            - generic [ref=f20e148]: Medio día
            - generic [ref=f20e150]:
              - generic [ref=f20e151]:
                - generic [ref=f20e152]: Desde
                - generic [ref=f20e154]: USD36
                - generic [ref=f20e155]: por persona
              - generic [ref=f20e156]: 
        - link "Hotel  Sheraton Buenos Aires Buenos Aires 5* Desde A requerir USD414 por noche, 2 adultos" [ref=f20e158] [cursor=pointer]:
          - /url: https://qa.amv.travel/online/hotellanding.aspx?hotel=5008
          - generic [ref=f20e159]:
            - generic [ref=f20e160]:
              - generic [ref=f20e161]: 
              - text: Hotel
            - generic [ref=f20e162]: 
          - generic [ref=f20e165]:
            - heading "Sheraton Buenos Aires" [level=3] [ref=f20e166]
            - paragraph [ref=f20e167]:
              - generic [ref=f20e168]: 
              - text: Buenos Aires
            - generic [ref=f20e169]: 5*
            - generic [ref=f20e171]:
              - generic [ref=f20e172]:
                - generic [ref=f20e173]:
                  - generic [ref=f20e174]: Desde
                  - generic [ref=f20e175]: A requerir
                - generic [ref=f20e176]: USD414
                - generic [ref=f20e177]: por noche, 2 adultos
              - generic [ref=f20e178]: 
        - link "Traslado  Aeropuerto / Hotel Cusco Desde USD14 por persona" [ref=f20e180] [cursor=pointer]:
          - /url: https://qa.amv.travel/online/defaulttariff.aspx?country=165&city=5115&from=04-12-2026&to=04-06-2028&tab=transfer&service=2419
          - generic [ref=f20e181]:
            - generic [ref=f20e182]:
              - generic [ref=f20e183]: 
              - text: Traslado
            - generic [ref=f20e184]: 
          - generic [ref=f20e187]:
            - heading "Aeropuerto / Hotel" [level=3] [ref=f20e188]
            - paragraph [ref=f20e189]:
              - generic [ref=f20e190]: 
              - text: Cusco
            - generic [ref=f20e191]:
              - generic [ref=f20e192]:
                - generic [ref=f20e193]: Desde
                - generic [ref=f20e195]: USD14
                - generic [ref=f20e196]: por persona
              - generic [ref=f20e197]: 
    - generic [ref=f20e199]:
      - generic [ref=f20e201]:
        - generic [ref=f20e202]: Destinos
        - heading "Dónde estamos operando" [level=2] [ref=f20e203]
        - paragraph [ref=f20e204]: Elegí un país y abrí su tarifario completo.
      - generic [ref=f20e205]:
        - link "Argentina Argentina 34 destinos" [ref=f20e206] [cursor=pointer]:
          - /url: /online/defaulttariff.aspx?country=10&city=0&from=04-12-2026&to=04-06-2028&tab=tour&tourId=0
          - img "Argentina" [ref=f20e207]
          - generic [ref=f20e208]:
            - heading "Argentina" [level=3] [ref=f20e209]
            - generic [ref=f20e210]:
              - generic [ref=f20e211]: 
              - generic [ref=f20e212]: 34 destinos
        - link "Perú Perú 17 destinos" [ref=f20e213] [cursor=pointer]:
          - /url: /online/defaulttariff.aspx?country=165&city=0&from=04-12-2026&to=04-06-2028&tab=tour&tourId=0
          - img "Perú" [ref=f20e214]
          - generic [ref=f20e215]:
            - heading "Perú" [level=3] [ref=f20e216]
            - generic [ref=f20e217]:
              - generic [ref=f20e218]: 
              - generic [ref=f20e219]: 17 destinos
        - link "Chile Chile 13 destinos" [ref=f20e220] [cursor=pointer]:
          - /url: /online/defaulttariff.aspx?country=43&city=0&from=04-12-2026&to=04-06-2028&tab=tour&tourId=0
          - img "Chile" [ref=f20e221]
          - generic [ref=f20e222]:
            - heading "Chile" [level=3] [ref=f20e223]
            - generic [ref=f20e224]:
              - generic [ref=f20e225]: 
              - generic [ref=f20e226]: 13 destinos
        - link "Brasil Brasil 7 destinos" [ref=f20e227] [cursor=pointer]:
          - /url: /online/defaulttariff.aspx?country=30&city=0&from=04-12-2026&to=04-06-2028&tab=tour&tourId=0
          - img "Brasil" [ref=f20e228]
          - generic [ref=f20e229]:
            - heading "Brasil" [level=3] [ref=f20e230]
            - generic [ref=f20e231]:
              - generic [ref=f20e232]: 
              - generic [ref=f20e233]: 7 destinos
        - link "Bolivia Bolivia 5 destinos" [ref=f20e234] [cursor=pointer]:
          - /url: /online/defaulttariff.aspx?country=26&city=0&from=04-12-2026&to=04-06-2028&tab=tour&tourId=0
          - img "Bolivia" [ref=f20e235]
          - generic [ref=f20e236]:
            - heading "Bolivia" [level=3] [ref=f20e237]
            - generic [ref=f20e238]:
              - generic [ref=f20e239]: 
              - generic [ref=f20e240]: 5 destinos
        - link "Uruguay Uruguay 3 destinos" [ref=f20e241] [cursor=pointer]:
          - /url: /online/defaulttariff.aspx?country=224&city=0&from=04-12-2026&to=04-06-2028&tab=tour&tourId=0
          - img "Uruguay" [ref=f20e242]
          - generic [ref=f20e243]:
            - heading "Uruguay" [level=3] [ref=f20e244]
            - generic [ref=f20e245]:
              - generic [ref=f20e246]: 
              - generic [ref=f20e247]: 3 destinos
        - link "Paraguay Paraguay 2 destinos" [ref=f20e248] [cursor=pointer]:
          - /url: /online/defaulttariff.aspx?country=164&city=0&from=04-12-2026&to=04-06-2028&tab=tour&tourId=0
          - img "Paraguay" [ref=f20e249]
          - generic [ref=f20e250]:
            - heading "Paraguay" [level=3] [ref=f20e251]
            - generic [ref=f20e252]:
              - generic [ref=f20e253]: 
              - generic [ref=f20e254]: 2 destinos
        - link "Buscar en todo el tarifario Paquetes, hoteles, excursiones, traslados y cruceros en una sola pantalla." [ref=f20e255] [cursor=pointer]:
          - /url: /online/defaulttariff.aspx?country=10&city=5000&from=04-12-2026&to=04-06-2028&tab=tour&tourId=0
          - generic [ref=f20e256]: 
          - generic [ref=f20e258]:
            - strong [ref=f20e259]: Buscar en todo el tarifario
            - generic [ref=f20e260]: Paquetes, hoteles, excursiones, traslados y cruceros en una sola pantalla.
          - generic [ref=f20e261]: 
    - generic [ref=f20e266]:
      - generic [ref=f20e267]: AMV. TRAVEL
      - generic [ref=f20e268]:
        - generic [ref=f20e269]:
          - generic [ref=f20e270]: 
          - text: Avenida Córdoba 673 1°B
        - link " 54 11 50313060" [ref=f20e271] [cursor=pointer]:
          - /url: tel:54 11 50313060
          - generic [ref=f20e272]: 
          - text: 54 11 50313060
        - link "hello@amv.travel" [ref=f20e273] [cursor=pointer]:
          - /url: mailto:hello@amv.travel
    - text:      
  - dialog [ref=f20e277]:
    - generic [ref=f20e278]:
      - heading [level=2] [ref=f20e279]: Tu carrito
      - button [ref=f20e280] [cursor=pointer]:
        - generic [ref=f20e281]: 
    - generic [ref=f20e283]:
      - generic [ref=f20e284]: 
      - generic [ref=f20e285]: Tu carrito está vacío
      - generic [ref=f20e286]: Buscá hoteles, excursiones o traslados y los vas a ver acá.
    - text: 
```

# Test source

```ts
  297 |  *         AdvisorHelper.RoundUp(x, 0)              => Math.Ceiling(x)
  298 |  *
  299 |  * Con markup 0,50: 68,20 / 0,50 = 136,40 -> 137
  300 |  */
  301 | export function precioMostrado(totalRate: number, markup: number): number {
  302 |   const conMarkup = markup > 0 ? totalRate / markup : totalRate;
  303 |   // Se redondea a 2 antes de Ceiling para evitar arrastres binarios (136.39999...).
  304 |   return Math.ceil(Number(conMarkup.toFixed(2)));
  305 | }
  306 | 
  307 | /**
  308 |  * Marca un elemento con un recuadro rojo y adjunta la captura.
  309 |  *
  310 |  * Se usa cuando una validacion falla: el reporte muestra la pantalla con el
  311 |  * componente o el dato problematico senalado, en vez de una captura donde hay
  312 |  * que adivinar que esta mal.
  313 |  *
  314 |  * Si el elemento no existe (es lo que suele fallar), se resalta el contenedor
  315 |  * de respaldo para al menos ubicar la zona.
  316 |  */
  317 | export async function resaltarYCapturar(
  318 |   page: Page,
  319 |   locator: Locator,
  320 |   nombre: string,
  321 |   respaldo?: Locator,
  322 | ) {
  323 |   const marcar = async (loc: Locator) => {
  324 |     await loc.first().evaluate((el) => {
  325 |       const e = el as HTMLElement;
  326 |       // En una fila de tabla el outline se dibuja solo arriba y abajo: las celdas
  327 |       // no lo heredan. Por eso ahi se pinta cada td y se cierra el recuadro a mano.
  328 |       if (e.tagName === 'TR') {
  329 |         const celdas = Array.from(e.querySelectorAll('td, th')) as HTMLElement[];
  330 |         celdas.forEach((c, i) => {
  331 |           c.style.backgroundColor = 'rgba(225, 29, 72, 0.12)';
  332 |           c.style.borderTop = '3px solid #e11d48';
  333 |           c.style.borderBottom = '3px solid #e11d48';
  334 |           if (i === 0) c.style.borderLeft = '3px solid #e11d48';
  335 |           if (i === celdas.length - 1) c.style.borderRight = '3px solid #e11d48';
  336 |         });
  337 |       } else {
  338 |         e.style.outline = '4px solid #e11d48';
  339 |         e.style.outlineOffset = '2px';
  340 |         e.style.boxShadow = '0 0 0 6px rgba(225, 29, 72, 0.25)';
  341 |       }
  342 | 
  343 |       // Los tooltips solo se ven al pasar el mouse, asi que en una captura no
  344 |       // salen nunca: si el elemento resaltado tiene uno adentro, se fuerza a
  345 |       // mostrarlo. Sin esto, el reporte marcaba en rojo un icono y no se veia el
  346 |       // texto que estaba mal.
  347 |       e.querySelectorAll('.tariff-op-tooltip').forEach((t) => {
  348 |         const tip = t as HTMLElement;
  349 |         tip.style.display = 'block';
  350 |         tip.style.visibility = 'visible';
  351 |         tip.style.opacity = '1';
  352 |         tip.style.position = 'static';
  353 |         tip.style.background = '#111827';
  354 |         tip.style.color = '#f9fafb';
  355 |         tip.style.padding = '6px 10px';
  356 |         tip.style.borderRadius = '6px';
  357 |         tip.style.marginTop = '6px';
  358 |       });
  359 | 
  360 |       e.scrollIntoView({ block: 'center', inline: 'center' });
  361 |     });
  362 |   };
  363 | 
  364 |   try {
  365 |     if (await locator.count()) await marcar(locator);
  366 |     else if (respaldo && (await respaldo.count())) await marcar(respaldo);
  367 |   } catch {
  368 |     // Un elemento que desaparece entre el conteo y el marcado no debe tapar
  369 |     // el error real: se adjunta la captura igual.
  370 |   }
  371 |   await adjuntarCaptura(page, nombre, true);
  372 |   hayCapturaDeFalla = true;
  373 | }
  374 | 
  375 | /**
  376 |  * Corre una comparacion y, si falla, marca en rojo la zona que la origino, la
  377 |  * adjunta al reporte y la registra como **fallo blando**.
  378 |  *
  379 |  * Blando y no duro a proposito: una diferencia de contenido no impide seguir
  380 |  * mirando el resto de la pantalla. Antes, el primer texto que no coincidia
  381 |  * dejaba sin ejecutar todos los pasos siguientes y habia que corregir y volver a
  382 |  * correr para ver el resto. El test igual termina en rojo: Playwright acumula
  383 |  * los `expect.soft` y falla al cerrar.
  384 |  *
  385 |  * Vivio duplicado en los ocho archivos de test hasta el 2026-09-05. Se dejo asi
  386 |  * mientras los bloques se iban terminando de a uno, para no tocar lo que ya
  387 |  * estaba en verde; una vez cerrados los tres, no habia razon para mantener ocho
  388 |  * copias de las mismas diez lineas.
  389 |  */
  390 | export async function conResaltado(
  391 |   page: Page, locator: Locator, etiqueta: string, fn: () => void | Promise<void>,
  392 | ) {
  393 |   try {
  394 |     await fn();
  395 |   } catch (error) {
  396 |     await resaltarYCapturar(page, locator, `FALLA: ${etiqueta}`);
> 397 |     expect.soft(false, (error as Error).message).toBe(true);
      |                                                  ^ Error: En Portugués el checkout tiene que mostrar el nombre de ese idioma
  398 |   }
  399 | }
  400 | 
  401 | /**
  402 |  * Convierte el sello de la corrida a letras, para poder usarlo en un nombre.
  403 |  *
  404 |  * **Desde el rediseño del 2026-09-05 el checkout de CustomTours rechaza nombres y
  405 |  * apellidos con digitos**: `TourPassangerControl.ascx.cs:199` valida
  406 |  * `!valor.Any(char.IsDigit)`. Y la unica senial es que el campo se pinta con
  407 |  * `border-danger` — no hay ningun mensaje. La reserva simplemente no se guarda: el
  408 |  * postback vuelve 200, la pantalla se redibuja igual y no queda nada en el log.
  409 |  *
  410 |  * La suite necesita que el apellido siga siendo unico por corrida, porque es como
  411 |  * se ubican despues las reservas que deja —sobre todo la de series, que viaja sin
  412 |  * referencia—. Se mapea cada digito a una letra (0 -> A, 1 -> B, ... 9 -> J), asi
  413 |  * el marcador sigue siendo unico y se puede volver al sello leyendolo al reves.
  414 |  */
  415 | export function selloEnLetras(sello: string): string {
  416 |   return sello.replace(/\d/g, (d) => 'ABCDEFGHIJ'[Number(d)]);
  417 | }
  418 | 
  419 | /**
  420 |  * Codigo de una reserva tal como lo muestra el portal.
  421 |  *
  422 |  * Desde el rediseno del historial (deploy del 2026-09-26) el enlace de cada
  423 |  * reserva envuelve la fila entera: su texto trae el codigo y, debajo, la fecha,
  424 |  * el pasajero, la agencia, el estado y el importe. El codigo es la primera
  425 |  * linea. Desde el 2026-09-30 el prefijo sale de la sucursal del file
  426 |  * (`BO_Branch.FilePrefix`), asi que no se fija "BO": se exige un prefijo de
  427 |  * letras y el numero.
  428 |  */
  429 | export function codigoDeReserva(texto: string): string {
  430 |   const primera = (texto || '').split(/\r?\n/).map((l) => l.trim()).find(Boolean) ?? '';
  431 |   expect(primera, 'El codigo de la reserva tiene que ser un prefijo de letras y un numero')
  432 |     .toMatch(/^[A-Z]+\d+$/);
  433 |   return primera;
  434 | }
  435 | 
  436 | /**
  437 |  * Numero de un importe del portal, venga con coma o con punto de miles.
  438 |  *
  439 |  * Hasta el 2026-09-28 el portal escribia "USD 2,578" y "M 0.50"; el 2026-10-10
  440 |  * escribe "USD 2.578" y "M 0,50". No se ato a ninguno de los dos:
  441 |  *   - con punto y coma a la vez, el que va ultimo es el decimal;
  442 |  *   - con uno solo, si cada grupo que separa tiene exactamente 3 cifras es de
  443 |  *     miles ("2.578", "10.139", "2,578"); si no, es decimal ("0,50", "0.50").
  444 |  * Un importe de tres cifras exactas despues del separador se lee como miles: el
  445 |  * portal no muestra tres decimales.
  446 |  */
  447 | export function numeroDelPortal(texto: string): number | null {
  448 |   const limpio = (texto || '').replace(/[^\d.,-]/g, '');
  449 |   if (!/\d/.test(limpio)) return null;
  450 |   let entero = limpio;
  451 |   let decimales = '';
  452 |   const ultimoPunto = limpio.lastIndexOf('.');
  453 |   const ultimaComa = limpio.lastIndexOf(',');
  454 |   if (ultimoPunto >= 0 && ultimaComa >= 0) {
  455 |     const corte = Math.max(ultimoPunto, ultimaComa);
  456 |     entero = limpio.slice(0, corte);
  457 |     decimales = limpio.slice(corte + 1);
  458 |   } else if (ultimoPunto >= 0 || ultimaComa >= 0) {
  459 |     const sep = ultimoPunto >= 0 ? '.' : ',';
  460 |     const partes = limpio.split(sep);
  461 |     const sonMiles = partes.slice(1).every((p) => p.length === 3);
  462 |     if (!sonMiles) {
  463 |       entero = partes.slice(0, -1).join('');
  464 |       decimales = partes[partes.length - 1];
  465 |     }
  466 |   }
  467 |   const valor = Number(entero.replace(/[.,]/g, '') + (decimales ? '.' + decimales : ''));
  468 |   return Number.isFinite(valor) ? valor : null;
  469 | }
  470 | 
  471 | /**
  472 |  * Saca los separadores de miles de los importes de un texto, para comparar una
  473 |  * fila de pantalla contra la linea base sin depender del formato del dia:
  474 |  * "USD 4,870" y "USD 4.870" quedan los dos "USD 4870". Solo toca grupos de
  475 |  * exactamente 3 cifras pegados a otra cifra, asi que las fechas (01/10/2026) y
  476 |  * los decimales ("0,50") no cambian.
  477 |  */
  478 | export function sinSeparadorDeMiles(texto: string): string {
  479 |   let previo: string;
  480 |   let actual = texto;
  481 |   do {
  482 |     previo = actual;
  483 |     actual = actual.replace(/(\d)[.,](\d{3})(?!\d)/g, '$1$2');
  484 |   } while (actual !== previo);
  485 |   return actual;
  486 | }
  487 | 
  488 | /**
  489 |  * Nacionalidad de un pasajero, en el checkout o en el carrito del multidestino.
  490 |  *
  491 |  * Desde el deploy del 2026-09-26 la nacionalidad del checkout es un desplegable
  492 |  * (`ddNationality`, CheckOut.aspx:251) y no un campo de texto. Lo dibuja TomSelect
  493 |  * (`initializeTomSelect`, js/main.js), que esconde el `<select>` y pone su control
  494 |  * al lado; con mas de 15 paises trae buscador. Se elige como una persona: se abre,
  495 |  * se escribe el pais y se hace clic en la opcion. El carrito del multidestino
  496 |  * (TourPassangerControl.ascx) usa el mismo control.
  497 |  */
```