# Optimización de rutas de reparto con agentes de búsqueda y aprendizaje automático

**Curso:** Agentes Inteligentes · **Equipo:** 13  
**Integrante informado:** Harol Renato Vargas Arenas  
**Docente:** Dr. José Alfredo Herrera Quispe · **Semestre:** 2026-2

## Problema

Un servicio de reparto necesita elegir recorridos entre un origen y un destino. Una ruta habitual no siempre minimiza la distancia y la ruta más corta tampoco necesariamente requiere menos tiempo. El prototipo compara métodos sobre una **red vial sintética de 49 nodos y 168 conexiones dirigidas**. Los datos son simulados; no representan calles ni tráfico real.

## Métodos comparados

- **Bloque 1:** ruta fija (modo base), búsqueda en anchura (BFS) y A* con costos de distancia.
- **Bloque 2:** A* con costo fijo de referencia, A* con tiempos estimados por regresión lineal y A* con KNN.
- **Entradas de los modelos:** distancia del tramo, indicador de hora punta e indicador de zona central.
- **Datos:** 4,032 observaciones sintéticas; 2,688 para entrenamiento (días 1–4) y 1,344 para prueba (días 5–6). KNN inicia con `k = 7`.

## Resultados de referencia del experimento

| Evaluación | Método | Resultado |
|---|---|---:|
| Distancia media, 5 escenarios | Ruta fija | 13.88 km |
| Distancia media, 5 escenarios | BFS | 11.72 km |
| Distancia media, 5 escenarios | A* | **9.57 km** |
| MAE de predicción | Costo fijo | 1.2424 min |
| MAE de predicción | Regresión lineal | 0.4030 min |
| MAE de predicción | KNN (`k=7`) | **0.1487 min** |
| Tiempo medio de 20 rutas simuladas | A* costo fijo | 37.357 min |
| Tiempo medio de 20 rutas simuladas | A* + regresión lineal | 36.503 min |
| Tiempo medio de 20 rutas simuladas | A* + KNN | **36.452 min** |

Los resultados dependen de la red y de los datos sintéticos. Los tiempos de cómputo pueden variar según el navegador y el equipo.

## Cómo ejecutar

1. Abrir `index.html` en un navegador moderno, o visitar la página publicada mediante GitHub Pages.
2. En el bloque 1, seleccionar origen y destino y pulsar **Comparar rutas**.
3. Pulsar **Ejecutar 5 escenarios** para mostrar la tabla de promedios.
4. En el bloque 2, seleccionar hora y valor de `k`.
5. Pulsar **Evaluar modelos y 20 rutas** para ver MAE, RMSE y comparación de rutas.
6. Pulsar **Comparar ruta por tiempo** para visualizar las rutas temporales del origen y destino seleccionados.

## Archivos y publicación

- `index.html`: contiene la interfaz, estilos CSS, algoritmos, simulación y lógica JavaScript. No requiere instalar dependencias ni configurar un servidor.
- `README.md`: documentación del proyecto.

Para publicar: subir ambos archivos a la raíz del repositorio y confirmar los cambios con un commit. En GitHub, entrar a **Settings → Pages**, seleccionar **Deploy from a branch**, elegir la rama principal (`main`) y la carpeta raíz (`/root`), y guardar. Si Pages ya está configurado, basta con subir el cambio y esperar el nuevo despliegue.

## Uso de IA generativa y contribución

Se utilizó ChatGPT como apoyo para generar y revisar partes del código, la simulación, la interfaz y la documentación. El estudiante debe revisar, probar y comprender el código, y explicar durante la evaluación qué partes recibieron asistencia de IA y qué cambios realizó efectivamente. Registrar en GitHub commits reales de las modificaciones propias; no atribuir contribuciones que no se hayan realizado.

## Limitaciones

La red y los tiempos son sintéticos. El prototipo no consulta mapas, GPS ni tráfico en tiempo real y no debe utilizarse como sistema de navegación real.
