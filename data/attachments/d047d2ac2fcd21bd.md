# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: bloque-b/reservas-clasico.spec.ts >> Reservas >> Servicio: la reserva emitida conserva los datos en el BackOffice
- Location: tests/bloque-b/reservas-clasico.spec.ts:34:7

# Error details

```
Error: El carrito tiene que mostrar la fecha elegida

expect(received).toContain(expected) // indexOf

Expected substring: "11/12/2026"
Received string:    "AUTO-QA NO TOCAR - Tigre y Delta EXCURSIÓN INGLÉS 2 Regular 07/12/2026 USD 210 USD 210"

expect(received).toBe(expected) // Object.is equality

Expected: true
Received: false
```

```
Error: El detalle tiene que mostrar la fecha de la reserva

expect(received).toContain(expected) // indexOf

Expected substring: "11/12/2026"
Received string:    "20-5 Buenos Aires » BUE AUTO-QA NO TOCAR - Tigre y Delta - Excursión Servicio 07/12/2026 - REGULAR USD 106 USD 210 "

expect(received).toBe(expected) // Object.is equality

Expected: true
Received: false
```

```
Error: El file tiene que mostrar la fecha de la reserva

expect(received).toContain(expected) // indexOf

Expected substring: "11/12/2026"
Received string:    "1 TIG/DEL AUTO-QA NO TOCAR - Tigre y Delta Pickup 08:55 | A Requerir Pendiente Confirmado Cancelado | REGULAR | 07/12/2026 |  |  | 1-2 | GRUPO SUMMA | 94.600ARS | 86USD +31,82 % |  |  | "

expect(received).toBe(expected) // Object.is equality

Expected: true
Received: false
```

# Page snapshot

