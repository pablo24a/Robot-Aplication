# Arena · Competiciones de robótica en España

**👉 [Abrir la app](https://pablo24a.github.io/Robot-Aplication/)**

Arena reúne en un solo sitio el calendario de las competiciones de robótica que se celebran en España y las fichas de los robots que participan en ellas.

En España hay muchas competiciones de robótica, pero la información está repartida entre grupos de mensajería y la web de cada evento, y es fácil enterarse tarde. Arena quiere que cualquiera pueda ver de un vistazo **cuándo y dónde** son, y conocer los robots que compiten.

Arena no sustituye a las webs oficiales: cada competición enlaza siempre a la suya para inscripciones, normativa y toda la información.

## Qué puedes hacer

- **Ver el calendario** de competiciones, con el cartel de cada evento, fechas, lugar, categorías, horarios y enlace a su web oficial.
- **Consultar resultados**: podios por categoría, cuadros de eliminatorias y tablas de grupos.
- **Explorar los robots**: ficha de cada robot con su ranking, medallero, trayectoria, estadísticas, rivales y comparador.
- **Ver el ranking** de cada categoría, por temporada, con una puntuación tipo Elo: ganar a un rival fuerte da más puntos.
- **Conocer a los equipos**: cada equipo tiene su página con sus robots, medallas y trayectoria.
- **Compartir** cualquier competición, robot o equipo con un enlace directo, y **añadir las competiciones a tu calendario**.
- **Buscar** cualquier robot por nombre, equipo o tipo de arma.

Para ver todo esto **no hace falta cuenta**.

## Instálala en el móvil

- **Android (Chrome):** abre la app y pulsa **Instalar** en el aviso que aparece, o en el menú ⋮ elige **Instalar aplicación**.
- **iPhone (Safari):** pulsa **Compartir** y luego **Añadir a pantalla de inicio**.

Se abre a pantalla completa, como una app, y funciona sin conexión con lo último que se cargó.

## Categorías

- **Velocistas**: seguidores de línea de velocidad
- **Rastreadores**: seguidores de línea con cruces y bifurcaciones
- **Laberinto / Micromouse**
- **Minisumo**
- **Battlebots**: 150 g, 500 g, 500 g plástico y 1,5 kg

## ¿Organizas una competición o tienes un robot?

1. Abre la app y pulsa **Entrar**. Te llegará a tu correo un enlace y un código para entrar, sin contraseña.
2. **Organizadores:** pulsa **Proponer una competición** y rellena el cartel, los días, las categorías con su horario y la web oficial.
3. **Equipos:** en la pestaña **Robots**, pulsa **+** para dar de alta tu robot con su foto y sus datos técnicos.
   Si tu robot ya aparece en la app porque ha competido en algún torneo, no lo crees de nuevo: abre su ficha y pulsa **Es mi robot**. Cuando se compruebe, podrás completar y corregir sus datos.

Todo lo que se envía se revisa antes de publicarse, para que la información sea fiable. Los cambios en un robot ya publicado también se revisan.

## Resultados de tu competición

Si organizas una competición, descarga la **[plantilla de resultados](plantilla-resultados-arena.xlsx)**, rellénala (enfrentamientos, tiempos y clasificación final) y envíala a la organización de Arena. Se vuelca en la app reconociendo cada robot, también con pequeñas erratas en el nombre.

## Privacidad

Para ver la app no se recoge ningún dato personal. Si creas una cuenta, solo se guarda tu email para poder entrar, y nunca se publica. Tienes la política de privacidad completa en la propia app, en el enlace **Privacidad** al final de la página.

## Archivos del repositorio

- `index.html`: la app.
- `config.js`: la conexión con el servidor.
- `manifest.webmanifest`, `sw.js` e `icons/`: lo que hace que se pueda instalar y funcione sin conexión. Cada vez que subas un `index.html` nuevo, cambia también la línea `VERSION` de `sw.js`, para que los móviles descarguen la versión nueva.
- `img/`: carteles e imágenes de ejemplo.
- `og.png`: la imagen que se ve al compartir el enlace.

## Contacto

¿Falta una competición, hay un error o tienes una idea? Escribe a **pablo24acebes@gmail.com**.

---

Proyecto de Pablo Acebes, del taller de robótica de la Universidad de Valladolid.
