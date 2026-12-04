# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: climbs/reservas/multidestino-agregar.spec.ts >> Multidestino: agregar servicio y hotel >> Multidestino: el servicio y el hotel agregados desde los modales quedan con el precio del tarifario con el markup una sola vez y suben el total
- Location: tests/climbs/reservas/multidestino-agregar.spec.ts:102:7

# Error details

```
Error: En English la fila tiene que subir el recargo con el markup de la agencia y el de la cotizacion (38-41) y subio 37 (US 4739)

expect(received).toBe(expected) // Object.is equality

Expected: true
Received: false
```

# Page snapshot

```yaml
- generic [ref=f1e3]:
  - banner [ref=f1e4]:
    - generic [ref=f1e5]:
      - generic [ref=f1e6]:
        - generic [ref=f1e7]:
          - link "+54 11 5031-3060" [ref=f1e8] [cursor=pointer]:
            - /url: tel:+54 11 5031-3060
          - link "hello@amv.travel" [ref=f1e11] [cursor=pointer]:
            - /url: mailto:hello@amv.travel
          - link "Emergencia 24hs +54 9 11 3256 2827" [ref=f1e14] [cursor=pointer]:
            - /url: https://api.whatsapp.com/send/?phone=5491132562827&text=Hola%20AMV%20Travel&type=phone_number&app_absent=0
            - text: Emergencia 24hs+54 9 11 3256 2827
          - generic [ref=f1e19]: Entorno de test
        - generic [ref=f1e22]:
          - combobox "Buscar agencia…" [ref=f1e24] [cursor=pointer]
          - combobox "Usuario" [disabled] [ref=f1e26]
      - generic [ref=f1e27]:
        - link [ref=f1e28] [cursor=pointer]:
          - /url: /site
          - img "Amv Travel" [ref=f1e29]
        - generic [ref=f1e30]:
          - navigation "Menú principal" [ref=f1e31]:
            - link "Inicio" [ref=f1e32] [cursor=pointer]:
              - /url: /site
            - link "Multidestino" [ref=f1e33] [cursor=pointer]:
              - /url: /site/tours?country=10&city=5000&tour=0&resident=false
            - link "Tarifario" [ref=f1e34] [cursor=pointer]:
              - /url: /site/tariff?country=10&city=5000&from=04-12-2026&to=04-06-2028&tab=tour&tourId=0
            - link "Cruceros" [ref=f1e35] [cursor=pointer]:
              - /url: /site/cruises
            - link "Series" [ref=f1e36] [cursor=pointer]:
              - /url: /site/series
            - link "Reservas" [ref=f1e37] [cursor=pointer]:
              - /url: /site/bookings
            - link "Cotizaciones" [ref=f1e38] [cursor=pointer]:
              - /url: /site/quotes
          - generic [ref=f1e39]:
            - link "Carrito" [ref=f1e40] [cursor=pointer]:
              - /url: /site/cart
            - button "M 0,50" [ref=f1e44] [cursor=pointer]
            - button [ref=f1e49] [cursor=pointer]:
              - strong [ref=f1e50]: Pablo
            - button [ref=f1e54] [cursor=pointer]:
              - strong [ref=f1e55]: ES
        - button "Novedades" [ref=f1e59] [cursor=pointer]
  - main [ref=f1e63]:
    - generic [ref=f1e64]:
      - link "Volver" [ref=f1e65] [cursor=pointer]:
        - /url: /site/custom-tours/136434/detail?quote=54908
      - heading "Datos de la reserva" [level=1] [ref=f1e69]
    - generic [ref=f1e70]:
      - generic [ref=f1e74]:
        - generic [ref=f1e75]: Cantidad de pasajeros
        - generic [ref=f1e76]: "2"
      - generic [ref=f1e80]:
        - generic [ref=f1e81]: Habitaciones
        - generic [ref=f1e82]: 1 DBL
    - generic [ref=f1e84]:
      - generic [ref=f1e85]:
        - generic [ref=f1e88]: Buenos Aires - Argentina
        - generic [ref=f1e89]: 3 Noche(s)
        - generic [ref=f1e90]: 04/01/2027 – 07/01/2027
      - generic [ref=f1e91]:
        - generic [ref=f1e92]:
          - heading "Hoteles" [level=3] [ref=f1e94]
          - article [ref=f1e95]:
            - generic [ref=f1e96]:
              - generic [ref=f1e97]:
                - generic [ref=f1e98]: lun
                - strong [ref=f1e99]: 04-01-2027
              - generic [ref=f1e100]: –
              - generic [ref=f1e101]:
                - generic [ref=f1e102]: jue
                - strong [ref=f1e103]: 07-01-2027
            - generic [ref=f1e107]:
              - generic [ref=f1e108]:
                - strong [ref=f1e109]: AUTO-QA NO TOCAR - Park Hyatt Palacio Duhau
                - generic [ref=f1e110]: Lujo
              - generic [ref=f1e111]: King Deluxe - Edificio Posadas ..
              - paragraph [ref=f1e113]: Se podrá cancelar sin cargo hasta 72 horas antes del ingreso (Excepto fechas especiales), pasado este plazo se cobrará penalidad. En caso de No Show se cobrará a todos los clientes, (extranjeros y argentinos), los gastos previstos por el hotel + IVA
              - textbox "Comentarios" [ref=f1e114]:
                - /placeholder: Comentarios/Indicaciones (opcional)
            - generic [ref=f1e115]: USD 1.500
        - generic [ref=f1e118]:
          - heading "Servicios" [level=3] [ref=f1e120]
          - article [ref=f1e121]:
            - generic [ref=f1e123]:
              - generic [ref=f1e124]: lun
              - strong [ref=f1e125]: 04-01-2027
            - generic [ref=f1e126]: 
            - generic [ref=f1e128]:
              - generic [ref=f1e129]:
                - strong [ref=f1e131]: AUTO-QA NO TOCAR - Tigre y Delta
                - button "Agregar detalle" [ref=f1e133] [cursor=pointer]
              - generic [ref=f1e136]: Excursión
            - generic "Pax" [ref=f1e139]: "2"
            - generic [ref=f1e143]:
              - generic [ref=f1e144]: USD 418
              - generic [ref=f1e146]: Privado
          - article [ref=f1e147]:
            - generic [ref=f1e149]:
              - generic [ref=f1e150]: lun
              - strong [ref=f1e151]: 04-01-2027
            - generic [ref=f1e152]: 
            - generic [ref=f1e154]:
              - generic [ref=f1e155]:
                - strong [ref=f1e157]: AUTO-QA NO TOCAR - Aeropuerto Internacional / Hotel céntrico con servicio de guía
                - button "Agregar detalle" [expanded] [ref=f1e159] [cursor=pointer]
              - generic [ref=f1e162]: Traslado
              - generic [ref=f1e164]:
                - generic [ref=f1e165]:
                  - generic [ref=f1e166]: Nro. Vuelo (opcional)
                  - textbox "Nro. Vuelo (opcional)" [ref=f1e167]:
                    - /placeholder: "Ej: AR0025"
                - generic [ref=f1e168]:
                  - generic [ref=f1e169]: Hora salida
                  - textbox "Hora salida" [ref=f1e170]:
                    - /placeholder: HH:MM (24 h)
                - generic [ref=f1e171]:
                  - generic [ref=f1e172]: Comentarios/Indicaciones (opcional)
                  - textbox "Comentarios" [ref=f1e173]
            - generic "Pax" [ref=f1e175]: "2"
            - generic [ref=f1e179]:
              - generic [ref=f1e180]: USD 2
              - generic [ref=f1e182]: Privado
          - article [ref=f1e183]:
            - generic [ref=f1e185]:
              - generic [ref=f1e186]: lun
              - strong [ref=f1e187]: 04-01-2027
            - generic [ref=f1e188]: 
            - generic [ref=f1e190]:
              - generic [ref=f1e191]:
                - strong [ref=f1e193]: AUTO-QA NO TOCAR - Café de los Angelitos
                - button "Agregar detalle" [ref=f1e195] [cursor=pointer]
              - generic [ref=f1e198]: Cena Show
            - generic "Pax" [ref=f1e201]: "2"
            - generic [ref=f1e205]:
              - generic [ref=f1e206]: USD 138
              - generic [ref=f1e208]: Regular
          - article [ref=f1e209]:
            - generic [ref=f1e211]:
              - generic [ref=f1e212]: lun
              - strong [ref=f1e213]: 04-01-2027
            - generic [ref=f1e214]: 
            - generic [ref=f1e216]:
              - generic [ref=f1e217]:
                - strong [ref=f1e219]: AUTO-QA NO TOCAR - Tigre y Delta
                - button "Agregar detalle" [ref=f1e221] [cursor=pointer]
              - generic [ref=f1e224]:
                - generic [ref=f1e225]: Excursión
                - generic [ref=f1e226]: Español
            - generic "Pax" [ref=f1e228]: "2"
            - generic [ref=f1e232]:
              - generic [ref=f1e233]: USD 96
              - generic [ref=f1e235]: Regular
          - article [ref=f1e236]:
            - generic [ref=f1e238]:
              - generic [ref=f1e239]: lun
              - strong [ref=f1e240]: 04-01-2027
            - generic [ref=f1e241]: 
            - generic [ref=f1e243]:
              - generic [ref=f1e244]:
                - strong [ref=f1e246]: AUTO-QA NO TOCAR - Café de los Angelitos
                - button "Agregar detalle" [ref=f1e248] [cursor=pointer]
              - generic [ref=f1e251]:
                - generic [ref=f1e252]: Cena Show
                - generic [ref=f1e253]: Inglés
            - generic "Pax" [ref=f1e255]: "2"
            - generic [ref=f1e259]:
              - generic [ref=f1e260]: USD 168
              - generic [ref=f1e262]: Regular
    - generic [ref=f1e263]:
      - generic [ref=f1e264]:
        - generic [ref=f1e267]: Ushuaia - Argentina
        - generic [ref=f1e268]: 2 Noche(s)
        - generic [ref=f1e269]: 07/01/2027 – 09/01/2027
      - generic [ref=f1e270]:
        - generic [ref=f1e271]:
          - heading "Hoteles" [level=3] [ref=f1e273]
          - article [ref=f1e274]:
            - generic [ref=f1e275]:
              - generic [ref=f1e276]:
                - generic [ref=f1e277]: jue
                - strong [ref=f1e278]: 07-01-2027
              - generic [ref=f1e279]: –
              - generic [ref=f1e280]:
                - generic [ref=f1e281]: sáb
                - strong [ref=f1e282]: 09-01-2027
            - generic [ref=f1e286]:
              - generic [ref=f1e287]:
                - strong [ref=f1e288]: AUTO-QA NO TOCAR - Arakur Resort & Spa
                - generic [ref=f1e289]: Lujo
              - generic [ref=f1e290]: Standard (Solo MAT)
              - paragraph [ref=f1e292]: Se podrá cancelar sin cargo hasta 72 horas antes del ingreso (Excepto fechas especiales), pasado este plazo se cobrará penalidad. En caso de No Show se cobrará a todos los clientes, (extranjeros y argentinos), los gastos previstos por el hotel + IVA
              - textbox "Comentarios" [ref=f1e293]:
                - /placeholder: Comentarios/Indicaciones (opcional)
            - generic [ref=f1e294]: USD 612
        - generic [ref=f1e297]:
          - heading "Servicios" [level=3] [ref=f1e299]
          - paragraph [ref=f1e300]: No hay servicios seleccionados
    - generic [ref=f1e301]:
      - heading "Resumen de la reserva" [level=2] [ref=f1e302]
      - generic [ref=f1e303]:
        - generic [ref=f1e304]: Hoteles
        - strong [ref=f1e305]: USD 2.112
      - generic [ref=f1e306]:
        - generic [ref=f1e307]: Servicios
        - strong [ref=f1e308]: USD 822
      - generic [ref=f1e309]:
        - generic [ref=f1e310]: Total
        - strong [ref=f1e311]: USD 2.934
    - generic [ref=f1e312]:
      - heading "Pasajeros 1/2" [level=2] [ref=f1e313]:
        - text: Pasajeros
        - generic [ref=f1e316]: 1/2
      - generic [ref=f1e317]:
        - paragraph [ref=f1e318]:
          - strong [ref=f1e319]: Habitaciones
          - text: Todos los pasajeros van en esta habitación.
        - generic [ref=f1e321]:
          - generic [ref=f1e322]:
            - generic [ref=f1e323]: "1"
            - generic [ref=f1e324]:
              - strong [ref=f1e325]: Habitación 1
              - generic [ref=f1e326]: Doble · 1 de 2
            - generic [ref=f1e327]: "1"
          - group "Camas · Habitación 1" [ref=f1e330]:
            - button "Matrimonial" [ref=f1e331] [cursor=pointer]
            - button "Separadas" [ref=f1e338] [cursor=pointer]
        - paragraph [ref=f1e348]: La disposición de camas se le pide al hotel y queda sujeta a disponibilidad.
      - generic [ref=f1e349]:
        - group "Pasajero 1" [ref=f1e350]:
          - generic [ref=f1e352]:
            - generic [ref=f1e356]:
              - strong [ref=f1e357]: Pasajero 1
              - generic [ref=f1e358]: Tal como figura en el pasaporte
            - generic [ref=f1e359]: Faltan nombre y apellido
          - generic [ref=f1e360]:
            - generic [ref=f1e361]: Nombre
            - textbox "Nombre" [ref=f1e362]
          - generic [ref=f1e363]:
            - generic [ref=f1e364]: Apellido
            - textbox "Apellido" [ref=f1e365]
          - generic [ref=f1e366]:
            - generic [ref=f1e367]: Fecha de nacimientoopcional
            - textbox "Fecha de nacimiento" [ref=f1e369]:
              - /placeholder: DD/MM/AAAA
          - generic [ref=f1e370]:
            - generic [ref=f1e371]: Nacionalidadopcional
            - combobox "Nacionalidadopcional" [ref=f1e373] [cursor=pointer]
          - generic [ref=f1e374]:
            - generic [ref=f1e375]: Pasaporteopcional
            - textbox "Pasaporteopcional" [ref=f1e376]
          - generic [ref=f1e377]:
            - generic [ref=f1e378]: Vencimientoopcional
            - textbox "Vencimiento" [ref=f1e380]:
              - /placeholder: DD/MM/AAAA
          - generic [ref=f1e381]: P<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< <<<<<<<<<0<<<<<<<<<0<<<<<<<0<<<<<<<<<<<<<<00
        - button "Añadir pasajero" [ref=f1e382] [cursor=pointer]
    - generic [ref=f1e385]:
      - heading "Detalles de la reserva" [level=2] [ref=f1e386]
      - generic [ref=f1e389]:
        - generic [ref=f1e390]: Referencia
        - textbox "Referencia" [ref=f1e391]
      - generic [ref=f1e392]:
        - generic [ref=f1e393]: Comentarios
        - textbox "Comentarios" [ref=f1e394]:
          - /placeholder: Ingrese comentarios adicionales sobre la reserva o indique el PNR de los vuelos (opcional)
    - generic [ref=f1e395]:
      - link "Volver" [ref=f1e396] [cursor=pointer]:
        - /url: /site/custom-tours/136434/detail?quote=54908
      - generic [ref=f1e397]:
        - generic [ref=f1e398]:
          - checkbox "Términos y condiciones" [ref=f1e399] [cursor=pointer]
          - button "Términos y condiciones" [ref=f1e401] [cursor=pointer]
        - button "Reservar" [ref=f1e402] [cursor=pointer]
    - generic [ref=f1e406]:
      - paragraph [ref=f1e407]: » Los valores están expresados en dólares americanos.
      - paragraph [ref=f1e408]: » Hotelería Argentina exenta de impuestos para pasajeros extranjeros.
      - paragraph [ref=f1e409]: » La presente cotización no implica disponibilidad ni reserva en los hoteles mencionados.
      - paragraph [ref=f1e410]: » Tarifas sujetas a modificaciones a la hora de hacer la reserva.
      - paragraph [ref=f1e411]: » No incluye ticket internacionales ni nacionales.
  - contentinfo [ref=f1e412]:
    - generic [ref=f1e413]:
      - generic [ref=f1e414]: AMV. TRAVEL
      - generic [ref=f1e415]:
        - generic [ref=f1e416]: Avenida Córdoba 673 1°B
        - link "54 11 50313060" [ref=f1e419] [cursor=pointer]:
          - /url: tel:54 11 50313060
        - link "hello@amv.travel" [ref=f1e422] [cursor=pointer]:
          - /url: mailto:hello@amv.travel
```

