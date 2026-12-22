# Mis Series

## Ficha de propuesta

| Apartado | Respuesta |
| --- | --- |
| Nombre de la aplicación | Mis Series |
| Integrantes | Reyes Aguilar (individual) |
| ¿Qué hace? | Aplicación para llevar la lista de series que quiero ver o he visto. Permite añadir series, marcarlas como vistas, borrarlas y buscarlas por título o plataforma. |
| Colección principal y sus campos | Series: título (texto), plataforma (Netflix, HBO Max, Prime Video, Disney+, Otra), número de temporadas (número) y vista (sí/no). Empieza con 5 series de ejemplo. |
| Qué se puede añadir, eliminar y modificar | Añadir una serie con el formulario, eliminarla con un botón en su tarjeta y modificarla marcándola como vista o no vista. |
| Valor calculado | Número de series vistas sobre el total (por ejemplo, «3 de 7 vistas») y total de temporadas vistas.|
| Filtro o buscador | Buscador por título y desplegable para filtrar por plataforma. |
| Campos del formulario y qué se valida | Título (texto, obligatorio), plataforma (select, obligatorio), temporadas (número, obligatorio y mayor que 0) y vista (checkbox). Muestra un mensaje de error junto a cada campo vacío y se vacía al enviar. |
| Contexto 1: SeriesContext | Guarda la lista de series. Funciones: addSerie, removeSerie y toggleWatched. Expone también los valores calculados (vistas y total). |
| Contexto 2: ThemeContext | Guarda el tema (claro u oscuro). Función: toggleTheme. |
| Componentes previstos | Layout, Header, ThemeToggle, SeriesStats, SeriesFilters, SeriesForm, SeriesList, SeriesCard y Footer (9 componentes). |
| Reparto inicial de tareas | Proyecto individual. Semana 1: estructura de carpetas, datos de partida, los dos contextos y la lista. Semana 2: formulario con validación, filtro, valor calculado, README y ampliaciones. |
| Ampliaciones que me gustaría intentar | Ordenación de la lista por título, temporadas o plataforma; persistencia en localStorage; y diseño adaptado a móvil. Si da tiempo: editar una serie reutilizando el mismo formulario. |

## Boceto de la pantalla principal

![Boceto](boceto.jpeg)