// The text that runs between a project's images (architecture and furniture pages). Each note sits beside the
// image it speaks about: [index of that image in the project's list, from 0, text]. `order` sets the order of the
// images on the page when it is not the list's (drawings first, for instance); `pair` puts the first two shown
// side by side, the same width, on one line.
type Note = [number, string];
export type PageText = { order?: number[]; pair?: boolean; es: Note[]; en: Note[] };

export const pageText: Record<string, PageText> = {
  "goya-58": {
    es: [
      [1, "El comedor se ordena alrededor de una mesa redonda: no tiene cabecera, y la conversación no tiene un sitio de honor. Reformar una casa entera es dejar que cada habitación deje de pedirle prestado a la otra."],
      [2, "El despacho es una pared de madera que guarda. La biblioteca no decora: sostiene el trabajo, y la luz entra de lado para que la pantalla no compita con la ventana."],
      [3, "En el dormitorio una pared de textura hace de cabecero. Algo con peso detrás del sueño, y todo lo demás en voz baja: lino, madera, una luz a cada lado."],
      [4, "La entrada es el primer mueble de la casa: un espejo, un mueble bajo, unas perchas. Lo que se deja al llegar ya dice cómo se va a vivir dentro."],
    ],
    en: [
      [1, "The dining room is set around a round table: there is no head, and the conversation has no seat of honour. Renovating a whole home means letting each room stop borrowing from the next."],
      [2, "The study is a wall of wood that keeps things. The bookcase does not decorate: it holds up the work, and the light comes in from the side so the screen does not compete with the window."],
      [3, "In the bedroom a textured wall becomes the headboard. Something with weight behind sleep, and everything else speaking softly: linen, wood, a light on each side."],
      [4, "The entrance is the home's first piece of furniture: a mirror, a low cabinet, a few hooks. What you put down on arrival already says how you will live inside."],
    ],
  },
  "nuevo-amanecer": {
    es: [
      [1, "Tres tipologías y una sola manera de estar en el suelo: cubiertas bajas, ladrillo y madera oscura, y el árbol plantado antes que la casa. La calle es de grava porque todavía es más jardín que vía."],
      [2, "El ingreso es un muro de gaviones, piedra suelta en una jaula de acero. Separa sin cerrar del todo: deja pasar el viento y la mirada."],
      [3, "La zona común reúne lo que una casa sola no justifica: piscina, cancha, sombra. Es el único lugar del condominio donde la vida está obligada a cruzarse."],
      [4, "Desde arriba el proyecto es una figura, un rectángulo verde dentro del desierto. El dibujo es la promesa; que los árboles la cumplan es cosa del tiempo."],
    ],
    en: [
      [1, "Three house types and a single way of sitting on the ground: low roofs, brick and dark timber, and the tree planted before the house. The street is gravel because it is still more garden than road."],
      [2, "The entrance is a gabion wall, loose stone in a steel cage. It separates without fully closing: it lets the wind and the gaze through."],
      [3, "The common area gathers what a single house cannot justify: a pool, a court, shade. It is the one place in the condominium where lives are bound to cross."],
      [4, "From above the project is a figure, a green rectangle inside the desert. The drawing is the promise; whether the trees keep it is up to time."],
    ],
  },
  "playa-del-sol": {
    order: [5, 6, 0, 1, 2, 4, 3],
    pair: true,
    es: [
      [5, "Primero la planta. Una remodelación empieza por lo que ya estaba: los muros que se quedan van en negro, y todo lo demás se vuelve a decidir."],
      [0, "La fachada se resuelve con dos gestos: un volumen blanco que deja ver la escalera tras el vidrio y una base de listones que filtra la calle. Arriba, la pérgola anuncia que el techo también es casa."],
      [1, "Entre la cocina, el comedor y la terraza ya no hay puertas sino vidrio. El mar entra por el fondo y los muebles se ponen a su altura."],
      [2, "El home office cabe en un dormitorio: una escalera de madera apoyada en el muro hace de estantería, y el escritorio mira a la luz y no a la cama."],
      [3, "La azotea era un techo; ahora es la habitación más grande de la casa. Una barra de concreto, una pérgola y el horizonte como único muro."],
    ],
    en: [
      [5, "The plan first. A renovation starts from what was already there: the walls that stay are drawn in black, and everything else is decided again."],
      [0, "The front is settled with two moves: a white volume that shows the stair behind glass and a base of timber slats that filters the street. Above, the pergola announces that the roof is also house."],
      [1, "Between kitchen, dining room and terrace there are no doors any more, only glass. The sea comes in at the back and the furniture sits at its height."],
      [2, "The home office fits in a bedroom: a wooden ladder leaning on the wall is the shelving, and the desk faces the light, not the bed."],
      [3, "The roof terrace was a roof; now it is the largest room in the house. A concrete bar, a pergola and the horizon as its only wall."],
    ],
  },
  "la-bienvenida": {
    es: [
      [1, "Madera, adobe y ladrillo: lo que había cerca y lo que cualquier maestro de obra de la zona sabe levantar. La casa club se piensa como una sombra grande junto al agua."],
    ],
    en: [
      [1, "Timber, adobe and brick: what was close at hand and what any builder in the area knows how to raise. The clubhouse is thought of as one large shade by the water."],
    ],
  },
  "remodelacion-varea": {
    es: [
      [1, "Las mamparas de piso a techo separan el dormitorio sin quitarle la luz. De noche se cierran; de día el departamento vuelve a ser uno solo."],
      [2, "El alzado dice lo que la foto disimula: una sola pared que es armario, cabecero, biblioteca y escritorio a la vez. Un departamento pequeño se agranda con muebles, no con metros."],
    ],
    en: [
      [1, "Floor-to-ceiling glass doors separate the bedroom without taking its light. At night they close; by day the flat is one space again."],
      [2, "The elevation says what the photograph hides: a single wall that is wardrobe, headboard, bookcase and desk at once. A small flat grows with furniture, not with square metres."],
    ],
  },
  "ampliacion-jochamowitz": {
    es: [
      [1, "El patio no se pierde, se reparte. Una parte queda abierta con sus cipreses, la otra se techa y se vuelve gimnasio, y entre las dos solo hay vidrio corredizo."],
      [2, "El techo repite la laja del patio. Desde dentro, mirar arriba es seguir afuera: la piedra que antes se pisaba ahora da sombra."],
    ],
    en: [
      [1, "The patio is not lost, it is shared out. One part stays open with its cypresses, the other is roofed and becomes a gym, and between them there is only sliding glass."],
      [2, "The roof repeats the patio's stone slab. From inside, looking up is still being outdoors: the stone that was walked on now gives shade."],
    ],
  },
  "areas-comunes-junin": {
    es: [
      [1, "La terraza de la piscina se ordena con una sola pieza: una pérgola larga que da sombra, encuadra el agua y convierte el borde del terreno en una galería."],
      [2, "En los lobbies la madera y el vidrio hacen de cancel: dejan ver el fondo sin dejar pasar. La piedra del suelo y la madera bastan para que entrar deje de ser un pasillo."],
      [3, "Un lobby es un lugar donde nadie se queda. La propuesta le da motivos: un asiento, una luz cálida, algo que mirar al fondo."],
      [5, "El diagrama explica la pérgola por cómo carga: las viguetas reparten el techo sobre las vigas y cada arco baja el peso a su zapata. La forma es el camino de la fuerza."],
    ],
    en: [
      [1, "The pool terrace is ordered by a single piece: a long pergola that gives shade, frames the water and turns the edge of the site into a gallery."],
      [2, "In the lobbies timber and glass make a screen: you see through without passing through. The stone floor and the timber are enough for coming in to stop being a corridor."],
      [3, "A lobby is a place where nobody stays. The proposal gives reasons to: a seat, a warm light, something to look at in the distance."],
      [5, "The diagram explains the pergola by how it carries: the joists spread the roof onto the beams and each arch takes the load down to its footing. The form is the path of the force."],
    ],
  },
  "jiron-tumbes": {
    es: [
      [1, "Así estaba el patio: muros de adobe cansados, escombro, una reja. La estructura nueva no los reemplaza; los abraza, los arriostra y les pone encima un techo que no tenían."],
    ],
    en: [
      [1, "This is how the courtyard was: tired adobe walls, rubble, a grille. The new structure does not replace them; it embraces them, braces them and puts over them a roof they never had."],
    ],
  },
  "foldable-breakfast-table": {
    es: [
      [1, "En veinticinco metros cuadrados cada mueble tiene que poder desaparecer. Plegada contra el muro, la mesa deja de ser un hueco y se vuelve un objeto."],
      [2, "Desayunar sentado es la diferencia entre un alojamiento y una casa."],
    ],
    en: [
      [1, "In twenty-five square metres every piece of furniture has to be able to disappear. Folded against the wall, the table stops being a gap and becomes an object."],
      [2, "Sitting down to breakfast is the difference between a lodging and a home."],
    ],
  },
  "mueble-tv-rubio": {
    es: [
      [1, "Todo se mide desde los ojos de quien está sentado. La pantalla marca el centro, las repisas suben y bajan a su alrededor como una partitura, y la base larga recorre el muro hasta volverse horizonte."],
      [2, "Una sola madera para todo, para que el mueble se lea como una línea y no como un catálogo de piezas."],
    ],
    en: [
      [1, "Everything is measured from the eyes of someone sitting down. The screen marks the centre, the shelves rise and fall around it like a score, and the long base runs along the wall until it becomes a horizon."],
      [2, "A single wood for everything, so the unit reads as one line and not as a catalogue of parts."],
    ],
  },
  "credenza-goz": {
    order: [4, 5, 0, 1, 2, 3],
    pair: true,
    es: [
      [4, "Primero el dibujo: un alzado y una sección bastan para fabricarla. Lo demás es madera."],
      [0, "El tirador es un cuenco partido en dos: abrir la puerta es separar las mitades de un círculo. El gesto entero del mueble cabe en la mano."],
      [1, "Madera, vidrio y acero. Un cuerpo macizo que flota entre patas finas y lleva encima una bandeja transparente: una caja que no quiere pesar."],
      [3, "En casa el mueble se repite en módulos, el mismo dibujo a distintas escalas, como una familia."],
    ],
    en: [
      [4, "The drawing first: one elevation and one section are enough to build it. The rest is wood."],
      [0, "The handle is a bowl split in two: opening the door means parting the halves of a circle. The whole gesture of the piece fits in the hand."],
      [1, "Wood, glass and steel. A solid body floating between thin legs, carrying a transparent tray on top: a box that does not want to weigh."],
      [3, "At home the piece repeats in modules, the same drawing at different scales, like a family."],
    ],
  },
  "mesa-noche-escandon": {
    pair: true,
    es: [
      [2, "Veintidós piezas y ningún tornillo. El encastre no es un detalle técnico, es la idea entera: que el mueble se sostenga porque sus partes se necesitan."],
      [4, "No hay correderas añadidas: el fondo del cajón es más ancho que la caja y corre en la ranura de los costados. El cajón se desliza sobre su propia pieza."],
    ],
    en: [
      [2, "Twenty-two pieces and not one screw. The joint is not a technical detail but the whole idea: the piece stands because its parts need each other."],
      [4, "There are no added runners: the drawer bottom is wider than the box and runs in the groove of the sides. The drawer slides on its own part."],
    ],
  },
  "mesa-l-danelle": {
    es: [
      [1, "Cachimbo rosa, una madera peruana que no necesita barniz para tener color. El aceite mate la deja como es, para que el barro y el agua la vayan marcando."],
      [2, "Patas dobles, largueros abajo. Una mesa de taller tiene que aguantar que la golpeen, la arrastren y le carguen peso todo el día."],
      [4, "La fabricación también es el proyecto: prensas, cola y tiempo. Las fotos del taller son el otro plano."],
    ],
    en: [
      [1, "Pink cachimbo, a Peruvian wood that needs no varnish to have colour. The matte oil leaves it as it is, so the clay and the water can mark it over time."],
      [2, "Doubled legs, stretchers low down. A workshop table has to put up with being knocked, dragged and loaded all day."],
      [4, "Making it is also the project: clamps, glue and time. The workshop photographs are the other drawing."],
    ],
  },
  "fable-encastre": {
    es: [
      [1, "Fuera del estudio el escritorio se pone a prueba: un patio, una silla cualquiera, una laptop. Si se arma ahí, se arma en cualquier parte."],
      [2, "faBle éramos Moisés Lázaro y yo. Diseñábamos para que cualquiera pudiera armar el mueble con las manos, sin herramientas: estas son las nuestras."],
    ],
    en: [
      [1, "Outside the studio the desk is put to the test: a courtyard, any chair, a laptop. If it goes together there, it goes together anywhere."],
      [2, "faBle was Moisés Lázaro and me. We designed so that anyone could put the furniture together by hand, without tools: these are our hands."],
    ],
  },
  "fable-prog": {
    es: [
      [1, "Una estantería escalonada pone los libros a la altura de quien los usa. Abajo, a la de una niña."],
      [2, "Nace en la fresadora: tableros cortados en CNC que salen de la máquina listos para encajar."],
      [3, "Y termina en las manos: dos personas, unos tableros y un mueble que se arma sin pedir nada más."],
    ],
    en: [
      [1, "Stepped shelving puts the books at the height of whoever uses them. Down low, at a child's."],
      [2, "It is born on the router: CNC-cut boards that come off the machine ready to slot together."],
      [3, "And it ends in the hands: two people, a few boards and a piece that goes together asking for nothing else."],
    ],
  },
  "fable-consola": {
    es: [
      [1, "El manual es parte del mueble. Si cualquiera tiene que poder armarlo, el dibujo debe explicarse solo, sin palabras."],
      [4, "La repisa sube la pantalla a la altura de los ojos y deja debajo un hueco para lo de todos los días. En el taller, entre polvo y cables, es donde se ve si funciona."],
    ],
    en: [
      [1, "The manual is part of the furniture. If anyone must be able to assemble it, the drawing has to explain itself, without words."],
      [4, "The shelf lifts the screen to eye level and leaves room underneath for everyday things. In the workshop, among dust and cables, is where you see whether it works."],
    ],
  },
  "fable-escuadra": {
    es: [
      [2, "Una ligera inclinación basta: la pantalla sube y la espalda se endereza. La ergonomía empieza por unos centímetros."],
      [3, "Dos piezas que se encastran de tres maneras: soporte de laptop, atril, apoyo para libros. Un objeto que cambia de uso sin cambiar de forma."],
    ],
    en: [
      [2, "A slight tilt is enough: the screen rises and the back straightens. Ergonomics starts with a few centimetres."],
      [3, "Two pieces that slot together three ways: laptop stand, lectern, book rest. An object that changes use without changing shape."],
    ],
  },
};