```yaml
- generic [ref=f17e3]:
  - generic [ref=f17e4]:
    - generic [ref=f17e6]:
      - generic [ref=f17e7]: 
      - generic [ref=f17e8]: Sherpa
    - generic [ref=f17e10]:
      - generic [ref=f17e11]: 
      - textbox "Buscar pantalla" [ref=f17e12]
      - text: 
      - generic [ref=f17e13]: Ctrl K
    - navigation [ref=f17e14]:
      - list [ref=f17e15]:
        - listitem [ref=f17e16]:
          - link "Principal" [ref=f17e17] [cursor=pointer]:
            - /url: https://qa.bo.amv.travel/main
            - generic [ref=f17e18]: 
        - listitem [ref=f17e20]:
          - link "Reservas" [ref=f17e21] [cursor=pointer]:
            - /url: javascript:void(0);
            - generic [ref=f17e22]: 
          - list [ref=f17e24]:
            - listitem [ref=f17e25]:
              - heading "Online" [level=5] [ref=f17e26]
            - listitem [ref=f17e27]:
              - link "Reservas" [ref=f17e28] [cursor=pointer]:
                - /url: https://qa.bo.amv.travel/booking/files/inbox/10
            - listitem [ref=f17e30]:
              - link "Cotizaciones" [ref=f17e31] [cursor=pointer]:
                - /url: https://qa.bo.amv.travel/booking/files/inbox/20
            - listitem [ref=f17e33]:
              - heading "Files" [level=5] [ref=f17e34]
            - listitem [ref=f17e35]:
              - link "Files" [ref=f17e36] [cursor=pointer]:
                - /url: https://qa.bo.amv.travel/booking/files/all
            - listitem [ref=f17e38]:
              - link "Cancelados" [ref=f17e39] [cursor=pointer]:
                - /url: https://qa.bo.amv.travel/booking/files/cancelled-all
            - listitem [ref=f17e41]:
              - link "Nuevo File" [ref=f17e42] [cursor=pointer]:
                - /url: https://qa.bo.amv.travel/booking/files/managefile/new/status/10
            - listitem [ref=f17e44]:
              - link "Venta de Opcionales" [ref=f17e45] [cursor=pointer]:
                - /url: https://qa.bo.amv.travel/booking/files/optional-tours
            - listitem [ref=f17e47]:
              - heading "Tarifarios" [level=5] [ref=f17e48]
            - listitem [ref=f17e49]:
              - link "Hoteles" [ref=f17e50] [cursor=pointer]:
                - /url: https://qa.bo.amv.travel/booking/tariffs/hotels
            - listitem [ref=f17e52]:
              - link "Servicios" [ref=f17e53] [cursor=pointer]:
                - /url: https://qa.bo.amv.travel/booking/tariffs/services
            - listitem [ref=f17e55]:
              - link "Serv. por Proveedor" [ref=f17e56] [cursor=pointer]:
                - /url: https://qa.bo.amv.travel/booking/tariffs/servicesbysuppliers
            - listitem [ref=f17e58]:
              - link "Serv. Especiales" [ref=f17e59] [cursor=pointer]:
                - /url: https://qa.bo.amv.travel/booking/specialservices
            - listitem [ref=f17e61]:
              - link "Observ. Hab." [ref=f17e62] [cursor=pointer]:
                - /url: https://qa.bo.amv.travel/booking/habitualobservations
            - listitem [ref=f17e64]:
              - heading "Reportes" [level=5] [ref=f17e65]
            - listitem [ref=f17e66]:
              - link "Operaciones" [ref=f17e67] [cursor=pointer]:
                - /url: https://qa.bo.amv.travel/booking/operators-report
            - listitem [ref=f17e69]:
              - link "Files Vencidos" [ref=f17e70] [cursor=pointer]:
                - /url: https://qa.bo.amv.travel/booking/expired-files
        - listitem [ref=f17e72]:
          - link "Facturación" [ref=f17e73] [cursor=pointer]:
            - /url: javascript:void(0);
            - generic [ref=f17e74]: 
          - list:
            - listitem [ref=f17e76]:
              - heading "Fact. Fiscal" [level=5] [ref=f17e77]
            - listitem [ref=f17e78]:
              - link "Nuevo Compr." [ref=f17e79] [cursor=pointer]:
                - /url: https://qa.bo.amv.travel/invoice-management/fiscal/newinvoice
            - listitem [ref=f17e81]:
              - link "Pendientes" [ref=f17e82] [cursor=pointer]:
                - /url: https://qa.bo.amv.travel/invoice-management/fiscal/pending
            - listitem [ref=f17e84]:
              - link "Pendientes T" [ref=f17e85] [cursor=pointer]:
                - /url: https://qa.bo.amv.travel/invoice-management/fiscal/pending-tur
            - listitem [ref=f17e87]:
              - link "Emitidos" [ref=f17e88] [cursor=pointer]:
                - /url: https://qa.bo.amv.travel/invoice-management/fiscal/issued
            - listitem [ref=f17e90]:
              - link "Reporte" [ref=f17e91] [cursor=pointer]:
                - /url: https://qa.bo.amv.travel/invoice-management/fiscal/billing-report
            - listitem [ref=f17e93]:
              - link "Tipos de Cambio" [ref=f17e94] [cursor=pointer]:
                - /url: https://qa.bo.amv.travel/administration/exchangerates/all
            - listitem [ref=f17e96]:
              - heading "Invoices" [level=5] [ref=f17e97]
            - listitem [ref=f17e98]:
              - link "Nuevo Compr." [ref=f17e99] [cursor=pointer]:
                - /url: https://qa.bo.amv.travel/invoice-management/invoicing/newinvoice
            - listitem [ref=f17e101]:
              - link "Pendientes" [ref=f17e102] [cursor=pointer]:
                - /url: https://qa.bo.amv.travel/invoice-management/invoicing/pending
            - listitem [ref=f17e104]:
              - link "Emitidos" [ref=f17e105] [cursor=pointer]:
                - /url: https://qa.bo.amv.travel/invoice-management/invoicing/issued
            - listitem [ref=f17e107]:
              - link "Cartas de Cob." [ref=f17e108] [cursor=pointer]:
                - /url: https://qa.bo.amv.travel/invoice-management/invoicing/issued-letters
        - listitem [ref=f17e110]:
          - link "Administración" [ref=f17e111] [cursor=pointer]:
            - /url: javascript:void(0);
            - generic [ref=f17e112]: 
          - list:
            - listitem [ref=f17e114]:
              - heading "Clientes" [level=5] [ref=f17e115]
            - listitem [ref=f17e116]:
              - link "Cuentas Corr." [ref=f17e117] [cursor=pointer]:
                - /url: https://qa.bo.amv.travel/administration/accounting/summary
            - listitem [ref=f17e119]:
              - link "Ordenes Cobro" [ref=f17e120] [cursor=pointer]:
                - /url: https://qa.bo.amv.travel/administration/chargeorders
            - listitem [ref=f17e122]:
              - link "Ctas. Contables" [ref=f17e123] [cursor=pointer]:
                - /url: https://qa.bo.amv.travel/administration/accounting/acc-customers
            - listitem [ref=f17e125]:
              - heading "Proveedores" [level=5] [ref=f17e126]
            - listitem [ref=f17e127]:
              - link "Fact. de Proveed." [ref=f17e128] [cursor=pointer]:
                - /url: https://qa.bo.amv.travel/administration/supplierinvoices
            - listitem [ref=f17e130]:
              - link "Fact. Internas" [ref=f17e131] [cursor=pointer]:
                - /url: https://qa.bo.amv.travel/administration/internalinvoices/true
            - listitem [ref=f17e133]:
              - link "Cuentas Corr." [ref=f17e134] [cursor=pointer]:
                - /url: https://qa.bo.amv.travel/administration/accounting/supplier-summary
            - listitem [ref=f17e136]:
              - link "Retenciones y detracciones" [ref=f17e137] [cursor=pointer]:
                - /url: https://qa.bo.amv.travel/administration/accounting/supplier-fiscal
            - listitem [ref=f17e139]:
              - link "Ordenes Pago" [ref=f17e140] [cursor=pointer]:
                - /url: https://qa.bo.amv.travel/administration/payorders
            - listitem [ref=f17e142]:
              - link "Planilla Prepagos" [ref=f17e143] [cursor=pointer]:
                - /url: https://qa.bo.amv.travel/administration/prepaid/payroll
            - listitem [ref=f17e145]:
              - heading "Movimientos" [level=5] [ref=f17e146]
            - listitem [ref=f17e147]:
              - link "Gastos & Mov." [ref=f17e148] [cursor=pointer]:
                - /url: https://qa.bo.amv.travel/administration/movements/daily-expenses
            - listitem [ref=f17e150]:
              - link "Cash Flow" [ref=f17e151] [cursor=pointer]:
                - /url: https://qa.bo.amv.travel/administration/movements/funding-report
            - listitem [ref=f17e153]:
              - link "Referencias" [ref=f17e154] [cursor=pointer]:
                - /url: https://qa.bo.amv.travel/administration/movements/paymentrefs-report
            - listitem [ref=f17e156]:
              - link "Rep. Consolidado" [ref=f17e157] [cursor=pointer]:
                - /url: https://qa.bo.amv.travel/administration/movements/cash-flow-report
            - listitem [ref=f17e159]:
              - link "Plantillas" [ref=f17e160] [cursor=pointer]:
                - /url: https://qa.bo.amv.travel/administration/movements/templates
            - listitem [ref=f17e162]:
              - heading "Auditoria" [level=5] [ref=f17e163]
            - listitem [ref=f17e164]:
              - link "Items sin asignar" [ref=f17e165] [cursor=pointer]:
                - /url: https://qa.bo.amv.travel/administration/unassigned-items
            - listitem [ref=f17e167]:
              - link "Facturas sin asignar" [ref=f17e168] [cursor=pointer]:
                - /url: https://qa.bo.amv.travel/administration/unassigned-invoices
            - listitem [ref=f17e170]:
              - link "Ordenes de pago sin asignar" [ref=f17e171] [cursor=pointer]:
                - /url: https://qa.bo.amv.travel/administration/unassigned-payorders
        - listitem [ref=f17e173]:
          - link "Mesa de Tráfico" [ref=f17e174] [cursor=pointer]:
            - /url: javascript:void(0);
            - generic [ref=f17e175]: 
          - list:
            - listitem [ref=f17e177]:
              - link "Traslados & Mov." [ref=f17e178] [cursor=pointer]:
                - /url: https://qa.bo.amv.travel/traffic/manage/all
            - listitem [ref=f17e180]:
              - heading "Pasajeros SIX" [level=5] [ref=f17e181]
            - listitem [ref=f17e182]:
              - link "Pasajeros" [ref=f17e183] [cursor=pointer]:
                - /url: https://qa.bo.amv.travel/traffic/passengers
            - listitem [ref=f17e185]:
              - link "Altas" [ref=f17e186] [cursor=pointer]:
                - /url: https://qa.bo.amv.travel/traffic/sixsignups
            - listitem [ref=f17e188]:
              - heading "Encuestas SIX" [level=5] [ref=f17e189]
            - listitem [ref=f17e190]:
              - link "Encuestas" [ref=f17e191] [cursor=pointer]:
                - /url: https://qa.bo.amv.travel/traffic/surveys
            - listitem [ref=f17e193]:
              - link "Administración" [ref=f17e194] [cursor=pointer]:
                - /url: https://qa.bo.amv.travel/traffic/surveyitems
            - listitem [ref=f17e196]:
              - link "Encuestas Globales" [ref=f17e197] [cursor=pointer]:
                - /url: https://qa.bo.amv.travel/traffic/passenger-report
        - listitem [ref=f17e199]:
          - link "Series" [ref=f17e200] [cursor=pointer]:
            - /url: javascript:void(0);
            - generic [ref=f17e201]: 
          - list:
            - listitem [ref=f17e203]:
              - link "Salidas" [ref=f17e204] [cursor=pointer]:
                - /url: https://qa.bo.amv.travel/series/departures
            - listitem [ref=f17e206]:
              - link "Tráfico" [ref=f17e207] [cursor=pointer]:
                - /url: https://qa.bo.amv.travel/series/trafico/0
        - listitem [ref=f17e209]:
          - link "Agenda & Parám." [ref=f17e210] [cursor=pointer]:
            - /url: javascript:void(0);
            - generic [ref=f17e211]: 
          - list:
            - listitem [ref=f17e213]:
              - heading "Clientes" [level=5] [ref=f17e214]
            - listitem [ref=f17e215]:
              - link "Clientes" [ref=f17e216] [cursor=pointer]:
                - /url: https://qa.bo.amv.travel/agenda/customers
            - listitem [ref=f17e218]:
              - link "Agencias" [ref=f17e219] [cursor=pointer]:
                - /url: https://qa.bo.amv.travel/agenda/agencies
            - listitem [ref=f17e221]:
              - link "Bancos" [ref=f17e222] [cursor=pointer]:
                - /url: https://qa.bo.amv.travel/agenda/proceedaccounts
            - listitem [ref=f17e224]:
              - heading "Proveedores" [level=5] [ref=f17e225]
            - listitem [ref=f17e226]:
              - link "Proveedores" [ref=f17e227] [cursor=pointer]:
                - /url: https://qa.bo.amv.travel/agenda/suppliers
            - listitem [ref=f17e229]:
              - link "Aerolíneas" [ref=f17e230] [cursor=pointer]:
                - /url: https://qa.bo.amv.travel/agenda/airlines
            - listitem [ref=f17e232]:
              - link "Guías" [ref=f17e233] [cursor=pointer]:
                - /url: https://qa.bo.amv.travel/agenda/guides
            - listitem [ref=f17e235]:
              - link "Operadores" [ref=f17e236] [cursor=pointer]:
                - /url: https://qa.bo.amv.travel/agenda/operators
            - listitem [ref=f17e238]:
              - heading "Geo" [level=5] [ref=f17e239]
            - listitem [ref=f17e240]:
              - link "Países" [ref=f17e241] [cursor=pointer]:
                - /url: https://qa.bo.amv.travel/agenda/countries
            - listitem [ref=f17e243]:
              - link "Ciudades" [ref=f17e244] [cursor=pointer]:
                - /url: https://qa.bo.amv.travel/agenda/cities
        - listitem [ref=f17e246]:
          - link "Parám. Admin." [ref=f17e247] [cursor=pointer]:
            - /url: javascript:void(0);
            - generic [ref=f17e248]: 
          - list:
            - listitem [ref=f17e250]:
              - heading "Prod. & Rubros" [level=5] [ref=f17e251]
            - listitem [ref=f17e252]:
              - link "Productos" [ref=f17e253] [cursor=pointer]:
                - /url: https://qa.bo.amv.travel/adminparams/products
            - listitem [ref=f17e255]:
              - link "Rubros" [ref=f17e256] [cursor=pointer]:
                - /url: https://qa.bo.amv.travel/adminparams/productstypes
            - listitem [ref=f17e258]:
              - heading "Egresos" [level=5] [ref=f17e259]
            - listitem [ref=f17e260]:
              - link "Categorías" [ref=f17e261] [cursor=pointer]:
                - /url: https://qa.bo.amv.travel/adminparams/expensecategoriestype
            - listitem [ref=f17e263]:
              - link "Conceptos" [ref=f17e264] [cursor=pointer]:
                - /url: https://qa.bo.amv.travel/adminparams/expensecategories
            - listitem [ref=f17e266]:
              - link "Pagos & Cobros" [ref=f17e267] [cursor=pointer]:
                - /url: https://qa.bo.amv.travel/adminparams/paymentrefs
            - listitem [ref=f17e269]:
              - heading "Cash Flow" [level=5] [ref=f17e270]
            - listitem [ref=f17e271]:
              - link "Categorías" [ref=f17e272] [cursor=pointer]:
                - /url: https://qa.bo.amv.travel/adminparams/cashflow/categories
            - listitem [ref=f17e274]:
              - link "Conceptos" [ref=f17e275] [cursor=pointer]:
                - /url: https://qa.bo.amv.travel/adminparams/cashflow/default
            - listitem [ref=f17e277]:
              - heading "Monedas" [level=5] [ref=f17e278]
            - listitem [ref=f17e279]:
              - link "Monedas" [ref=f17e280] [cursor=pointer]:
                - /url: https://qa.bo.amv.travel/adminparams/exchanges/currencies
            - listitem [ref=f17e282]:
              - heading "Cuentas Cont." [level=5] [ref=f17e283]
            - listitem [ref=f17e284]:
              - link "Plan de Cuentas" [ref=f17e285] [cursor=pointer]:
                - /url: https://qa.bo.amv.travel/adminparams/ledgeraccounts
            - listitem [ref=f17e287]:
              - heading "Sucursales" [level=5] [ref=f17e288]
            - listitem [ref=f17e289]:
              - link "Sucursales" [ref=f17e290] [cursor=pointer]:
                - /url: https://qa.bo.amv.travel/adminparams/branches/default
            - listitem [ref=f17e292]:
              - heading "Empresa" [level=5] [ref=f17e293]
            - listitem [ref=f17e294]:
              - link "Razón Social" [ref=f17e295] [cursor=pointer]:
                - /url: https://qa.bo.amv.travel/adminparams/businessesinfo/default
            - listitem
        - listitem [ref=f17e297]:
          - link "Contabilidad" [ref=f17e298] [cursor=pointer]:
            - /url: javascript:void(0);
            - generic [ref=f17e299]: 
          - list:
            - listitem [ref=f17e301]:
              - heading "IVA" [level=5] [ref=f17e302]
            - listitem [ref=f17e303]:
              - link "Débito Fiscal" [ref=f17e304] [cursor=pointer]:
                - /url: https://qa.bo.amv.travel/contabilidad/debitofiscal
            - listitem [ref=f17e306]:
              - link "Crédito Fiscal" [ref=f17e307] [cursor=pointer]:
                - /url: https://qa.bo.amv.travel/contabilidad/creditofiscal
            - listitem [ref=f17e309]:
              - link "Períodos Contables" [ref=f17e310] [cursor=pointer]:
                - /url: https://qa.bo.amv.travel/contabilidad/fiscal-periods
        - listitem [ref=f17e312]:
          - link "Gerencia" [ref=f17e313] [cursor=pointer]:
            - /url: javascript:void(0);
            - generic [ref=f17e314]: 
          - list:
            - listitem [ref=f17e316]:
              - heading "Reportes" [level=5] [ref=f17e317]
            - listitem [ref=f17e318]:
              - link "Consolidado" [ref=f17e319] [cursor=pointer]:
                - /url: https://qa.bo.amv.travel/management-main/consolidated
            - listitem [ref=f17e321]:
              - link "Por File" [ref=f17e322] [cursor=pointer]:
                - /url: https://qa.bo.amv.travel/management-main/files-report
            - listitem [ref=f17e324]:
              - link "Ventas Globales" [ref=f17e325] [cursor=pointer]:
                - /url: https://qa.bo.amv.travel/management-main/global-sales
            - listitem [ref=f17e327]:
              - link "Deuda" [ref=f17e328] [cursor=pointer]:
                - /url: https://qa.bo.amv.travel/management-main/debt
            - listitem [ref=f17e330]:
              - link "Comisiones" [ref=f17e331] [cursor=pointer]:
                - /url: https://qa.bo.amv.travel/management-main/user-profit
            - listitem [ref=f17e333]:
              - link "Egresos" [ref=f17e334] [cursor=pointer]:
                - /url: https://qa.bo.amv.travel/management-main/expenses-report
            - listitem [ref=f17e336]:
              - link "Financiero" [ref=f17e337] [cursor=pointer]:
                - /url: https://qa.bo.amv.travel/management-main/financial-report
            - listitem [ref=f17e339]:
              - link "Vtas. por Proveedor" [ref=f17e340] [cursor=pointer]:
                - /url: https://qa.bo.amv.travel/management-main/supplier-sales
            - listitem [ref=f17e342]:
              - heading "Estadísticas" [level=5] [ref=f17e343]
            - listitem [ref=f17e344]:
              - link "Hotelería" [ref=f17e345] [cursor=pointer]:
                - /url: https://qa.bo.amv.travel/management-main/statistics/by-hotel
            - listitem [ref=f17e347]:
              - link "Svcs. por Cliente" [ref=f17e348] [cursor=pointer]:
                - /url: https://qa.bo.amv.travel/management-main/statistics/by-customer
            - listitem [ref=f17e350]:
              - link "Svcs. por Proveedor" [ref=f17e351] [cursor=pointer]:
                - /url: https://qa.bo.amv.travel/management-main/statistics/by-supplier
        - listitem [ref=f17e353]:
          - link "Sistema" [ref=f17e354] [cursor=pointer]:
            - /url: javascript:void(0);
            - generic [ref=f17e355]: 
          - list:
            - listitem [ref=f17e357]:
              - heading "Logs" [level=5] [ref=f17e358]
            - listitem [ref=f17e359]:
              - link "Logs" [ref=f17e360] [cursor=pointer]:
                - /url: https://qa.bo.amv.travel/system/logviewer
            - listitem [ref=f17e362]:
              - link "Auditoría" [ref=f17e363] [cursor=pointer]:
                - /url: https://qa.bo.amv.travel/system/auditlog-viewer
            - listitem [ref=f17e365]:
              - link "Auditoría de acciones" [ref=f17e366] [cursor=pointer]:
                - /url: https://qa.bo.amv.travel/system/auditlog-stock
            - listitem [ref=f17e368]:
              - link "Auditoría de tráfico" [ref=f17e369] [cursor=pointer]:
                - /url: https://qa.bo.amv.travel/system/auditlog-traffic
            - listitem [ref=f17e371]:
              - heading "Usuarios" [level=5] [ref=f17e372]
            - listitem [ref=f17e373]:
              - link "Usuarios" [ref=f17e374] [cursor=pointer]:
                - /url: https://qa.bo.amv.travel/system/users
            - listitem [ref=f17e376]:
              - link "Usuarios Externos" [ref=f17e377] [cursor=pointer]:
                - /url: https://qa.bo.amv.travel/system/users-external
            - listitem [ref=f17e379]:
              - link "Roles de Usuarios" [ref=f17e380] [cursor=pointer]:
                - /url: https://qa.bo.amv.travel/system/userroles
            - listitem [ref=f17e382]:
              - heading "Configuración" [level=5] [ref=f17e383]
            - listitem [ref=f17e384]:
              - link "Conf. Sistema" [ref=f17e385] [cursor=pointer]:
                - /url: https://qa.bo.amv.travel/system/sysconfiguration
  - generic [ref=f17e389]:
    - generic [ref=f17e390]:
      - text: 
      - list [ref=f17e391]:
        - listitem [ref=f17e392]:
          - link "Colapsar o expandir el menú" [ref=f17e393] [cursor=pointer]:
            - /url: javascript:;
            - generic [ref=f17e394]: 
      - list [ref=f17e395]:
        - listitem [ref=f17e396]:
          - generic [ref=f17e397]:
            - generic [ref=f17e398]: AMV-AR-31359
            - generic [ref=f17e399]: "#BO00026963"
          - generic [ref=f17e400]:
            - generic "PASAJEROUNO/REGRESIONBBBEFG x 2" [ref=f17e401]: PASAJEROUNO/REGRESIONBBB...
            - generic [ref=f17e402]: AMV. TRAVEL | MULTIVIAJES ARGENTINA SRL
        - listitem [ref=f17e403]:
          - combobox "Sucursal sobre la que estas trabajando" [ref=f17e404]:
            - option "Perú"
            - option "Colombia"
            - option "Mexico"
            - option "Chile"
            - option "Argentina" [selected]
          - combobox [ref=f17e406]:
            - text: 
            - generic [ref=f17e407]: Argentina
        - listitem [ref=f17e408]:
          - link "pablo@amv.travel" [ref=f17e409] [cursor=pointer]:
            - /url: https://qa.bo.amv.travel/management-main/user-profit
            - generic [ref=f17e410]: 
        - listitem [ref=f17e412]:
          - link "Cambiar modo claro/oscuro" [ref=f17e413] [cursor=pointer]:
            - /url: javascript:void(0);
            - generic [ref=f17e414]: 
            - text: 
        - listitem [ref=f17e415]:
          - link "Cerrar sesion" [ref=f17e416] [cursor=pointer]:
            - /url: javascript:__doPostBack('ctl00$lnkSignOut','')
            - generic [ref=f17e417]: 
    - generic [ref=f17e418]:
      - generic [ref=f17e421]:
        - generic [ref=f17e423]:
          - generic [ref=f17e424] [cursor=pointer]:
            - generic [ref=f17e425]: 
            - generic [ref=f17e426]: Cargar Prepagos
          - generic [ref=f17e427] [cursor=pointer]:
            - generic [ref=f17e428]: 
            - generic [ref=f17e429]: Liquidación
          - link "Vouchers" [ref=f17e430] [cursor=pointer]:
            - /url: javascript:void(0);
            - generic [ref=f17e431]: 
          - link "Hoja de Guía" [ref=f17e433] [cursor=pointer]:
            - /url: https://qa.bo.amv.travel/booking/files/roadmap/34657
            - generic [ref=f17e434]: 
          - link "Solicitar Servicio" [ref=f17e436] [cursor=pointer]:
            - /url: javascript:void(0)
            - generic [ref=f17e437]: 
        - generic [ref=f17e439]:
          - heading "AMV-AR-31359" [level=4] [ref=f17e440]
          - generic [ref=f17e441]:
            - heading "RESERVA" [level=5] [ref=f17e442]
            - paragraph [ref=f17e443]:
              - generic [ref=f17e444]: 
              - generic [ref=f17e445]: Creado por Pablo Ortiz el 04/12/2026
      - generic [ref=f17e446]:
        - generic [ref=f17e447]:
          - generic [ref=f17e448]:
            - generic [ref=f17e449]: Cliente
            - heading "MULTIVIAJES ARGENTINA SRL" [level=5] [ref=f17e451]
            - link "Cambiar" [ref=f17e452] [cursor=pointer]:
              - /url: "#"
              - generic [ref=f17e453]: 
          - generic "Fuerza el calculo de comisiones sobre el file estimado" [ref=f17e456] [cursor=pointer]:
            - checkbox "Forzar file estimado" [ref=f17e457]
            - generic [ref=f17e458]: Forzar file estimado
          - generic [ref=f17e459]:
            - generic [ref=f17e460]: Sucursal
            - combobox [disabled] [ref=f17e461]:
              - option "Seleccione"
              - option "Argentina" [selected]
              - option "Perú"
              - option "Colombia"
              - option "Mexico"
              - option "Chile"
        - generic [ref=f17e462]:
          - list [ref=f17e464]:
            - listitem [ref=f17e466]:
              - link "Adjuntos" [ref=f17e467] [cursor=pointer]:
                - /url: "#inv-file"
            - listitem [ref=f17e468]:
              - link "Datos" [ref=f17e469]:
                - /url: "#inv-data"
          - generic [ref=f17e470]:
            - generic [ref=f17e473]:
              - generic [ref=f17e474]:
                - generic [ref=f17e475]:
                  - generic [ref=f17e476]:
                    - heading "Pasajero principal" [level=2] [ref=f17e478]
                    - generic [ref=f17e479]:
                      - generic [ref=f17e480]:
                        - generic [ref=f17e481]: "*Nombre Pax"
                        - textbox "*Nombre Pax" [ref=f17e482]: PasajeroUno
                      - generic [ref=f17e483]:
                        - generic [ref=f17e484]: "*Apellido Pax"
                        - textbox "*Apellido Pax" [ref=f17e485]: RegresionBBBEFG
                      - generic [ref=f17e486]:
                        - generic [ref=f17e487]: "*Nacionalidad Pax"
                        - textbox "*Nacionalidad Pax" [ref=f17e488]: Argentina
                      - generic [ref=f17e489]:
                        - generic [ref=f17e490]: "*Cant. Pax"
                        - generic [ref=f17e491]:
                          - textbox "*Cant. Pax" [disabled] [ref=f17e493]: "2"
                          - link "Abrir el rooming" [ref=f17e495] [cursor=pointer]:
                            - /url: javascript:void(0);
                            - generic [ref=f17e496]: 
                      - generic [ref=f17e497]:
                        - generic [ref=f17e498]: Nom. File
                        - generic [ref=f17e499]:
                          - textbox "Nom. File" [ref=f17e501]: PASAJEROUNO/REGRESIONBBBEFG x 2
                          - button "" [ref=f17e503] [cursor=pointer]
                      - generic [ref=f17e505]:
                        - generic [ref=f17e506]: Nom. Grupo
                        - textbox "Nom. Grupo" [ref=f17e507]
                  - generic [ref=f17e508]:
                    - heading "Fechas" [level=2] [ref=f17e510]
                    - generic [ref=f17e511]:
                      - generic [ref=f17e512]:
                        - generic [ref=f17e513]: In
                        - generic [ref=f17e514]:
                          - generic [ref=f17e515]: 
                          - textbox "In" [ref=f17e517]: 07/12/2026
                      - generic [ref=f17e518]:
                        - generic [ref=f17e519]: Out
                        - generic [ref=f17e520]:
                          - generic [ref=f17e521]: 
                          - textbox "Out" [ref=f17e523]: 07/12/2026
                      - generic [ref=f17e524]:
                        - generic [ref=f17e525]: Vencimiento
                        - generic [ref=f17e526]:
                          - generic [ref=f17e527]: 
                          - textbox "Vencimiento" [ref=f17e529]
                      - generic [ref=f17e530]:
                        - generic [ref=f17e531]: Solicitud
                        - generic [ref=f17e532]:
                          - generic [ref=f17e533]: 
                          - textbox "Solicitud" [ref=f17e535]: 04/12/2026
                  - generic [ref=f17e536]:
                    - heading "File" [level=2] [ref=f17e538]
                    - generic [ref=f17e539]:
                      - generic [ref=f17e540]:
                        - generic [ref=f17e541]: Estado
                        - combobox "Estado" [ref=f17e542]:
                          - option "RESERVA" [selected]
                          - option "RECONFIRMADO"
                          - option "CERRADO"
                          - option "CANCELADO"
                          - option "A FACTURAR"
                          - option "FACTURADO"
                          - option "CANCELACIÓN PENDIENTE"
                          - option "INCOBRABLE"
                      - generic [ref=f17e543]:
                        - generic [ref=f17e544]: Tipo
                        - combobox "Tipo" [ref=f17e545]:
                          - option "VENTA" [selected]
                          - option "INVERSIÓN"
                          - option "OPCIONALES"
                          - option "GRUPOS"
                          - option "VIAJES COMERCIALES"
                          - option "FAM TOUR"
                          - option "CORTESÍAS"
                          - option "MARKETING"
                      - generic [ref=f17e546]:
                        - generic [ref=f17e547]: Procedencia
                        - combobox "Procedencia" [ref=f17e548]:
                          - option "NINGUNO" [selected]
                          - option "ALBANIA"
                          - option "ALEMANIA"
                          - option "ANDORRA"
                          - option "ANTÁRTIDA"
                          - option "ARABIA SAUDITA"
                          - option "ARGENTINA"
                          - option "ARMENIA"
                          - option "ARUBA"
                          - option "AUSTRALIA"
                          - option "AUSTRIA"
                          - option "BARBADOS"
                          - option "BÉLGICA"
                          - option "BOLIVIA"
                          - option "BRASIL"
                          - option "BULGARIA"
                          - option "CANADÁ"
                          - option "CHILE"
                          - option "CHINA"
                          - option "CHIPRE"
                          - option "COLOMBIA"
                          - option "COREA"
                          - option "COSTA RICA"
                          - option "CUBA"
                          - option "CURAZAO"
                          - option "DINAMARCA"
                          - option "ECUADOR"
                          - option "EGIPTO"
                          - option "EL SALVADOR"
                          - option "EMIRATOS ÁRABES UNIDOS"
                          - option "ESLOVAQUIA (REPÚBLICA ESLOVACA)"
                          - option "ESLOVENIA"
                          - option "ESPAÑA"
                          - option "ESTADO DE LA CIUDAD DEL VATICANO (SANTA SEDE)"
                          - option "ESTADOS UNIDOS"
                          - option "ESTADOS UNIDOS ISLAS MENORES ALEJADAS DE"
                          - option "FILIPINAS"
                          - option "FINLANDIA"
                          - option "FRANCIA"
                          - option "GALES"
                          - option "GEORGIA DEL SUR Y SANDWICH DEL SUR ISLAS"
                          - option "GRECIA"
                          - option "GUATEMALA"
                          - option "GUAYANA"
                          - option "HAITÍ"
                          - option "HOLANDA - ANTILLAS HOLANDESAS"
                          - option "HOLANDA - PAÍSES BAJOS - NETHERLANDS"
                          - option "HONDURAS"
                          - option "HUNGRÍA"
                          - option "HUNGRÍA"
                          - option "INDIA"
                          - option "INGLATERRA"
                          - option "IRLANDA"
                          - option "ISLA NORFOLK"
                          - option "ISLANDIA"
                          - option "ISLAS MARIANAS DEL NORTE"
                          - option "ISLAS SALOMÓN"
                          - option "ISLAS TURCAS Y CAICOS"
                          - option "ISLAS VÍRGENES (BRITÁNICA)"
                          - option "ISLAS VÍRGENES (EE.UU.)"
                          - option "ISRAEL"
                          - option "ITALIA"
                          - option "JAPÓN"
                          - option "JORDANIA"
                          - option "KATAR"
                          - option "KENIA"
                          - option "KUWAIT"
                          - option "LETONIA"
                          - option "LIBANO"
                          - option "LITUANIA"
                          - option "LUXEMBURGO"
                          - option "MACEDONIA"
                          - option "MALASIA"
                          - option "MALTA"
                          - option "MAURICIO"
                          - option "MAURITANIA"
                          - option "MAYOTTE"
                          - option "MEXICO"
                          - option "MICRONESIA"
                          - option "MOLDAVIA"
                          - option "MÓNACO"
                          - option "MONGOLIA"
                          - option "MONTSERRAT"
                          - option "MOZAMBIQUE"
                          - option "MYANMAR"
                          - option "NAMIBIA"
                          - option "NAURU"
                          - option "NEPAL"
                          - option "NICARAGUA"
                          - option "NÍGER"
                          - option "NIGERIA"
                          - option "NIUE"
                          - option "NORUEGA"
                          - option "NUEVA CALEDONIA"
                          - option "NUEVA ZELANDA"
                          - option "OMÁN"
                          - option "PAKISTÁN"
                          - option "PALAU"
                          - option "PANAMÁ"
                          - option "PAPÚA NUEVA GUINEA"
                          - option "PARAGUAY"
                          - option "PERÚ"
                          - option "PITCAIRN"
                          - option "POLONIA"
                          - option "PORTUGAL"
                          - option "PUERTO RICO"
                          - option "QATAR"
                          - option "REPÚBLICA ÁRABE SIRIA"
                          - option "REPUBLICA CHECA"
                          - option "REPÚBLICA DOMINICANA"
                          - option "REUNIÓN"
                          - option "RUANDA"
                          - option "RUMANIA"
                          - option "RUSIA"
                          - option "SAHARA OCCIDENTAL"
                          - option "SAMOA"
                          - option "SAN CRISTÓBAL Y NIEVES"
                          - option "SAN MARINO"
                          - option "SAN VICENTE Y LAS GRANADINAS"
                          - option "SANTA LUCÍA"
                          - option "SANTO TOMÉ Y PRÍNCIPE"
                          - option "SENEGAL"
                          - option "SERBIA"
                          - option "SEYCHELLES"
                          - option "SIERRA LEONA"
                          - option "SINGAPUR"
                          - option "SOMALIA"
                          - option "SRI LANKA"
                          - option "ST. HELENA"
                          - option "ST. PIERRE Y MIQUELON"
                          - option "SUDAFRICA"
                          - option "SUDÁFRICA"
                          - option "SUDÁN"
                          - option "SUECIA"
                          - option "SUIZA"
                          - option "SURINAM"
                          - option "SVALBARD Y JAN MAYEN"
                          - option "SWAZILANDIA"
                          - option "TAILANDIA"
                          - option "TAIWÁN"
                          - option "TANZANIA"
                          - option "TAYIKISTÁN"
                          - option "TOGO"
                          - option "TOKELAU"
                          - option "TONGA"
                          - option "TRINIDAD Y TOBAGO"
                          - option "TÚNEZ"
                          - option "TURKMENISTÁN"
                          - option "TURQUÍA"
                          - option "TUVALU"
                          - option "UCRANIA"
                          - option "UGANDA"
                          - option "URUGUAY"
                          - option "UZBEKISTÁN"
                          - option "VANUATU"
                          - option "VENEZUELA"
                          - option "VIETNAM"
                          - option "WALLIS Y FUTUNA"
                          - option "YEMEN"
                          - option "ZAMBIA"
                          - option "ZIMBABUE"
                          - option "ZZ PAIS QA 4738"
                      - generic [ref=f17e549]:
                        - generic [ref=f17e550]: Idioma
                        - combobox "Idioma" [ref=f17e551]:
                          - option "ESPAÑOL" [selected]
                          - option "ENGLISH"
                          - option "PORTUGUÉS"
                - generic [ref=f17e552]:
                  - generic [ref=f17e553]:
                    - heading "Cliente" [level=2] [ref=f17e555]
                    - generic [ref=f17e556]:
                      - generic [ref=f17e558]:
                        - generic [ref=f17e559]: Agencia
                        - combobox "Agencia" [ref=f17e560]:
                          - option "AMV"
                          - option "AMV 15"
                          - option "AMV. TRAVEL" [selected]
                      - generic [ref=f17e561]:
                        - generic [ref=f17e562]: Resp. Cliente
                        - textbox "Resp. Cliente" [ref=f17e563]
                      - generic [ref=f17e565]:
                        - generic [ref=f17e566]: Usuario Cliente
                        - combobox "Usuario Cliente" [ref=f17e567]:
                          - option "Seleccione.."
                          - option "Abril Seisdedos ()"
                          - option "Agustin Leroux (agustin@climbs.dev)"
                          - option "Agustin Gioia (agustin@amv.travel)"
                          - option "Agustina Cañete (agustina@amv.travel)"
                          - option "Ailen Arias (ailen.arias@amv.travel)"
                          - option "Ailén Perera (ailen@amv.travel)"
                          - option "Alan Test qa (alantestqa@gmail.com)"
                          - option "Aldana Nichea (aldana@amv.travel)"
                          - option "Ana Prueba QA (qa.mailerlite.03@amv.travel)"
                          - option "Ariel Burgos (Ariel.burgos@amv.travel)"
                          - option "Ariel Cohen (ariel@amv.travel)"
                          - option "AUTO-QA NO TOCAR Suite sistema viejo (autoqa.viejo@example.com)" [selected]
                          - option "Belen Rozumniuk (belen@amv.travel)"
                          - option "Carla Medina (carla@amv.travel)"
                          - option "Carla Chappani (carla.chappani@amv.travel)"
                          - option "Carla Chappani (carla@micdmc.com)"
                          - option "Carlos De Seta (carlos@amv.travel)"
                          - option "Cecilia Gorjon (cecilia@amv.travel)"
                          - option "Cinthia Acosta (cinthia@amv.travel)"
                          - option "Clara Guerra (clara@amv.travel)"
                          - option "Climbs Climbs (climbs@climbs.dev)"
                          - option "Climbs (climbs@climbs.dev)"
                          - option "Daniela Alonso (daniela.alonso@amv.travel)"
                          - option "Diego Barbieri (diego@amv.travel)"
                          - option "Diego Hidalgo (diegoh@amv.travel)"
                          - option "Elena Fernandes (elena@amv.travel)"
                          - option "Facundo Sara (facundo@amv.travel)"
                          - option "Flavia Nicolino (flavia@amv.travel)"
                          - option "Florencia Bianchi (florencia@amv.travel)"
                          - option "Florencia Goncebate (florencia.goncebate@amv.travel)"
                          - option "Gabriel Doti (gabriel@amv.travel)"
                          - option "Ignacio Diaz (ignacio@amv.travel)"
                          - option "Jacqueline Perez Benary (jacqueline@amv.travel)"
                          - option "Jessica Tolosa (jessica@amv.travel)"
                          - option "Julia Ortuondo (julia@amv.travel)"
                          - option "Luciana Khouri (lucianak@amv.travel)"
                          - option "Macarena Medina (macarena@amv.travel)"
                          - option "Maria Florencia Olivera (florencia.olivera@amv.travel)"
                          - option "Maria Laura Gordillo (maria.laura@amv.travel)"
                          - option "Mariana Gallo (mariana.gallo@amv.travel)"
                          - option "Martin Darakchian (martin@amv.travel)"
                          - option "Melanie Sauerbrey (melanie@amv.travel)"
                          - option "Melina Luca (melina.luca@amv.travel)"
                          - option "Melina Ortiz (melina@amv.travel)"
                          - option "Micaela Brajterman (micaela@amv.travel)"
                          - option "Micaela Belen Bobadilla (micaela.bobadilla@amv.travel)"
                          - option "Milena Doti (milena@amv.travel)"
                          - option "Natalia Pisoni (natalia.pisoni@amv.travel)"
                          - option "Natalia Rodriguez (natalia.rodriguez@amv.travel)"
                          - option "Nicolas Bortagaray (nicolas@amv.travel)"
                          - option "Nicolas Angulo (nicolas.angulo@amv.travel)"
                          - option "Ornella Corneli (ornella@amv.travel)"
                          - option "Pablo Ortiz (pablo@amv.travel)"
                          - option "Paloma Boffi (paloma@amv.travel)"
                          - option "Patricio Quintana (patricio@amv.travel)"
                          - option "PRODUCTO PRUEBA (producto@amv.travel)"
                          - option "Rosario Orduna (rosario@amv.travel)"
                          - option "Santiago Seisdedos (santiago@amv.travel)"
                          - option "Silvina Mohr (silvina@amv.travel)"
                          - option "Test Test (iasi@fktech.net)"
                          - option "Testweb Testweb (Testweb@Testweb.com)"
                          - option "Usuario Testing (test@amv.travel)"
                          - option "Valentina Lanzilotta (valentina@amv.travel)"
                          - option "Veronica Tettenborn (veronica@amv.travel)"
                          - option "Veronica Caeiro (veronicac@amv.travel)"
                          - option "Walter Gonzalez (walter@amv.travel)"
                          - option "Zoe Alonso Garcia (zoe@amv.travel)"
                      - generic [ref=f17e568]:
                        - generic [ref=f17e569]: Ref. Cliente
                        - textbox "Ref. Cliente" [ref=f17e570]: AUTO-QA 20261204111456
                      - generic [ref=f17e571]:
                        - generic [ref=f17e572]: Alias Fact.
                        - combobox [ref=f17e573]:
                          - option "Buscar cliente..." [selected]
                        - generic [ref=f17e575]:
                          - text: 
                          - combobox "Alias Fact." [ref=f17e576]
                  - generic [ref=f17e577]:
                    - heading "Asignación" [level=2] [ref=f17e579]
                    - generic [ref=f17e580]:
                      - generic [ref=f17e581]:
                        - generic [ref=f17e582]: Responsable
                        - combobox "Responsable" [ref=f17e583]:
                          - option "Adrian Leiva2"
                          - option "Adriana Villafañe"
                          - option "Agostina Nuñez"
                          - option "Agustin Gioia Operaciones"
                          - option "Agustin Gioia Ventas"
                          - option "Agustin Leroux"
                          - option "Agustina Cañete"
                          - option "Ailen Arias"
                          - option "Ailen Arias"
                          - option "Ailen Arias"
                          - option "Ailen Perera"
                          - option "Alejandro Barriento"
                          - option "Andrea Florentin"
                          - option "Andrés"
                          - option "Ariel"
                          - option "Ariel Cohen"
                          - option "Belen Rozumniuk"
                          - option "Carla Chappani"
                          - option "Carla Medina"
                          - option "Carlos De Seta"
                          - option "Cecilia Gorjon"
                          - option "Cinthia Acosta"
                          - option "Clara Guerra"
                          - option "Climbs"
                          - option "Daniel Claps"
                          - option "Daniela Alonso Operaciones"
                          - option "Daniela Alonso Ventas"
                          - option "Daniela Grachot"
                          - option "Diego Barbieri"
                          - option "Diego Hidalgo"
                          - option "Elena Fernandes"
                          - option "Emilia Khoury"
                          - option "Ezequiel Rebainera"
                          - option "Facundo Sara"
                          - option "Federico Ortiz"
                          - option "Flavia Nicolino"
                          - option "Florencia Bianchi"
                          - option "Florencia Goncebate"
                          - option "Gabriel Doti"
                          - option "Gabriela Gamboa"
                          - option "Guillermo Da Silva"
                          - option "Ignacio Díaz"
                          - option "Ina Quintana"
                          - option "Jacqueline Perez Benary"
                          - option "Jessica Tolosa"
                          - option "Jonatan Gabriel Lafuente Medina"
                          - option "Jorge Alvariño"
                          - option "Juan Pedro Saez"
                          - option "Julia Ortuondo Operaciones"
                          - option "Julia Ortuondo Ventas"
                          - option "Julieta Amuchastegui"
                          - option "Lautaro Ayala"
                          - option "Lautaro Messa"
                          - option "Lazaro Ramírez"
                          - option "Lucas Ambesi"
                          - option "Luciana Arturi"
                          - option "Luciana Khouri"
                          - option "Macarena Medina"
                          - option "Maria Florencia Olivera"
                          - option "María José Asurmendi"
                          - option "Maria Laura Gordillo"
                          - option "Maria Laura Videla"
                          - option "Mariana Caldas"
                          - option "Mariana Dotta"
                          - option "Mariana Gallo"
                          - option "Martin Darakchian"
                          - option "Melanie Sauerbrey"
                          - option "Melina Ortiz"
                          - option "Micaela Bobadilla"
                          - option "Micaela Brajterman"
                          - option "Milena Doti"
                          - option "Natalia Ballestero"
                          - option "Natalia Campos"
                          - option "Natalia Pisoni"
                          - option "Natalia Rodriguez"
                          - option "Nicolas Angulo"
                          - option "Nicolas Bortagaray"
                          - option "Nicole García"
                          - option "Online AMV"
                          - option "Ornella Cornelli Operaciones"
                          - option "Ornella Cornelli Ventas"
                          - option "Pablo Benedeti"
                          - option "Pablo Ortiz" [selected]
                          - option "Patricio Quintana"
                          - option "Prueba 4603"
                          - option "QA temporal 4971"
                          - option "Romina Coronel"
                          - option "Rosario Orduna Operaciones"
                          - option "Rosario Orduna Ventas"
                          - option "Santiago Seisdedos"
                          - option "Silvina Mohr Operaciones"
                          - option "Silvina Mohr Ventas Grupos"
                          - option "Sistemas"
                          - option "Sofia Leonardis"
                          - option "Tomas Ahmed"
                          - option "Usuario Testing"
                          - option "Valentina Lanzilotta"
                          - option "Veronica Caeiro"
                          - option "Veronica Tetterborn"
                          - option "Virginia Caña Mirabal"
                          - option "Walter Gonzalez"
                          - option "Zoe Lucia Alonso Garcia Operaciones"
                          - option "Zoe Lucia Alonso Garcia Ventas"
                      - generic [ref=f17e584]:
                        - generic [ref=f17e585]: "*Operador"
                        - combobox "*Operador" [ref=f17e586]:
                          - option "Seleccione" [selected]
                          - option "Adrian Leiva2"
                          - option "Adriana Villafañe"
                          - option "Agostina Nuñez"
                          - option "Agustin Gioia Operaciones"
                          - option "Agustin Gioia Ventas"
                          - option "Agustin Leroux"
                          - option "Agustina Cañete"
                          - option "Ailen Arias"
                          - option "Ailen Arias"
                          - option "Ailen Arias"
                          - option "Ailen Perera"
                          - option "Alejandro Barriento"
                          - option "Andrea Florentin"
                          - option "Andrés"
                          - option "Ariel"
                          - option "Ariel Cohen"
                          - option "Belen Rozumniuk"
                          - option "Carla Chappani"
                          - option "Carla Medina"
                          - option "Carlos De Seta"
                          - option "Cecilia Gorjon"
                          - option "Cinthia Acosta"
                          - option "Clara Guerra"
                          - option "Climbs"
                          - option "Daniel Claps"
                          - option "Daniela Alonso Operaciones"
                          - option "Daniela Alonso Ventas"
                          - option "Daniela Grachot"
                          - option "Diego Barbieri"
                          - option "Diego Hidalgo"
                          - option "Elena Fernandes"
                          - option "Emilia Khoury"
                          - option "Ezequiel Rebainera"
                          - option "Facundo Sara"
                          - option "Federico Ortiz"
                          - option "Flavia Nicolino"
                          - option "Florencia Bianchi"
                          - option "Florencia Goncebate"
                          - option "Gabriel Doti"
                          - option "Gabriela Gamboa"
                          - option "Guillermo Da Silva"
                          - option "Ignacio Díaz"
                          - option "Ina Quintana"
                          - option "Jacqueline Perez Benary"
                          - option "Jessica Tolosa"
                          - option "Jonatan Gabriel Lafuente Medina"
                          - option "Jorge Alvariño"
                          - option "Juan Pedro Saez"
                          - option "Julia Ortuondo Operaciones"
                          - option "Julia Ortuondo Ventas"
                          - option "Julieta Amuchastegui"
                          - option "Lautaro Ayala"
                          - option "Lautaro Messa"
                          - option "Lazaro Ramírez"
                          - option "Lucas Ambesi"
                          - option "Luciana Arturi"
                          - option "Luciana Khouri"
                          - option "Macarena Medina"
                          - option "Maria Florencia Olivera"
                          - option "María José Asurmendi"
                          - option "Maria Laura Gordillo"
                          - option "Maria Laura Videla"
                          - option "Mariana Caldas"
                          - option "Mariana Dotta"
                          - option "Mariana Gallo"
                          - option "Martin Darakchian"
                          - option "Melanie Sauerbrey"
                          - option "Melina Ortiz"
                          - option "Micaela Bobadilla"
                          - option "Micaela Brajterman"
                          - option "Milena Doti"
                          - option "Natalia Ballestero"
                          - option "Natalia Campos"
                          - option "Natalia Pisoni"
                          - option "Natalia Rodriguez"
                          - option "Nicolas Angulo"
                          - option "Nicolas Bortagaray"
                          - option "Nicole García"
                          - option "Online AMV"
                          - option "Ornella Cornelli Operaciones"
                          - option "Ornella Cornelli Ventas"
                          - option "Pablo Benedeti"
                          - option "Pablo Ortiz"
                          - option "Patricio Quintana"
                          - option "Prueba 4603"
                          - option "QA temporal 4971"
                          - option "Romina Coronel"
                          - option "Rosario Orduna Operaciones"
                          - option "Rosario Orduna Ventas"
                          - option "Santiago Seisdedos"
                          - option "Silvina Mohr Operaciones"
                          - option "Silvina Mohr Ventas Grupos"
                          - option "Sistemas"
                          - option "Sofia Leonardis"
                          - option "Tomas Ahmed"
                          - option "Usuario Testing"
                          - option "Valentina Lanzilotta"
                          - option "Veronica Caeiro"
                          - option "Veronica Tetterborn"
                          - option "Virginia Caña Mirabal"
                          - option "Walter Gonzalez"
                          - option "Zoe Lucia Alonso Garcia Operaciones"
                          - option "Zoe Lucia Alonso Garcia Ventas"
                      - generic [ref=f17e587]:
                        - generic [ref=f17e588]: Guía
                        - combobox "Guía" [ref=f17e589]:
                          - option "SELECCIONE.." [selected]
                          - option "Adrian Vela"
                          - option "Adriana Casal"
                          - option "Ailin Zeolla"
                          - option "Alejandro Fernández (1078)"
                          - option "Andrea Gisela Grossetti"
                          - option "Andrea Mancini"
                          - option "Andrea Zunino"
                          - option "AUTO-QA Guia US 4266"
                          - option "Belén Mac Cormick"
                          - option "Bernardo Huambo"
                          - option "Carla Almada"
                          - option "Carlos De Seta"
                          - option "Claudia Marcela Casco"
                          - option "Dario Velez"
                          - option "Debora Stang (0704)"
                          - option "Diana Arias"
                          - option "Diego Hidalgo (0349)"
                          - option "Dmitro Govor"
                          - option "Elvira Maria Donofrio"
                          - option "Florencia Moles (0332)"
                          - option "Gabriela Gamboa"
                          - option "Ignacio Fernandez Parra"
                          - option "Jose Garcia"
                          - option "JUAN CARLOS ABARCA"
                          - option "Juan Manuel Harismendy"
                          - option "Julian Dyke"
                          - option "Karen Fabiana Leiva"
                          - option "Ksenia Sidraschi"
                          - option "Lidia Sierra"
                          - option "Lorena Vale"
                          - option "Ma. Eugenia Aguirre"
                          - option "Marcela Alejandra Parra"
                          - option "Mariel Alejandra Liebre"
                          - option "Mariel Hermosa"
                          - option "Martin Darakchian"
                          - option "Natalia Pastor"
                          - option "Nerina Dilauro"
                          - option "Pablo Benedetti"
                          - option "Patricio Teuceda"
                          - option "Paula Busso"
                          - option "Paula Torena"
                          - option "Pavlo Stefanyuk"
                          - option "Renzo Huamán Quiñones"
                          - option "Richard Perez Loayza"
                          - option "ROMINA RAQUEL JUAYA"
                          - option "Sabrina Lazzari (1304)"
                          - option "Silvina Claudia Vasconcelo"
                          - option "Silvina Maffei (1367)"
                          - option "SIN GUIA"
                          - option "Soledad Ferrario (0480)"
                          - option "Soledad Olivera (0981)"
                          - option "Vanina Rechino"
                          - option "Victor Javier Melgarejo"
                          - option "Waldo Fabian Pereyra"
                          - option "Ximena Magali Gongora Moya"
                          - option "Yamila Pereyra"
                  - generic [ref=f17e590]:
                    - heading "Moneda y markup" [level=2] [ref=f17e592]
                    - generic [ref=f17e593]:
                      - generic [ref=f17e595]:
                        - generic [ref=f17e596]: "*Moneda"
                        - combobox "*Moneda" [disabled] [ref=f17e597]:
                          - option "Seleccionar..."
                          - option "USD" [selected]
                          - option "ARS"
                      - generic [ref=f17e598]:
                        - generic [ref=f17e599]:
                          - text: "*Markup hoteles"
                          - generic [ref=f17e600]: 
                        - generic [ref=f17e601]:
                          - textbox "*Markup hoteles" [ref=f17e602]: "1"
                          - generic: 0 % de margen
                      - generic [ref=f17e603]:
                        - generic [ref=f17e604]:
                          - text: "*Markup servicios"
                          - generic [ref=f17e605]: 
                        - generic [ref=f17e606]:
                          - textbox "*Markup servicios" [ref=f17e607]: "1"
                          - generic: 0 % de margen
                      - generic [ref=f17e608]:
                        - generic [ref=f17e609]: Tipo de Cambio
                        - textbox "Tipo de Cambio" [disabled] [ref=f17e610]: "1.000"
                      - generic [ref=f17e611]:
                        - generic [ref=f17e612]: Tipo de Camb. Costos
                        - textbox "Tipo de Camb. Costos" [ref=f17e613]: "1.450"
                      - generic [ref=f17e614]:
                        - generic [ref=f17e615]: Over Monto
                        - textbox "Over Monto" [ref=f17e616]
                      - generic [ref=f17e617]:
                        - generic [ref=f17e618]: Over %
                        - textbox "Over %" [ref=f17e619]
              - generic [ref=f17e620]:
                - generic [ref=f17e621]:
                  - heading "Comprobantes y saldos" [level=2] [ref=f17e622]
                  - generic [ref=f17e623]: "0"
                - generic [ref=f17e624]:
                  - region [ref=f17e625]:
                    - generic [ref=f17e626]:
                      - generic [ref=f17e627]: 
                      - heading "Cliente" [level=3] [ref=f17e628]
                    - generic [ref=f17e629]:
                      - generic [ref=f17e630]:
                        - generic [ref=f17e631]: USD
                        - generic [ref=f17e632]: 0% cobrado
                      - generic [ref=f17e633]:
                        - generic [ref=f17e634]:
                          - term [ref=f17e635]: Venta del file
                          - definition [ref=f17e636]:
                            - generic [ref=f17e637]: "106"
                        - generic [ref=f17e638]:
                          - term [ref=f17e639]: Facturado
                          - definition [ref=f17e640]:
                            - generic [ref=f17e641]: "0"
                        - generic [ref=f17e642]:
                          - term [ref=f17e643]: Cobrado
                          - definition [ref=f17e644]:
                            - generic [ref=f17e645]: "0"
                            - progressbar "Cobrado" [ref=f17e646]
                        - generic [ref=f17e647]:
                          - term [ref=f17e648]: Falta cobrar
                          - definition [ref=f17e649]:
                            - generic [ref=f17e650]: "106"
                    - generic [ref=f17e651]:
                      - generic [ref=f17e652]:
                        - heading "Facturas" [level=4] [ref=f17e653]
                        - generic [ref=f17e654]: "0"
                      - generic [ref=f17e655]:
                        - generic [ref=f17e656]: 
                        - generic [ref=f17e657]: Sin facturas
                    - generic [ref=f17e658]:
                      - generic [ref=f17e659]:
                        - heading "Órdenes de cobro" [level=4] [ref=f17e660]
                        - generic [ref=f17e661]: "0"
                      - generic [ref=f17e662]:
                        - generic [ref=f17e663]: 
                        - generic [ref=f17e664]: Sin órdenes de cobro
                  - region [ref=f17e665]:
                    - generic [ref=f17e666]:
                      - generic [ref=f17e667]: 
                      - heading "Proveedores" [level=3] [ref=f17e668]
                    - generic [ref=f17e669]:
                      - generic [ref=f17e670]:
                        - generic [ref=f17e671]: USD
                        - generic [ref=f17e672]: 0% pagado
                      - generic [ref=f17e673]:
                        - generic [ref=f17e674]:
                          - term [ref=f17e675]: Costo del file
                          - definition [ref=f17e676]:
                            - generic [ref=f17e677]: 69,373
                        - generic [ref=f17e678]:
                          - term [ref=f17e679]: Facturado
                          - definition [ref=f17e680]:
                            - generic [ref=f17e681]: "0"
                        - generic [ref=f17e682]:
                          - term [ref=f17e683]: Pagado
                          - definition [ref=f17e684]:
                            - generic [ref=f17e685]: "0"
                            - progressbar "Pagado" [ref=f17e686]
                        - generic [ref=f17e687]:
                          - term [ref=f17e688]: Falta pagar
                          - definition [ref=f17e689]:
                            - generic [ref=f17e690]: 69,373
                    - generic [ref=f17e691]:
                      - generic [ref=f17e692]:
                        - heading "Facturas de proveedor" [level=4] [ref=f17e693]
                        - generic [ref=f17e694]: "0"
                      - generic [ref=f17e695]:
                        - generic [ref=f17e696]: 
                        - generic [ref=f17e697]: Sin facturas de proveedor
                    - generic [ref=f17e698]:
                      - generic [ref=f17e699]:
                        - heading "Órdenes de pago" [level=4] [ref=f17e700]
                        - generic [ref=f17e701]: "0"
                      - generic [ref=f17e702]:
                        - generic [ref=f17e703]: 
                        - generic [ref=f17e704]: Sin órdenes de pago
              - region [ref=f17e705]:
                - generic [ref=f17e706]:
                  - heading "Cronograma de pagos del cliente" [level=2] [ref=f17e707]
                  - generic [ref=f17e708]: "1"
                  - generic [ref=f17e709]: Cuándo tiene que pagar el cliente este file
                  - generic [ref=f17e710]:
                    - generic [ref=f17e711]: 
                    - text: Vencida el
                    - generic [ref=f17e712]: 22/11
                    - text: —
                    - generic [ref=f17e713]: USD 106,00
                - generic [ref=f17e714]:
                  - table [ref=f17e716]:
                    - rowgroup [ref=f17e727]:
                      - row [ref=f17e728]:
                        - columnheader "Nº" [ref=f17e729]
                        - columnheader "Vence" [ref=f17e730]
                        - columnheader "Tipo" [ref=f17e731]
                        - columnheader "Valor" [ref=f17e732]
                        - columnheader "Importe" [ref=f17e733]
                        - columnheader "% del total" [ref=f17e734]
                        - columnheader "Estado" [ref=f17e735]
                        - columnheader "Comentario" [ref=f17e736]
                        - columnheader "Eliminar" [ref=f17e737]
                    - rowgroup [ref=f17e739]:
                      - row [ref=f17e740]:
                        - cell "1" [ref=f17e741]
                        - cell [ref=f17e742]:
                          - generic [ref=f17e743]:
                            - generic [ref=f17e744]: 
                            - textbox "Fecha de vencimiento de la cuota 1" [ref=f17e746]:
                              - /placeholder: dd/mm/aaaa
                              - text: 22/11/2026
                        - cell [ref=f17e747]:
                          - group "Tipo de la cuota 1" [ref=f17e748]:
                            - button "%" [pressed] [ref=f17e749] [cursor=pointer]
                            - button "Monto" [ref=f17e750] [cursor=pointer]
                        - cell [ref=f17e751]:
                          - generic [ref=f17e752]:
                            - textbox "Valor de la cuota 1" [ref=f17e753]: "100"
                            - generic: "%"
                        - cell "106,00 USD" [ref=f17e754]:
                          - generic [ref=f17e755]:
                            - text: 106,00
                            - generic [ref=f17e756]: USD
                        - cell "100,00 %" [ref=f17e757]
                        - cell "Vencida" [ref=f17e758]
                        - cell [ref=f17e761]:
                          - textbox "Comentario de la cuota 1" [ref=f17e762]
                        - cell [ref=f17e763]:
                          - button "Eliminar la cuota 1" [ref=f17e764] [cursor=pointer]:
                            - generic [ref=f17e765]: 
                  - generic [ref=f17e766]:
                    - generic [ref=f17e768]:
                      - generic [ref=f17e769]: Programado 106,00 de 106,00 USD (100,00 %)
                      - generic [ref=f17e770]: Toda la venta está programada
                    - generic [ref=f17e773]:
                      - button "Agregar vencimiento" [ref=f17e774] [cursor=pointer]:
                        - generic [ref=f17e775]: 
                        - text: Agregar vencimiento
                      - button "Agregar el resto" [disabled] [ref=f17e776]:
                        - generic [ref=f17e777]: 
                        - text: Agregar el resto
                      - button "Guardar cronograma" [disabled] [ref=f17e778]:
                        - generic [ref=f17e779]: 
                        - text: Guardar cronograma
                  - paragraph [ref=f17e780]:
                    - generic [ref=f17e781]: 
                    - generic [ref=f17e782]: Lo cobrado al cliente (0,00 USD) permanece asociado a cada cuota aunque cambie el orden de los vencimientos. Los porcentajes se calculan sobre la venta actual del file.
              - generic [ref=f17e783]:
                - heading "Observaciones" [level=2] [ref=f17e785]
                - generic [ref=f17e786]:
                  - generic [ref=f17e787]:
                    - generic [ref=f17e788]:
                      - generic [ref=f17e789]: Uso interno
                      - generic [ref=f17e790]: Sale en la Hoja de Guía y en Solicitar Servicio
                    - textbox "Uso interno" [ref=f17e791]: Reserva de regresion automatica 20261204111456. No operar.
                  - generic [ref=f17e792]:
                    - generic [ref=f17e793]:
                      - generic [ref=f17e794]: Para el cliente
                      - generic [ref=f17e795]: Sale en la Liquidación y en Venta de Opcionales
                    - textbox "Para el cliente" [ref=f17e796]
            - text:  
        - generic [ref=f17e798]:
          - generic:
            - link " Rooming" [ref=f17e800] [cursor=pointer]:
              - /url: javascript:void(0);
              - generic [ref=f17e801]: 
              - text: Rooming
            - generic [ref=f17e804]:
              - button "Volver" [ref=f17e805] [cursor=pointer]
              - button "Guardar" [ref=f17e806] [cursor=pointer]
      - generic [ref=f17e807]:
        - generic [ref=f17e809]:
          - generic [ref=f17e811] [cursor=pointer]:
            - generic [ref=f17e812]: Seleccionar todo
            - checkbox "Seleccionar todo" [ref=f17e813]
          - generic:
            - link " Eliminar":
              - /url: javascript:__doPostBack('ctl00$cphMain$ctl07','')
              - generic: 
              - generic: Eliminar
            - link "✕":
              - /url: javascript:void(0);
          - heading "Destinos & Servicios" [level=5] [ref=f17e814]
        - generic [ref=f17e818]:
          - generic [ref=f17e819]:
            - generic [ref=f17e820]:
              - generic: 
              - searchbox [ref=f17e821]
            - group "Filtrar items" [ref=f17e822]:
              - button "Todos" [pressed] [ref=f17e823] [cursor=pointer]
              - button "A requerir 2" [ref=f17e824] [cursor=pointer]:
                - text: A requerir
                - generic [ref=f17e825]: "2"
              - button "Pendientes 0" [ref=f17e826] [cursor=pointer]:
                - text: Pendientes
                - generic [ref=f17e827]: "0"
              - button "En pérdida 0" [ref=f17e828] [cursor=pointer]:
                - text: En pérdida
                - generic [ref=f17e829]: "0"
              - button "Ocultos al pasajero 0" [ref=f17e830] [cursor=pointer]:
                - text: Ocultos al pasajero
                - generic [ref=f17e831]: "0"
            - group "Densidad de la grilla" [ref=f17e832]:
              - button "Vista cómoda" [pressed] [ref=f17e833] [cursor=pointer]:
                - generic [ref=f17e834]: 
              - button "Vista compacta" [ref=f17e835] [cursor=pointer]:
                - generic [ref=f17e836]: 
          - generic [ref=f17e837]:
            - generic [ref=f17e838]:
              - generic [ref=f17e839] [cursor=pointer]:
                - button "Plegar o desplegar el destino" [expanded] [ref=f17e840]:
                  - generic [ref=f17e841]: 
                - generic [ref=f17e842]: 
                - generic [ref=f17e843]:
                  - generic [ref=f17e844]: Buenos Aires
                  - generic [ref=f17e845]: BUE
                  - generic:
                    - link "Editar":
                      - /url: javascript:void(0);
                      - generic: 
                - generic [ref=f17e846]:
                  - generic [ref=f17e847]:
                    - generic [ref=f17e848]: 
                    - text: 07/12/2026 → 07/12/2026
                  - generic [ref=f17e849]:
                    - generic [ref=f17e850]: 
                    - generic [ref=f17e851]: "0"
                    - text: noches
                  - generic [ref=f17e852]:
                    - generic [ref=f17e853]: 
                    - generic [ref=f17e854]: "2"
                    - text: servicios
                  - generic "2 servicios a requerir" [ref=f17e856]:
                    - generic [ref=f17e857]: 
                    - text: "2"
                - generic [ref=f17e858]:
                  - generic [ref=f17e859]:
                    - generic [ref=f17e860]:
                      - generic [ref=f17e861]: Costo
                      - generic [ref=f17e862]:
                        - text: 71,77
                        - generic [ref=f17e863]: USD
                    - generic [ref=f17e864]:
                      - generic [ref=f17e865]: Venta
                      - generic [ref=f17e866]:
                        - text: "106"
                        - generic [ref=f17e867]: USD
                    - generic [ref=f17e868]:
                      - generic [ref=f17e869]: Utilidad
                      - generic [ref=f17e870]:
                        - text: 34,23
                        - generic [ref=f17e871]: USD
                        - generic [ref=f17e872]: +47,7%
                  - link "Servicios" [ref=f17e873]:
                    - /url: https://qa.bo.amv.travel/booking/files/destination/34657/69473
                    - generic [ref=f17e875]: 
                  - generic "Seleccionar todo el tramo" [ref=f17e877]:
                    - checkbox [ref=f17e878]
              - table [ref=f17e880]:
                - rowgroup [ref=f17e881]:
                  - row [ref=f17e882]:
                    - columnheader [ref=f17e883]
                    - columnheader "Estado" [ref=f17e884]
                    - columnheader "Tarifa" [ref=f17e885]
                    - columnheader "In" [ref=f17e886]
                    - columnheader "Out" [ref=f17e887]
                    - columnheader "Noches" [ref=f17e888]
                    - columnheader "Rooming" [ref=f17e889]
                    - columnheader "Proveedor" [ref=f17e890]
                    - columnheader "Costo" [ref=f17e891]
                    - columnheader "Venta" [ref=f17e892]
                    - columnheader [ref=f17e893]
                    - columnheader [ref=f17e894]
                    - columnheader [ref=f17e895]
                - rowgroup [ref=f17e896]:
                  - row [ref=f17e897]:
                    - 'cell "1 TIG/DEL AUTO-QA NO TOCAR - Tigre y Delta Pickup: 08:55" [ref=f17e898]':
                      - generic [ref=f17e899]:
                        - generic [ref=f17e900]: "1"
                        - generic [ref=f17e901]: TIG/DEL AUTO-QA NO TOCAR - Tigre y Delta
                        - generic [ref=f17e902]: "Pickup: 08:55"
                    - cell "A Requerir" [ref=f17e904]:
                      - combobox [ref=f17e905] [cursor=pointer]:
                        - option "A Requerir" [selected]
                        - option "Pendiente"
                        - option "Confirmado"
                        - option "Cancelado"
                    - cell "REGULAR" [ref=f17e906]
                    - cell "07/12/2026" [ref=f17e908]
                    - cell [ref=f17e909]
                    - cell [ref=f17e910]
                    - cell "1-2" [ref=f17e911]
                    - cell "GRUPO SUMMA" [ref=f17e912]
                    - cell "94.600 ARS" [ref=f17e913]:
                      - generic [ref=f17e914]:
                        - text: "94.600"
                        - generic [ref=f17e915]: ARS
                    - cell "86 USD +31,82 %" [ref=f17e916]:
                      - generic [ref=f17e917]:
                        - text: "86"
                        - generic [ref=f17e918]: USD
                      - generic [ref=f17e919]: +31,82 %
                    - cell [ref=f17e920]:
                      - link "" [ref=f17e921] [cursor=pointer]:
                        - /url: "#"
                    - cell [ref=f17e923]:
                      - generic [ref=f17e924]:
                        - button "Más acciones" [ref=f17e925] [cursor=pointer]:
                          - generic [ref=f17e926]: 
                        - text:   
                    - cell [ref=f17e927]:
                      - checkbox [ref=f17e929] [cursor=pointer]
                  - row [ref=f17e930]:
                    - cell "1 Adicional Idioma English (AUTO-QA NO TOCAR - Tigre y Delta) Faltan datos" [ref=f17e931]:
                      - generic [ref=f17e932]:
                        - generic [ref=f17e933]: "1"
                        - generic [ref=f17e934]: Adicional Idioma English (AUTO-QA NO TOCAR - Tigre y Delta)
                        - generic [ref=f17e935]: Faltan datos
                    - cell "A Requerir" [ref=f17e937]:
                      - combobox [ref=f17e938] [cursor=pointer]:
                        - option "A Requerir" [selected]
                        - option "Pendiente"
                        - option "Confirmado"
                        - option "Cancelado"
                    - cell "REGULAR" [ref=f17e939]
                    - cell "07/12/2026" [ref=f17e941]
                    - cell [ref=f17e942]
                    - cell [ref=f17e943]
                    - cell "1-2" [ref=f17e944]
                    - cell "GRUPO SUMMA" [ref=f17e945]
                    - cell "9.460 ARS" [ref=f17e946]:
                      - generic [ref=f17e947]:
                        - text: "9.460"
                        - generic [ref=f17e948]: ARS
                    - cell "20 USD +206,55 %" [ref=f17e949]:
                      - generic [ref=f17e950]:
                        - text: "20"
                        - generic [ref=f17e951]: USD
                      - generic [ref=f17e952]: +206,55 %
                    - cell [ref=f17e953]:
                      - link "" [ref=f17e954] [cursor=pointer]:
                        - /url: "#"
                    - cell [ref=f17e956]:
                      - generic [ref=f17e957]:
                        - button "Más acciones" [ref=f17e958] [cursor=pointer]:
                          - generic [ref=f17e959]: 
                        - text:   
                    - cell [ref=f17e960]:
                      - checkbox [ref=f17e962] [cursor=pointer]
            - link "Agregar destino" [ref=f17e964] [cursor=pointer]:
              - /url: javascript:void(0);
              - generic [ref=f17e965]: 
      - generic [ref=f17e967]:
        - heading "Servicios Especiales" [level=5] [ref=f17e969]
        - generic [ref=f17e974]:
          - paragraph [ref=f17e975]:
            - generic [ref=f17e976]: 
            - text: Todavía no se agregaron servicios especiales
          - link "Agregar servicio especial" [ref=f17e978] [cursor=pointer]:
            - /url: javascript:void(0);
            - generic [ref=f17e979]: 
      - generic [ref=f17e981]:
        - heading "Tickets / Aéreos" [level=5] [ref=f17e983]
        - generic [ref=f17e988]:
          - paragraph [ref=f17e989]:
            - generic [ref=f17e990]: 
            - text: Todavía no se agregaron tickets
          - link "Agregar ticket" [ref=f17e992] [cursor=pointer]:
            - /url: javascript:void(0);
            - generic [ref=f17e993]: 
      - generic [ref=f17e995]:
        - generic [ref=f17e996]:
          - generic [ref=f17e997] [cursor=pointer]:
            - generic [ref=f17e998]: 
            - generic [ref=f17e999]: ¿Cómo se calcula?
          - heading "Totales" [level=5] [ref=f17e1000]
        - generic [ref=f17e1004]:
          - generic [ref=f17e1005]:
            - generic [ref=f17e1006]:
              - generic [ref=f17e1007]: Costo
              - generic [ref=f17e1008]:
                - text: 69,373
                - generic [ref=f17e1009]: USD
            - generic [ref=f17e1010]:
              - generic [ref=f17e1011]: Venta
              - generic [ref=f17e1012]:
                - text: "106"
                - generic [ref=f17e1013]: USD
            - generic [ref=f17e1014]:
              - generic [ref=f17e1015]: Over
              - generic [ref=f17e1016]:
                - text: "0"
                - generic [ref=f17e1017]: USD
            - generic [ref=f17e1018]:
              - generic [ref=f17e1019]: Utilidad
              - generic [ref=f17e1020]:
                - text: 36,627
                - generic [ref=f17e1021]: USD
          - generic [ref=f17e1022]:
            - generic [ref=f17e1024]:
              - text: 52,796
              - generic [ref=f17e1025]: "%"
            - generic [ref=f17e1027]:
              - text: "0"
              - generic [ref=f17e1028]: "%"
      - generic [ref=f17e1029]:
        - generic [ref=f17e1030]:
          - heading "Costos por Proveedor" [level=5] [ref=f17e1031]
          - paragraph [ref=f17e1032]: La pastilla al lado del proveedor es la moneda en la que está tomado su costo. No indica estado de facturación ni de pago.
        - table [ref=f17e1037]:
          - rowgroup [ref=f17e1038]:
            - row [ref=f17e1039]:
              - columnheader "Nombre" [ref=f17e1040]
              - columnheader "Razón Social" [ref=f17e1041]
              - columnheader "Costo USD" [ref=f17e1042]
              - columnheader "TC Proveedor" [ref=f17e1043]
              - columnheader "Costo ARS" [ref=f17e1044]
              - columnheader "TC Pago" [ref=f17e1045]
              - columnheader "Costo Real USD" [ref=f17e1046]
              - columnheader "Venta USD" [ref=f17e1047]
              - columnheader "Utilidad" [ref=f17e1048]
              - columnheader "%" [ref=f17e1049]
          - rowgroup [ref=f17e1050]:
            - row [ref=f17e1051]:
              - cell "GRUPO SUMMA ARS" [ref=f17e1052]:
                - text: GRUPO SUMMA
                - generic [ref=f17e1053]: ARS
              - cell "GRUPO SUMMA SRL" [ref=f17e1054]
              - cell "-" [ref=f17e1055]
              - cell "-" [ref=f17e1056]
              - cell "104.060" [ref=f17e1057]
              - cell "1.500" [ref=f17e1058]
              - cell "69,373" [ref=f17e1059]
              - cell "106" [ref=f17e1060]
              - cell "36,627" [ref=f17e1061]
              - cell "52,796" [ref=f17e1062]
      - text:                        
      - generic:
        - generic:
          - generic: 
          - text:  
        - button:
          - generic: 
      - text:  
  - contentinfo [ref=f17e1063]:
    - navigation [ref=f17e1064]:
      - list [ref=f17e1065]:
        - listitem [ref=f17e1066]:
          - link "" [ref=f17e1067] [cursor=pointer]:
            - /url: javascript:;
    - navigation:
      - list [ref=f17e1069]:
        - listitem [ref=f17e1070]:
          - link "viernes 04 diciembre 2026 08:15" [ref=f17e1071] [cursor=pointer]:
            - /url: javascript:;
        - listitem [ref=f17e1072]: AFIP
        - listitem [ref=f17e1074]:
          - link "powered by Climbs" [ref=f17e1075] [cursor=pointer]:
            - /url: https://amv.travel/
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
      |                                                  ^ Error: El file tiene que mostrar la fecha de la reserva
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