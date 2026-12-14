# Mi Vehículo

Página web para llevar el seguimiento de tu auto o moto: la ficha completa, los trámites con sus vencimientos, el service, el combustible y los gastos.

Todo se guarda en el navegador del dispositivo (no hay servidor ni cuenta). Se puede instalar como app y funciona sin conexión.

## Qué tiene

- **Inicio:** kilometraje, próximo vencimiento, estado de los trámites, gastos del año y lo que requiere atención.
- **Ficha del vehículo:** dominio, marca, modelo, año, chasis, motor, seguro, titular, foto y notas. Se puede imprimir.
- **Trámites:** seguro, RTO, licencia, patente, extintor y los que quieras agregar. Avisa cuando faltan 30 días o menos, y con **Renovar** se carga el siguiente período sin perder el historial.
- **Service:** historial de mantenimiento, próximo service por kilómetros o por fecha y barra de avance.
- **Combustible:** cargas con litros y precio, consumo real (L/100 km y km/L) y costo por kilómetro.
- **Gastos:** total por mes y por rubro. Suma solos los trámites, services y cargas, y se pueden anotar otros gastos (lavado, cochera, peajes, multas…).
- **Calendario:** descarga un archivo `.ics` con todos los vencimientos para sumarlos a Google Calendar o al calendario del iPhone, con avisos 7 días antes y el día anterior.
- **Copia de seguridad:** descargar y restaurar un archivo `.json`. Acepta también las copias de la versión anterior.
- Varios vehículos, tema claro u oscuro y diseño adaptado al celular.

## Archivos

- `index.html`: toda la aplicación (HTML, CSS y JavaScript).
- `manifest.webmanifest` e `icon.svg`: datos para instalarla como app.
- `sw.js`: guarda la app para que funcione sin conexión.

## Datos

Los datos se guardan en `localStorage` con la clave `misVehiculos`, en el mismo formato de antes con algunas listas nuevas (`services`, `cargas`, `gastos`). La primera vez que se abre la versión nueva, se guarda una copia intacta de los datos anteriores en `misVehiculos_respaldo_v1`.
