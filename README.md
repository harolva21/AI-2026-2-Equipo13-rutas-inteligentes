# Rutas inteligentes de reparto: comparación de BFS y A* — Equipo 13

## Problema y quién lo sufre
En un servicio pequeño de reparto, elegir una ruta de manera habitual o improvisada puede generar recorridos más largos. El problema afecta al repartidor y al negocio porque aumenta el tiempo de traslado y el consumo de recursos.

## Objetivo
Comparar una ruta fija (modo base), búsqueda en anchura (BFS) y búsqueda A* para determinar qué método encuentra recorridos de menor distancia en una red vial simulada.

## Métodos comparados
- **Base:** ruta fija que pasa por el nodo G1 antes de llegar al destino.
- **BFS:** explora por niveles y encuentra el menor número de tramos; no optimiza el costo ponderado.
- **A\*:** minimiza el costo acumulado más la heurística Manhattan. La heurística usa 0.8 km por tramo, el costo mínimo posible, por lo que es admisible.

## Métricas
Distancia total (km), tramos, nodos expandidos y tiempo de ejecución (ms). La tabla se muestra en el prototipo. Los tiempos varían según navegador y equipo.

## Cómo ejecutarlo
1. Descarga o clona este repositorio.
2. Abre `index.html` en un navegador moderno.
3. Selecciona origen y destino y pulsa **Comparar rutas**.
4. Pulsa **Ejecutar 5 escenarios** para obtener promedios comparativos.

No requiere instalación de librerías ni servidor, porque está desarrollado con HTML, CSS y JavaScript puro.

## Resultados de referencia
En cinco escenarios de prueba, la simulación de referencia obtuvo:
- Ruta fija: distancia media de 13.88 km.
- BFS: distancia media de 11.73 km.
- A*: distancia media de 9.57 km.

Estos valores corresponden a la red y los cinco pares de prueba incluidos en el proyecto; al cambiar el escenario, los resultados se recalculan. El tiempo de ejecución se mide localmente en el navegador.

## Uso de inteligencia artificial
Se utilizó ChatGPT como apoyo para estructurar la documentación, revisar la lógica de los algoritmos y generar una primera versión del código. El código fue organizado y debe ser revisado y explicado por los integrantes antes de la exposición. El uso de IA se declara de acuerdo con la guía del curso.

## Roles
- Harol Renato Vargas Arenas (integrante único): desarrollo, pruebas, documentación y publicación del prototipo. Registrar los commits reales asociados a cada aporte.

## Publicación
El proyecto es estático y puede publicarse con GitHub Pages desde la rama `main`, carpeta `/root`. La URL pública se genera después de activar Pages en la configuración del repositorio.