# Test source

```ts
  195 |       await adjuntarTexto('Cotizacion guardada', `Cotizacion ${quoteId}, referencia ${referencia}, markup ${MARKUP}\n${t.lineas.join('\n')}`);
  196 |       expect(t.total.valor, 'El itinerario con la cotizacion tiene que tener un total').toBeGreaterThan(0);
  197 |     });
  198 | 
  199 |     await paso(page, 'Con cotizacion: el modal Agregar servicio aplica el markup una sola vez (al abrir, paginando y buscando)', async () => {
  200 |       await mod.abrirModalDeServicios(CIUDAD);
  201 |       const estados = await recorrerModal(mod);
  202 |       await adjuntarTexto('Tarjetas del modal con cotizacion', resumen(estados));
  203 |       const { fallas, comparadas } = compararConElTarifario(tarifario, estados);
  204 |       await adjuntarTexto('Comparacion con el tarifario', `${comparadas} precios comparados\n${fallas.join('\n') || '(sin diferencias)'}`);
  205 |       await conResaltado(page, mod.modalDeServicios, 'Markup en el modal de servicios', () => {
  206 |         expect(comparadas, 'Tiene que haber tarjetas para comparar contra el tarifario').toBeGreaterThan(0);
  207 |         expect(fallas, `El modal tiene que mostrar el precio del tarifario con el markup ${MARKUP} aplicado una sola vez`).toEqual([]);
  208 |       });
  209 |     });
  210 | 
  211 |     let precioDelModal = 0;
  212 |     await paso(page, `Agregar ${SERVICIO.termino} (Regular) desde el modal`, async () => {
  213 |       await mod.buscarServicio(SERVICIO.termino, lunes);
  214 |       const tarjeta = (await mod.tarjetas())[SERVICIO.nombre];
  215 |       expect(tarjeta?.regular, `La tarjeta de ${SERVICIO.termino} tiene que traer precio Regular`).toBeGreaterThan(0);
  216 |       precioDelModal = tarjeta.regular as number;
  217 |       const antes = (await mod.itemsDelDestino(CIUDAD, 'Servicios')).filter((i) => i.nombre === SERVICIO.nombre).length;
  218 |       await mod.elegirServicio(SERVICIO.nombre, 'Regular');
  219 |       await mod.confirmar(mod.modalDeServicios);
  220 |       await expect.poll(async () => (await mod.itemsDelDestino(CIUDAD, 'Servicios')).filter((i) => i.nombre === SERVICIO.nombre).length,
  221 |         { message: 'El itinerario tiene que sumar el servicio agregado', timeout: 120_000 }).toBe(antes + 1);
  222 |       await adjuntarTexto('Servicio agregado', `${SERVICIO.nombre}; precio en la tarjeta del modal: ${precioDelModal}`);
  223 |     });
  224 | 
  225 |     await paso(page, 'La fila del servicio agregado y el total del itinerario salen del precio del modal', async () => {
  226 |       const fila = (await mod.itemsDelDestino(CIUDAD, 'Servicios')).filter((i) => i.nombre === SERVICIO.nombre).at(-1)!;
  227 |       await adjuntarTexto('Fila del servicio agregado', fila.texto);
  228 |       await expect.poll(async () => (await totalDelItinerario()).total.valor, { message: 'El total del itinerario tiene que cambiar al sumar el servicio', timeout: 60_000 })
  229 |         .not.toBe(totalAntes.valor);
  230 |       const despues = await totalDelItinerario();
  231 |       await adjuntarTexto('Total del itinerario', `antes ${totalAntes.valor} -> despues ${despues.total.valor} (${despues.texto}); fila ${fila.importe}`);
  232 |       const base = tarifario[SERVICIO.nombre].regular as number;
  233 |       const { minimo, maximo } = rangoConMarkup(base, MARKUP);
  234 |       await conResaltado(page, mod.destino(CIUDAD), 'Precio de la fila agregada', () => {
  235 |         expect(fila.importe, 'La fila tiene que mostrar el mismo precio que la tarjeta del modal').toBe(precioDelModal);
  236 |         expect(fila.importe ?? 0, `El precio de la fila tiene que ser el del tarifario (${base}) con el markup ${MARKUP} una sola vez (${minimo}-${maximo})`).toBeGreaterThanOrEqual(minimo);
  237 |         expect(fila.importe ?? 0, 'El precio de la fila no puede pasar del tarifario con el markup una vez').toBeLessThanOrEqual(maximo);
  238 |       });
  239 |       await conResaltado(page, page.locator('main'), 'Total tras agregar el servicio', () => {
  240 |         expect(despues.total.moneda, 'El total tiene que seguir en la misma moneda').toBe(totalAntes.moneda);
  241 |         expect((despues.total.valor ?? 0) - (totalAntes.valor ?? 0), 'El total del itinerario tiene que subir exactamente el precio de la fila agregada').toBe(fila.importe);
  242 |       });
  243 |       totalAntes = despues.total;
  244 |     });
  245 | 
  246 |     await paso(page, `Agregar la Cena Show (${CENA.id}) y elegir English en su fila: el recargo por idioma lleva los markups (US 4739)`, async () => {
  247 |       const tarifas = await conBackofficeNuevo(page.context().browser()!, (bo) => costosDelServicio(bo, CENA.id));
  248 |       const PAX_CENA = 2;
  249 |       const tarifa = tarifaVigente(tarifas, 'Regular', lunes, PAX_CENA);
  250 |       expect(tarifa, `${CENA.nombre} tiene que tener tarifa Regular vigente el ${formatearFecha(lunes)}`).toBeDefined();
  251 |       const baseSin = precioConIdioma(tarifa!, null, MARKUP_AGENCIA, PAX_CENA)!;
  252 |       const baseCon = precioConIdioma(tarifa!, 'English', MARKUP_AGENCIA, PAX_CENA)!;
  253 |       expect(baseCon, `La tarifa Regular de ${CENA.nombre} tiene que tener recargo para English`).toBeGreaterThan(baseSin);
  254 |       const esCena = (n: string) => /Angelitos/i.test(n);
  255 | 
  256 |       await mod.abrirModalDeServicios(CIUDAD);
  257 |       await mod.buscarServicio(CENA.terminoBusqueda, lunes);
  258 |       const nombre = Object.keys(await mod.tarjetas()).find(esCena);
  259 |       expect(nombre, `El modal tiene que ofrecer ${CENA.nombre} el ${formatearFecha(lunes)}`).toBeDefined();
  260 |       const precioTarjeta = (await mod.tarjetas())[nombre!].regular as number;
  261 |       const antes = (await mod.itemsDelDestino(CIUDAD, 'Servicios')).filter((i) => esCena(i.nombre)).length;
  262 |       await mod.elegirServicio(nombre!, 'Regular');
  263 |       await mod.confirmar(mod.modalDeServicios);
  264 |       await expect.poll(async () => (await mod.itemsDelDestino(CIUDAD, 'Servicios')).filter((i) => esCena(i.nombre)).length,
  265 |         { message: 'El itinerario tiene que sumar la Cena Show', timeout: 120_000 }).toBe(antes + 1);
  266 |       const precioDeLaCena = async () => (await mod.itemsDelDestino(CIUDAD, 'Servicios')).filter((i) => esCena(i.nombre)).at(-1)!;
  267 |       const enEspanol = await precioDeLaCena();
  268 |       const totalEspanol = (await totalDelItinerario()).total;
  269 | 
  270 |       const fila = mod.destino(CIUDAD).locator('article').filter({ hasText: /Angelitos/i }).last();
  271 |       const { opciones, elegida: ingles } = await mod.elegirIdiomaDeLaFila(fila, /^(English|Ingl[eé]s)$/i);
  272 |       expect(ingles, `El selector Idioma de la Cena Show tiene que ofrecer English. Ofrece: ${opciones.join(', ')}`).toBeDefined();
  273 |       await expect.poll(async () => (await precioDeLaCena()).importe, { message: 'La fila tiene que recalcular el precio al elegir English', timeout: 60_000 })
  274 |         .not.toBe(enEspanol.importe);
  275 |       await page.waitForLoadState('networkidle');
  276 |       const enIngles = await precioDeLaCena();
  277 |       const totalIngles = (await totalDelItinerario()).total;
  278 | 
  279 |       // Recargo por persona de la tarifa, y cuanto tiene que subir la fila con los dos markups.
  280 |       const recargo = tarifa!.recargos.find((r) => /^(English|Ingl[eé]s)$/i.test(r.idioma))!;
  281 |       const recargoPax = recargo.tipo === 'porcentaje' ? tarifa!.costo! * recargo.valor / 100 : recargo.tipo === 'porPasajero' ? recargo.valor : recargo.valor / PAX_CENA;
  282 |       const conMarkups = recargoPax * PAX_CENA / (MARKUP_AGENCIA * MARKUP);
  283 |       const suba = { minimo: Math.floor(conMarkups) - 1, maximo: Math.ceil(conMarkups) + 1 };
  284 |       const subio = (enIngles.importe ?? 0) - (enEspanol.importe ?? 0);
  285 |       await adjuntarTexto('Cena Show en English', [
  286 |         `Tarifa del BackOffice: ${tarifa!.vigencia} | ${tarifa!.moneda} ${tarifa!.costo} | recargos ${JSON.stringify(tarifa!.recargos)}`,
  287 |         `Tarjeta del modal (con cotizacion ${MARKUP}): ${precioTarjeta}`,
  288 |         `Fila: Espanol ${enEspanol.texto} -> English ${enIngles.texto} (subio ${subio})`,
  289 |         `Esperado: subir recargo ${recargoPax} x ${PAX_CENA} pax / (markup de la agencia ${MARKUP_AGENCIA} x cotizacion ${MARKUP}) = ${conMarkups.toFixed(2)} (${suba.minimo}-${suba.maximo}); sin el markup de la cotizacion subiria ${recargoPax * PAX_CENA / MARKUP_AGENCIA}`,
  290 |         `Total del itinerario: ${totalEspanol.valor} -> ${totalIngles.valor}`,
  291 |       ].join('\n'));
  292 |       await conResaltado(page, fila, 'Cena Show en English', () => {
  293 |         expect(enEspanol.importe, 'En Espanol la fila tiene que tener el precio de la tarjeta del modal').toBe(precioTarjeta);
  294 |         expect.soft(subio >= suba.minimo && subio <= suba.maximo,
> 295 |           `En English la fila tiene que subir el recargo con el markup de la agencia y el de la cotizacion (${suba.minimo}-${suba.maximo}) y subio ${subio} (US 4739)`).toBe(true);
      |                                                                                                                                                                         ^ Error: En English la fila tiene que subir el recargo con el markup de la agencia y el de la cotizacion (38-41) y subio 37 (US 4739)
  296 |         expect.soft((totalIngles.valor ?? 0) - (totalEspanol.valor ?? 0), 'El total del itinerario tiene que subir lo mismo que la fila').toBe(subio);
  297 |       });
  298 |       totalAntes = totalIngles;
  299 |     });
  300 | 
  301 |     let hotelDelModal: HabitacionNueva | null = null;
  302 |     await paso(page, 'Agregar el hotel desde el modal', async () => {
  303 |       await mod.abrirModalDeHoteles(CIUDAD);
  304 |       await mod.verHabitaciones(HOTEL.termino, HOTEL.nombre);
  305 |       const { casilla, ...h } = await mod.primeraHabitacion();
  306 |       hotelDelModal = h;
  307 |       await adjuntarTexto('Habitacion del hotel con cotizacion', `${h.nombre}: ${h.texto}`);
  308 |       const ref = hotelDelTarifario as HabitacionNueva | null;
  309 |       await conResaltado(page, mod.modalDeHoteles, 'Markup en el modal de hoteles', () => {
  310 |         expect(ref?.nombre, 'La primera habitacion del hotel tiene que ser la misma que sin cotizacion para poder comparar el precio').toBe(h.nombre);
  311 |         // Rojo conocido en el sistema actual: el modal de hoteles muestra la tarifa sin el markup
  312 |         // de la cotizacion (el PM confirmo el 16/10/2026 que tiene que llevarlo y pidio una HU).
  313 |         const esperado = (ref?.importe ?? 0) / MARKUP;
  314 |         expect.soft(Math.abs((h.importe ?? 0) - esperado), `El modal tiene que mostrar la tarifa del hotel (${ref?.importe}) con el markup ${MARKUP} una sola vez (~${esperado.toFixed(1)}) y muestra ${h.importe}`)
  315 |           .toBeLessThanOrEqual(TOLERANCIA_HOTEL);
  316 |       });
  317 |       const antes = (await mod.itemsDelDestino(CIUDAD, 'Hoteles')).length;
  318 |       await casilla.check();
  319 |       await mod.confirmar(mod.modalDeHoteles);
  320 |       await expect.poll(async () => (await mod.itemsDelDestino(CIUDAD, 'Hoteles')).length, { message: 'El itinerario tiene que sumar el hotel agregado', timeout: 180_000 }).toBe(antes + 1);
  321 |     });
  322 | 
  323 |     await paso(page, 'La fila del hotel agregado muestra el importe del modal y el total del itinerario', async () => {
  324 |       const fila = (await mod.itemsDelDestino(CIUDAD, 'Hoteles')).at(-1)!;
  325 |       await adjuntarTexto('Fila del hotel agregado', fila.texto);
  326 |       const conMarkup = ((hotelDelTarifario as HabitacionNueva | null)?.importe ?? 0) / MARKUP;
  327 |       await conResaltado(page, mod.destino(CIUDAD), 'Importe de la fila del hotel', () => {
  328 |         expect(fila.nombre, 'La fila tiene que ser del hotel elegido').toBe(HOTEL.nombre);
  329 |         expect(Math.abs((fila.importe ?? 0) - conMarkup), `La fila tiene que mostrar la tarifa del hotel con el markup ${MARKUP} una sola vez (~${conMarkup.toFixed(1)}) y muestra ${fila.importe}`)
  330 |           .toBeLessThanOrEqual(TOLERANCIA_HOTEL);
  331 |         // Mismo rojo conocido: el modal sin el markup y la fila con el.
  332 |         expect.soft(fila.importe, 'La fila tiene que mostrar el mismo importe que el modal').toBe((hotelDelModal as HabitacionNueva | null)?.importe ?? null);
  333 |       });
  334 |       const despues = await totalDelItinerario();
  335 |       await adjuntarTexto('Total tras agregar el hotel', `antes ${totalAntes.valor} -> despues ${despues.total.valor} (${despues.texto})`);
  336 |       if (despues.total.valor === totalAntes.valor) {
  337 |         test.info().annotations.push({ type: 'observacion', description: 'El total no cambio al agregar el hotel: el hotel agregado no forma parte de ninguna opcion del resumen hasta armarla.' });
  338 |       } else {
  339 |         await conResaltado(page, page.locator('main'), 'Total tras agregar el hotel', () => {
  340 |           expect((despues.total.valor ?? 0) - (totalAntes.valor ?? 0), 'Si el total cambia al agregar el hotel, tiene que subir el importe de su fila').toBe(fila.importe);
  341 |         });
  342 |       }
  343 |       totalAntes = despues.total;
  344 |     });
  345 | 
  346 |     await paso(page, 'Continuar al carrito de circuitos (sin emitir) y comparar su total con el del itinerario', async () => {
  347 |       const t = await totalDelItinerario();
  348 |       await ct.continuarAlCarrito();
  349 |       const texto = await ct.total();
  350 |       await adjuntarTexto('Total del carrito de circuitos', `itinerario ${t.texto} -> carrito ${texto}`);
  351 |       const delCarrito = importe(texto);
  352 |       // Consulta abierta en el sistema actual (16/10/2026): con la cotizacion guardada con markup,
  353 |       // el carrito cobra el total sin ese markup. Se exige moneda y total, y la diferencia se anota.
  354 |       await conResaltado(page, page.locator('main'), 'Total del carrito', () => {
  355 |         expect(delCarrito.moneda, 'El carrito tiene que cobrar en la moneda del itinerario').toBe(t.total.moneda);
  356 |         expect(delCarrito.valor ?? 0, 'El carrito tiene que tener un total').toBeGreaterThan(0);
  357 |       });
  358 |       if (delCarrito.valor !== t.total.valor) {
  359 |         test.info().annotations.push({ type: 'observacion', description:
  360 |           `El carrito cobra ${texto} y el itinerario muestra ${t.texto} (el itinerario por ${MARKUP} da ${((t.total.valor ?? 0) * MARKUP).toFixed(0)}): consulta al PM del 16/10/2026 sobre si el carrito lleva el markup de la cotizacion.` });
  361 |       }
  362 |     });
  363 |   });
  364 | });
  365 | 
```