# DeltaX-Water
Inteligencia hídrica territorial para monitorear disponibilidad de agua, sequías, precipitaciones, estrés hídrico, evapotranspiración y necesidades de riego. Evalúa impactos sobre cultivos, agricultores, familias y comunidades rurales.

## Aplicación

Ejecuta `python3 -m http.server 8150` en el repositorio y abre `http://localhost:8150`. Selecciona el país e importa un CSV UTF-8 con encabezados `parcela,periodo,ha,precipitacion_efectiva_mm,eto_mm,kc,eficiencia_pct,fuente`. Usa valores acumulados en el mismo período. El cálculo estima el déficit climático del cultivo sin considerar reservas de suelo. El procesamiento y la exportación son locales al navegador.
