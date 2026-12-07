# DeltaX-Water
Inteligencia hídrica territorial para monitorear disponibilidad de agua, sequías, precipitaciones, estrés hídrico, evapotranspiración y necesidades de riego. Evalúa impactos sobre cultivos, agricultores, familias y comunidades rurales.

## Aplicación

Ejecuta `python3 -m http.server 8150` en el repositorio y abre `http://localhost:8150`. Selecciona el país e importa un CSV UTF-8 con encabezados `parcela,periodo,ha,precipitacion_efectiva_mm,eto_mm,kc,eficiencia_pct,fuente`. Usa valores acumulados en el mismo período. El cálculo estima el déficit climático del cultivo sin considerar reservas de suelo. El procesamiento y la exportación son locales al navegador.

## Precipitaciones y pozos

La interfaz consulta NASA POWER PRECTOTCORR por coordenadas WGS84 y fechas, con exportación diaria y procedencia. La lluvia total estimada no es lluvia efectiva del cultivo. Los días faltantes se conservan como desconocidos; no se informa un acumulado completo si faltan días. Referencia: https://power.larc.nasa.gov/docs/services/api/temporal/daily/.

Se registraron fuentes de pozos de ASA/MARN (El Salvador), INDRHI e IGN-BRGM Yaque del Sur (República Dominicana), y ANA/SNIRH (Perú). El catálogo de fuentes incluye enlaces y limitaciones; no equivale a un inventario importado ni a permisos de extracción.

Columnas opcionales del balance: `pozo_id,aporte_pozo_m3,volumen_autorizado_periodo_m3,fuente_pozo`. El aporte es un volumen declarado asignado a la parcela y período, no una inferencia a partir de distancia, profundidad o caudal nominal. Se rechaza si supera el volumen autorizado declarado. Se calcula cobertura de demanda bruta y riego no cubierto; si faltan datos, se mantiene el estado desconocido. Debe verificarse documentalmente la autorización, disponibilidad, calidad y que las asignaciones entre parcelas no dupliquen un volumen de pozo. No se calcula recarga ni balance del acuífero.

Pruebas controladas: `node --test tests/water.test.mjs`. Pendientes: ejecución de pruebas, acceso real a NASA POWER, integración de inventarios de pozos mediante servicios verificados y validación con registros operativos de los países.
