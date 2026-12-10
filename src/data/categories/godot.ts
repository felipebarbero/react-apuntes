import { code } from '../code.ts';

// Categoría Godot. El formato de cada apunte está descrito en src/data/catalog.js.

export const godot = {
  id: 'godot',
  title: 'Godot (básico)',
  icon: '/imagenes/categorias-iconos/godot.svg',
  description: 'Motor de videojuegos multiplataforma de código abierto.',
  version: '4.7',
  items: [
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    // :::::::::::::::::::::::::::: INTRODUCCION ::::::::::::::::::::::::::::
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    {
      slug: 'godot-introduccion',
      title: 'Introducción',
      keywords: ['Godot', 'game development', 'game engine', 'game engine godot', 'game engine godot engine'],
      summary: '',
      sections: [
        // :::::::::::::::: QUE ES GODOT? ::::::::::::::::
        {
          title: 'Que es Godot?',
          content: [
            { 
              type: 'p', 
              text: '<b>Godot</b> es un motor de videojuegos gratuito, multiplataforma y de código abierto (bajo licencia MIT) utilizado para crear juegos y aplicaciones en 2D y 3D. Fue creado originalmente por los desarrolladores argentinos Juan Linietsky y Ariel Manzur y liberado como código abierto en 2014' 
            },
            { 
              type: 'alert', 
              variant: 'secondary',
              title: 'Características principales',
              paragraphs: [
                `<b>Gratis y sin regalías:</b> Puedes usar, modificar y publicar proyectos comerciales sin pagar licencias ni comisiones`,
                `<b>Nodos y escenas:</b> Su arquitectura organiza los elementos del juego en nodos (bloques con funciones específicas, como sprites, colisiones o cuerpos físicos) agrupados en escenas reutilizables en forma de árbol`,
                `<b>Lenguajes de programación:</b> Destaca GDScript (un lenguaje propio con sintaxis similar a Python), además de admitir C# y C++ (mediante GDExtension)`,
                `<b>Multiplataforma y ligero:</b> Permite exportar proyectos a PC, web, móviles y consolas, con un ejecutable compacto y fácil de instalar`
              ]
            },
            {
              type: 'alert',
              variant: 'warning',
              title: 'Documentación oficial',
              paragraphs: [
                `Puedes encontrar la documentación oficial en <a href="https://docs.godotengine.org/en/stable/index.html" target="_blank">https://docs.godotengine.org/en/stable/index.html</a>`,
              ]
            },
          ],
        },
        // :::::::::::::::: CONCEPTOS BÁSICOS DE GODOT ::::::::::::::::
        {
          title: 'Conceptos básicos de Godot',
          content: [
            { 
              type: 'p', 
              text: 'Dentro de este resumen encotrarás secciones con <b>50 conceptos basicos de Godot</b>, los cuales estan enumerados en la tabla siguiente.' 
            },
            {
              type: 'alert',
              variant: 'info',
              title: '50 Conceptos básicos de Godot',
              paragraphs: [
                'Los conceptos básicos de este resumen se obtuvieron del siguiente <b>video de Youtube</b>: ',
                '<a href="https://youtu.be/XxajELmE8Q8?si=6rRCyhcLIDUOiGyI" target="_blank">https://youtu.be/XxajELmE8Q8?si=6rRCyhcLIDUOiGyI</a>'
              ]
            },
            {
              type: 'table',
              rows: [
                ['1. <b>Game Engine</b>', '2. <b>Nodos</b>', '3. <b>Escenas</b>', '4. <b>Padre e Hijo</b>'],
                ['5. <b>Árbol de Escenas</b>', '6. <b>Instancias</b>', '7. <b>Composición</b>', '8. <b>Inspector</b>'],
                ['9. <b>Propiedades y Métodos</b>', '10. <b>Scripts</b>', '11. <b>_process()</b>', '12. <b>Delta</b>'],
                ['13. <b>_ready()</b>', '14. <b>get_node()</b>', '15. <b>Leer Errores</b>', '16. <b>@export</b>'],
                ['17. <b>Señales</b>', '18. <b>PhysicsBody2D</b>', '19. <b>CollisionShape2D</b>', '20. <b>Vector2</b>'],
                ['21. <b>Posicion Local y Global</b>', '22. <b>Velocity</b>', '23. <b>Normalize</b>', '24. <b>Input Actions</b>'],
                ['25. <b>move_and_slide()</b>', '26. <b>_physics_process()</b>', '27. <b>Body, Shape y Sprite</b>', '28. <b>Sprite Sheet</b>'],
                ['29. <b>TileSet y TileMapLayer</b>', '30. <b>Camera2D</b>', '31. <b>State</b>', '32. <b>State Machine</b>'],
                ['33. <b>Collision Layer / Mask</b>', '34. <b>Raycast</b>', '35. <b>Area2D</b>', '36. <b>HurtBox y HitBox</b>'],
                ['37. <b>Timer</b>', '38. <b>Recurso</b>', '39. <b>Packed Scene</b>', '40. <b>Spawner</b>'],
                ['41. <b>Preload vs Load</b>', '42. <b>Group</b>', '43. <b>Scene Group vs Global Group</b>', '44. <b>queue_free()</b>'],
                ['45. <b>Custom signal</b>', '46. <b>HUD | CanvasLayer</b>', '47. <b>Sonido | AudioStream</b>', '48. <b>Cambiar Escenas</b>'],
                ['49. <b>Autoload</b>', '50. <b>El Juego Completo</b>', '', ''],
              ],
            },
          ],
        },
      ],
    },
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    // :::::::::::::::::::::::::::: GAME ENGINE ::::::::::::::::::::::::::::
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    {
      slug: 'godot-game-engine',
      title: 'Game Engine',
      keywords: ['Godot', 'game development', 'game engine', 'game engine godot', 'game engine godot engine', 'godot concepts', 'godot concepts basicos'],
      summary: '',
      sections: [
        // :::::::::::::::: QUE ES UN GAME ENGINE? ::::::::::::::::
        {
          title: 'Que es un Game Engine?',
          content: [
            { 
              type: 'p', 
              text: 'Imagina que quieres hacer un <b>videojuego sencillo</b>, nada complejo. Un personaje y un muro. Presionas un boton y el personaje se mueve hacia la derecha, choca contra el muro y se detiene. ¿Cómo lo haces? ¿Que hace que todo eso funcione?' 
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_1-1.png',
              alt: 'Juego sencillo de un personaje y un muro',
            },
            { 
              type: 'p', 
              text: 'Debe haber algun sistema que te ayude a <b>mostrar imagenes</b>, <b>leer entradas del teclado</b>, <b>detectar colisiones</b>, <b>emitir sonidos</b>, etc.' 
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_1-2.png',
              alt: 'Juego sencillo de un personaje y un muro',
            },
            { 
              type: 'p', 
              text: 'Podrías construir esos sistemas por tu cuenta, pero eso sería un monton de trabajo antes de que siquiera puedas tener un videojuego, y es ahí donde entran los <b>Motores de Videojuegos (Game Engine)</b> como <b>Godot</b> a ayudarte. Te da esos sistemas, ademas de un <b>editor</b>, donde puedes colocar todas las partes de tu juego juntas y hacerlo funcionar.' 
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_1-3.png',
              alt: 'Juego sencillo de un personaje y un muro',
            },
            { 
              type: 'alert',
              variant: 'info',
              title: 'Game Engine',
              paragraphs: [
                'Un <b>Game Engine</b> (o motor de videojuego) es un entorno de software que reúne herramientas y sistemas listos para crear videojuegos sin programarlos desde cero. Algunas de sus funciones son:',
                '<b>- Renderizado gráfico:</b> Dibuja escenas en 2D y 3D, iluminación y texturas en pantalla.',
                '<b>- Físicas y colisiones:</b> Simula gravedad, peso, rebotes y choques entre objetos',
                '<b>- Scripting y lógica:</b> Permite programar reglas, comportamientos e inteligencia artificial.',
                '<b>- Audio y entradas:</b> Gestiona sonidos, música y respuestas a teclado, ratón o mandos.',
                '<b>- Exportación multiplataforma:</b> Facilita adaptar el juego a PC, consolas, móviles o web',
                'Algunos ejemplos de Game Engines son <b>Unreal Engine</b>, <b>Unity</b>, <b>Godot</b> y <b>GameMaker</b>, los cuales son opciones muy usadas para distintos estilos y niveles.',
              ]
            },
          ],
        },
      ],
    },
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    // :::::::::::::::::::::::::::: NODOS ::::::::::::::::::::::::::::
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    {
      slug: 'godot-nodos',
      title: 'Nodos',
      keywords: ['Godot', 'game development', 'game engine', 'game engine godot', 'game engine godot engine', 'godot nodos', 'godot nodos conceptos'],
      summary: '',
      sections: [
        // :::::::::::::::: QUE ES UN NODO EN GODOT? ::::::::::::::::
        {
          title: 'Que es un Nodo en Godot?',
          content: [
            { 
              type: 'p', 
              text: 'Imagina que estas construyendo un personaje de videojuego hecho de <b>bloques de lego</b>. Un bloque controla como se ve el personaje, otro bloque maneja las colisiones, otro reproduce sonidos y otro maneja la camara. En Godot estos bloques de construcción se llaman <b>Nodos</b>.' 
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_2-1.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Cada nodo tiene una función específica. Por ejemplo, <b>Sprite2D</b> puede mostrar una imagen, <b>Camera2D</b> funciona como una cámara, <b>CollisionShape2D</b> define la forma de las colisiones. ' 
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_2-2.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Ahora viene la parte importante, <b>puedes conectar los nodos entre si para que funcionen juntos</b>, en algo parecido a un árbol. Entonces, en vez de tener un único objeto que haga todo, simplemente lo construyes desde muchos bloques pequeños, <b>nodos</b>.' 
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_2-3.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Entonces, tu personaje puede ser un <b>nodo</b> con <b>gráficos</b>, <b>colisiones</b>, <b>sonido</b>, y <b>varios otros nodos debajo de este</b>, y así es básicamente como funciona Godot. Tu videojuego completo esta construido con nodos interconectados.' 
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_2-4.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'alert',
              variant: 'primary',
              paragraphs: [
                '<b>"En Godot, todo es un nodo."</b>',
              ]
            },
          ],
        },
      ],
    },
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    // :::::::::::::::::::::::::::: ESCENAS ::::::::::::::::::::::::::::
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    {
      slug: 'godot-escenas',
      title: 'Escenas',
      keywords: ['Godot', 'game development', 'game engine', 'game engine godot', 'game engine godot engine', 'godot escenas', 'godot escenas conceptos'],
      summary: '',
      sections: [
        // :::::::::::::::: QUE ES UNA ESCENA EN GODOT? ::::::::::::::::
        {
          title: 'Que es una Escena en Godot?',
          content: [
            { 
              type: 'p', 
              text: 'Entonces, si un <b>nodo</b> es un único bloque de lego, que es una <b>escena</b>? Una <b>escena</b> es simplemente <b>algo que contruyes a partir de esos nodos</b>.' 
            },
            { 
              type: 'p', 
              text: 'Por ejemplo, tu <b>personaje</b> podría tener un nodo para movimiento, otro para gráficos, otro para colisiones y quizas otro para sonido. Si pones todo eso junto, y lo guardas, ya tienes una <b>escena</b>. Entonces, los nodos son sólo los bloques y una <b>escena</b> es el <b>objeto terminado</b>.' 
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_3-1.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Las escenas también son <b>reutilizables</b>, lo que significa que puedes crear una escena para un personaje, otra para un enemigo, y <b>usarlas muchas veces en tu juego</b>.' 
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_3-2.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Tambien puedes colocar <b>escenas dentro de otras escenas</b>, lo que te permite crear <b>escenas complejas</b> y <b>reutilizables</b>. Entonces, tu <b>nivel</b> puede ser una escena que contenga a tu <b>personaje</b>, <b>enemigos</b>, <b>armas</b>, <b>ui</b> y <b>muchas otras escenas</b>.' 
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_3-3.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Es por esto que en Godot no construyes una unica cosa gigante, sino que <b>construyes muchas escenas pequeñas reutilizables y las combinas entre si</b>.' 
            },
            { 
              type: 'alert',
              variant: 'primary',
              paragraphs: [
                '<b>"Construye pequeño, reutiliza y combina."</b>',
              ]
            },
          ],
        },
      ],
    },
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    // :::::::::::::::::::::::::::: PADRE E HIJO ::::::::::::::::::::::::::::
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    {
      slug: 'godot-padre-hijo',
      title: 'Padre e hijo',
      keywords: ['Godot', 'game development', 'game engine', 'game engine godot', 'game engine godot engine', 'godot padre', 'godot padre hijos'],
      summary: '',
      sections: [
        // :::::::::::::::: QUE ES UN PADRE E HIJO EN GODOT? ::::::::::::::::
        {
          title: 'Que es un nodo Padre y un nodo Hijo en Godot?',
          content: [
            { 
              type: 'p', 
              text: 'En Godot existe una relación entre los <b>nodos</b>, en donde algunos son llamados <b>"Padre"</b> y otros son llamados <b>"Hijo"</b>. Esto tiene que ver con la forma en que se <b>organizan los nodos en la escena</b>.' 
            },
            { 
              type: 'p', 
              text: 'Imagina que tienes un <b>nodo que es el padre</b>, y tienes otros <b>nodos que son sus hijos</b>. El padre esta mas <b>arriba</b> en el árbol de nodos, y los nodos hijos estan <b>conectados por debajo</b> de este.' 
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_4-1.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Por ejemplo, el Jugador podría ser el <b>nodo padre</b>, y su <b>sprite</b>, <b>colisiones</b> y <b>cámara</b> serían sus <b>nodos hijos</b>.' 
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_4-2.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Ahora viene la parte importante, si el <b>padre se mueve</b>, los <b>hijos se moveran con el</b>. No necesitas mover cada hijo de forma separada, por eso los nombres de padre e hijo tienen sentido. El padre controla la estructura mas grande, y los hijos son parte de esta. Juntos forman el <b>árbol de nodos</b>.' 
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_4-3.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'alert',
              variant: 'primary',
              paragraphs: [
                '<b>"El padre lidera, los hijos siguen."</b>',
              ]
            },
          ],
        },
      ],
    },
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    // :::::::::::::::::::::::::::: ARBOL DE ESCENAS ::::::::::::::::::::::::::::
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    {
      slug: 'godot-arbol-escenas',
      title: 'Árbol de escenas',
      keywords: ['Godot', 'game development', 'game engine', 'game engine godot', 'game engine godot engine', 'godot arbol de escenas', 'godot arbol de escenas conceptos'],
      summary: '',
      sections: [
        // :::::::::::::::: QUE ES UN ARBOL DE ESCENAS EN GODOT? ::::::::::::::::
        {
          title: 'Que es el Árbol de Escenas en Godot?',
          content: [
            { 
              type: 'p', 
              text: 'El <b>Árbol de Escenas</b> es una estructura que representa la jerarquía de escenas en Godot. Se llama asi porque los <b>nodos</b> estan <b>organizados como un árbol</b>.' 
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_5-1.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'En la cima del árbol tienes un <b>nodo principal</b>, puedes pensar en el como la <b>"raiz"</b> del árbol. Luego, debajo del nodo principal estan sus <b>nodos hijos</b>, los que a su vez tambien pueden tener sus propios hijos, y asi sucesivamente, por lo que la estructura se sigue ramificando y volviendo mas compleja.' 
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_5-2.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Por ejemplo, el Jugador puede tener su <b>sprite</b>, <b>colisiones</b> y <b>cámara</b>, y quizas la cámara tiene otro nodo debajo de ella. La jerarquia completa se llama <b>Árbol de Escenas</b>.' 
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_5-3.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'alert',
              variant: 'primary',
              paragraphs: [
                '<b>"Raiz arriba, ramas debajo."</b>',
              ]
            },
          ],
        },
      ],
    },
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    // :::::::::::::::::::::::::::: INSTANCIAS ::::::::::::::::::::::::::::
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    {
      slug: 'godot-instancias',
      title: 'Instancias',
      keywords: ['Godot', 'game development', 'game engine', 'game engine godot', 'game engine godot engine', 'godot instancias', 'godot instancias conceptos'],
      summary: '',
      sections: [
        // :::::::::::::::: QUE ES UNA INSTANCIA EN GODOT? ::::::::::::::::
        {
          title: 'Que es una Instancia en Godot?',
          content: [
            { 
              type: 'p', 
              text: 'Piensa en un calabozo en un videojuego online. Ahora imagina dos grupos diferentes de jugadores entrando a ese mismo calabozo. A primera vista, parece que estan entrando al mismo lugar, mismas habitaciones, mismos enemigos, etc.' 
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_6-1.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Pero, bueno, en realidad cada grupo esta en un <b>calabozo diferente</b>. Verás, cada grupo tiene su propia <b>instancia</b> de calabozo, con sus propios <b>nodos</b> y <b>escenas hijas</b>.' 
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_6-2.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Puedes pensar en el calabozo mismo como un <b>plano o modelo detallado</b> (blueprint), el cual define como deberia verse el calabozo y que es lo que hay en su interior. Cada vez que el videojuego necesita un nuevo calabozo, crea una <b>instancia</b> de este plano, con sus propios <b>nodos</b> y <b>escenas hijas</b>, y ahora esa instancia puede vivir de forma independiente a las demas instancias.' 
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_6-3.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Puedes crear una escena para representar a un <b>enemigo</b>, ese enemigo es el <b>plano o modelo detallado (blueprint)</b>. Luego, puedes añadir ese mismo enemigo <b>5 veces</b> en el videojuego, lo que significa que tendras <b>5 instancias de ese enemigo</b>. Cada uno viene desde la misma escena, pero cada uno es un objeto independiente con su propio estado y propiedades.' 
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_6-4.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'alert',
              variant: 'primary',
              paragraphs: [
                '<b>"Un plano, muchas instancias."</b>',
              ]
            },
          ],
        },
      ],
    },
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    // :::::::::::::::::::::::::::: COMPOSICION ::::::::::::::::::::::::::::
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    {
      slug: 'godot-composicion',
      title: 'Composición',
      keywords: ['Godot', 'game development', 'game engine', 'game engine godot', 'game engine godot engine', 'godot composicion', 'godot composicion conceptos'],
      summary: '',
      sections: [
        // :::::::::::::::: QUE SIGNIFICA COMPOSICION EN GODOT? ::::::::::::::::
        {
          title: 'Que significa Composición en Godot?',
          content: [
            { 
              type: 'p', 
              text: 'La palabra <b>"Composición"</b> viene de la palabra en latín "com-poner", que significa <b>"construir algo a partir de partes mas pequeñas"</b>.' 
            },
            { 
              type: 'p', 
              text: 'Piensa en el <b>Jugador (personaje)</b> de un videojuego. El Jugador no es solo una única cosa, ya que puede tener un <b>arma</b>, <b>puntos de vida</b>, una <b>hitbox</b>, un <b>inventario</b>, quizas algunas <b>habilidades</b>, etc. Y puedes tratar de poner toda esa logica directamente dentro del <b>script del jugador</b>.. o tambien puedes <b>construir el Jugador de partes separadas mas pequeñas</b>.' 
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_7-1.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'El <b>arma</b> maneja la lógica del arma, el <b>sistema de vida</b> maneja la vida del jugador, la <b>hitbox</b> maneja los golpes al personaje, y el <b>jugador (personaje)</b> simplemente se encarga de juntar todas esas partes para que funcionen juntas. Eso es la <b>Composición</b>.' 
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_7-2.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Tomas partes pequeñas e independientes y las combinas para crear algo mas grande. Entonces, en vez de preguntarte como hacer un objeto que haga todo, preguntate que piezas mas pequeñas necesito combinar para crearlo.' 
            },
            { 
              type: 'alert',
              variant: 'primary',
              paragraphs: [
                '<b>"Piezas pequeñas, grandes cosas."</b>',
              ]
            },
          ],
        },
      ],
    },
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    // :::::::::::::::::::::::::::: INSPECTOR ::::::::::::::::::::::::::::
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    {
      slug: 'godot-inspector',
      title: 'Inspector',
      keywords: ['Godot', 'game development', 'game engine', 'game engine godot', 'game engine godot engine', 'godot inspector', 'godot inspector conceptos'],
      summary: '',
      sections: [
        // :::::::::::::::: QUE ES EL INSPECTOR EN GODOT? ::::::::::::::::
        {
          title: 'Que es el Inspector en Godot?',
          content: [
            { 
              type: 'p', 
              text: 'Imagina que <b>seleccionas</b> el nodo del jugador. El jugador tiene mucha informacion asociada a el, como su <b>posicion</b>, su <b>rotacion</b>, su <b>escala</b>, si es <b>visible</b> o no, etc. Y ahora tenemos una pregunta: como podemos ver y cambiar todos esos valores?' 
            },
            { 
              type: 'p', 
              text: 'Para eso es que necesitamos el <b>Inspector</b>. El <b>Inspector</b> es una ventana que te permite ver y cambiar la informacion de los nodos seleccionados. Es como una especie de <b>panel de control</b> para los nodos.' 
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_8-1.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'La palabra <b>"Inspect" (inspeccionar)</b> significa <b>"Mirar algo de cerca y ver sus detalles"</b>. Eso es exactamente lo que ocurre aqui. Seleccionas un nodo y el inspector te <b>muestra las propiedades de ese nodo</b>, las que tambien puedes <b>modificar directamente</b>.' 
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_8-2.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Si cambias su <b>posicion</b>, el nodo se movera a esa coordenada. Si cambias su <b>rotacion</b>, el nodo rotará en ese angulo. Si cambias su <b>escala</b>, el nodo crecera o se achicará en esa cantidad. Y si cambias su <b>visibilidad</b>, el nodo se hara visible o invisible.' 
            },
            { 
              type: 'alert',
              variant: 'primary',
              paragraphs: [
                '<b>"Selecciona, inspecciona, cambia."</b>',
              ]
            },
          ],
        },
      ],
    },
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    // :::::::::::::::::::::::::::: PROPIEDADES Y METODOS ::::::::::::::::::::::::::::
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    {
      slug: 'godot-propiedades-metodos',
      title: 'Propiedades y Métodos',
      keywords: ['Godot', 'game development', 'game engine', 'game engine godot', 'game engine godot engine', 'godot propiedades', 'godot propiedades conceptos', 'godot metodos', 'godot metodos conceptos'],
      summary: '',
      sections: [
        // :::::::::::::::: QUE SON LAS PROPIEDADES Y METODOS EN GODOT? ::::::::::::::::
        {
          title: 'Que son las Propiedades y Métodos en Godot?',
          content: [
            { 
              type: 'p', 
              text: 'Imagina que tienes un personaje en tu videojuego y el personaje tiene <b>"vida" igual a 100</b>, <b>"velocidad" igual a 200</b> y su <b>"visibilidad" es igual a true</b>. Estos valores nos dicen algo acerca del personaje justo ahora, como cuanta vida tiene, que tan rapido se mueve y si esta visible o no.' 
            },
            { 
              type: 'p', 
              text: 'En Godot, los valores que describen un objeto como este se llaman <b>"Propiedades"</b>.' 
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_9-1.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Las <b>propiedades</b> responden una pregunta: <b>"Que valores tiene este objeto en este momento?"</b>',
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_9-2.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Ahora, imagina que quieres hacer que el personaje <b>haga algo</b>, por ejemplo, <b>desaparecer de la pantalla</b>. Podríamos escribir entonces un script con `hide()` para que el personaje desaparezca.' 
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_9-3.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Nota la diferencia, <b>"visible"</b> describe un estado del jugador, mientras que <b>"hide()"</b> le dice al jugador que debe hacer. A esto le llamamos un <b>"Metodo"</b>.' 
            },
            { 
              type: 'p', 
              text: 'Un <b>metodo</b> es simplemente una acción que el objeto sabe realizar.' 
            },
            { 
              type: 'p', 
              text: 'Estas dos ideas (<b>propiedades</b> y <b>metodos</b>) suelen trabajar juntas. Cuando llamamos al metodo <b>"hide()"</b>, Godot cambia la propiedad <b>"visible"</b> del objeto a <b>false</b>. Entonces el metodo realizo una acción, y esa acción cambio una propiedad.' 
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_9-4.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Las <b>propiedades</b> describen un objeto, mientras que los <b>metodos</b> le dicen al objeto que haga algo.' 
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_9-5.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Entonces, cuando veas algo como `character.health` significa "dame el valor que pertenece a este personaje", pero cuando veas `character.hide()` significa "haz que este personaje realice esta acción".' 
            },
            { 
              type: 'alert',
              variant: 'primary',
              paragraphs: [
                '<b>character.health -> lo que tiene</b>',
                '<b>character.hide() -> lo que puede hacer</b>',
              ]
            },
          ],
        },
      ],
    },
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    // :::::::::::::::::::::::::::: SCRIPTS ::::::::::::::::::::::::::::
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    {
      slug: 'godot-scripts',
      title: 'Scripts',
      keywords: ['Godot', 'game development', 'game engine', 'game engine godot', 'game engine godot engine', 'godot scripts', 'godot scripts conceptos'],
      summary: '',
      sections: [
        // :::::::::::::::: QUE SON LOS SCRIPTS EN GODOT? ::::::::::::::::
        {
          title: 'Que son los Scripts en Godot?',
          content: [
            { 
              type: 'p', 
              text: 'Imagina que pones una <b>moneda</b> en tu videojuego. Se ve como una moneda, pero <b>quieres que gire</b>, como sabe la moneda que debe girar? De momento no puede, ya que solo es un objeto visual (solo tiene una imagen y nada mas).' 
            },
            { 
              type: 'p', 
              text: 'Para poder girar la moneda debes darle <b>instrucciones</b>, como por ejemplo, <b>"gira de manera indefinida"</b>. Estas instrucciones escritas en código son lo que llamamos un <b>script</b>.' 
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_10-1.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'En Godot, puedes añadir un <b>script</b> a cualquier nodo. En este ejemplo, añadimos un script al nodo que muestra la moneda.' 
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_10-2.png',
              alt: 'Conceptos basicos de Godot',
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_10-3.png',
              alt: 'Conceptos basicos de Godot',
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_10-4.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Piensa en ello como <b>"darle a una parte de tu videojuego un trabajo que realizar"</b>. Cuando el videojuego esta ejecutandose, la moneda empieza a girar.' 
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_10-5.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Ahora, si colocas una segunda moneda justo al lado de la primera (misma imagen), pero <b>sin un script asignado</b>, esta no girará. Esto ocurre porque la logica del movimiento esta en el script, y sin esto, no hay instrucciones para que la moneda gire.' 
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_10-6.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Entonces, <b>donde va el script?</b> El codigo vive en un <b>archivo dentro del proyecto del videojuego</b>, y puedes asociarlo al nodo que necesite ese comportamiento. Puedes escribir esas instrucciones en <b>GD Script</b>, el lenguaje de programación de Godot.' 
            },
            { 
              type: 'alert',
              variant: 'primary',
              paragraphs: [
                '<b>"El Script contiene las instrucciones, los Nodos las usan."</b>',
              ]
            },
          ],
        },
      ],
    },
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    // :::::::::::::::::::::::::::: PROCESS ::::::::::::::::::::::::::::
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    {
      slug: 'godot-process',
      title: 'Process / _process()',
      keywords: ['Godot', 'game development', 'game engine', 'game engine godot', 'game engine godot engine', 'godot process', 'godot process conceptos'],
      summary: '',
      sections: [
        // :::::::::::::::: QUE SIGNIFICA PROCESS EN GODOT? ::::::::::::::::
        {
          title: 'Que significa Process en Godot?',
          content: [
            { 
              type: 'p', 
              text: 'Piensa en algo en tu videojuego que se tenga que <b>mantener actualizndo constantemente</b>. Por ejemplo, imagina una flecha apuntando hacia el jugador; Si el jugador se mueve, entonces la flecha necesita rotar, luego si el jugador se vuelve a mover, la flecha debe rotar nuevamente.' 
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_11-1.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Entonces, hacer este chequeo una vez no es suficiente, el videojuego debe seguir <b>procesando esa logica una y otra vez</b>, y para eso existe <b>Process</b> (`_process(delta)`), una <b>funcion especial que se ejecuta continuamente en Godot</b>.' 
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_11-2.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Godot llama a la funcion `_process(delta)` en <b>cada frame (fotograma) renderizado</b> del videojuego. Esto significa que si tu videojuego corre a <b>60 FPS (frames por segundo)</b>, la funcion se llamara <b>60 veces por segundo</b>. Tambien, si tu videojuego corre a mas o menos FPS, la funcion se llamara el numero de veces correspondiente.' 
            },
            { 
              type: 'p', 
              text: 'Esto es útil para cosas que se deben <b>actualizar constantemente</b>, como <b>animaciones de ui</b>, <b>efectos visuales</b>, <b>seguir el mouse</b>, <b>rotar algo respecto a un objetivo</b>, etc.' 
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_11-3.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Es por esto que se llama <b>"Process"</b>, ya que es donde <b>Godot</b> mantiene <b>procesando logica frame a frame</b>.' 
            },
            { 
              type: 'p', 
              text: 'Naturalmente, si <b>"Process"</b> se ejecuta una cantidad de veces diferente dependiendo de los FPS, como logramos que se ejecute <b>la misma cantidad de veces</b> en todos los casos?' 
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_11-4.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Eso lo aprenderemos en la siguiente sección 😀.' 
            },
            { 
              type: 'alert',
              variant: 'primary',
              paragraphs: [
                '<b>"Process = cada frame"</b>',
              ]
            },
          ],
        },
      ],
    },
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    // :::::::::::::::::::::::::::: DELTA ::::::::::::::::::::::::::::
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    {
      slug: 'godot-delta',
      title: 'Delta',
      keywords: ['Godot', 'game development', 'game engine', 'game engine godot', 'game engine godot engine', 'godot delta', 'godot delta conceptos'],
      summary: '',
      sections: [
        // :::::::::::::::: QUE SIGNIFICA DELTA EN GODOT? ::::::::::::::::
        {
          title: 'Que significa Delta en Godot?',
          content: [
            { 
              type: 'p', 
              text: 'La palabra <b>"Delta"</b> significa <b>"diferencia"</b>. En el contexto de Godot, se refiere a la <b>diferencia de tiempo</b> entre un frame y el siguiente.' 
            },
            { 
              type: 'p', 
              text: 'En la funcion especial `_process(delta)`, el parametro `delta` es la <b>diferencia de tiempo</b> entre el <b>frame actual</b> y el <b>frame anterior</b>.' 
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_12-1.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Entonces, <b>para que necesitamos delta?</b>' 
            },
            { 
              type: 'p', 
              text: 'Imagina un auto que se mueve a <b>60 Km por hora</b>, eso nos dice su <b>velocidad</b>, pero la velocidad por si sola no nos dice que tan lejos se movio el auto, para eso necesitaríamos tambien cuanto tiempo pasó.',
            },
            { 
              type: 'p', 
              text: 'Si paso una hora, entonces el auto se movio 60 kilometros. Si paso media hora, entonces el auto se movio 30 kilometros. Si solo paso un minuto, el auto se movio un kilometro. Un videojuego funciona de la misma manera.',
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_12-2.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Imagina que el jugador se mueve a 100 pixeles por segundo. La velocidad nos dice que tan lejos deberia moverse el jugador en un segundo, y <b>delta</b> nos dice cuanto tiempo paso desde el frame anterior.' 
            },
            { 
              type: 'p', 
              text: 'Entonces, cuando escribimos <b>velocidad multiplicada por delta</b>, estamos diciento <b>"que tan lejos deberia moverse el jugador en este intervalo de tiempo"</b>. Y esto es lo que nos interesa, ya que es lo que usaremos para mover el jugador.' 
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_12-3.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Si el frame fue muy corto, el jugador se mueve solo un poco. Si el frame se tardó mas, entonces el jugador se mueve mas. Entonces, aún si un computador renderiza mas frames que otro, despues de un segundo, ambos jugadores se mueven la misma distancia.' 
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_12-4.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Para esto sirve <b>delta</b>, hace que el movimiento dependa del <b>tiempo y no de cuantos frames (FPS) tu computador puede renderizar</b>.' 
            },
            { 
              type: 'alert',
              variant: 'primary',
              paragraphs: [
                '<b>"Delta = tiempo entre frames"</b>',
              ]
            },
          ],
        },
      ],
    },
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    // :::::::::::::::::::::::::::: READY ::::::::::::::::::::::::::::
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    {
      slug: 'godot-ready',
      title: 'Ready / _ready()',
      keywords: ['Godot', 'game development', 'game engine', 'game engine godot', 'game engine godot engine', 'godot ready', 'godot ready conceptos'],
      summary: '',
      sections: [
        // :::::::::::::::: QUE SIGNIFICA READY EN GODOT? ::::::::::::::::
        {
          title: 'Que significa Ready en Godot?',
          content: [
            { 
              type: 'p', 
              text: 'Imagina que tienes una escena de jugador, dentro tienes un nodo de <b>sprite</b>, <b>colision</b>, <b>camara</b> y quizas un <b>timer</b>. Ahora imagina que tu script quiere usar esos nodos <b>apenas el jugador aparece en el videojuego</b>. Ahora surge una pregunta, cuando están disponibles esos nodos para ser usados?' 
            },
            { 
              type: 'p', 
              text: 'Esto es exactamente lo que la funcion especial <b>"Ready"</b> (`_ready()`) nos dice. Godot primero <b>crea los nodos</b>, luego los <b>añade al arbol de escenas</b>, luego <b>prepara sus nodos hijos</b> y cuando esos nodos estan listos para empezar a trabajar Godot llama a la funcion `_ready()`.' 
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_13-1.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Entonces, si escribes `func _ready()` en tu script, el codigo dentro de la funcion se ejecutará <b>cuando el nodo este listo (ready) y sus nodos hijos esten ahí (creados y listos)</b>.' 
            },
            { 
              type: 'p', 
              text: 'Por ejemplo, puedes usar <b>"Ready"</b> para <b>asignar algunos valores iniciales</b>, <b>conectar algo</b>, <b>encontrar otro nodo</b>, o <b>preparar el nodo antes de que el videojuego comience</b>, etc.',
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_13-2.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'a diferencia de `_process(delta)`, `_ready()` no se ejecuta en cada frame, sino quese ejecuta <b>una sola vez</b> cuando el nodo esta listo, y no se ejecuta nuevamente hasta que el nodo sea destruido.',
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_13-3.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'alert',
              variant: 'primary',
              title: '_ready()',
              paragraphs: [
                '<b>"Se ejecuta una sola vez, cuando el nodo y sus hijos estan listos"</b>',
              ]
            },
          ],
        },
      ],
    },
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    // :::::::::::::::::::::::::::: GET_NODE ::::::::::::::::::::::::::::
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    {
      slug: 'godot-get_node',
      title: 'get_node()',
      keywords: ['Godot', 'game development', 'game engine', 'game engine godot', 'game engine godot engine', 'godot get_node', 'godot get_node conceptos'],
      summary: '',
      sections: [
        // :::::::::::::::: QUE SIGNIFICA GET_NODE EN GODOT? ::::::::::::::::
        {
          title: 'Que es get_node() en Godot?',
          content: [
            { 
              type: 'p', 
              text: 'Imagina que tu escena de jugador se ve algo como esto: un nodo <b>"Player" (padre)</b> y un nodo <b>"Sprite2D" (hijo)</b>. Puedes ver claramente el nodo "Sprite2D" en el árbol de escenas, pero ahora el script de tu nodo "Player" quiere cambiar la imagen de su nodo "Sprite2D", o quizas ocultarlo.' 
            },
            { 
              type: 'p', 
              text: 'Entonces tenemos un problema, como hacemos para que <b>el script apunte a ese nodo especifico?</b> Y eso es justamente lo que hace el metodo `get_node()`.' 
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_14-1.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Podemos escribir `get_node("Sprite2D")` en nuestro script para obtener el nodo "Sprite2D". El nombre nos indica exactamente lo que hace, es decir, <b>"obtén el nodo llamado Sprite2D"</b>.' 
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_14-2.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Ahora, si nuestro nodo estuviera mas profundo en el arbol de escenas, por ejemplo, <b>"Player"/"Graphics"/"Sprite2D"</b>, podemos escribir `get_node("Graphics/Sprite2D")` para obtener el nodo "Sprite2D".',
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_14-3.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Básicamente le estamos dando a Godot un <b>"camino" (path)</b> a traves del árbol de escenas <b>para llegar al nodo deseado</b>.',
            },
            { 
              type: 'p', 
              text: 'Tambien, como haremos esto todo el tiempo, Godot tambien nos entrega un <b>shortcut (atajo)</b> para hacer esto mas facil. Podemos escribir `$Sprite2D` para conseguir el mismo nodo, sin tener que escribir el camino completo.',
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_14-4.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Ahora, que pasaría si quieres usar ese nodo Sprite2D muchas veces? podemos almacenar la <b>referencia a ese nodo</b> en una <b>variable</b>, y luego usar esa variable para acceder al nodo.',
            },
            { 
              type: 'p', 
              text: 'Podemos usar tambien el ampersand <b>"onready"</b> para declarar la variable fuera de la funcion y asignarle un valor cuando el nodo este listo. La referencia al nodo en una variable quedaria asi: `@onready var sprite = $Sprite2D`',
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_14-5.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'alert',
              variant: 'primary',
              title: 'get_node()',
              paragraphs: [
                '<b>encuentra el nodo por su path, $ es el shortcut y @onready espera a que el nodo este listo</b>',
              ]
            },
          ],
        },
      ],
    },
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    // :::::::::::::::::::::::::::: LEER ERRORES ::::::::::::::::::::::::::::
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    {
      slug: 'godot-leer-errores',
      title: 'Leer Errores',
      keywords: ['Godot', 'game development', 'game engine', 'game engine godot', 'game engine godot engine', 'godot leer errores', 'godot leer errores conceptos'],
      summary: '',
      sections: [
        // :::::::::::::::: LEER ERRORES EN GODOT ::::::::::::::::
        {
          title: 'Leyendo Errores en Godot',
          content: [
            { 
              type: 'p', 
              text: 'Cuando ejecutas tu juego y Godot de la nada muestra un <b>error en color rojo</b>, una reaccion comun sería empezar a cambiar cosas, pero primero, <b>mira lo que Godot esta realmente diciendo</b>. ' 
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_15-1.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Imagina que el error dice: <b>Node not found: "Player"</b>. Esto ya nos da nuestra primera pista, Godot intentó encontrar un nodo llamado "Player" pero fallo. Ahora mira el resto del error, Godot tambien nos dice que <b>script y que linea de codigo es el que causo el problema</b>.' 
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_15-2.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Entonces, podemos ir directamente al script y quizas nuestro codigo dice `$Player`, es decir, <b>"encuentra este nodo directamente desde aqui"</b>' 
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_15-3.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Pero ahora mira el arbol de escenas, el nodo "Player" <b>no esta directamente ahi, sino que esta dentro del nodo "Actors"</b>, entonces el path real sería <b>"Actors/Player"</b>.',
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_15-4.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Una vez que <b>corregimos el error</b> cambiando el path <b>"$Player"</b> a <b>"$Actors/Player"</b>, el error se <b>resuelve</b> y ahora Godot puede <b>encontrar el nodo</b>. ',
            },
            { 
              type: 'p', 
              text: 'Ahora, tambien hay veces en que un solo error puede causar varios otros errores, por lo que arreglando el primer error puede ayudar a resolver los otros.',
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_15-5.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Es por esto que un mensaje de error es útil. Nos dice <b>"que falló"</b>, <b>"dónde fallo"</b> y a veces nos da una pista del <b>"porque fallo"</b>.',
            },
            { 
              type: 'p', 
              text: 'Entonces, cuando veas un error rojo, <b>lee el mensaje</b>, <b>verifica el script y la linea del error</b>, <b>arregla el error</b>, y luego <b>vuelve a ejecutar el juego</b>.',
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_15-6.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Un error no es solo un mensaje rojo, es Godot diciendote donde el juego dejo de hacer sentido.',
            },
            { 
              type: 'alert',
              variant: 'primary',
              title: 'Lee el error',
              paragraphs: [
                '<b>qué, donde y porqué fallo</b>',
              ]
            },
          ],
        },
      ],
    },
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    // :::::::::::::::::::::::::::: EXPORT ::::::::::::::::::::::::::::
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    {
      slug: 'godot-export',
      title: '@export',
      keywords: ['Godot', 'game development', 'game engine', 'game engine godot', 'game engine godot engine', 'godot export', 'godot export conceptos'],
      summary: '',
      sections: [
        // :::::::::::::::: QUE ES @EXPORT EN GODOT? ::::::::::::::::
        {
          title: 'Que es @export en Godot?',
          content: [
            { 
              type: 'p', 
              text: 'Imagina que tu jugador tiene un valor de velocidad que es igual a 200, luego quieres hacer al jugador un poco mas rápido, por lo que abres el script, cambias el valor de 200 a 250, guardas los cambios y vuelves a ejecutar el juego. Sigues repitiendo este proceso hasta que te sientes agusto, pero hay una mejor forma de hacer esto.' 
            },
            { 
              type: 'p', 
              text: 'Puedes usar `@export var speed = 200` para declarar la variable <b>speed</b>, pero ahora <b>la variable aparecera en el inspector de Godot</b>.' 
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_16-1.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'El nombre <b>"Export"</b> nos indica que esta pasando, <b>"EXPORT" = "llevar afuera"</b>. ' 
            },
            { 
              type: 'p', 
              text: 'La variable estaba <b>dentro del script</b>, pero <b>export</b> la expone <b>fuera del script</b>, entonces la podemos editar directamente desde el inspector de Godot. Tambien podemos usar export con otras variables, como speed, damage, jump_force, etc. y editar sus valores directamente, sin necesidad de tocar el codigo cada vez.' 
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_16-2.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: '<b>Diferentes instancias</b> de la misma escena pueden tener <b>diferentes valores exportados</b>, por ejemplo, un enemigo podría tener `speed = 100` y otro `speed = 200`, mientras ambos usan el mismo script',
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_16-3.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Eso es para lo que sirve <b>"@export"</b>. Toma un valor desde dentro de un script, y lo expone dentro del inspector, para que pueda ser configurada desde afuera.',
            },
            { 
              type: 'alert',
              variant: 'primary',
              title: '@export',
              paragraphs: [
                '<b>Pon una variable del script en el inspector. Cambiala desde fuera del código.</b>',
              ]
            },
          ],
        },
      ],
    },
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    // :::::::::::::::::::::::::::: SIGNALS ::::::::::::::::::::::::::::
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    {
      slug: 'godot-signals',
      title: 'Signals',
      keywords: ['Godot', 'game development', 'game engine', 'game engine godot', 'game engine godot engine', 'godot signals', 'godot signals conceptos'],
      summary: '',
      sections: [
        // :::::::::::::::: QUE ES SIGNALS EN GODOT? ::::::::::::::::
        {
          title: 'Que son las Signals en Godot?',
          content: [
            { 
              type: 'p', 
              text: 'Imagina un enemigo que muere. Ese unico <b>evento</b> deberia activar varios <b>eventos diferentes</b>, no? La puntuación deberia aumentar, suena un sonido, la UI se actualiza, quizas una puerta se abre, etc.' 
            },
            { 
              type: 'p', 
              text: 'El enemigo podría tratar de controlar todos estos sistemas directamente, pero entonces el enemigo tendría que saber sobre la puntuación, la UI, el sistema de sonidos, la puerta, etc.',
            },
            { 
              type: 'p', 
              text: 'En vez de tener que hacer todo eso, el enemigo podría simplemente <b>emitir una signal (señal)</b> cuando muere (como avisando "ya morí"). Luego, cualquier cosa interesada en ese evento puede <b>escuchar y reaccionar a esa signal</b>.' 
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_17-1.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'El sistema de puntuación añade puntos, la UI se actualiza, la puerta se abre, etc. El enemigo no necesita saber quien esta escuchando, simplemente <b>anuncia lo que pasa</b>, y es por eso que se llama una <b>"señal"</b>.' 
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_17-2.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Una parte de tu juego <b>envia información</b>, <b>anuncia que algo pasó</b>, y otras partes de tu juego pueden <b>reaccionar a eso</b>.' 
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_17-3.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'alert',
              variant: 'primary',
              title: 'Las Señales anuncian',
              paragraphs: [
                '<b>No controlan.</b>',
              ]
            },
          ],
        },
      ],
    },
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    // :::::::::::::::::::::::::::: BODY2D ::::::::::::::::::::::::::::
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    {
      slug: 'godot-body2d',
      title: 'PhysicsBody2D',
      keywords: ['Godot', 'game development', 'game engine', 'game engine godot', 'game engine godot engine', 'godot body2d', 'godot body2d conceptos'],
      summary: '',
      sections: [
        // :::::::::::::::: CUAL BODY2D USAR EN GODOT? ::::::::::::::::
        {
          title: 'Cuál Body2D usar en Godot?',
          content: [
            { 
              type: 'p', 
              text: 'Imagina que estamos construyendo un juego simple y tenemos tres cosas, un <b>jugador</b>, una <b>caja</b> y un <b>muro</b>. Los tres necesitan <b>colisiones</b>, pero deberian comportarse todos de la misma forma? <b>Definitivamente no</b>.' 
            },
            { 
              type: 'p', 
              text: 'El <b>jugador</b> debería moverse exactamente cuando le indiquemos que se mueva. Si presionas derecha, el jugador deberia moverse hacia la derecha. Si presionas el salto, el jugador deberia saltar, etc. Para este tipo de objetos Godot nos entrega el nodo <b>"CharacterBody2D"</b>. Este <b>nodo Body2D</b> esta diseñado para cosas cuyo <b>movimiento controlamos por código</b>.',
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_18-1.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Ahora miremos la <b>caja</b>. Quizas querramos que "caiga" por la gravedad, que pueda ser "empujada", que "rebote", que reacciones a otros objetos con fisica, etc. aqui podemos usar el nodo <b>"RigidBody2D"</b>. Este <b>nodo Body2D</b> esta diseñado para cosas cuyo <b>movimiento es controlado por la simulación de fisica</b>.' 
            },
            { 
              type: 'p', 
              text: 'En vez de decirle exactamente donde moverse, dejamos que <b>fuerzas</b> y <b>colisiones</b> lo afecten.' 
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_18-2.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Finalmente, miremos el <b>muro</b>. Este deberia colisionar con cosas, pero <b>la fisica no deberia moverlo ni afectarlo cuando algo colisiona con el</b>. Aqui podemos usar el nodo <b>"StaticBody2D"</b>. Este <b>nodo Body2D</b> esta diseñado para cosas que son <b>"estáticas"</b>, pero que necesitan colisionar con otros objetos.' 
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_18-3.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Los tres son <b>"PhysicsBody2D"</b>, pero la diferencia importante es quien controla su movimiento. <b>CharacterBody2D</b> es controlado por código, <b>RigidBody2D</b> es controlado por fisica, y <b>StaticBody2D</b> es estático.' 
            },
            { 
              type: 'alert',
              variant: 'primary',
              title: '3 Cuerpos Físicos',
              paragraphs: [
                '<b>CharacterBody2D</b> = <b>tu codigo lo mueve</b>',
                '<b>RigidBody2D</b> = <b>la fisica lo mueve</b>',
                '<b>StaticBody2D</b> = <b>se mantiene fijo</b>',
              ]
            },
          ],
        },
      ],
    },
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    // :::::::::::::::::::::::::::: COLLISIONSHAPE2D ::::::::::::::::::::::::::::
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    {
      slug: 'godot-collision-shape2d',
      title: 'CollisionShape2D',
      keywords: ['Godot', 'game development', 'game engine', 'game engine godot', 'game engine godot engine', 'godot collisionshape2d', 'godot collisionshape2d conceptos'],
      summary: '',
      sections: [
        // :::::::::::::::: QUE ES COLLISIONSHAPE2D EN GODOT? ::::::::::::::::
        {
          title: 'Que es CollisionShape2D en Godot?',
          content: [
            { 
              type: 'p', 
              text: 'Imagina que creamos un <b>jugador</b> usando un nodo <b>"CharacterBody2D"</b> y queremos que el jugador <b>colisione</b> con los muros. Por ahora tenemos un problema, exactamente <b>qué deberia colisionar con el muro?</b> ' 
            },
            { 
              type: 'p', 
              text: 'Es nuestro jugador un <b>circulo?</b> un <b>rectangulo?</b> una <b>capsula?</b> que tan grande es? El <b>"CharacterBody2D"</b> sólo le dice a Godot que esto es un <b>"PhysicsBody2D"</b>, pero no le dice que <b>forma física</b> tiene. Para esto es que debemos añadir un <b>"CollisionShape2D"</b>.',
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_19-1.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'El nombre nos dice exactamente que es lo que hace. <b>"CollisionShape2D"</b> = <b>"Collision"</b> (usado para colisiones) + <b>"Shape"</b> (la forma física del objeto) + <b>"2D"</b> (para escenarios 2D). ' 
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_19-2.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Por ejemplo, digamos que tenemos un jugador y le añadimos un <b>"CollisionShape2D"</b> con forma de <b>capsula</b>. Ahora cuando el jugador choque contra el muro, Godot <b>no verifica los pixeles del sprite</b>, sino que<b> verifica la forma física de colision</b>.' 
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_19-3.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Si hacemos la forma de colision mas ancha, el jugador colisionara con el muro antes. Si la hacemos mas estrecha, el jugador podrá llegar mas cerca del muro antes de colisionar con el.' 
            },
            { 
              type: 'p', 
              text: 'Entonces, estos dos nodos tienen trabajos distintos. <b>"CharacterBody2D"</b> dice "soy un cuerpo físico para escenarios 2D (PhysicsBody2D)", mientras que <b>"CollisionShape2D"</b> dice "y esta es la forma que deberias verificar para las colisiones".' 
            },
            { 
              type: 'alert',
              variant: 'primary',
              title: 'ColisionShape2D',
              paragraphs: [
                '<b>CharacterBody2D</b> = <b>el cuerpo físico</b>',
                '<b>CollisionShape2D</b> = <b>la forma de colision</b>',
              ]
            },
          ],
        },
      ],
    },
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    // :::::::::::::::::::::::::::: VECTOR2 ::::::::::::::::::::::::::::
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    {
      slug: 'godot-vector2',
      title: 'Vector2',
      keywords: ['Godot', 'game development', 'game engine', 'game engine godot', 'game engine godot engine', 'godot vector2', 'godot vector2 conceptos'],
      summary: '',
      sections: [
        // :::::::::::::::: QUE ES UN VECTOR2 EN GODOT? ::::::::::::::::
        {
          title: 'Que es un Vector2 en Godot?',
          content: [
            { 
              type: 'p', 
              text: 'Empecemos por el nombre. Un <b>vector</b> es algo que tiene una <b>dirección y un largo</b>. La forma mas fácil de imaginarlo es como una <b>flecha</b>. ' 
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_20-1.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'La <b>dirección a la cual apunta la flecha</b> nos dice <b>hacia donde</b> debería ir algo, y el <b>largo de la flecha</b> nos dice que tanto debería moverse.' 
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_20-2.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Ahora, el <b>"2"</b> en <b>"Vector2"</b> simplemente nos dice que hablamos en <b>2 dimensiones</b> (<b>x</b> e <b>y</b>).' 
            },
            { 
              type: 'p', 
              text: 'Por ejemplo, <b>Vector2(1, 0)</b> apunta hacia la <b>derecha</b>, <b>Vector2(-1, 0)</b> apunta hacia la <b>izquierda</b>, <b>Vector2(0, -1)</b> apunta hacia <b>arriba</b>, y <b>Vector2(0, 1)</b> apunta hacia <b>abajo</b>. Luego, si ambos ejes <b>x</b> e <b>y</b> cambian, Vector2(1, -1) apunta hacia la <b>diagonal superior derecha</b>, etc.' 
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_20-3.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Es por esto que los <b>Vectores</b> son tan utiles en videojuegos. Podemos usarlos para describir <b>movimiento</b>, <b>velocidad</b>, <b>knockback</b>, o incluso la <b>direccion de un jugador hacia un enemigo</b>.' 
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_20-4.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Asi que cuando veas <b>Vector2</b> piensa <b>"es una flecha en un escenario 2D"</b>, sus ejes <b>x</b> e <b>y</b> nos dicen <b>hacia donde apunta la flecha</b>, y su <b>largo</b> nos dice <b>que tan fuerte o distante</b> el vector es.' 
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_20-5.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'alert',
              variant: 'primary',
              title: 'Vector2',
              paragraphs: [
                '<b>Flecha en un escenario 2D</b>',
              ]
            },
          ],
        },
      ],
    },
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    // :::::::::::::::::::::::::::: POSICION LOCAL Y GLOBAL ::::::::::::::::::::::::::::
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    {
      slug: 'godot-posicion-local-global',
      title: 'Posición Local y Global',
      keywords: ['Godot', 'game development', 'game engine', 'game engine godot', 'game engine godot engine', 'godot posicion local global', 'godot posicion local global conceptos'],
      summary: '',
      sections: [
        // :::::::::::::::: QUE ES POSICION LOCAL Y GLOBAL EN GODOT? ::::::::::::::::
        {
          title: 'Que es Posición Local y Global en Godot?',
          content: [
            { 
              type: 'p', 
              text: 'Imagina que tu jugador esta sosteniendo una espada. La espada es un <b>nodo hijo</b> del jugador. Ahora, digamos que la espada esta siempre a <b>20 pixeles a la derecha</b> del jugador. Esa es su <b>posición local</b> (<b>position</b> en Godot).' 
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_21-1.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Porque se dice que es <b>"local"</b>? Porque esa posicion esta medida <b>localmente</b>, <b>relativa a su nodo padre</b>. Incluso si el jugador se mueve a lo largo de todo el mapa, la espada siempre mantendra la misma <b>posicion local</b>.' 
            },
            { 
              type: 'p', 
              text: 'A pesar de que su <b>posición local</b> siempre es la misma, su posición en todo el mundo del videojuego esta cambiando, con eso nos referimos a su <b>posición global</b> (<b>global_position</b> en Godot).' 
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_21-2.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Entonces, si el jugador esta en la posicion `Vector2(300, 100)`, la espada estará en la posicion global `Vector2(320, 100)`. ' 
            },
            { 
              type: 'p', 
              text: 'Es la misma espada, pero con dos formas de describir donde esta. La <b>posicion local</b> (position) pregunta <b>"donde estoy en comparación a mi padre?"</b>, mientras que la <b>posicion global</b> (global_position) pregunta <b>"donde estoy respecto a todo el mundo?"</b>' 
            },
            { 
              type: 'alert',
              variant: 'primary',
              title: 'Local vs Global',
              paragraphs: [
                '<b>position</b> = respecto al nodo padre',
                '<b>global_position</b> = respecto al mundo',
              ]
            },
          ],
        },
      ],
    },
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    // :::::::::::::::::::::::::::: VELOCITY ::::::::::::::::::::::::::::
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    {
      slug: 'godot-velocity',
      title: 'Velocity',
      keywords: ['Godot', 'game development', 'game engine', 'game engine godot', 'game engine godot engine', 'godot velocity', 'godot velocity conceptos'],
      summary: '',
      sections: [
        // :::::::::::::::: QUE ES VELOCITY EN GODOT? ::::::::::::::::
        {
          title: 'Que significa Velocity en Godot?',
          content: [
            { 
              type: 'p', 
              text: 'Comparemos <b>"velocity"</b> (velocidad) con <b>"speed"</b> (rapidez). Si digo que un auto se esta moviendo a 100 Km/h, eso te dice <b>que tan rápido se mueve</b> y eso es <b>"speed"</b> (rapidez). Ahora, si digo que el auto se esta moviendo a 100 Km/h hacia el este, entoncestambien sabes la dirección ademas de que tan rápido se mueve, y eso es <b>"velocity"</b> (velocidad).' 
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_22-1.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: '<b>Velocity</b> nos dice dos cosas: <b>que tan rápido se mueve</b> y <b>en que dirección se mueve</b>. Es por esto que velocity es usualmente representada por un <b>Vector</b>.' 
            },
            { 
              type: 'p', 
              text: 'Por ejemplo, `velocity = Vector2(200, 0)`, el Vector apunta hacia la <b>derecha</b>, y su largo (200) representa su rapidez (speed). Si lo cambiamos a `velocity = Vector2(-200, 0)`, entonces la rapidez es la misma, pero la dirección ahora es hacia la <b>izquierda</b>.' 
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_22-2.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Entonces, <b>"speed"</b> nos dice <b>"que tan rápido"</b>, mientras que <b>"velocity"</b> nos dice <b>"que tan rápido y hacia donde"</b>.' 
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_22-3.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'alert',
              variant: 'primary',
              title: 'Velocity',
              paragraphs: [
                '<b>= Speed + Dirección</b>',
              ]
            },
          ],
        },
      ],
    },
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    // :::::::::::::::::::::::::::: NORMALIZE ::::::::::::::::::::::::::::
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    {
      slug: 'godot-normalize',
      title: 'Normalize',
      keywords: ['Godot', 'game development', 'game engine', 'game engine godot', 'game engine godot engine', 'godot normalize', 'godot normalize conceptos'],
      summary: '',
      sections: [
        // :::::::::::::::: QUE ES NORMALIZE EN GODOT? ::::::::::::::::
        {
          title: 'Que significa Normalize en Godot?',
          content: [
            { 
              type: 'p', 
              text: 'Empecemos con un problema comun de movimiento. Moverse a la <b>derecha</b> podría usar <b>Vector2(1, 0)</b>, y moverse hacia <b>arriba</b> podría usar <b>Vector2(0, -1)</b>, pero moverse en <b>diagonal</b> podría usar <b>Vector2(1, -1)</b>.' 
            },
            { 
              type: 'p', 
              text: 'Y aqui está el problema, <b>el vector diagonal es mas largo que el vector horizontal o vertical</b>.' 
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_23-1.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Entonces, si lo usas directamente para el movimiento de algun objeto, el objeto se <b>moverá mas rápido en diagonal que en horizontal o vertical</b>, y es ahí donde <b>Normalize</b> viene al rescate.' 
            },
            { 
              type: 'p', 
              text: 'El <b>"normalizar"</b> algo implica llevarlo a un <b>"largo estandar"</b>, entonces para los Vectores, ese largo estandar es <b>1</b>. Por lo que cuando normalizas el <b>Vector2(1, -1)</b>, la direccion se mantiene igual, aun apunta en diagonal, pero su largo ahora es reducido a <b>1</b>.' 
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_23-2.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Ahora, el movimiendo hacia arriba, abajo, izquierda, derecha, diagonal, etc. pueden usar vectores con el mismo largo, y ahora puedes aplicar tu "speed" (rapidez) real de forma separada' 
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_23-3.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Entonces, <b>"normalize"</b> hace dos cosas: <b>mantiene la dirección</b> y <b>hace que el largo de los vectores sea 1</b>. Es por esto que <b>"normalize"</b> es tan util para el <b>movimiento</b>.' 
            },
            { 
              type: 'alert',
              variant: 'primary',
              title: 'Normalize',
              paragraphs: [
                '<b>= misma dirección, largo 1</b>',
                '`velocity = direction.normalized() * speed`',
              ]
            },
          ],
        },
      ],
    },
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    // :::::::::::::::::::::::::::: INPUT ACTIONS ::::::::::::::::::::::::::::
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    {
      slug: 'godot-input-actions',
      title: 'Input Actions',
      keywords: ['Godot', 'game development', 'game engine', 'game engine godot', 'game engine godot engine', 'godot input actions', 'godot input actions conceptos'],
      summary: '',
      sections: [
        // :::::::::::::::: QUE ES INPUT ACTIONS EN GODOT? ::::::::::::::::
        {
          title: 'Que es una Input Action en Godot?',
          content: [
            { 
              type: 'p', 
              text: 'Imagina que quieres mover a tu jugador a la izquierda. Podrías escribir <b>"si la tecla A es presionada, muevete a la izquierda"</b> y funcionaría, pero ahora alguien quiere usar las <b>flechas del teclado</b> para moverse, o un <b>control de videojuegos</b>, etc.' 
            },
            { 
              type: 'p', 
              text: 'Entonces, queremos que el código del movimiento se preocupe por cual bóton físico presiono el usuario? <b>No realmente.</b>' 
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_24-1.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Lo que nos importa realmente es la <b>"acción"</b> que el usuario quiere realizar. <b>"move_left", "move_right", "move_up", "move_down", etc.</b> Es por esto que Godot tiene <b>"Input Actions"</b> para nosotros.' 
            },
            { 
              type: 'p', 
              text: 'Una <b>"acción"</b> describe <b>"que cosa quiere hacer el usuario"</b>, y no "qué boton usaron para hacerlo". Entonces conectamos <b>"A"</b>, <b>"la flecha izquierda"</b> o un <b>"stick de control"</b> a la misma acción <b>"move_left"</b>.' 
            },
            { 
              type: 'p', 
              text: 'Luego, nuestro código de movimiento solo necesita preguntar <b>"esta ocurriendo move_left?"</b>, no importa que botón lo activó.' 
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_24-2.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Para el movimiento en <b>cuatro direcciones</b> Godot nos da una función útil, <b>Input.get_vector</b>. Le damos las cuatro acciones <b>"move_left"</b>, <b>"move_right"</b>, <b>"move_up"</b> y <b>"move_down"</b>, y Godot las combina en un <b>Vector2</b> para nosotros.' 
            },
            { 
              type: 'p', 
              text: 'Si precionamos "derecha", el vector apunta hacia la derecha. Preciona "arriba", y el vector apunta hacia arriba. Preciona "derecha" y "arriba" al mismo tiempo, y el vector apunta en diagonal. Y porque "get_vector" limita el largo a un máximo de 1, el movimiento diagonal no se vuelve mas rapido.' 
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_24-3.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Entonces, la idea importante es que <b>"botones de teclado"</b> y <b>"botones de control"</b> son los inputs físicos. Las <b>"acciones"</b> describen que significan esos inputs dentro del videojuego. Y "Input.get_vector" convierte las acciones de movimiento en direcciones hacia donde nuestro jugador debiera moverse.' 
            },
            { 
              type: 'alert',
              variant: 'primary',
              title: 'Input Actions',
              paragraphs: [
                '<b>Botones -> Acciones -> Dirección</b>',
                '`var dir = Input.get_vector("move_left", "move_right", "move_up", "move_down")`',
              ]
            },
          ],
        },
      ],
    },
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    // :::::::::::::::::::::::::::: MOVE_AND_SLIDE() ::::::::::::::::::::::::::::
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    {
      slug: 'godot-move-and-slide',
      title: 'move_and_slide()',
      keywords: ['Godot', 'game development', 'game engine', 'game engine godot', 'game engine godot engine', 'godot move and slide', 'godot move and slide conceptos'],
      summary: '',
      sections: [
        // :::::::::::::::: QUE ES MOVE_AND_SLIDE() EN GODOT? ::::::::::::::::
        {
          title: 'Que es move_and_slide() en Godot?',
          content: [
            { 
              type: 'p', 
              text: 'Imagina que tu personaje esta quieto, luego presionas "derecha" y ahora tu juego sabe que la direccion es "derecha" y "speed" (rapidez) es 200 pixeles por segundo. En Godot, esa informacion es guardada en <b>"velocity"</b>.' 
            },
            { 
              type: 'p', 
              text: 'entonces <b>velocity</b> describe <b>como deberia moverse el personaje</b>, pero ahora tenemos un problema, el personaje sigue quieto ahi, pero porque?' 
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_25-1.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Esto ocurre porque <b>velocity</b> solo <b>describe el movimiento</b>, pero <b>no lo aplica</b>. Puedes pensar en esto como una nota pegada al personaje, la cual describe lo que debe hacer el personaje, pero la nota misma no mueve al personaje. Para mover realmente al personaje, necesitas usar <b>move_and_slide()</b>.' 
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_25-2.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Su propio nombre explica lo que hace, <b>"move"</b> (mueve el cuerpo) y <b>"slide"</b> (desliza sobre la superficie), que significa que si choca con algo puede <b>"deslizarse"</b> por el objeto en vez de detenerse frente a él.' 
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_25-3.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Ahora la cadena esta mas clara. El <b>"Input"</b> nos da la <b>"direccion"</b>, luego combinamos la <b>"direccion"</b> con <b>"speed"</b> (rapidez) para obtener <b>"velocity"</b> (velocidad), luego llamamos <b>"move_and_slide()"</b>, y es eso lo que <b>mueve finalmente al personaje</b> <b>verificando colisiones</b>.' 
            },
            { 
              type: 'p', 
              text: 'Entonces, si tu jugador tiene velocity pero aun no se mueve, la pregunta importante es "ya llamaste al metodo move_and_slide()?".' 
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_25-4.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'alert',
              variant: 'primary',
              title: 'move_and_slide()',
              paragraphs: [
                '<b>velocity</b> describe el movimiento, <b>move_and_slide()</b> lo aplica',
              ]
            },
          ],
        },
      ],
    },
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    // :::::::::::::::::::::::::::: PHYSICS_PROCESS() ::::::::::::::::::::::::::::
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    {
      slug: 'godot-physics-process',
      title: '_physics_process()',
      keywords: ['Godot', 'game development', 'game engine', 'game engine godot', 'game engine godot engine', 'godot physics process', 'godot physics process conceptos'],
      summary: '',
      sections: [
        // :::::::::::::::: QUE ES PHYSICS_PROCESS() EN GODOT? ::::::::::::::::
        {
          title: 'Que significa _physics_process() en Godot?',
          content: [
            { 
              type: 'p', 
              text: 'Antes de avanzar con esto, un pequeño recordatorio. El metodo <b>`_process()`</b> se ejecuta <b>una vez por cada frame renderizado del juego</b>, por lo que significa que en 60 FPS esto se ejecuta <b>60 veces por segundo</b>, y asi con cualquier cantidad de FPS configurados en el juego. ' 
            },
            { 
              type: 'p', 
              text: 'Ahora, las <b>físicas</b> no deberian depender de la cantidad de FPS que tu computador puede renderizar.' 
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_26-1.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Imagina que tu jugador se esta moviendo hacia la derecha. Con un <b>"CharacterBody2D"</b>, podrias asignar <b>`velocity.x`</b> (velocidad en el eje X) a <b>200</b> por ejemplo y despues llamar al metodo <b>`move_and_slide()`</b>. Ahora el jugador se mueve y Godot verifica con que colisiona, como muros, suelo, etc.' 
            },
            { 
              type: 'p', 
              text: 'Todo ese movimiento corresponde al <b>sistema de físicas</b>, entonces en vez de actualizarlo cada frame renderizado, Godot le da a las físicas su propia función de actualización, <b>`_physics_process()`</b>.' 
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_26-2.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'El nombre ya nos dice que es lo que hace, <b>"physics"</b> (físicas) y <b>"process"</b> (procesar), que significa que ejecuta lógica relacionada a las <b>físicas</b>.' 
            },
            { 
              type: 'p', 
              text: 'A diferencia de `_process()`, <b>`_physics_process()` se ejecuta una cantidad fija de veces</b>. Por defecto, Godot ejecuta <b>60 actualizaciones de física por segundo</b>. ' 
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_26-3.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Entonces, aún si tu juego se ejecuta a <b>60 FPS</b>, o a <b>144 FPS</b>, o a <b>500 FPS</b>, etc. el movimiento del jugador y las colisiones ocurriran al mismo ritmo que las físicas.' 
            },
            { 
              type: 'p', 
              text: 'Esa es la diferencia principal. <b>`_process()`</b> sigue cada frame renderizado, mientras que <b>`_physics_process()`</b> sigue un reloj de físicas fijo.' 
            },
            { 
              type: 'p', 
              text: 'Entonces, si estas moviendo un <b>"CharacterBody2D"</b> aplicando gravedad o verificando colisiones, esa logica usualmente pertenece a <b>`_physics_process()`</b>' 
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_26-4.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'alert',
              variant: 'primary',
              title: '_physics_process()',
              paragraphs: [
                '<b>= reloj fijo de físicas, 60 ticks / segundo</b>',
              ]
            },
          ],
        },
      ],
    },
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    // :::::::::::::::::::::::::::: BODY - SHAPE - SPRITE ::::::::::::::::::::::::::::
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    {
      slug: 'godot-body-shape-sprite',
      title: 'Body - Shape - Sprite',
      keywords: ['Godot', 'game development', 'game engine', 'game engine godot', 'game engine godot engine', 'godot body shape sprite', 'godot body shape sprite conceptos'],
      summary: '',
      sections: [
        // :::::::::::::::: QUE ES BODY - SHAPE - SPRITE EN GODOT? ::::::::::::::::
        {
          title: 'Que son Body, Shape y Sprite en Godot?',
          content: [
            { 
              type: 'p', 
              text: 'Presionas "derecha" y tu personaje se mueve hacia la derecha, pero no puedes verlo, como es posible? Esto ocurre porque un <b>"Body"</b> y una <b>"Imagen"</b> son dos cosas diferentes.' 
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_27-1.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'En Godot <b>"CharacterBody2D"</b> es el <b>"Body"</b> (cuerpo) que tu script mueve, pero ese Body no dibuja a tu personaje, necesita un <b>"Sprite"</b> (imagen) para mostrarse.' 
            },
            { 
              type: 'p', 
              text: 'Entonces, añade un <b>"Sprite2D"</b> como hijo de tu <b>"CharacterBody2D"</b> y asignale una imagen. Ahora puedes ver a tu personaje moviendose en la escena. Y cuando el Body se mueve, la imagen lo sigue.' 
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_27-2.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Ahora existe otra pregunta, esa imagen le dice a Godot cuando el personaje choca contra un muro? No, ese es otro trabajo. Un <b>"CollisionShape2D"</b> le da al <b>"Body"</b> una <b>"Shape"</b> (forma) para usar con las colisiones. Piensa en ello como una <b>linea invisible que rodea al personaje</b>.' 
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_27-3.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Ahora, que pasaria si quisieras que se movieran las piernas? En vez de mostrar la misma imagen, podemos colocar <b>varias imagenes en secuencia</b> para crear una <b>animación</b>. <b>"AnimatedSprite2D"</b> es el nodo que se puede encargar de eso. Puedes darle frames de animación a tu personaje y hacer que se mueva.' 
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_27-4.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Mira eso, ahora las piernas de tu personaje se mueven, pero el personaje aun al quedarse en la misma posicion mantiene sus piernas en movimiento. Correr una <b>animación</b> no mueve el "body", solo la imagen.' 
            },
            { 
              type: 'p', 
              text: 'Tres partes, tres trabajos. El cuerpo (body) mueve al personaje, la forma (shape) maneja las colisiones del personaje, y la imagen (sprite) muestra al personaje.' 
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_27-5.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'alert',
              variant: 'primary',
              title: 'Body - Shape - Sprite',
              paragraphs: [
                '<b>Body mueve -> Shape colisiones -> Sprite muestra</b>',
              ]
            },
          ],
        },
      ],
    },
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    // :::::::::::::::::::::::::::: SPRITE SHEET ::::::::::::::::::::::::::::
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    {
      slug: 'godot-sprite-sheet',
      title: 'Sprite Sheet',
      keywords: ['Godot', 'game development', 'game engine', 'game engine godot', 'game engine godot engine', 'godot sprite sheet', 'godot sprite sheet conceptos'],
      summary: '',
      sections: [
        // :::::::::::::::: COMO UN SPRITE SHEET SE CONVIERTE EN UNA ANIMACIÓN? ::::::::::::::::
        {
          title: 'Como un Sprite Sheet se convierte en una animación?',
          content: [
            { 
              type: 'p', 
              text: 'Abres la <b>imagen de tu personaje</b> y te encuentras con el mismo personaje varias veces. Cada <b>segmento de imagen</b> captura al personaje en una <b>pose ligeramente distinta</b>. Esos segmentos de imagen son guardados juntos en una unica imagen llamada <b>"Sprite Sheet"</b> (hoja de sprites).' 
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_28-1.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Pero como convertimos esa imagen en <b>movimiento</b>?' 
            },
            { 
              type: 'p', 
              text: 'Primero hay que decirle a Godot <b>"donde empieza y donde termina"</b> cada imagen.' 
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_28-2.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Imagina colocar una <b>grilla (grid)</b> sobre la imagen. Nuestro ejemplo tiene <b>cuatro columnas y dos filas</b>, por lo que debes hacer que la grilla calce con la cantidad columnas y filas de la imagen.' 
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_28-3.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Una vez que tengamos una pose en cada celda de la grilla, podemos <b>elegir (en orden)</b> las celdas que crean la <b>animación de descanso (idle)</b>. Luego, puedes llamar la animación "idle" para esos 4 frames.' 
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_28-4.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Godot guardará esos frames en orden en <b>"SpriteFrames"</b>, incluyendo cualquier otra configuración de la animación, y luego un nodo <b>"AnimatedSprite2D"</b> puede correr esa animación.' 
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_28-5.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Ahora, con la <b>animación "idle"</b>, puedes setear la <b>velocidad a 4 FPS (frames por segundo)</b>, <b>activar "looping"</b> y luego haz clic en <b>"Start Playback"</b>. Ahora tu personaje se vera moviendose en la escena, esperando a que pase algo.' 
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_28-6.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Si usas un valor mas alto de <b>"framerate" (FPS)</b> ejecuta la misma secuencia, pero <b>mas rápido</b>.' 
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_28-7.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Entonces, una unica imagen (sprite sheet) se convierte en una animación cuando seleccionamos las piezas correctas, y las muestra una despues de la otra.' 
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_28-8.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'alert',
              variant: 'primary',
              title: 'Sprite Sheet',
              paragraphs: [
                '<b>grilla -> elegir imagenes -> ordenar -> ejecutar animación</b>',
              ]
            },
          ],
        },
      ],
    },
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    // :::::::::::::::::::::::::::: TILESET VS TILEMAPLAYER ::::::::::::::::::::::::::::
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    {
      slug: 'godot-tileset-tilemaplayer',
      title: 'Tileset y TileMapLayer',
      keywords: ['Godot', 'game development', 'game engine', 'game engine godot', 'game engine godot engine', 'godot tileset', 'godot tileset conceptos', 'godot tilemaplayer', 'godot tilemaplayer conceptos'],
      summary: '',
      sections: [
        // :::::::::::::::: QUE ES TILESET Y TILEMAPLAYER EN GODOT? ::::::::::::::::
        {
          title: 'Que es Tileset y TileMapLayer en Godot?',
          content: [
            { 
              type: 'p', 
              text: 'Imagina que quieres construir un pequeño mundo para tu juego. <b>Hierba</b>, un <b>camino</b>, algunos <b>estanques de agua</b>, etc. Si vez de cerca, te das cuenta que usas <b>las mismas piezas una y otra vez</b>.' 
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_29-1.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Ahora imagina una caja con esas piezas dentro. En Godot esa coleccion se llama <b>"Tileset"</b> (conjunto de tiles), y esto contiene tus <b>"Tiles"</b> (piezas) y sus propiedades.' 
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_29-2.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Ahora imagina una grilla a un lado de la caja. Elijes "Hierba" y llenas algunas celdas con ella, luego elijes "camino" y creas un camino con ella, etc. Lo notas? son <b>las mismas piezas</b>, pero en una <b>distribución distinta</b>, y esa distribucion es lo que guarda un <b>"TileMapLayer"</b>.' 
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_29-3.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'El <b>"TileMapLayer"</b> recuerda que <b>"Tile"</b> va en cada celda de la grilla.' 
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_29-4.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Y porque se llama <b>"Layer" (capa)</b>? Eso es porque <b>cada TileMapLayer te da una "capa" (layer)</b> de Tiles para mostrar. Es decir, puedes usar una para el suelo, otra para decoraciones, etc.' 
            },
            { 
              type: 'p', 
              text: 'Piensa en laminas <b>transparentes apiladas una encima de la otra</b>, donde cada una tiene su propia distribución de Tiles.'
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_29-5.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Entonces un "Tileset" es realmente tu caja de piezas, y "TileMapLayer" es donde las colocas. Necesitas ambos.' 
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_29-6.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'alert',
              variant: 'primary',
              title: 'Tileset y TileMapLayer',
              paragraphs: [
                '<b>Tileset = las piezas, TileMapLayer = el mapa de distribucion</b>',
              ]
            },
          ],
        },
      ],
    },
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    // :::::::::::::::::::::::::::: CAMERA2D ::::::::::::::::::::::::::::
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    {
      slug: 'godot-camera2d',
      title: 'Camera2D',
      keywords: ['Godot', 'game development', 'game engine', 'game engine godot', 'game engine godot engine', 'godot camera2d', 'godot camera2d conceptos'],
      summary: '',
      sections: [
        // :::::::::::::::: QUE ES CAMERA2D EN GODOT? ::::::::::::::::
        {
          title: 'Que es Camera2D en Godot?',
          content: [
            { 
              type: 'p', 
              text: 'Imagina que el mundo de tu videojuego tiene un <b>mapa grande</b>, pero tu pantalla solo <b>muestra una pequeña parte de el</b>, como mirando a traves de una ventana.' 
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_30-1.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Si el jugador camina hacia la derecha llega un pun punto en donde este <b>desaparece</b>. Dejó el mundo? No, <b>sólo dejo la parte que puedes ver</b>, la ventana se quedó en el mismo lugar. Entonces, hagamos que la ventana <b>siga al jugador</b>.' 
            },
            { 
              type: 'p', 
              text: 'Ahora mientras el jugador se mueve, nuevas partes del mapa vienen a tu vista. En Godot, el nodo que controla esta vista se llama <b>"Camera2D"</b>.' 
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_30-2.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Una forma sencilla de que siga al personaje es agregarlo como <b>nodo hijo</b> del jugador. Cuando el jugador se mueva, <b>la camara se moverá con el</b>.' 
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_30-3.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Mira eso, el jugador <b>se mantiene en vista en la pantalla</b>, aunque se mueva, y el mapa se mueve con el. Y el borde de la pantalla es simplemente el <b>limite de la camara</b>.' 
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_30-4.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'alert',
              variant: 'primary',
              title: 'Camera2D',
              paragraphs: [
                '<b>Camera2D = la vista de tu mundo, sigue al jugador como nodo hijo</b>',
              ]
            },
          ],
        },
      ],
    },
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    // :::::::::::::::::::::::::::: STATE ::::::::::::::::::::::::::::
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    {
      slug: 'godot-state',
      title: 'State',
      keywords: ['Godot', 'game development', 'game engine', 'game engine godot', 'game engine godot engine', 'godot state', 'godot state conceptos'],
      summary: '',
      sections: [
        // :::::::::::::::: QUE SIGNIFICA STATE EN GODOT? ::::::::::::::::
        {
          title: 'Que significa State en Godot?',
          content: [
            { 
              type: 'p', 
              text: '<b>"State" (estado)</b> simplemente significa <b>"En que condición se encuentra algo ahora mismo"</b>.' 
            },
            { 
              type: 'p', 
              text: 'Piensa en un enemigo de tu juego. En algun momento puede estar <b>quieto sin moverse</b>, ese es un <b>estado</b> al que se le suele llamar <b>"idle"</b>. Luego el enemigo ve al jugador y empieza a <b>seguirlo</b>, ese es otro estado al que podemos llamar <b>"chasing"</b>. Luego, se acerca lo suficiente para <b>atacar</b>, por lo que ahora esta en el estado <b>"attacking"</b>. Finalmente, si el enemigo pierde todos sus puntos de vida, entonces entra en el estado <b>"dead"</b>.' 
            },
            { 
              type: 'p', 
              text: 'Es el mismo enemigo, pero su comportamiento cambia segun su <b>estado (state)</b>.' 
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_31-1.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Entonces <b>"state" (estado)</b> es la respuesta a una simple pregunta: <b>"Qué esta haciendo este objeto ahora mismo?".</b> Idle? Chasing? Attacking? Dead? Ese es su <b>estado actual</b>.' 
            },
            { 
              type: 'alert',
              variant: 'primary',
              title: 'State',
              paragraphs: [
                '<b>Lo que está haciendo un objeto ahora mismo</b>',
              ]
            },
          ],
        },
      ],
    },
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    // :::::::::::::::::::::::::::: STATE MACHINE ::::::::::::::::::::::::::::
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    {
      slug: 'godot-state-machine',
      title: 'State Machine',
      keywords: ['Godot', 'game development', 'game engine', 'game engine godot', 'game engine godot engine', 'godot state machine', 'godot state machine conceptos'],
      summary: '',
      sections: [
        // :::::::::::::::: QUE SIGNIFICA STATE MACHINE EN GODOT? ::::::::::::::::
        {
          title: 'Que significa State Machine en Godot?',
          content: [
            { 
              type: 'p', 
              text: 'Un <b>"estado" (state)</b> es simplemente <b>lo que esta haciendo ahora mismo algun objeto</b>, como un enemigo.'
            },
            { 
              type: 'p', 
              text: 'Por ejemplo, un enemigo puede estar <b>"Idle" (quieto)</b>, <b>"Chasing" (siguiendo al jugador)</b>, <b>"Attacking" (atacando al jugador)</b> o <b>"Dead" (muerto)</b>.'
            },
            { 
              type: 'p', 
              text: 'Ahora imagina cada uno de esos diferentes <b>estados</b> como una caja por separado, y entremedio de esas cajas tienes <b>flechas</b>, las cuales le indican al enemigo <b>cuando puede moverse de un estado a otro</b>.' 
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_32-1.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Entonces, si el enemigo ve al jugador, debemos <b>cambiar su estado</b> de <b>"Idle"</b> a <b>"Chasing"</b>. Si se acerca lo suficiente, debemos <b>cambiar su estado</b> a <b>"Attacking"</b>. Si pierde todos sus puntos de vida, debemos <b>cambiar su estado</b> a <b>"Dead"</b>.' 
            },
            { 
              type: 'p', 
              text: 'Entonces la <b>"State Machine" (maquina de estados)</b> administra dos cosas: <b>El estado actual del objeto</b> y <b>cuando cambiar de un estado a otro</b>.' 
            },
            { 
              type: 'p', 
              text: 'Las cajas representan los <b>estados</b>, y las flechas representan las <b>reglas para cambiar entre ellos</b>. Es por eso que se llama <b>"State Machine"</b> (maquina de estados).' 
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_32-2.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Un sistema que administra estados y reglas para cambiar entre ellos.' 
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_32-3.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'alert',
              variant: 'primary',
              title: 'State Machine',
              paragraphs: [
                '<b>Estados + Reglas = State Machine</b>',
              ]
            },
          ],
        },
      ],
    },
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    // :::::::::::::::::::::::::::: COLLISION LAYER / MASK ::::::::::::::::::::::::::::
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    {
      slug: 'godot-collision-layer-mask',
      title: 'Collision Layer / Mask',
      keywords: ['Godot', 'game development', 'game engine', 'game engine godot', 'game engine godot engine', 'godot collision layer', 'godot collision layer conceptos', 'godot collision mask', 'godot collision mask conceptos'],
      summary: '',
      sections: [
        // :::::::::::::::: QUE SIGNIFICA COLLISION LAYER / MASK EN GODOT? ::::::::::::::::
        {
          title: 'Que significa Collision Layer / Mask en Godot?',
          content: [
            { 
              type: 'p', 
              text: 'Imagina que el jugador <b>dispara una bala</b> y en nuestro nivel tenemos al <b>"jugador"</b>, <b>"enemigos"</b>, <b>"muros"</b> y <b>"coleccionables"</b>. Ahora piensa, <b>con qué deberia interactuar la bala?</b>. Probablemente deberia dañar a los enemigos, y quizas tambien deberia dañar los muros, pero no deberia tocar al jugador o a los coleccionables. Entonces, <b>como sabe Godot la diferencia?</b>'
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_33-1.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Primero, debemos separar estos objetos en <b>"Collision Layers"</b> (capas de colisión). El jugador va en la capa <b>"Player Layer"</b>, los enemigos en la capa <b>"Enemy Layer"</b>, los muros en la capa <b>"World Layer"</b> y los coleccionables en la capa <b>"Collectible Layer"</b>.'
            },
            { 
              type: 'p', 
              text: 'Entonces la <b>"Collision Layer"</b> responde <b>a qué categoría pertenece este objeto</b>.' 
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_33-2.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Pero aun tenemos otro problema, nuestra bala sabe que el enemigo esta en la capa <b>"Enemy Layer"</b>, pero como sabe la bala que capas deberia verificar? Para eso es que existe la <b>"Collision Mask"</b> (máscara de colisión).' 
            },
            { 
              type: 'p', 
              text: 'La <b>"Collision Mask"</b> le dice a la bala <b>"Estas son las capas que estoy buscando"</b>.',
            },
            { 
              type: 'p', 
              text: 'Entonces para nuestra bala, podemos habilitar "Enemy Layer" y "World Layer" para que la bala pueda interactuar con ellos, pero dejando "Player Layer" y "Collectible Layer" sin habilitar.' 
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_33-3.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Ahora la bala <b>ve a los enemigos y puede colisionar con ellos</b>, tambien si choca contra un muro puede colisionar con el. Si pasa por un jugador o un coleccionable, estos <b>son ignorados</b>.' 
            },
            { 
              type: 'p', 
              text: 'Entonces los <b>"Collision Layers"</b> y <b>"Collision Maks"</b> responden dos preguntas distintas. La <b>"Collision Layer"</b> responde a "En que capa (layer) estoy yo?", y la <b>"Collision Mask"</b> responde a "Que capas (layers) estoy verificando?", por eso nesecitamos ambos.',
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_33-4.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'alert',
              variant: 'primary',
              title: 'Collision Layer / Mask',
              paragraphs: [
                '<b>collision_layer = donde estoy, collision_mask = que verifico</b>',
              ]
            },
          ],
        },
      ],
    },
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    // :::::::::::::::::::::::::::: RAYCAST  ::::::::::::::::::::::::::::
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    {
      slug: 'godot-raycast',
      title: 'Raycast',
      keywords: ['Godot', 'game development', 'game engine', 'game engine godot', 'game engine godot engine', 'godot raycast', 'godot raycast conceptos'],
      summary: '',
      sections: [
        // :::::::::::::::: QUE SIGNIFICA RAYCAST EN GODOT? ::::::::::::::::
        {
          title: 'Que es un Raycast en Godot?',
          content: [
            { 
              type: 'p', 
              text: 'Imagina que tienes un enemigo en tu juego y quieres que ataque al jugador, pero <b>sólo si puede ver al jugador</b>. Si el jugador esta parado justo al frente del enemigo, el enemigo atacará, pero si hay un muro entre ellos, no lo atacará.'
            },
            { 
              type: 'p', 
              text: 'Ahora tenemos un problema, como puede verificar el enemigo lo que tiene en frente de el sin moverse ahi físicamente y sin colisionar con algo? Necesitamos algo para <b>mirar hacia adelante</b>, y eso es justo lo que hace el <b>"Raycast"</b>.'
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_34-1.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Echemos un ojo a su nombre. <b>"Ray" (linea/rayo en una dirección)</b> + <b>"Cast" (enviar algo afuera)</b>. Entonces un <b>"Raycast"</b> <b>envia una linea invisible en una dirección</b>, y <b>verifica que es lo primero con lo que choca</b>.'
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_34-2.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Imagina que el enemigo envía un <b>"Raycast"</b> hacia el jugador. Si el rayo choca con el jugador primero, entonces el enemigo puede ver al jugador, pero si el rayo choca primero contra una pared, la pared bloquea la vista del enemigo y por lo tanto el enemigo no debería atacar al jugador.' 
            },
            { 
              type: 'p', 
              text: 'Debido a que un <b>"Raycast"</b> usa <b>detección de colisiones</b>, podemos usar una <b>"Collision Mask"</b> para decidir <b>que es lo que deberia verificar</b>. Por ejemplo, al jugador, muros, quizas enemigos, etc.',
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_34-3.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Entonces un <b>"Raycast"</b> responde una pregunta muy útil, <b>"Si envío una línea aqui en esta dirección, que es lo primero con lo que choca?"</b>.' 
            },
            { 
              type: 'alert',
              variant: 'primary',
              title: 'Raycast',
              paragraphs: [
                '<b>Envía un rayo -> que es lo primero con lo que choca?</b>',
                '`$RayCast2D.is_colliding()`',
                '`$RayCast2D.get_collider()`',
              ]
            },
          ],
        },
      ],
    },
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    // :::::::::::::::::::::::::::: AREA2D  ::::::::::::::::::::::::::::
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    {
      slug: 'godot-area2d',
      title: 'Area2D',
      keywords: ['Godot', 'game development', 'game engine', 'game engine godot', 'game engine godot engine', 'godot area2d', 'godot area2d conceptos'],
      summary: '',
      sections: [
        // :::::::::::::::: QUE ES UN AREA2D EN GODOT? ::::::::::::::::
        {
          title: 'Que es un Area2D en Godot?',
          content: [
            { 
              type: 'p', 
              text: 'En tu juego tienes un enemigo y quieres que empiece a perseguir al jugador <b>cuando el jugador este cerca</b>. Con un <b>"Raycast"</b> podríamos decir qué es en una dirección especifica, pero eso no es lo que queremos en esta situacion, porque el jugador podría aparecer desde la izquierda, arriba, detras, de cualquier lado alrededor del enemigo, por lo que verificar una linea no es suficiente.',
            },
            { 
              type: 'p', 
              text: 'Necesitamos <b>verificar toda un area alrededor del enemigo</b>, y eso es exactamente para lo que sirve un <b>"Area2D"</b>.'
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_35-1.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'El nombre nos dice que es lo que hace. Un <b>"Area"</b> en un espacio <b>"2D"</b>.'
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_35-2.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Por ejemplo, podemos poner un <b>"Area2D" circular grande</b> alrededor de nuestro enemigo. Ahora imagina que el jugador camina y <b>entra en el circulo</b>, Godot nos dira "El jugador ha entrado al area" y <b>podemos reaccionar a ello</b>.'
            },
            { 
              type: 'p', 
              text: 'El enemigo puede empezar a <b>"perseguir"</b> al jugador, luego el jugador huye y deja el circulo, entonces Godot nos dirá "El jugador abandono el area", y el enemigo puede volver a su estado <b>"idle"</b>.'
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_35-3.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Entonces a diferencia de un <b>"Raycast"</b>, que verifica a lo largo de una linea, un <b>"Area2D"</b> nos permite <b>detectar que entra, sale o se superpone en una región específica</b>.' 
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_35-4.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'alert',
              variant: 'primary',
              title: 'Area2D',
              paragraphs: [
                '<b>Detecta que entra, sale o se superpone en una región específica</b>',
                '`body_entered(body)`',
                '`body_exited(body)`',
              ]
            },
          ],
        },
      ],
    },
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    // :::::::::::::::::::::::::::: HURTBOX Y HITBOX  ::::::::::::::::::::::::::::
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    {
      slug: 'godot-hurtbox-hitbox',
      title: 'HurtBox y HitBox',
      keywords: ['Godot', 'game development', 'game engine', 'game engine godot', 'game engine godot engine', 'godot hurtbox', 'godot hurtbox conceptos', 'godot hitbox', 'godot hitbox conceptos'],
      summary: '',
      sections: [
        // :::::::::::::::: QUE ES UN HURTBOX Y UN HITBOX EN GODOT? ::::::::::::::::
        {
          title: 'Que es un HurtBox y un HitBox en Godot?',
          content: [
            { 
              type: 'p', 
              text: 'Imagina que tu jugador blande su espada contra un enemigo, ahora tenemos una pregunta, <b>"qué parte de la espada deberia hacer daño al enemigo?"</b>. No queremos que el jugador completo haga daño al enemigo, solo el <b>área cubierta por la espada durante el ataque</b>.',
            },
            { 
              type: 'p', 
              text: 'Entonces, creamos un area especial para eso, la cual es llamada <b>"HitBox"</b>.'
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_36-1.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Su nombre nos dice lo que hace. <b>"Hit" (golpe) + "Box" (caja) = "HitBox" (el area que golpea/hace daño)</b>.'
            },
            { 
              type: 'p', 
              text: 'Ahora tenemos otro problema, que parte del enemigo puede ser golpeada? Quizas no queremos que toda la escena del enemigo cuente para esto, por lo que el enemigo recibe otra área para esto, y esa área es llamada <b>"HurtBox"</b>.'
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_36-2.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Nuevamente, su nombre nos dice que es lo que hace. <b>"Hurt" (daño) + "Box" (caja) = "HurtBox" (el area que recibe daño)</b>.'
            },
            { 
              type: 'p', 
              text: 'Ahora el sistema se vuelve mas simple. El jugador blande su espada, su <b>"HitBox" se superpone con la "HurtBox"</b> del enemigo, y eso significa que el ataque <b>"conectó"</b>, por lo que podemos aplicar <b>daño al enemigo</b>.'
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_36-3.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Entonces estas dos "cajas" tienen trabajos distintos. <b>"HitBox" es el area que golpea/hace daño</b>, y <b>"HurtBox" es el area que recibe daño</b>.' 
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_36-4.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Nota lo que hicimos aqui. No hicimos que todo el jugador o todo el enemigo hicieran todo, solamente <b>añadimos pequeñas piezas con trabajos especificos</b>. Esto es un buen ejemplo de <b>"composición"</b>.' 
            },
            { 
              type: 'alert',
              variant: 'primary',
              title: 'HitBox y HurtBox',
              paragraphs: [
                '<b>Hitbox - Donde puedo golpear</b>',
                '<b>Hurtbox - Donde puedo ser golpeado</b>',
                '`Hitbox.area_entered`',
                '`-> hurtbox.take_damage(10)`',
              ]
            },
          ],
        },
      ],
    },
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    // :::::::::::::::::::::::::::: TIMER  ::::::::::::::::::::::::::::
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    {
      slug: 'godot-timer',
      title: 'Timer',
      keywords: ['Godot', 'game development', 'game engine', 'game engine godot', 'game engine godot engine', 'godot timer', 'godot timer conceptos'],
      summary: '',
      sections: [
        // :::::::::::::::: QUE ES UN TIMER EN GODOT? ::::::::::::::::
        {
          title: 'Que es un Timer en Godot?',
          content: [
            { 
              type: 'p', 
              text: 'Imagina que el enemigo puede atacar al jugador. El jugador se acerca y el enemigo ataca, pero tenemos un problema, si verifica el jugador en cada frame, el enemigo podría atacar durante todo el tiempo que el jugador se encuentre en su rango de ataque, decenas de veces por segundo. Eso obviamente no es lo que queremos.',
            },
            { 
              type: 'p', 
              text: 'Necesitamos decir "Despues de que ataques, <b>espera un segundo</b> antes de atacar de nuevo", y eso es exactamente para lo que sirve un <b>"Timer"</b>.'
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_37-1.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'El nombre es muy directo. <b>"Timer" (temporizador)</b>, lo cual significa que es algo que mide un <b>periodo de tiempo transcurrido</b>.'
            },
            { 
              type: 'p', 
              text: 'Por ejemplo, podemos setear un <b>"Timer"</b> en <b>2 segundos</b>. Cuando el enemigo ataque <b>empezamos el Timer</b>. Mientras Timer este andando el enemigo <b>no puede atacar de nuevo</b>. Luego, cuando el Timer <b>llegue a cero</b>, Godot envia una <b>señal de "timeout()"</b> y ahora el enemigo puede volver a atacar, porque podemos capturar esa señal. '
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_37-2.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Entonces todo el sistema se convierte en: <b>"Atacar", "Empezar el Timer", "Esperar", "Timeout", "Atacar de nuevo"</b>.'
            },
            { 
              type: 'p', 
              text: 'Nota como varios conceptos se conectan aqui. El <b>"Timer"</b> maneja la espera, el <b>"Timeout"</b> es una señal, y el <b>"Enemigo"</b> reacciona cuando esa señal es enviada'
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_37-3.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Es por esto que un <b>"Timer"</b> es útil, te permite <b>hacer que algo ocurra despues de un valor especifico de tiempo</b>.' 
            },
            { 
              type: 'alert',
              variant: 'primary',
              title: 'Timer',
              paragraphs: [
                '<b>Hace algo luego de un periodo de tiempo</b>',
                '`$Timer.start()`',
                '`timeout -> _on_timer_timeout()`',
              ]
            },
          ],
        },
      ],
    },
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    // :::::::::::::::::::::::::::: RECURSO  ::::::::::::::::::::::::::::
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    {
      slug: 'godot-recurso',
      title: 'Recurso',
      keywords: ['Godot', 'game development', 'game engine', 'game engine godot', 'game engine godot engine', 'godot recurso', 'godot recurso conceptos'],
      summary: '',
      sections: [
        // :::::::::::::::: QUE ES UN RECURSO EN GODOT? ::::::::::::::::
        {
          title: 'Que es un Recurso en Godot?',
          content: [
            { 
              type: 'p', 
              text: 'Piensa en una <b>"espada"</b> en tu juego. La espada necesita algo de información, como su <b>daño</b>, su <b>precio</b>, su <b>icono</b>, su <b>rareza</b>, y su <b>velocidad de ataque</b>.',
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_38-1.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Ahora imagina que tienes <b>20 espadas diferentes</b>. Podrías guardar toda esa informacion directamente dentro de cada escena de espada, pero entonces tu información se podría mezclar con la información del objeto mismo. En vez de eso, Godot te permite colocar tu información en un <b>"Recurso"</b> (resource)'
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_38-2.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Por ejemplo, un recurso de espada podría decir <b>"daño: 25"</b>, <b>"Rareza: rara"</b>, <b>"Precio: 100"</b>, etc, y ahora tu escena de espada puede simplemente utilizar ese <b>recurso</b>. Y ese mismo recurso puede tambien ser usado por tu inventario, tienda, ui, o cualquier otra cosa que necesite información acerca de esa espada.'
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_38-3.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Es por esto que se llama "Recurso". Es información que otras partes de tu juego pueden utilizar.'
            },
            { 
              type: 'p', 
              text: 'Un nodo usualmente representa algo dentro de tu arbol de escenas, pero un recurso usualmente representa la información que esas cosas necesitan'
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_38-4.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'alert',
              variant: 'primary',
              title: 'Recursos',
              paragraphs: [
                '<b>Nodo = cosa</b>',
                '<b>Recurso = información</b>',
              ]
            },
          ],
        },
      ],
    },
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    // :::::::::::::::::::::::::::: PACKED SCENE  ::::::::::::::::::::::::::::
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    {
      slug: 'godot-packed-scene',
      title: 'Packed Scene',
      keywords: ['Godot', 'game development', 'game engine', 'game engine godot', 'game engine godot engine', 'godot packed scene', 'godot packed scene conceptos'],
      summary: '',
      sections: [
        // :::::::::::::::: QUE ES UNA PACKED SCENE EN GODOT? ::::::::::::::::
        {
          title: 'Que es una Packed Scene en Godot?',
          content: [
            { 
              type: 'p', 
              text: 'Imagina que creamos una escena de un enemigo. Tiene todos los nodos que crean al enemigo, como su sprite, collision, script, etc. Todo esta guardado dentro de esa escena. Ahora imagina que queremos crear un nuevo enemigo <b>mientras el juego esta andando</b>.',
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_39-1.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Tenemos un problema, la escena que tenemos en nuestro proyecto aun no es un enemigo viviendo en nuestro arbol de escenas, es la <b>descripcion guardada</b> de <b>cómo deberia ser construido el enemigo</b>. En Godot, esa escena guardada es representada como una <b>"PackedScene"</b> (escena guardada).',
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_39-2.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Y el nombre tiene sentido. <b>"Packed"</b> (empaquetado) + <b>"Scene"</b> (escena) = <b>"PackedScene"</b> (escena empaquetada). ',
            },
            { 
              type: 'p', 
              text: 'Toda la información para construir la escena esta "empaquetada" junta, los nodos, sus propiedades, su jerarquía, todo lo necesario para recrearlas en el futuro.',
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_39-3.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Entonces podemos tener `@export var enemy_scene: PackedScene` y ahora <b>"enemy_scene"</b> contiene esa descripción empaquetada, pero aun no tenemos un enemigo real en nuestro juego, para que eso pase debemos llamar a `enemy_scene.instantiate()`',
            },
            { 
              type: 'p', 
              text: 'Recuerda que una <b>"instancia"</b> es un objeto particular creado a partir de la misma escena. Entonces, <b>"instanciate()"</b> significa "crear una nueva instancia de esta escena empaquetada".'
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_39-4.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Ahora tenemos un enemigo real <b>"creado a partir de esa escena"</b>, y si llamamos <b>"instantiate()"</b> nuevamente, Godot creará una segunda <b>"instancia"</b> del mismo enemigo. Misma <b>"PackedScene"</b>, <b>diferentes instancias</b>, y cada instancia puede vivir <b>su propia vida</b> en el juego.'
            },
            { 
              type: 'p', 
              text: 'Entonces "PackedScene" significa "la escena empaquetada y lista para ser usada", y "instantiate()" significa "crear una nueva instancia de esa escena empaquetada".'
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_39-5.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'alert',
              variant: 'primary',
              title: 'Packed Scene + instantiate()',
              paragraphs: [
                '`@export var enemy_scene: PackedScene`',
                '`var enemy = enemy_scene.instantiate()`',
                '`add_child(enemy)`',
              ]
            },
          ],
        },
      ],
    },
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    // :::::::::::::::::::::::::::: SPAWNER  ::::::::::::::::::::::::::::
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    {
      slug: 'godot-spawner',
      title: 'Spawner',
      keywords: ['Godot', 'game development', 'game engine', 'game engine godot', 'game engine godot engine', 'godot spawner', 'godot spawner conceptos'],
      summary: '',
      sections: [
        // :::::::::::::::: QUE ES UN SPAWNER EN GODOT? ::::::::::::::::
        {
          title: 'Que es un Spawner en Godot?',
          content: [
            { 
              type: 'p', 
              text: 'Imagina que tienes un juego de supervivencia. Los enemigos <b>deberian seguir apareciendo continuamente</b>. Podrías colocar 50 enemigos en el nivel a mano, pero entonces cada enemigo existiría desde el inicio. Y si quisieras que el juego los creara sólo cuando sean necesarios? Por ejemplo, un enemigo cada tres segundos, etc. Ahi es cuando un <b>"Spawner"</b> es útil.',
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_40-1.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'La palabra <b>"Spawn"</b> significa <b>"hacer aparecer algo"</b> en el mundo del juego, y un <b>"Spawner"</b> es simplemente algo responsable de hacer eso.',
            },
            { 
              type: 'p', 
              text: 'Entonces podriamos tener un <b>"Timer"</b>, para que cada algunos segundos se <b>envie una señal de timeout</b>, el <b>"Spawner"</b> recibe la señal, toma nuestra escena de enemigo, crea una nueva instancia del enemigo, y lo agrega a nuestro arbol de escenas.',
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_40-2.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Varios otros conceptos que ya conocíamos ahora funcionan juntos. La "escena" es el plano, la "instancia" es el enemigo real, el "timer" decide el cuando, la "señal" nos indica cuando se acaba el tiempo, y el "spawner" crea el nuevo enemigo.',
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_40-3.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'alert',
              variant: 'primary',
              title: 'Spawner',
              paragraphs: [
                '<b>Agrega nuevos objetos al mundo del juego</b>',
                'timeout -> enemy_scene.instantiate()`',
                '`add_child(enemy)`',
              ]
            },
          ],
        },
      ],
    },
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    // :::::::::::::::::::::::::::: PRELOAD VS LOAD  ::::::::::::::::::::::::::::
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    {
      slug: 'godot-preload-vs-load',
      title: 'Preload vs Load',
      keywords: ['Godot', 'game development', 'game engine', 'game engine godot', 'game engine godot engine', 'godot preload', 'godot load', 'godot preload vs load'],
      summary: '',
      sections: [
        // :::::::::::::::: CUALES ES LA DIFERENCIA ENTRE PRELOAD Y LOAD EN GODOT? ::::::::::::::::
        {
          title: 'Cual es la diferencia entre Preload y Load en Godot?',
          content: [
            { 
              type: 'p', 
              text: 'Imagina que tenemos una escena de un enemigo guardada en algun lugar en nuestro proyecto. Ya sabemos que esta escena esta guardada como una <b>"PackedScene"</b> (escena guardada). Pero antes de que nuestro código pueda usarla, Godot necesita <b>cargarla</b>.',
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_41-1.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Tenemos dos formas comunes de cargar una escena. La primera es <b>preload()</b> (cargar antes). si escribes `var enemy_scene = preload(...)` Godot <b>cargará ese recurso cuando es script se esté preparando</b>. Luego cuando nuestro Spawner necesite un enemigo, la <b>"PackedScene"</b> ya estara ahí, por lo que podemos llamar a `enemy_scene.instantiate()`',
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_41-2.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Pero otras veces no vamos a querer cargar algo de antemano, ya que quizas solo necesitamos ese recurso luego, cuando algo muy especifico ocurra en el juego. Entonces, podemos usar <b>load()</b> (cargar), lo cual ocurre cuando llegamos a esa línea de código',
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_41-3.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'entonces la diferencia esta principalmente en <b>cuando</b> el recurso es <b>cargado</b>. "<b>preload()</b>" significa "Sé que necesitare este recurso, preparalo de antemano", en cambio "<b>load()</b>" significa "carga esto ahora porque lo necesito ahora mismo"',
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_41-4.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Hay una diferencia importante mas. Con <b>"preload()"</b> el path (ruta) <b>debe ser conocida de antemano</b>, pero <b>"load()"</b> puede usar un path que nosotros decidamos <b>mientras el juego esta corriendo</b>.',
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_41-5.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'alert',
              variant: 'primary',
              title: 'Preload vs Load',
              paragraphs: [
                '<b>preload()</b> = "Cuando el script esta preparado"',
                '<b>load()</b> = "Cuando se ejecute esta linea"',
              ]
            },
          ],
        },
      ],
    },
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    // :::::::::::::::::::::::::::: GROUP  ::::::::::::::::::::::::::::
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    {
      slug: 'godot-group',
      title: 'Group',
      keywords: ['Godot', 'game development', 'game engine', 'game engine godot', 'game engine godot engine', 'godot group', 'godot group conceptos'],
      summary: '',
      sections: [
        // :::::::::::::::: QUE SIGNIFICA GROUP EN GODOT? ::::::::::::::::
        {
          title: 'Que significa Group en Godot?',
          content: [
            { 
              type: 'p', 
              text: 'Imagina que tienes 50 enemigos en tu nivel. Los enemigos son distintos, las escenas son distintas, las posiciones son distintas, etc. pero <b>todos tienen algo en común</b>, son <b>"enemigos"</b>.',
            },
            { 
              type: 'p', 
              text: 'Entonces, en lugar de tratar con ellos de forma separada, puedes colocarlos en un <b>"grupo"</b> llamado "enemigos". Ahora el nombre empieza a tener sentido. Un "grupo" es simplemente una forma de decir "estos nodos pertenecen a la misma categoría"',
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_42-1.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Por ejemplo, puedes tener grupos como "enemigos", "coleccionables", "interactuables", "dañables", etc.',
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_42-2.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Y una vez que los nodos pertenecen <b>al mismo grupo</b>, puedes <b>encontrarlos</b> o <b>enviar algo</b> a <b>todos ellos como grupo</b>.',
            },
            { 
              type: 'p', 
              text: 'Entonces el <b>"grupo"</b> no cambia lo que el nodo es, solamente te da una <b>forma de organizar nodos que tienen algo en comun</b>',
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_42-3.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Nodos distintos conectados por una misma categoría compartida.',
            },
            { 
              type: 'alert',
              variant: 'primary',
              title: 'Group',
              paragraphs: [
                '<b>Agrupa una vez, llamalos a todos</b>',
              ]
            },
          ],
        },
      ],
    },
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    // :::::::::::::::::::::::::::: SCENE GROUPS VS GLOBAL GROUPS  ::::::::::::::::::::::::::::
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    {
      slug: 'godot-scene-groups-vs-global-groups',
      title: 'Scene Groups vs Global Groups',
      keywords: ['Godot', 'game development', 'game engine', 'game engine godot', 'game engine godot engine', 'godot scene groups', 'godot global groups', 'godot scene groups vs global groups'],
      summary: '',
      sections: [
        // :::::::::::::::: QUE SIGNIFICA SCENE GROUPS VS GLOBAL GROUPS EN GODOT? ::::::::::::::::
        {
          title: 'Que son Scene Groups y Global Groups en Godot?',
          content: [
            { 
              type: 'p', 
              text: 'Primero recordemos qué es un <b>grupo</b>. Un <b>grupo</b> es basicamente una <b>"etiqueta"</b> que añades a los nodos, por ejemplo "enemigos".',
            },
            { 
              type: 'p', 
              text: 'Ahora imagina que tu juego tiene tres niveles diferentes, un "bosque", una "mazmorra" y un "castillo". Los tres niveles contienen <b>enemigos</b>, y en cada nivel quieres que esos <b>enemigos</b> pertenezcan al mismo <b>grupo "enemigos"</b>.',
            },
            { 
              type: 'p', 
              text: 'Si creas ese grupo solo dentro de una de esas escenas, Godot la tratará como un <b>"scene group"</b> (grupo de escena). Puedes ver los grupos que estan siendo usados por nodos en la escena que estas trabajando actualmente. ',
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_43-1.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Ahora imagina que creas un nuevo nivel, quizas un <b>desierto</b>, en donde aún no hay enemigos, por lo que aún no hay un <b>"scene group"</b> ahí, pero ya sabes que los <b>enemigos</b> son algo que usaras durante todo el juego, por lo que es ahí donde los <b>"global groups"</b> son útiles.',
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_43-2.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Registras <b>"enemigos"</b> como un <b>"global group"</b> una sola vez para todo el proyecto. Ahora cuando abre el "bosque", "mazmorra", "castillo" o incluso el "desierto", el grupo de "enemigos" ya esta ahi disponible para usar.',
            },
            { 
              type: 'p', 
              text: 'Puedes hacer lo mismo para grupos como "coleccionables", "interactuables", "dañables", etc. Estas son categorias que hacen sentido en varias escenas.',
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_43-3.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Ahora, esta es la parte mas importante, <b>"scene groups"</b> y <b>"global groups"</b> no se comportan diferente en el juego. "global group" no significa que los nodos dentro de este sea "globales", no significa que esos nodos siempre existan, y tampoco crea una lista especial de esos nodos.',
            },
            { 
              type: 'p', 
              text: 'La diferencia esta en donde esta definido el "grupo" y como organizas tu proyecto.',
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_43-4.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Entonces, piensalo como esto, "scene group" es un grupo que proviene de la escena con la que estas trabajando actualmente, en cambio "global group" es un grupo registrado para todo el proyecto y listo para usarse en distintas escenas.',
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_43-5.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Mismo sistema de grupos, diferente alcance para organizar tu proyecto.',
            },
            { 
              type: 'alert',
              variant: 'primary',
              title: 'Scene Groups vs Global Groups',
              paragraphs: [
                '<b>"scene group"</b> = una escena',
                '<b>"global group"</b> = todo el proyecto',
              ]
            },
          ],
        },
      ],
    },
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    // :::::::::::::::::::::::::::: QUE SIGNIFICA QUEUE_FREE() EN GODOT? ::::::::::::::::::::::::::::
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    {
      slug: 'godot-queue_free',
      title: 'queue_free()',
      keywords: ['Godot', 'game development', 'game engine', 'game engine godot', 'game engine godot engine', 'godot queue_free', 'godot queue_free conceptos'],
      summary: '',
      sections: [
        // :::::::::::::::: QUE SIGNIFICA QUEUE_FREE() EN GODOT? ::::::::::::::::
        {
          title: 'Que significa queue_free() en Godot?',
          content: [
            { 
              type: 'p', 
              text: 'Imagina que un enemigo llega a 0 HP, el enemigo esta muerto, entonces ahora queremos <b>removerlo del juego</b>. Tenemos un pequeño problema, el enemigo aun podría estar corriendo código detras de la escena, otros nodos aún podrían estar interactuando con el, por lo que removerlo podría ser arriesgado.',
            },
            { 
              type: 'p', 
              text: 'Por esto Godot nos entrega el metodo <b>queue_free()</b>.',
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_44-1.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'El nombre nos explica exactamente lo que hace, <b>"queue"</b> (pon algo en una linea de espera) + <b>"free"</b> (remueve ese objeto y libera la memoria que estaba usando).',
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_44-2.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Entonces cuando llamamos el metodo `enemy.queue_free()` le estamos diciendo a Godot "Este nodo hay que removerlo, pero hazlo de forma segura cuando este frame termine" ',
            },
            { 
              type: 'p', 
              text: 'Y Godot pone el nodo en una cola (queue) para que el resto del frame pueda terminar, y luego lo remueve del arbol de escenas',
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_44-3.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Entonces, `free()` significa "remuevelo ahora", mientras que `queue_free()` significa "Ponlo en la cola y remuevelo de forma segura al final del frame" ',
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_44-4.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Por esto "queue_free()" es comunmente usado cuando "los enemigos mueren", "las balas chocan contra algo" u "objetos temporales ya no son necesarios".',
            },
            { 
              type: 'alert',
              variant: 'primary',
              title: 'queue_free()',
              paragraphs: [
                'Remueve un nodo de forma segura al final del frame',
              ]
            },
          ],
        },
      ],
    },
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    // :::::::::::::::::::::::::::: CUSTOM SIGNAL ::::::::::::::::::::::::::::
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    {
      slug: 'godot-custom-signal',
      title: 'Custom signal',
      keywords: ['Godot', 'game development', 'game engine', 'game engine godot', 'game engine godot engine', 'godot custom signal', 'godot custom signal conceptos'],
      summary: '',
      sections: [
        // :::::::::::::::: QUE SIGNIFICA CUSTOM SIGNAL EN GODOT? ::::::::::::::::
        {
          title: 'Que es una Custom Signal en Godot?',
          content: [
            { 
              type: 'p', 
              text: 'Imagina que un enemigo acaba de morir en tu juego, pero tu puntuacion se mantiene en zero. El enemigo sabe que acaba de morir, pero el sistema de puntuacion nunca se enteró de eso, entonces para solucionar esto debemos darle al enemigo una forma de anunciar lo que pasó.',
            },
            { 
              type: 'p', 
              text: 'En su script podemos declarar una <b>signal (señal)</b> llamada "died" (murio). Piensa en ello como un <b>mensaje</b> que el enemigo puede enviar.',
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_45-1.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Ahora nuestro spawner crea un nuevo enemigo, pero antes de que se integre al juego conectamos su <b>signal "died"</b> a una <b>funcion</b> que añade un punto.',
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_45-2.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Hacemos esto por cada nuevo enemigo, y cuando su vida llega a zero, el enemigo <b>emite la signal (señal)</b>. Esto significa "Envía el mensaje ahora", <b>las funciones conectadas se ejecutan</b> y la puntuacion sube.',
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_45-3.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Luego podemos "encolar" (queue) el enemigo para su eliminación (<b>queue_free()</b>), pero recuerda esto: eliminar al enemigo no fue el mensaje, enviamos el mensaje nosotros mismos.',
            },
            { 
              type: 'p', 
              text: 'Declara la signal (señal), conecta la funcion que "escucha", y emite la signal cuano ocurra',
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_45-4.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Ahora cada enemigo puede "anunciar" su muerte y el juego puede reaccionar a eso.',
            },
            { 
              type: 'alert',
              variant: 'primary',
              title: 'Custom Signal',
              paragraphs: [
                'Declara -> conecta -> emite',
              ]
            },
          ],
        },
      ],
    },
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    // :::::::::::::::::::::::::::: HUD | CanvasLayer ::::::::::::::::::::::::::::
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    {
      slug: 'godot-hud-canvaslayer',
      title: 'HUD | CanvasLayer',
      keywords: ['Godot', 'game development', 'game engine', 'game engine godot', 'game engine godot engine', 'godot hud', 'godot hud conceptos', 'godot canvaslayer', 'godot canvaslayer conceptos'],
      summary: '',
      sections: [
        // :::::::::::::::: QUE ES UN HUD EN GODOT? ::::::::::::::::
        {
          title: 'Que es un HUD en Godot?',
          content: [
            { 
              type: 'p', 
              text: 'El jugador recoge una moneda y la puntuación sube, entonces colocas un nodo <b>Label</b> y muestras la puntuación en el. Funciona, pero luego el jugador camina hacia su derecha y la camara lo sigue, pero la puntuación <b>sale de la pantalla</b>, porque pasa esto?.',
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_46-1.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Esto pasa porque ese <b>Label</b> vive en el <b>mundo del juego</b> y la camara se mueve atraves del juego. Todo en el mundo se mueve en pantalla, incluyendo nuestro texto, pero la puntuacion deberia <b>quedarse en un mismo lugar sin importar donde este la camara</b>, y para eso es que es un <b>CanvasLayer</b>.',
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_46-2.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Si nos fijamos en el nombre, <b>"Canvas"</b> (superficie donde godot dibuja el juego) + <b>"Layer"</b> (capa separada por sobre la superficie). Entonces un <b>CanvasLayer dibuja sus hijos en su propia capa</b> y <b>la cámara no mueve esa capa</b>.',
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_46-3.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Entonces, dentro de <b>CanvasLayer</b> colocamos nuestros nodos de UI, como <b>"Label"</b> para la puntuación y <b>"ProgressBar"</b> para la barra de vida.',
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_46-4.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Ahora si mueves la camara de nuevo, el mapa se mueve con ella, pero la puntuación y la barra de vida se mantienen justo donde estaban.',
            },
            { 
              type: 'p', 
              text: 'Los juegos llaman a esto <b>"HUD" (Heads Up Display)</b>, información que puedes leer sin quitar tus ojos de la acción del juego.',
            },
            { 
              type: 'p', 
              text: 'Ahora nota quien hace cada cosa. El <b>juego</b> mantiene la puntuación y el <b>HUD</b> solo la muestra. Cuando la puntuación cambia, actualizamos el texto del <b>Label</b>, y cuando la vida cambia actualizamos el valor de la barra. ',
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_46-5.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'alert',
              variant: 'primary',
              title: 'HUD | CanvasLayer',
              paragraphs: [
                '<b>CanvasLayer</b> = capa que la cámara no mueve',
                '<b>HUD</b> = Se mantiene en pantalla',
              ]
            },
          ],
        },
      ],
    },
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    // :::::::::::::::::::::::::::: SONIDO | AUDIOSTREAM ::::::::::::::::::::::::::::
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    {
      slug: 'godot-sonido-audiostream',
      title: 'Sonido | AudioStream',
      keywords: ['Godot', 'game development', 'game engine', 'game engine godot', 'game engine godot engine', 'godot sonido', 'godot sonido conceptos', 'godot audiostream', 'godot audiostream conceptos'],
      summary: '',
      sections: [
        // :::::::::::::::: COMO USAR SONIDOS EN GODOT? ::::::::::::::::
        {
          title: 'Como usar Sonidos en Godot?',
          content: [
            { 
              type: 'p', 
              text: 'Tu espada golpea a un enemigo, ves el hit, pero se siente extrañamente vacío. Ahora reproduscamos un <b>sonido corto de impacto</b> en el momento exacto. Misma imagen, pero ahora el golpe se siente real.',
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_47-1.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Entonces, como reproducimos un <b>sonido</b> en Godot?. Usamos un nodo llamado <b>AudioStreamPlayer</b>.',
            },
            { 
              type: 'p', 
              text: 'El nombre nos dice exactamente lo que hace. <b>"Audio"</b> (es acerca de sonido) + <b>"Stream"</b> (el sonido que se reproduce en un lapso de tiempo) + <b>"Player"</b> (reproductor de sonidos).',
            },
            { 
              type: 'p', 
              text: 'Le damos un <b>archivo de sonido</b> en su propiedad <b>"stream"</b>, y cuando el golpe ocurre, llamamos a su metodo <b>`play()`</b> para reproducirlo.',
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_47-2.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Hay dos versiones que usaras mas mayormente. <b>"AudioStreamPlayer"</b> que <b>suena igual en todas partes</b> y es buena opcion para <b>musica o clics de menú</b>. Y <b>"AudioStreamPlayer2D"</b> que <b>proviene de un "lugar" en tu juego 2D</b>, entonces si el enemigo esta a la izquierda de la pantalla, lo escucharás mas a la izquierda, y mientras mas lejos esté, mas despacio lo escucharás.',
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_47-3.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Hay que tener en cuenta una cosa, si el reproductor de sonido es parte del nodo del enemigo y el enemigo es "eliminado", el sonido se dentendrá inmediatamente, ya que el enemigo fue eliminado junto con ello.',
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_47-4.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Para evitar lo anterior, <b>reproduce el sonido desde algo que permanezca en juego</b>, o <b>remueve el enemigo despues de que el sonido termine</b>.',
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_47-5.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Entonces, un AudioStreamPlayer mantiene un sonido y lo reproduce cuando llamamos a su metodo `play()`, y su version 2D le da a ese sonido un lugar en el mundo 2D.',
            },
            { 
              type: 'alert',
              variant: 'primary',
              title: 'AudioStreamPlayer',
              paragraphs: [
                'Mantiene un sonido y `play()` lo reproduce',
                '<b>2D</b> = En un lugar del mundo 2D',
              ]
            },
          ],
        },
      ],
    },
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    // :::::::::::::::::::::::::::: CAMBIAR ESCENAS ::::::::::::::::::::::::::::
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    {
      slug: 'godot-cambiar-escena',
      title: 'Cambiar Escenas',
      keywords: ['Godot', 'game development', 'game engine', 'game engine godot', 'game engine godot engine', 'godot cambiar escena', 'godot cambiar escena conceptos'],
      summary: '',
      sections: [
        // :::::::::::::::: COMO CAMBIAR DE ESCENA EN GODOT? ::::::::::::::::
        {
          title: 'Como cambiar de escena en Godot?',
          content: [
            { 
              type: 'p', 
              text: 'Imagina que tu jugador pierde toda su vida y la ronda termina (Game Over). Ahora queremos dejar el juego y <b>mostrar una pantalla de "Game Over"</b>.',
            },
            { 
              type: 'p', 
              text: 'Entonces tenemos un problema, como reemplazamos una escena por otra? Para esto Godot nos entrega el metodo <b>`change_scene_to_file()`</b> para hacerlo.',
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_48-1.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'El nombre nos dice exactamente lo que hace. <b>"change scene"</b> (reemplaza la escena actual) + <b>"to file"</b> (usa otra escena guardada como archivo en nuestro proyecto).',
            },
            { 
              type: 'p', 
              text: 'Entonces podemos escribir <b>`get_tree().change_scene_to_file("res://escenas/game_over.tscn")`</b> para cambiar a la escena que queramos usar.',
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_48-2.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Entonces, la escena actual del juego será <b>removida</b> y la nueva escena será la <b>nueva escena actual</b>.',
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_48-3.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Ahora imagina que el jugador presiona <b>"Intentarlo otra vez"</b>, por lo que queremos ir de vuelta al juego, entonces cambiamos la escena nuevamente pero esta vez a "Escena del Juego", y una <b>nueva escena es creada</b>.',
            },
            { 
              type: 'p', 
              text: 'Pero Godot tambien nos da otra función útil llamada <b>`reload_current_scene()`</b>. Y tal como su nombre lo indica, lo que hace es <b>recargar la escena actual</b>.',
            },
            { 
              type: 'p', 
              text: 'Entonces, si estas jugando un nivel y quieres <b>reiniciar ese mismo nivel</b>, `reload_current_scene()` puede recrearlo.',
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_48-4.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Pero nota la diferencia importante, si estamos en la escena de "Game Over" y llamamos a <b>`reload_current_scene()`</b>, Godot recargara la escena de "Game Over" porque esa es la escena actual. Entonces si quieres otra escena, simplemente usa <b>`change_scene_to_file()`</b>.',
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_48-5.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Y una ultima cosa importante, <b>cambiar escenas no reinicia el juego</b>. Algunos datos pueden existir <b>fuera de la escena actual</b> y sobrevivir el cambio de escena.',
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_48-6.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Entonces, al reiniciar el juego debes plantearte dos preguntas importantes: Que escena deberia estar activa ahora? y qué información del juego debería reiniciarse?',
            },
            { 
              type: 'alert',
              variant: 'primary',
              title: 'Cambiar Escenas',
              paragraphs: [
                '<b>change_scene_to_file()</b> = Cambia a una escena específica',
                '<b>reload_current_scene()</b> = Reinicia la escena actual',
              ]
            },
          ],
        },
      ],
    },
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    // :::::::::::::::::::::::::::: AUTOLOAD ::::::::::::::::::::::::::::
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    {
      slug: 'godot-autoload',
      title: 'Autoload',
      keywords: ['Godot', 'game development', 'game engine', 'game engine godot', 'game engine godot engine', 'godot autoload', 'godot autoload conceptos'],
      summary: '',
      sections: [
        // :::::::::::::::: QUE SIGNIFICA AUTOLOAD EN GODOT? ::::::::::::::::
        {
          title: 'Que significa Autoload en Godot?',
          content: [
            { 
              type: 'p', 
              text: 'El nombre <b>"Autoload"</b> es bastante directo, significa <b>"carga automáticamente"</b>.',
            },
            { 
              type: 'p', 
              text: 'Imagina que tienes un <b>"GameManager"</b> que guarda cosas como puntuación, monedas, nivel actual, o incluso la configuración de tu juego.',
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_49-1.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Ahora imagina que cada vez que cambias escenas tienes que crear un nuevo "GameManager", esto sería un problema, ya que tu antigua puntuacion desaparecería, tu configuración se reiniciaria, etc.',
            },
            { 
              type: 'p', 
              text: 'En vez de eso puedes hacer el <b>"GameManager"</b> un <b>"Autoload"</b>. Godot <b>lo carga de forma automática cuando inicia el juego</b> y lo mantiene <b>disponible</b> mientras te mueves entre escenas.',
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_49-2.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Entonces, tu <b>menu</b> puede usarlo, tu <b>nivel</b> puede usarlo y tu <b>UI</b> puede usarlo, y todos estan hablandole al mismo <b>"GameManager"</b>.',
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_49-3.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Es por esto que los "Audotloads" tambien son usados como un <b>Singleton</b>. <b>"Singleton"</b> simplemente significa <b>una instancia compartida</b>.',
            },
            { 
              type: 'p', 
              text: 'No creas un GameManager por cada escena, solo mantienes una instancia y todo el juego puede usarla.',
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_49-4.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'alert',
              variant: 'primary',
              title: 'Autoload',
              paragraphs: [
                '<b>"Autoload"</b> = Carga automáticamente',
                '<b>"Singleton"</b> = Una instancia compartida',
              ]
            },
          ],
        },
      ],
    },
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    // :::::::::::::::::::::::::::: AUTOLOAD ::::::::::::::::::::::::::::
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    {
      slug: 'godot-juego-completo',
      title: 'El Juego Completo',
      keywords: ['Godot', 'game development', 'game engine', 'game engine godot', 'game engine godot engine', 'godot juego completo', 'godot juego completo conceptos'],
      summary: '',
      sections: [
        // :::::::::::::::: EL JUEGO COMPLETO ::::::::::::::::
        {
          title: 'El juego completo en Godot',
          content: [
            { 
              type: 'p', 
              text: 'Presiono "Jugar" ahora y como puedes ver un pequeño juego comienza. Un héroe, algunos enemigos, y una puntuación.',
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_50-1.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Pareciera una única cosa, pero esta hecho de muchas <b>piezas pequeñas</b>, y cada pieza tiene un trabajo específico. Echemos un vistazo a algunas de ellas.',
            },
            { 
              type: 'p', 
              text: 'El suelo es un <b>TileMapLayer</b> pintado con <b>tiles</b> de un <b>TileSet</b>.',
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_50-2.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'El héroe es una <b>escena</b> con un <b>CharacterBody2D</b> como su cuerpo, un <b>CollisionShape2D</b> que le da su forma, y un <b>AnimatedSprite2D</b> le da su animación de caminar.',
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_50-3.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Tambien un <b>Camera2D</b> es hijo del héroe y lo sigue a todos lados en cada <b>frame</b> de <b>_physics_process()</b>, donde <b>Input.get_vector()</b> lee la acción de movimiento del jugador.',
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_50-4.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: '<b>"direction"</b> * <b>"speed"</b> nos da <b>"velocity"</b>, y <b>move_and_slide()</b> mueve al héroe con esa dirección mientras verifica <b>colisiones</b>.',
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_50-5.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Ahora los <b>enemigos</b>. Un <b>Timer</b> cuenta el tiempo y luego su <b>Signal de timeout</b> ejecuta el <b>Spawner</b> del enemigo, el cual toma la <b>PackedScene</b> del enemigo y crea una nueva <b>instancia</b> de este y la añade al <b>árbol de escenas</b>.',
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_50-6.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Cada enemigo es una <b>instancia separada</b>, con su propia vida, y cada una corres su propia <b>State Machine</b>: "idle" hasta que el héroe entre a su <b>Area2D</b>, luego "chase". Un <b>RayCast2D</b> verifica que no haya muros que bloqueen su vision.',
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_50-7.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'El héroe ahora puede blandir su espada, y la <b>HitBox</b> de la espada puede superponerse a la <b>HurtBox</b> del enemigo, y el enemigo toma <b>daño</b>.',
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_50-8.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'Cuando la vida del enemigo llega a cero, el enemigo emite su "died" <b>Signal</b> y luego llama a <b>queue_free()</b>. El juego escucha la signal, reproduce el <b>sonido</b> desde un nodo que permanece en la escena, y añade un punto en el <b>GameManager</b>, un <b>Autoload</b> que todos pueden usar.',
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_50-9.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'p', 
              text: 'El HUD en su propio <b>CanvasLayer</b> muestra la nueva puntuación, y cuando el héroe muere cambiamos la escena a la de "Game Over". Luego podemos presionar "Intentar otra vez" y la escena se carga nuevamente.',
            },
            {
              type: 'image',
              compact: true,
              src: '/imagenes/godot/godot_conceptos_basicos_50-10.png',
              alt: 'Conceptos basicos de Godot',
            },
            { 
              type: 'alert',
              variant: 'primary',
              title: 'Un juego completo',
              paragraphs: [
                'Un juego = muchas piezas pequeñas',
              ]
            },
          ],
        },
      ],
    },
  ],
}
