import { code } from '../code.ts';

// Categoría LaTeX. El formato de cada apunte está descrito en src/data/catalog.js.

export const latex = {
  id: 'latex',
  title: 'LaTeX',
  icon: '/imagenes/categorias-iconos/latex.svg',
  description: 'LaTeX es un sistema de composición de textos que permite crear documentos academicos de alta calidad.',
  version: '1.0',
  items: [
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    // :::::::::::::::::::::::::::: INTRODUCCION ::::::::::::::::::::::::::::
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    {
      slug: 'latex-introduccion',
      title: 'Introducción',
      keywords: ['LaTeX', 'latex', 'introduccion', 'introduccion latex', 'introduccion latex latex'],
      summary: '',
      sections: [
        // :::::::::::::::: QUE ES LATEX? ::::::::::::::::
        {
          title: 'Que es TeX?',
          content: [
            { 
              type: 'p', 
              text: '<b>TeX</b> es un <b>sistema de composición de documentos</b> de alta calidad, orientado especialmente a la creación de <b>documentos científicos y técnicos</b> que incluyen <b>fórmulas matemáticas</b>. Fue creado por <b>Donald Knuth</b> en 1978.' 
            },
            { 
              type: 'p', 
              text: 'A diferencia de un procesador de textos como por ejemplo <b>Microsoft Word</b>, <b>TeX</b> no es una aplicación sino un <b>lenguaje de programación</b> de bajo nivel que require compilar el código fuente para obtener el documento final.'
            },
            {
              type: 'p',
              text: 'TeX incorpora un potente <b>lenguaje de marcado</b> para estructurar y formatear el texto de un documento.'
            },
            {
              type: 'alert',
              variant: 'secondary',
              title: 'Ejemplo',
              paragraphs: [
                'Para hacer un texto en <b>"negrita"</b> en <b>Microsoft Word</b> basta con seleccionar el texto y presionar el botón "negrita" para ver el cambio en pantalla',
                'En cambio en <b>TeX</b> habría que escribir en el fichero con el código fuente `{\\bf texto}` y después compilar el código fuente para obtener un documento final con el texto en negrita',
              ]
            },
          ],
        },
        // :::::::::::::::: QUE ES LATEX? ::::::::::::::::
        {
          title: 'Que es LaTeX?',
          content: [
            {
              type: 'image', 
              src: '/imagenes/latex/latex_logo.svg',
              alt: 'Logo de LaTeX',
            },
            {
              type: 'p',
              text: '<b>LaTeX</b> es un conjunto de macros para <b>TeX</b> creado por <b>Leslie Lamport</b> en 1984 para <b>facilitar la composición de documentos científicos y técnicos</b>.'
            },
            {
              type: 'p',
              text: 'Tanto TeX como LaTeX son programas de <b>código abierto</b>, liberados bajo la <b>licencia LPPL</b>.'
            },
            { 
              type: 'p', 
              text: 'Funciona mediante comandos en archivos de texto plano que luego se compilan (por ejemplo, a PDF).' 
            },
            {
              type: 'alert',
              variant: 'warning',
              title: 'Documentación oficial',
              paragraphs: [
                'La documentacion oficial de latex la puedes encontrar en el siguiente enlace: <a href="https://www.latex-project.org/" target="_blank">https://www.latex-project.org/</a>'
              ]
            },
            {
              type: 'alert',
              variant: 'info',
              title: 'Manual de LaTeX',
              paragraphs: [
                'Este Resumen esta basado en el libro <b>"Manual de LaTeX"</b> escrito por <a href="https://aprendeconalf.es/" target="_blank">Alfredo Sánchez Alberca</a>'
              ]
            },
            {
              type: 'alert',
              variant: 'secondary',
              title: 'Usos comunes',
              paragraphs: [
                'Artículos científicos, tesis, libros técnicos, currículums y documentos con fórmulas matemáticas complejas o bibliografía extensa.' 
              ]
            },
          ],
        },
        // :::::::::::::::: COMO FUNCIONA? ::::::::::::::::
        {
          title: 'Como funciona?',
          content: [
            { 
              type: 'p', 
              text: 'A diferencia de procesadores como <b>Word</b> o <b>Google Docs</b> (donde ves el diseño final mientras escribes), en <b>LaTeX</b> separas el contenido del diseño:' 
            },
            { 
              type: 'p', 
              text: '1. Escribes tu texto acompañado de etiquetas o comandos (en un archivo <b>.tex</b>).' 
            },
            { 
              type: 'p', 
              text: '2. <b>Un compilador</b> procesa ese código y genera el documento final, casi siempre en formato PDF.' 
            },
            { 
              type: 'p', 
              text: '<b>Ejemplo básico</b>' 
            },
            {type: 'table', rows: [
              [
                {
                  type: 'code',
                  ...code('tex', [
                    `\\documentclass[]{article}
    
                      %opening
                      \\title{Esto es un título}
                      \\author{Felipe Barber}
    
                      \\begin{document}
    
                      \\maketitle
    
                      \\begin{abstract}
                      Hola mundo!
                      \\end{abstract}
    
                      \\section{Esto es una sección}
    
                      \\end{document}`
                  ])
                }, 
                { src: '/imagenes/latex/latex_06.png', alt: 'Documento LaTeX creado en TeXstudio'}
              ]
            ]},
            {
              type: 'p',
              text: 'Al <b>compilarlo</b>, obtendrás una página perfectamente maquetada con la fórmula matemática tipografiada de forma profesional.'
            },
          ],
        },
        // :::::::::::::::: INSTALACION ::::::::::::::::
        {
          title: 'Instalación',
          content: [
            { 
              type: 'p', 
              text: 'Existen distintas distribuciones de <b>LaTeX</b> y algunas de ellas son <b>multiplataforma</b>, es decir, están disponibles para diferentes sistemas operativos. Las distribuciones más comunes son:' 
            },
            { 
              type: 'ul', 
              items: [
                '<b>TeXLive</b> para Windows, Mac OSX y Linux.', 
                '<b>MiKTeX</b> para Windows, Mac OSX y Linux.',
                '<b>MacTeX</b> para Mac OSX.'
              ] 
            },
            { 
              type: 'p', 
              text: 'En sus respectivas páginas está explicado el procedimiento de instalación de cada una.' 
            },
            { 
              type: 'p', 
              text: 'Junto a la distribución de LaTeX es también habitual instalar algún <b>editor de texto</b> para escribir el código fuente. En realidad puede usarse cualquier editor de texto que ya esté instalado en nuestro sistema operativo, pero los existen entornos de edición especializados que facilitan muchas de las tareas del proceso de composición de documentos con LaTeX.' 
            },
            { 
              type: 'ul', 
              items: [
                '<b>TexMaker</b>. Es un editor de texto libre, multiplataforma, con muchos asistentes disponibles que permite previsualizar en tiempo real el documento final en pdf', 
                '<b>Texstudio</b>. Es otro editor libre y multiplataforma que incorpora aún más asistentes que el anterior.',
                '<b>Vim</b>. Es un editor de texto simple de propósito general que también es libre y multiplataforma. Incorpora paquetes o plugins específicos para facilitar la creación de documentos con LaTeX. Especialmente indicado para trabajar desde la terminal.',
                '<b>Emacs</b>. Es otro editor similar a Vim, muy extendido entre los usuarios que prefieren usar la terminal.',
                '<b>Visual Studio Code</b>. Es un potente entorno de desarrollo multipropósito. Dispone de paquetes para los lenguajes de programación más comunes, entre ellos LaTeX.'
              ] 
            },
            { 
              type: 'p', 
              text: 'Pero también se puede empezar a componer documentos sin necesidad de instalar nada en el ordenador, usando un editor on-line como por ejemplo <a href="https://www.overleaf.com/" target="_blank">Overleaf</a>' 
            },
            {
              type: 'alert',
              variant: 'info',
              paragraphs: [
                'Para este resumen utilizaremos <b>MiKTeX</b> como distribución de LaTeX y <b>Texstudio</b> como editor de texto.'
              ]
            },
          ],
        },
      ],
    },
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    // :::::::::::::::::::::::::::: INSTALACION ::::::::::::::::::::::::::::
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    {
      slug: 'latex-miktex-texstudio',
      title: 'MiKTeX + Texstudio',
      keywords: ['LaTeX', 'latex', 'instalacion', 'instalacion latex', 'instalacion latex latex'],
      summary: '',
      sections: [
        // :::::::::::::::: INSTALACION DE MIKTEX ::::::::::::::::
        {
          title: 'Instalación de MiKTeX',
          content: [
            { 
              type: 'alert', 
              variant: 'info',
              title: 'Que es MiKTeX?',
              paragraphs: [
                '<b>MiKTeX</b> es una distribución gratuita y de código abierto del sistema de composición tipográfica TeX/LaTeX para Windows, macOS y Linux, desarrollada por Christian Schenk. Reúne los compiladores, paquetes y herramientas necesarios para convertir archivos de texto con comandos LaTeX en documentos formateados, como PDF.' 
              ]
            },
            { 
              type: 'p', 
              text: 'Para descargar <b>MiKTeX</b>, puedes hacerlo desde el siguiente enlace: <a href="https://miktex.org/" target="_blank">https://miktex.org/</a>' 
            },
            { 
              type: 'p', 
              text: 'Haz clic en la pestaña superior <b>"Download"</b> y luego selecciona la pestaña del sistema operativo que tengas. (Ej. <b>"Windows"</b>)' 
            },
            { 
              type: 'p', 
              text: 'Luego haz clic en el boton <b>"Download"</b> para descargar el instalador.' 
            },
            {
              type: 'image', 
              src: '/imagenes/latex/latex_01.png',
              alt: 'Instalación de LaTeX',
            },
            { 
              type: 'p', 
              text: 'Una vez que se termine de descargar, <b>seguimos los pasos del instalador</b> y esperamos a que termine la instalación.' 
            },
            {
              type: 'image', 
              src: '/imagenes/latex/latex_02.png',
              alt: 'Instalación de LaTeX',
            },
            { 
              type: 'p', 
              text: 'Una vez que termine, quizas el programa te avise en una nueva ventana que hay <b>actualizaciones disponibles</b>. En ese caso, haz clic en el boton <b>"Update now"</b> para actualizar el programa.' 
            },
            {
              type: 'image', 
              src: '/imagenes/latex/latex_03.png',
              alt: 'Instalación de LaTeX',
            },
            { 
              type: 'p', 
              text: 'Despues de que termine de actualizar ya estará lista esta parte de la instalación.' 
            },
          ],
        },
        // :::::::::::::::: INSTALACION DE TEXSTUDIO ::::::::::::::::
        {
          title: 'Instalación de TeXstudio',
          content: [
            { 
              type: 'alert', 
              variant: 'info',
              title: 'Que es TeXstudio?',
              paragraphs: [
                '<b>TeXstudio</b> es un entorno de escritura integrado para crear documentos <b>LaTeX</b>. Nuestro objetivo es hacer que la escritura de <b>LaTeX</b> sea lo más fácil y cómoda posible. Por lo tanto, <b>TeXstudio</b> tiene numerosas características como resaltado de sintaxis, visor integrado, verificación de referencias y varios asistentes.' 
              ]
            },
            { 
              type: 'p', 
              text: 'Básicamente es una aplicación que te permite escribir documentos <b>LaTeX</b> de forma sencilla y cómoda.' 
            },
            { 
              type: 'p', 
              text: 'Para descargar <b>TeXstudio</b>, puedes hacerlo desde el siguiente enlace: <a href="https://texstudio.org/" target="_blank">https://texstudio.org/</a>' 
            },
            { 
              type: 'p', 
              text: 'Haz clic en el boton <b>"Download now"</b> para descargar el instalador.' 
            },
            {
              type: 'image', 
              src: '/imagenes/latex/latex_04.png',
              alt: 'Instalación de LaTeX',
            },
            { 
              type: 'p', 
              text: 'Una vez que se termine de descargar, <b>seguimos los pasos del instalador</b> y esperamos a que termine la instalación.' 
            },
            {
              type: 'alert', 
              variant: 'warning',
              title: 'Importante',
              paragraphs: [
                'Instala esto sólo <b>despues</b> de haber instalado antes <b>MiKTeX</b>.' 
              ]
            },
            {
              type: 'image', 
              src: '/imagenes/latex/latex_05.png',
              alt: 'Instalación de LaTeX',
            },
            { 
              type: 'p', 
              text: 'Una vez terminada la instalación, ya estará lista para usar.' 
            },
            { 
              type: 'p', 
              text: 'Abre TeXstudio, <b>Archivo > Nuevo</b>, y se creara una nueva ventana para escribir tu documento.' 
            },
          ],
        },
      ]
    },
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    // :::::::::::::::::::::::::::: ESTRUCTURA BASICA ::::::::::::::::::::::::::::
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    {
      slug: 'latex-estructura-basica',
      title: 'Estructura básica',
      keywords: ['LaTeX', 'latex', 'estructura basica', 'estructura basica latex', 'estructura basica latex latex'],
      summary: '',
      sections: [
        // :::::::::::::::: ESTRUCTURA BASICA ::::::::::::::::
        {
          title: 'Estructura básica de un documento',
          content: [
            { 
              type: 'p', 
              text: 'El esqueleto básico del código fuente de un documento en español para compilar con <b>latex</b> o <b>pdflatex</b> es el siguiente:' 
            },
            { 
              type: 'code', 
              ...code('tex', [
                `
                % CLASE
                \\documentclass[a4paper,10pt]{article}

                % PREÁMBULO
                % Paquetes
                \\usepackage[utf8]{inputenc}
                \\usepackage[spanish]{babel}
                \\usepackage[T1]{fontenc}

                % Título, autor y fecha
                \\title{Título}
                \\author{Autor}
                \\date{Fecha}

                % CUERPO
                \\begin{document}

                \\maketitle

                % Resumen
                \\begin{abstract}
                Resumen
                \\end{abstract}

                % Tabla de contenidos
                \\tableofcontents

                Contenido del documento

                \\end{document}
                `
              ])
            },
            {
              type: 'p',
              text: 'Antes de explicar las distintas partes de este esqueleto conviene mencionar varias cosas sobre la sintaxis de algunos elementos básicos:'
            },
            {
              type: 'ul',
              items: [
                '<b>Comandos</b>: Los comandos comienzan siempre por la <b>barra invertida (backslash) \\</b>. En muchas ocasiones van acompañados de argumentos obligatorios que se escriben entre <b>llaves {...}</b> y opcionales que se escriben entre <b>corchetes [...]</b>.',
                '<b>Entornos</b>: Los entornos, a diferencia de los comandos, son bloques de código sobre los que se aplica alguna acción, y están delimitados siempre por un comando de apertura <b>\\begin{entorno}</b> y otro de cierre <b>\\end{entorno}</b>.',
                '<b>Comentarios</b>: Al igual que en otros lenguajes del programación se pueden hacer comentarios en el código fuente que no serán interpretados por el compilador. Para ello se utiliza el <b>símbolo de porcentaje %</b> al comienzo del comentario.',
              ]
            },
            {
              type: 'p',
              text: 'Existe una serie de <b>símbolos</b> que están reservados para funciones especiales.'
            },
            {
              type: 'table',
              rows: [
                ['1', '<b>\\</b>', 'Indica el inicio de un comando.'],
                ['2', '<b>$</b>', 'Declara el entorno matemático.'],
                ['3', '<b>{ }</b>', 'Inicia y finaliza un grupo.'],
                ['4', '<b>#</b>', 'Indica el número de un argumento en la definición de comandos.'],
                ['5', '<b>%</b>', 'Indica el inicio de un comentario.'],
                ['6', '<b>&</b>', 'Separa elementos en una tabla o fórmula.'],
                ['7', '<b>^</b>', 'Escribe un superíndice.'],
                ['8', '<b>_</b>', 'Escribe un subíndice.'],
                ['9', '<b>~</b>', 'Indica por dónde se puede partir una palabra al final de una línea.'],
                ['10', '<b>\\\\</b>', 'Indica un salto de línea.'],
              ]
            },
            {
              type: 'p',
              text: 'Para que aparezcan estos caracteres en el documento final es necesario escribirlos en el código fuente precedidos por la barra invertida (<b>\\$</b>, <b>\\{</b>, <b>\\}</b>, <b>\\#</b>, <b>\\%</b>, <b>\\&</b>, <b>\\^</b>, <b>\\_</b>, <b>\\~</b>) excepto la barra invertida que se escribe con el comando <b>\\backslash</b>.'
            },
            {
              type: 'p',
              text: 'A continuación se explican las partes del esqueleto anterior.'
            },
          ],
        },
        // :::::::::::::::: CLASE ::::::::::::::::
        {
          title: 'Clase',
          content: [
            { 
              type: 'p', 
              text: 'La primera línea de un fichero con código LaTeX indica la clase de documento que se va a generar mediante el comando `\\documentclass`.' 
            },
            {
              type: 'p',
              text: 'En el ejemplo aparece un argumento obligatorio que indica el <b>tipo de documento</b> que se desea crear, artículo (<b>article</b>), pero se pueden crear otros tipos de documentos como <b>informes (report)</b>, <b>libros (book)</b> o <b>cartas (letter)</b>.'
            },
            { 
              type: 'p', 
              text: 'también aparecen dos <b>argumentos opcionales</b>, <b>a4paper</b> que indica el tamaño de la hoja en el documento final (a4), y <b>10pt</b> que indica el tamaño base de la fuente utilizada en el documento (existe también <b>11pt</b> y <b>12pt</b>).' 
            },
            { 
              type: 'code', 
              ...code('tex', [
                `
                % CLASE
                \\documentclass[a4paper,10pt]{article}
                %\\documentclass[letterpaper,11pt]{article}
                %\\documentclass[12pt]{book}
                %\\documentclass[11pt]{letter}
                %\\documentclass[10pt]{report}
                `
              ])
            },
          ],
        },
        // :::::::::::::::: PREAMBULO ::::::::::::::::
        {
          title: 'Preámbulo',
          content: [
            { 
              type: 'p', 
              text: 'El <b>preámbulo</b> es la parte que va <b>después de la clase</b> y <b>antes del comienzo del cuerpo</b> del documento.' 
            },
            {
              type: 'p',
              text: 'En parte suele utilizarse para la <b>carga de los paquetes de macros</b> que se van a utilizar en el documento y la <b>configuración del documento</b>.'
            },
            { 
              type: 'p', 
              text: 'En el ejemplo el preámbulo comienza con la carga de tres paquetes mediante el comando `\\usepackage`' 
            },
            {
              type: 'ul',
              items: [
                'El paquete <b>inputenc</b> que permite definir la codificación de los caracteres del código fuente (conviene utilizar la codificación utf8 sobre todo si se van a utilizar caracteres no ASCII)',
                'El paquete <b>babel</b> que permite definir el idioma del documento (spanish)',
                'El paquete <b>fontenc</b> que especifique las codificaciones de las fuentes (T1).',
              ]
            },
            { 
              type: 'code', 
              ...code('tex', [
                `
                % PREÁMBULO
                % Paquetes
                \\usepackage[utf8]{inputenc}
                \\usepackage[spanish]{babel}
                \\usepackage[T1]{fontenc}
                `
              ])
            },
            {
              type: 'p',
              text: 'A continuación, se suelen configurar algunos aspectos del documento como podrían ser los <b>márgenes</b>, <b>encabezados y pies</b>, <b>título</b>, <b>autor y fecha</b>, y otras muchas posibilidades.'
            },
            { 
              type: 'code', 
              ...code('tex', [
                `
                % Ajusto los márgenes
                \\addtolength{\\oddsidemargin}{-0.5in}
                \\addtolength{\\evensidemargin}{-0.5in}
                \\addtolength{\\textwidth}{1in}
                \\addtolength{\\topmargin}{-.5in}
                \\addtolength{\\textheight}{1.0in}

                % Título, autor y fecha
                \\title{Título}
                \\author{Autor}
                \\date{Fecha}
                `
              ])
            },
            {
              type: 'p',
              text: 'En el preámbulo también se pueden definir <b>nuevos comandos LaTeX</b> o <b>redefinir los ya existentes</b>.'
            },
          ],
        },
        // :::::::::::::::: CUERPO ::::::::::::::::
        {
          title: 'Cuerpo',
          content: [
            { 
              type: 'p', 
              text: 'Contiene el texto del cuerpo del documento y tiene que ir dentro del entorno <b>document</b>.' 
            },
            {
              type: 'p',
              text: 'Suele empezar con el comando `\\maketitle` si se desea empezar el documento con el <b>título, autor y fecha</b> que se hayan definido previamente en el preámbulo, y le sigue el comando `\\tableofcontents` que introduce la <b>tabla de contenidos</b> en el documento.'
            },
            { 
              type: 'p', 
              text: 'Finalmente iría el texto en sí con el <b>contenido del documento</b>.' 
            },
            { 
              type: 'code', 
              ...code('tex', [
                `
                % CUERPO
                \\begin{document}

                \\maketitle

                % Tabla de contenidos
                \\tableofcontents

                Contenido del documento

                \\end{document}
                `
              ])
            },
            {
              type: 'p',
              text: 'A continuación, se suelen configurar algunos aspectos del documento como podrían ser los <b>márgenes</b>, <b>encabezados y pies</b>, <b>título</b>, <b>autor y fecha</b>, y otras muchas posibilidades.'
            },
            { 
              type: 'code', 
              ...code('tex', [
                `
                % Ajusto los márgenes
                \\addtolength{\\oddsidemargin}{-0.5in}
                \\addtolength{\\evensidemargin}{-0.5in}
                \\addtolength{\\textwidth}{1in}
                \\addtolength{\\topmargin}{-.5in}
                \\addtolength{\\textheight}{1.0in}

                % Título, autor y fecha
                \\title{Título}
                \\author{Autor}
                \\date{Fecha}
                `
              ])
            },
            {
              type: 'p',
              text: 'En el preámbulo también se pueden definir <b>nuevos comandos LaTeX</b> o <b>redefinir los ya existentes</b>.'
            },
          ],
        },
      ],
    },
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    // :::::::::::::::::::::::::::: SECCIONES Y PARRAFOS ::::::::::::::::::::::::::::
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    {
      slug: 'latex-secciones-parrafos',
      title: 'Secciones y párrafos',
      keywords: ['LaTeX', 'latex', 'secciones', 'parrafos', 'secciones y parrafos', 'secciones y parrafos latex', 'secciones y parrafos latex latex'],
      summary: '',
      sections: [
        // :::::::::::::::: SECCIONES Y PARRAFOS ::::::::::::::::
        {
          title: 'Secciones y subsecciones',
          content: [
            { 
              type: 'p', 
              text: 'Normalmente un documento extenso se dividirá en <b>secciones y subsecciones</b> (o incluso <b>capítulos</b> si se trata de un libro). Para definir las secciones de un documento se utilizan los siguientes comandos:' 
            },
            {
              type: 'ul',
              items: [
                '`\\chapter{Título del capítulo}`. Crea un nuevo capítulo con el título indicado y lo numera. Solo puede usarse cuando la clase del documento es <b>book</b>.',
                '`\\section{Título de la sección}`. Crea una nueva sección con el título indicado y la numera.',
                '`\\subsection{Título de la subsección}`. Crea una nueva subsección con el título indicado y la numera.',
                '`\\subsubsection{Título de la subsubsección}`. Crea una nueva subsubsección con el título indicado y la numera.',
              ]
            },
            {
              type: 'p',
              text: 'Las secciones definidas con estos comandos aparecerán en la <b>tabla de contenidos</b> automáticamente.'
            },
            {
              type: 'p',
              text: 'Existen versiones alternativas de estos comandos añadiendo un <b>asterisco</b> (`\\chapter*`, `\\section*`, `\\subsection*`, `\\subsubsection*`) que crean encabezados de sección <b>sin numerar</b> y que tampoco aparecerán en la <b>tabla de contenidos</b>.'
            },
            {
              type: 'table',
              rows: [
                [{ 
                  type: 'code', 
                  ...code('tex', [
                    `
                    \\documentclass[a4paper, 10pt]{article}
                    ...
                    % CUERPO
                    \\begin{document}
                    \\tableofcontents
                    \\section{Sección primera}
                    Texto de la sección.
                    \\subsection{Subsección primera}
                    Texto de la subsección.
                    % Encabezado de subsección sin numerar
                    \\subsection*{Subsección segunda}
                    Texto de la subsección.
                    \\subsection{Subsección tercera}
                    Texto de la subsección.
                    \\section{Sección segunda}
                    Texto de la sección.
                    \\end{document}
                    `
                  ])
                }, {
                  type: 'image',
                  src: '/imagenes/latex/latex_seccion_01.png',
                  alt: 'Secciones y subsecciones',
                }],
              ]
            },
          ],
        },
        // :::::::::::::::: CLASE ::::::::::::::::
        {
          title: 'Párrafos y salto de línea',
          content: [
            { 
              type: 'p', 
              text: 'Para crear un párrafo nuevo basta dejar una o más líneas en blanco.' 
            },
            {
              type: 'p',
              text: 'Si se quiere hacer un cambio de línea dentro de un mismo párrafo, se utiliza el comando `\\newline` o `\\\\`.'
            },
            { 
              type: 'code', 
              ...code('tex', [
                `
                % CUERPO
                \\begin{document}
                Este es el primer párrafo del documento, con un \\\\
                cambio de linea.

                Este es el segundo párrafo del documento. Obsérvese que cada vez que se
                comienza un párrafo la primera línea de desplaza un poco hacia la derecha.
                Esto se conoce como \emph{sangría}.
                \\end{document}
                `
              ])
            },
            {
              type: 'image',
              src: '/imagenes/latex/latex_parrafos_01.png',
              alt: 'Párrafos y salto de línea',
            },
          ],
        },
        // :::::::::::::::: JUSTIFICAR ::::::::::::::::
        {
          title: 'Justificar',
          content: [
            { 
              type: 'p', 
              text: 'Los párrafos se justifican por defecto a la <b>izquierda y a la derecha</b>.' 
            },
            {
              type: 'p',
              text: 'LaTeX utiliza un algoritmo que permite <b>partir las palabras al final de una línea</b> para obtener párrafos con una buena estética (sin grandes espacios en blanco entre palabras).'
            },
            { 
              type: 'p', 
              text: 'Pero también se pueden <b>justificar solo a la izquierda</b>, <b>solo a la derecha</b> o <b>centrados entre los márgenes</b>. Para ello se utilizan los siguientes entornos:' 
            },
            {
              type: 'ul',
              items: [
                '`\\flushleft`: Justifica el texto a la izquierda.',
                '`\\flushright`: Justifica el texto a la derecha.',
                '`\\center`: Justifica el texto centrado entre los márgenes.',
              ]
            },
            { 
              type: 'code', 
              ...code('tex', [
                `
                % CUERPO
                \\begin{document}
                Este es el primer párrafo del documento, y aparece justificado a ambos lados
                (márgenes izquierdo y derecho) por defecto. Para que las líneas tengan la
                misma longitud, se utiliza un algoritmo que permite partir las palabras al final de una línea.

                \\begin{flushleft}
                Este es el segundo párrafo del documento y aparece justificado a la
                izquierda, es decir alineado con el margen izquierdo del documento.
                Obsérvese que no todas las líneas acaban a la misma altura.
                \\end{flushleft}

                \\begin{flushright}
                Este es el tercer párrafo del documento y aparece justificado a la derecha,
                es decir alineado con el margen derecho del documento. Obsérvese que no
                todas las líneas empiezan a la misma altura.
                \\end{flushright}

                \\begin{center}
                Este es el último párrafo del documento y aparece justificado en el centro
                entre los márgenes del documento. Obsérvese que ahora las líneas no
                empiezan ni terminan a la misma altura.
                \\end{center}
                \\end{document}
                `
              ])
            },
            {
              type: 'image',
              src: '/imagenes/latex/latex_justificar_01.png',
              alt: 'Justificar',
            },
          ],
        },
      ],
    },
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    // :::::::::::::::::::::::::::: FORMATEO BASICO ::::::::::::::::::::::::::::
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    {
      slug: 'latex-formateo-basico',
      title: 'Formateo Básico',
      keywords: ['LaTeX', 'latex', 'formateo', 'formateo basico', 'formateo basico latex', 'formateo basico latex latex'],
      summary: '',
      sections: [
        // :::::::::::::::: SECCIONES Y PARRAFOS ::::::::::::::::
        {
          title: 'Negritas, cursivas y subrayado',
          content: [
            { 
              type: 'p', 
              text: 'Para resaltar un texto habitualmente se utiliza <b>negritas</b>, <b>cursivas</b> o <b>subrayado</b>. Estos formatos se aplican con los siguientes comandos:' 
            },
            {
              type: 'ul',
              items: [
                '`\\textbf{...}`: Pone el texto en <b>negrita</b>.',
                '`\\textit{...}`: Pone el texto en <b>cursiva</b> o itálica.',
                '`\\emph{...}`: Enfatiza el texto cambiando de estilo (si estamos en un entorno de <b>cursiva</b> pasa a <b>normal</b> y si estamos en un entorno de texto normal pasa a <b>cursiva</b>).',
                '`\\underline{...}`: <b>Subraya</b> el texto.',
              ]
            },
            {
              type: 'table',
              rows: [
                [{ 
                  type: 'code', 
                  ...code('tex', [
                    `
                    % CUERPO
                    \\begin{document}
                    Este texto está en \\textbf{negrita}, este en \\textit{cursiva} y este
                    \\underline{subrayado}.

                    \\textit{Este texto está \\emph{enfatizado}}.
                    \\end{document}
                    `
                  ])
                }, {
                  type: 'image',
                  src: '/imagenes/latex/latex_negrita_01.png',
                  alt: 'Secciones y subsecciones',
                }],
              ]
            },
          ],
        },
        // :::::::::::::::: FAMILIAS DE TIPOS DE LETRA ::::::::::::::::
        {
          title: 'Familias de tipos de letra',
          content: [
            { 
              type: 'p', 
              text: 'Existen tres tipos de letra que se activan con los siguientes comandos:' 
            },
            {
              type: 'ul',
              items: [
                '`\\textrm{...}`: Texto normal (<b>con serif</b>). Es el tipo por defecto.',
                '`\\textsf{...}`: Texto sin adornos (<b>sin serif</b>)',
                '`\\texttt{...}`: Texto de máquina de escribir o <b>monoespaciado</b> (caracteres con la misma anchura).',
              ]
            },
            {
              type: 'table',
              rows: [
                [{ 
                  type: 'code', 
                  ...code('tex', [
                    `
                    % CUERPO
                    \\begin{document}
                    Este texto es normal, \\textsf{este es sin adornos}, \\texttt{y este de máquina de escribir}.
                    \\end{document}
                    `
                  ])
                }, {
                  type: 'image',
                  src: '/imagenes/latex/latex_negrita_02.png',
                  alt: 'Familias de tipos de letra',
                }],
              ]
            },
            { 
              type: 'p', 
              text: 'En el preámbulo del documento se puede seleccionar la fuente a utilizar para cada uno de ellos, especialmente con el paquete <b>fontspec</b> para compilar con <b>xelatex</b>. Para ello se utilizan los siguientes comandos:' 
            },
            {
              type: 'ul',
              items: [
                '`\\setromanfont{Fuente normal}`: Establece la fuente para el tipo de <b>letra normal</b>.',
                '`\\setsansfont{Fuente sin adorno}`: Establece la fuente para el tipo de <b>letra sin adorno</b>.',
                '`\\setmonofont{Fuente monoespaciada}`: Establece la fuente para el tipo de <b>letra monoespaciada</b>.',
              ]
            },
            { 
              type: 'alert',
              variant: 'warning',
              text: 'Las fuentes utilizadas en un documento deben estar previamente instaladas en el <b>sistema operativo</b> donde se <b>compile</b> el documento.' 
            },
            { 
              type: 'code', 
              ...code('tex', [
                `
                % PREÁMBULO
                \\usepackage{fontspec}
                \\setromanfont{Times New Roman}
                \\setsansfont{Arial}
                \\setmonofont{Courier New}

                % CUERPO
                \\begin{document}
                Este texto es normal, \\textsf{este es sin adornos},
                \\texttt{y este de máquina de escribir}.
                \\end{document}
                `
              ])
            },
            {
              type: 'image',
              src: '/imagenes/latex/latex_negrita_03.png',
              alt: 'Familias de tipos de letra',
            }
          ],
        },
        // :::::::::::::::: PERFILES DE LETRA ::::::::::::::::
        {
          title: 'Perfiles de letra',
          content: [
            { 
              type: 'p', 
              text: 'Para cada tipo de letra existen también varios perfiles que se activan con los siguientes comandos:' 
            },
            {
              type: 'ul',
              items: [
                '`\\textup{...}`: Activa el perfil <b>recto</b>. Es el perfil por defecto.',
                '`\\textit{...}`: Activa el perfil <b>de letra itálica</b>.',
                '`\\textsl{...}`: Activa el perfil <b>inclinado</b>.',
                '`\\textsc{...}`: Activa el perfil <b>de letra versalita</b> (mayúsculas pequeñas).',
              ]
            },
            { 
              type: 'code', 
              ...code('tex', [
                `
                % CUERPO
                \\begin{document}
                Texto normal con perfil recto, \\textit{itálica}, \\textsl{inclinado} y
                \\textsc{versalita}.

                \\textsf{Texto sin adorno con perfil recto, \\textit{itálica},
                \\textsl{inclinado} y \\textsc{versalita}.}

                \\texttt{Texto monoespaciado con perfil recto, \\textit{itálica},
                \\textsl{inclinado} y \\textsc{versalita}.}
                \\end{document}
                `
              ])
            },
            {
              type: 'image',
              src: '/imagenes/latex/latex_negrita_04.png',
              alt: 'Perfiles de letra',
            }
          ],
        },
        // :::::::::::::::: TAMAÑOS DE LETRA ::::::::::::::::
        {
          title: 'Tamaños de letra',
          content: [
            { 
              type: 'p', 
              text: 'A diferencia de otros procesadores donde el tamaño de la fuente se indica en puntos o pixels, en LaTeX existen <b>10 tamaños predefinidos</b> que se activan con los siguientes comandos, de menor a mayor tamaño:' 
            },
            {
              type: 'ul',
              items: [
                '`\\tiny`',
                '`\\scriptsize`',
                '`\\footnotesize`',
                '`\\small`',
                '`\\normalsize`',
                '`\\large`',
                '`\\Large`',
                '`\\LARGE`',
                '`\\huge`',
                '`\\Huge`',
              ]
            },
            {
              type: 'p',
              text: 'Existen paquetes que permiten definir tamaños más pequeños o mayores pero no suelen ser necesarios en un documento normal.'
            },
            { 
              type: 'code', 
              ...code('tex', [
                `
                % CUERPO
                \\begin{document}
                \\tiny{tiny}
                \\scriptsize{scripsize}
                \\footnotesize{footnotesize}
                \\small{small}
                \\normalsize{normalsize}
                \\large{large}
                \\Large{Large}
                \\LARGE{LARGE}
                \\huge{huge}
                \\Huge{Huge}
                \\end{document}
                `
              ])
            },
            {
              type: 'image',
              src: '/imagenes/latex/latex_negrita_05.png',
              alt: 'Perfiles de letra',
            }
          ],
        },
      ],
    },
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    // :::::::::::::::::::::::::::: LISTAS ::::::::::::::::::::::::::::
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    {
      slug: 'latex-listas',
      title: 'Listas',
      keywords: ['LaTeX', 'latex', 'listas', 'listas latex', 'listas latex latex'],
      summary: '',
      sections: [
        // :::::::::::::::: LISTAS ::::::::::::::::
        {
          title: 'Listas',
          content: [
            { 
              type: 'p', 
              text: 'Existen tres tipos de <b>listas</b>, <b>no ordenadas</b>, <b>ordenadas</b> y <b>descriptivas</b> (en lugar de marcas o números los items de la lista están encabezados por texto), que se crean con los siguientes entornos:' 
            },
            {
              type: 'ul',
              items: [
                '`itemize`: Crea un lista sin numerar.',
                '`enumerate`: Crea una lista enumerada.',
                '`description`: Crea una lista de tipo descripción.',
              ]
            },
            {
              type: 'p',
              text: 'Dentro de estos entornos, cada elemento de la lista debe empezar en una línea nueva con el comando `\\item`. En el caso de las listas descriptivas, hay que proporcionar el texto del item de la lista como un argumento obligatorio.'
            },
            {
              type: 'p',
              text: 'Ejemplo de <b>lista no ordenada</b>:'
            },
            {
              type: 'table',
              rows: [
                [{ 
                  type: 'code', 
                  ...code('tex', [
                    `
                    % CUERPO
                    \\begin{document}
                    Ejemplo de lista no ordenada:
                    \\begin{itemize}
                    \\item Este es un item.
                    \\item Este es otro item.
                    \\item Y otro item más.
                    \\end{itemize}
                    \\end{document}
                    `
                  ])
                }, {
                  type: 'image',
                  src: '/imagenes/latex/latex_listas_01.png',
                  alt: 'Listas',
                }],
              ]
            },
            {
              type: 'p',
              text: 'Ejemplo de <b>lista ordenada</b>:'
            },
            {
              type: 'table',
              rows: [
                [{ 
                  type: 'code', 
                  ...code('tex', [
                    `
                    % CUERPO
                    \\begin{document}
                    Ejemplo de lista ordenada:
                    \\begin{enumerate}
                    \\item Primer item.
                    \\item Segundo item.
                    \\item Tercer item.
                    \\end{enumerate}
                    \\end{document}
                    `
                  ])
                }, {
                  type: 'image',
                  src: '/imagenes/latex/latex_listas_02.png',
                  alt: 'Listas',
                }],
              ]
            },
            {
              type: 'p',
              text: 'Ejemplo de <b>lista descriptiva</b>:'
            },
            {
              type: 'table',
              rows: [
                [{ 
                  type: 'code', 
                  ...code('tex', [
                    `
                    % CUERPO
                    \\begin{document}
                    Ejemplo de lista descriptiva:
                    \\begin{description}
                    \\item{\textbf{latex}} Genera documentos en formato dvi.
                    \\item{\textbf{pdflatex}} Genera documentos en formato pdf.
                    \\item{\textbf{xelatex}} Genera documentos en formato pdf que admiten
                    \\codificación Unicode.
                    \\end{description}
                    \\end{document}
                    `
                  ])
                }, {
                  type: 'image',
                  src: '/imagenes/latex/latex_listas_03.png',
                  alt: 'Listas',
                }],
              ]
            },
            {
              type: 'p',
              text: 'Se pueden crear sublistas anidando unos entornos dentro de otros.'
            },
            {
              type: 'table',
              rows: [
                [{ 
                  type: 'code', 
                  ...code('tex', [
                    `
                    % CUERPO
                    \\begin{document}
                    Ejemplo de listas anidadas:
                    \\begin{enumerate}
                    \\item Primer item.
                      \\begin{enumerate}
                      \\item Primer subitem.
                      \\item Segundo subitem.
                      \\end{enumerate}
                    \\item Segundo item.
                      \\begin{itemize}
                      \\item Un item.
                      \\item Otro item.
                      \\end{itemize}
                    \\end{enumerate}
                    \\end{document}
                    `
                  ])
                }, {
                  type: 'image',
                  src: '/imagenes/latex/latex_listas_04.png',
                  alt: 'Listas',
                }],
              ]
            },
            {
              type: 'p',
              text: 'La indentación en el código fuente del ejemplo anterior no es obligatoria pero ayuda a ver mejor la estructura de anidamiento de entornos.'
            },
          ],
        },
      ],
    },
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    // :::::::::::::::::::::::::::: TABLAS ::::::::::::::::::::::::::::
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    {
      slug: 'latex-tablas',
      title: 'Tablas',
      keywords: ['LaTeX', 'latex', 'tablas', 'tablas latex', 'tablas latex latex'],
      summary: '',
      sections: [
        // :::::::::::::::: TABLAS ::::::::::::::::
        {
          title: 'Tablas',
          content: [
            { 
              type: 'p', 
              text: 'Las <b>tablas</b> son uno de los elementos más complejos de LaTeX, ya que, aunque es fácil crear una tabla sencilla, aplicarles un formato más avanzado con justificación de columnas, fusión de columnas o filas, márgenes de columnas, líneas de división, etc. suele ser bastante más difícil, aunque algunos entornos de edición facilitan la tarea.' 
            },
            { 
              type: 'p', 
              text: 'Existen multitud de paquetes para personalizar las tablas pero en esta sección solo veremos lo más básico.' 
            },
            { 
              type: 'p', 
              text: 'Para crear una tabla se utiliza el entorno <b>tabular</b>. Este entorno tiene como argumento obligatorio el <b>número de columnas</b> de la tabla y su <b>justificación</b>, que se indica con una letra: <b>l izquierda</b>, <b>r derecha</b> y <b>c centrada</b>, (por ejemplo <b>lcr</b> indica tres columnas, la primera justificada a la izquierda, la segunda centrada y la tercera justificada a la derecha).' 
            },
            {
              type: 'p',
              text: 'A continuación se introduce el contenido de la tabla, separando las filas con el comando de cambio de línea `\\\\` y dentro de cada línea separando las celdas con el comando `&`.'
            },
            {
              type: 'table',
              rows: [
                [{ 
                  type: 'code', 
                  ...code('tex', [
                    `
                    % CUERPO
                    \\begin{document}
                    % Tabla con tres columnas, justificadas a la izquierda, centrada y derecha.
                    \\begin{tabular}{lcr}
                    Nombre & Ciudad & Edad \\\\
                    María & Valencia & 22 \\\\
                    Juan & Madrid & 50 \\\\
                    Carmen & Barcelona & 35 \\\\
                    \\end{tabular}
                    \\end{document}
                    `
                  ])
                }, {
                  type: 'image',
                  src: '/imagenes/latex/latex_tablas_01.png',
                  alt: 'Tablas',
                }],
              ]
            },
            {
              type: 'p',
              text: 'Para añadir líneas de división entre columnas, se introduce el carácter de barra vertical `|` entre las letras que definen la justificación de las columnas en el argumento obligatorio del entorno <b>tabular</b>.'
            },
            {
              type: 'p',
              text: 'Mientras que para añadir líneas de división entre filas, se utiliza el comando `\\hline` al principio de cada línea. Se insertarán tantas líneas divisorias como veces se introduzca el comando `\\hline`.'
            },
            {
              type: 'table',
              rows: [
                [{ 
                  type: 'code', 
                  ...code('tex', [
                    `
                    % CUERPO
                    \\begin{document}
                    % Tabla con líneas divisorias de filas y columnas.
                    \\begin{tabular}{|l|c|r|}
                    \\hline
                    Nombre & Ciudad & Edad \\\\
                    \\hline
                    \\hline
                    María & Valencia & 22 \\\\
                    \\hline
                    Juan & Madrid & 50 \\\\
                    \\hline
                    Carmen & Barcelona & 35 \\\\
                    \\hline
                    \\end{tabular}
                    \\end{document}
                    `
                  ])
                }, {
                  type: 'image',
                  src: '/imagenes/latex/latex_tablas_02.png',
                  alt: 'Tablas',
                }],
              ]
            },
            {
              type: 'p',
              text: 'El comando `\multicolumn{num}{col}{texto}` permite crear celdas que se extienden a lo largo de varias columnas, donde <b>num</b> es el número de columnas a ocupar, col es el carácter que define la justificación de la celda (<b>l</b>, <b>r</b> o <b>c</b>), y <b>texto</b> es el contenido de la celda.'
            },
            {
              type: 'p',
              text: 'También es posible utilizar el comando `\\cline{n-m}` para dibujar líneas horizontales divisorias que no abarquen toda la fila, sino desde la columna <b>n</b> hasta la <b>m</b>.'
            },
            {
              type: 'table',
              rows: [
                [{ 
                  type: 'code', 
                  ...code('tex', [
                    `
                    % CUERPO
                    \\begin{document}
                    \\begin{tabular}{lrrcrr}
                    \\hline
                    & \\multicolumn{2}{c}{Enero} & & \\multicolumn{2}{c}{Febrero}\\\\
                    \\cline{2-3}\\cline{5-6}
                    Ciudad & Ingresos & Gastos & & Ingresos & Gastos\\\\
                    \\hline
                    Madrid & 2500 & 1750 & & 2600 & 1800\\\\
                    Barcelona & 2250 & 1500 & & 2400 & 1650\\\\
                    \\hline
                    \\end{tabular}
                    \\end{document}
                    `
                  ])
                }, {
                  type: 'image',
                  src: '/imagenes/latex/latex_tablas_03.png',
                  alt: 'Tablas',
                }],
              ]
            },
          ],
        },
      ],
    },
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    // :::::::::::::::::::::::::::: IMÁGENES ::::::::::::::::::::::::::::
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    {
      slug: 'latex-imagenes',
      title: 'Imágenes',
      keywords: ['LaTeX', 'latex', 'imagenes', 'imagenes latex', 'imagenes latex latex'],
      summary: '',
      sections: [
        // :::::::::::::::: IMÁGENES ::::::::::::::::
        {
          title: 'Imágenes',
          content: [
            { 
              type: 'p', 
              text: 'Para incluir una imagen o figura en un documento, además de disponer de la imagen del fichero en un formato gráfico adecuado, es necesario cargar en el preámbulo el paquete <b>graphicx</b>.' 
            },
            { 
              type: 'p', 
              text: 'Este paquete permite gestionar imágenes en los formatos gráficos <b>jpg</b>, <b>png</b>, <b>tiff</b>, <b>eps</b> y <b>pdf</b> (los tres primeros son formatos de mapas de bits y los dos últimos vectoriales).' 
            },
            { 
              type: 'p', 
              text: 'Una vez cargado el paquete, para insertar una imagen en el documento basta con utilizar el comando `\\includegraphics[opciones]{fichero}`.' 
            },
            {
              type: 'p',
              text: 'Este comando tiene como argumento obligatorio es el nombre del fichero con la imagen (incluyendo la ruta en el sistema de ficheros local) y los siguientes argumentos opcionales para modificar el aspecto de la imagen:'
            },
            {
              type: 'ul',
              items: [
                '<b>height</b>: Indica la altura de la imagen. Escala la imagen hasta esa altura.',
                '<b>width</b>: Indica la anchura de la imagen. Escala la imagen hasta esa anchura.',
                '<b>scale</b>: Factor de escalado de la imagen de 0 a 1.',
                '<b>angle</b>: Ángulo de rotación de la imagen. Rota la imagen en el sentido de las agujas del reloj los grados indicados.',
              ]
            },
            { 
              type: 'code', 
              ...code('tex', [
                `
                % PREÁMBULO
                \\usepackage{graphicx}
                % CUERPO
                \\begin{document}
                Ejemplo de imagen en línea
                \\includegraphics{img/logo-aprendeconalf.png},
                escalada
                \\includegraphics[height=1cm]{img/logo-aprendeconalf.png},
                y rotada
                \\includegraphics[angle=90]{img/logo-aprendeconalf.png}
                Ejemplo de imagen centrada:
                \\begin{center}
                \\includegraphics{img/logo-aprendeconalf.png}
                \\end{center}
                \\end{document}
                `
              ])
            },
            {
              type: 'image',
              src: '/imagenes/latex/latex_imagenes_01.png',
              alt: 'Imágenes',
            },
          ],
        },
      ],
    },
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    // :::::::::::::::::::::::::::: FORMULAS MATEMÁTICAS ::::::::::::::::::::::::::::
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    {
      slug: 'latex-formulas-matematicas',
      title: 'Formulas matemáticas',
      keywords: ['LaTeX', 'latex', 'formulas matematicas', 'formulas matematicas latex', 'formulas matematicas latex latex'],
      summary: '',
      sections: [
        // :::::::::::::::: FORMULAS MATEMÁTICAS ::::::::::::::::
        {
          title: 'Formulas matemáticas',
          content: [
            { 
              type: 'p', 
              text: 'La escritura de <b>fórmulas matemáticas</b> es uno de los puntos fuertes de <b>LaTeX</b>, y es por ello que se utiliza tanto para la creación de documentos científicos o técnicos con contenido matemático.' 
            },
            { 
              type: 'p', 
              text: 'Para escribir una fórmula es necesario cambiar al modo matemático. Existen distintas formas de activar el modo matemático:' 
            },
            {
              type: 'ul',
              items: [
                '`$`: Activa el modo matemático en linea, es decir, las fórmulas aparecerán en la misma linea que el texto que las rodea. Para desactivar este modo hay que volver a escribir <b>$</b>.',
                '`$$`: Activa el modo matemático display (desplegado), de manera que las fórmulas aparecen en una línea aparte.',
                'El entorno <b>equation</b> también activa el modo matemático display pero además asigna un número a la ecuación, para poder referenciarla en otras partes del documento.',
              ]
            },
            {
              type: 'table',
              rows: [
                [{ 
                  type: 'code', 
                  ...code('tex', [
                    `
                    % CUERPO
                    \\begin{document}
                    Ejemplo de fórmula en linea $ x+y=0 $.
                    Ejemplo de fórmula desplegada
                    $$
                    x+y=0
                    $$
                    Ejemplo de fórmula con el entorno \\texttt{equation}
                    \\begin{equation}
                    x+y=0
                    \\end{equation}
                    \\end{document}
                    `
                  ])
                }, {
                  type: 'image',
                  src: '/imagenes/latex/latex_formulas_01.png',
                  alt: 'Formulas matemáticas',
                }],
              ]
            },
          ],
        },
        // :::::::::::::::: SÍMBOLOS - LETRAS GRIEGAS ::::::::::::::::
        {
          title: 'Símbolos - Letras griegas',
          content: [
            { 
              type: 'p', 
              text: 'Para escribir letras griegas se utilizan los siguientes comandos:' 
            },
            { 
              type: 'p', 
              text: '<b>Minúsculas</b>' 
            },
            {
              type: 'table',
              rows: [
                ['`\\alpha` 𝛼', '`\\theta` 𝜃', '`\\omicron` 𝑜', '`\\tau` 𝜏'],
                ['`\\beta` 𝛽', '`\\vartheta` 𝜗', '`\\pi` 𝜋', '`\\upsilon` 𝜐'],
                ['`\\gamma` 𝛾', '`\\iota` 𝜄', '`\\varpi` 𝜛', '`\\phi` 𝜙'],
                ['`\\delta` 𝛿', '`\\kappa` 𝜅', '`\\rho` 𝜌', '`\\varphi` 𝜚'],
                ['`\\epsilon` 𝜀', '`\\lambda` 𝜆', '`\\varrho` 𝜚', '`\\chi` 𝜒'],
                ['`\\zeta` 𝜁', '`\\mu` 𝜇', '`\\sigma` 𝜎', '`\\psi` 𝜓'],
                ['`\\eta` 𝜂', '`\\nu` 𝜈', '`\\varsigma` 𝜏', '`\\omega` 𝜔'],
                ['`\\varepsilon` 𝜀', '`\\xi` 𝜉', '', ''],
              ]
            },
            { 
              type: 'p', 
              text: '<b>Mayúsculas</b>' 
            },
            {
              type: 'table',
              rows: [
                ['`\\Gamma` 𝚪', '`\\Theta` 𝚯', '`\\Omega` 𝚺', '`\\Upsilon` 𝚯'],
                ['`\\Delta` 𝚫', '`\\Lambda` 𝚲', '`\\Pi` 𝚷', '`\\Phi` 𝚽'],
                ['`\\Epsilon` 𝚼', '`\\Xi` 𝚿', '`\\Psi` 𝚽', '`\\Chi` 𝚽'],
                ['`\\Zeta` 𝚽', '`\\Mu` 𝚾', '`\\Sigma` 𝚿', '`\\Psi` 𝚽'],
                ['`\\Eta` 𝚽', '`\\Nu` 𝚾', '`\\Tau` 𝚿', '`\\Omega` 𝚺'],
              ]
            },
          ],
        },
        // :::::::::::::::: SÍMBOLOS - LETRAS GRIEGAS ::::::::::::::::
        {
          title: 'Símbolos - Operadores aritméticos',
          content: [
            {
              type: 'table',
              rows: [
                ['`+` +', '`-` −', '`\div` ÷', '`\\times` ×', '`\\cdot` ⋅', '`/` /', '`\\sqrt{...}` √', '`\\pm` ±'],
              ]
            },
          ],
        },
        // :::::::::::::::: SÍMBOLOS - LETRAS GRIEGAS ::::::::::::::::
        {
          title: 'Símbolos - Relaciones',
          content: [
            {
              type: 'table',
              rows: [
                ['`=` =', '`\\neq` ≠', '`<` <', '`\\leq` ≤', '`>` >', '`\\geq` ≥', '`\\approx` ≈', '`\\sim` ∼'],
                ['`\\equiv` ≡', '`\\in` ∈', '`\\not\\in` ∉', '`\\subset` ⊂', '`\\not\\subset` ⊄', '`\\subseteq` ⊆', '`\\supseteq` ⊇', '`\\subsetneq` ⊊'],
              ]
            },
          ],
        },
        // :::::::::::::::: SÍMBOLOS - OPERADORES BINARIOS ::::::::::::::::
        {
          title: 'Símbolos - Operadores binarios',
          content: [
            {
              type: 'table',
              rows: [
                ['`\\cup` ∪', '`\\cap` ∩', '`\\setminus` \∖', '`\\circ` ∘'],
              ]
            },
          ],
        },
        // :::::::::::::::: SÍMBOLOS - LÓGICA ::::::::::::::::
        {
          title: 'Símbolos - Lógica',
          content: [
            {
              type: 'table',
              rows: [
                ['`\\exists` ∃', '`\\forall` ∀', '`\\nexists` ∄', '`\\neg` ¬', '`\\lor` ∨', '`\\land` ∧'],
              ]
            },
          ],
        },
        // :::::::::::::::: SÍMBOLOS - CONJUNTOS ::::::::::::::::
        {
          title: 'Símbolos - Conjuntos',
          content: [
            {
              type: 'table',
              rows: [
                ['`\\emptyset` ∅', '`\\mathbb{N}` ℕ', '`\\mathbb{Z}` ℤ', '`\\mathbb{Q}` ℚ', '`\\mathbb{R}` ℝ', '`\\mathbb{C}` ℂ'],
              ]
            },
          ],
        },
        // :::::::::::::::: SÍMBOLOS - FLECHAS ::::::::::::::::
        {
          title: 'Símbolos - Flechas',
          content: [
            {
              type: 'table',
              rows: [
                ['`\\rightarrow` →', '`\\Rightarrow` ⇒', '`\\longrightarrow` ⟶', '`\\Longrightarrow` ⟹'],
                ['`\\leftarrow` ←', '`\\Leftarrow` ⇐', '`\\longleftarrow` ⟵', '`\\Longleftarrow` ⟸'],
                ['`\\leftrightarrow` ↔', '`\\Leftrightarrow` ⇔', '`\\longleftrightarrow` ⟷', '`\\Longleftrightarrow` ⟺'],
                ['`\\uparrow` ↑', '`\\Uparrow` ⇑', '`\\downarrow` ↓', '`\\Downarrow` ⇓'],
                ['`\\updownarrow` ↕', '`\\Updownarrow` ⇕', '', ''],
              ]
            },
          ],
        },
        // :::::::::::::::: SÍMBOLOS - PUNTOS SUSPENSIVOS ::::::::::::::::
        {
          title: 'Símbolos - Puntos suspensivos',
          content: [
            {
              type: 'table',
              rows: [
                ['`\\ldots` …', '`\\cdots` ⋯', '`\\vdots` ⋮', '`\\ddots` ⋱'],
              ]
            },
          ],
        },
        // :::::::::::::::: SÍMBOLOS - OTROS SÍMBOLOS ::::::::::::::::
        {
          title: 'Símbolos - Otros símbolos',
          content: [
            {
              type: 'table',
              rows: [
                ['`\\infty` ∞', '`\\nabla` ∇', '`\\partial` ∂', '`\\square` □'],
                ['`\\triangle` △', '`\\angle` ∠', '`\\perp` ⊥', '`\\parallel` ∥'],
              ]
            },
          ],
        },
        // :::::::::::::::: SÍMBOLOS - FUNCIONES ::::::::::::::::
        {
          title: 'Símbolos - Funciones',
          content: [
            {
              type: 'table',
              rows: [
                ['`\\sin` sin', '`\\arcsin` arcsin', '`\\csc` csc', '`\\operatorname{arccsc}` arccsc'],
                ['`\\cos` cos', '`\\arccos` arccos', '`\\sec` sec', '`\\operatorname{arcsec}` arcsec'],
                ['`\\tan` tan', '`\\arctan` arctan', '`\\coth` cot', '`\\operatorname{arccoth}` arccot'],
                ['`\\exp` exp', '`\\operatorname{log}` log', '`\\ln` ln', '`\\lg` lg'],
              ]
            },
            {
              type: 'p',
              text: 'Es posible declarar nuevos operadores o funciones cargando el paquete <b>amsmath</b> con el comando `\\DeclareMathOperator{comando}{texto}`. Por ejemplo:'
            },
            {
              type: 'p',
              text: 'Por ejemplo, para obtener las versión de la función seno en español se puede definir `DeclareMathOperator{\sen}{sen}` en el preámbulo y luego utilizar el comando `\\sen` en el cuerpo para obtener la función seno en español.'
            },
            {
              type: 'p',
              text: 'Otro paquete que incorpora aún más símbolos es <b>amssymb</b>.'
            },
          ],
        },
        // :::::::::::::::: SUBÍNDICES Y SUPERÍNDICES ::::::::::::::::
        {
          title: 'Subíndices y superíndices',
          content: [
            { 
              type: 'p', 
              text: 'Para poner subíndices se utiliza el comando <b>_</b> y para superíndices <b>^</b>. Si el subíndice o superíndice afecta a más de un carácter, hay que ponerlos entre llaves.' 
            },
            {
              type: 'table',
              rows: [
                [{ 
                  type: 'code', 
                  ...code('tex', [
                    `
                    % CUERPO
                    \\begin{document}
                    Ejemplo de fórmula con subíndices

                    $$
                    x_i+y_j=0
                    $$

                    Ejemplo de fórmula con superíndices

                    $$
                    x^2+y^2=0
                    $$

                    Ejemplo de fórmula con subíndices y superíndices

                    $$
                    x_i^2+y_j^2=0
                    $$

                    \\end{document}
                    `
                  ])
                }, {
                  type: 'image',
                  src: '/imagenes/latex/latex_formulas_02.png',
                  alt: 'Subíndices y superíndices',
                }],
              ]
            },
            { 
              type: 'p', 
              text: 'Se pueden escribir subíndices de subíndices o superíndices de superíndices anidando los comandos.' 
            },
          ],
        },
        // :::::::::::::::: FRACCIONES ::::::::::::::::
        {
          title: 'Fracciones',
          content: [
            { 
              type: 'p', 
              text: 'Para escribir fracciones simples en línea se puede usar el operador aritmético <b>/</b> (por ejemplo 3/4), pero para fracciones más complejas o fracciones en modo display, conviene utilizar el comando `\\frac{num}{den}`, donde num es el numerador y den el denominador.' 
            },
            { 
              type: 'p', 
              text: 'A su vez, se pueden escribir más fracciones en el numerador o el denominador, anidando este comando.' 
            },
            {
              type: 'table',
              rows: [
                [{ 
                  type: 'code', 
                  ...code('tex', [
                    `
                    % CUERPO
                    \\begin{document}
                    Ejemplo de fracción en línea $\\frac{x+2}{x^2-2x+1}$.

                    Ejemplo de fracción en modo desplegado

                    $$
                    \\frac{\\frac{x}{2}+\\frac{2}{3}}{x^2-2x+1}
                    $$

                    \\end{document}
                    `
                  ])
                }, {
                  type: 'image',
                  src: '/imagenes/latex/latex_formulas_03.png',
                  alt: 'Fracciones',
                }],
              ]
            },
          ],
        },
        // :::::::::::::::: SUMATORIAS, PRODUCTOS, INTEGRALES Y LÍMITES ::::::::::::::::
        {
          title: 'Sumatorias, productos, integrales y límites',
          content: [
            { 
              type: 'p', 
              text: 'Para escribir <b>sumatorias</b> se utiliza el comando `\\sum_{sub}^{sup}`, donde sub es el subíndice que indica el inicio de la suma y sup es el superíndice que indica el final de la suma. Si se quieren omitir los índices de inicio y final de la suma, basta con el comando `\\sum`.' 
            },
            { 
              type: 'p', 
              text: 'De manera análoga, para escribir <b>productos</b> se utiliza el comando `\\prod_{sub}^{sup}`, donde sub es el subíndice que indica el inicio del producto y sup es el superíndice que indica el final del producto. Si se quieren omitir los índices de inicio y final del producto, basta con el comando `\\prod`.' 
            },
            {
              type: 'table',
              rows: [
                [{ 
                  type: 'code', 
                  ...code('tex', [
                    `
                    % CUERPO
                    \\begin{document}
                    Ejemplo de sumatorio
                    $$
                    \\sum_{i=1}^{\infty} x^i
                    $$

                    Ejemplo de productorio
                    $$
                    \\prod_{i=1}^n i
                    $$
                    \\end{document}
                    `
                  ])
                }, {
                  type: 'image',
                  src: '/imagenes/latex/latex_formulas_04.png',
                  alt: 'Sumatorias, productos, integrales y límites',
                }],
              ]
            },
            {
              type: 'p',
              text: 'Del mismo modo, para escribir <b>integrales definidas</b> se utiliza el comando `\\int_{sub}^{sup}`, donde sub es el subíndice que indica el inicio de la integral y sup es el superíndice que indica el final de la integral.' 
            },
            {
              type: 'table',
              rows: [
                [{ 
                  type: 'code', 
                  ...code('tex', [
                    `
                    % CUERPO
                    \\begin{document}
                    Ejemplo de integral definida
                    $$
                    \\int_a^b f(x)\,dx
                    $$

                    Ejemplo de integral indefinida
                    $$
                    \\int f(x)\,dx
                    $$
                    \\end{document}
                    `
                  ])
                }, {
                  type: 'image',
                  src: '/imagenes/latex/latex_formulas_05.png',
                  alt: 'Sumatorias, productos, integrales y límites',
                }],
              ]
            },
            {
              type: 'p',
              text: 'Finalmente, para escribir <b>límites</b> se utiliza el comando `\\lim_{sub}`, donde sub es el subíndice e indica las variables y el valor al que tienden.' 
            },
            {
              type: 'table',
              rows: [
                [{ 
                  type: 'code', 
                  ...code('tex', [
                    `
                    % CUERPO
                    \\begin{document}
                    Ejemplo de límite
                    $$
                    \\lim_{h\\to 0} \\frac{f(a+h)-f(a)}{h}
                    $$
                    \\end{document}
                    `
                  ])
                }, {
                  type: 'image',
                  src: '/imagenes/latex/latex_formulas_06.png',
                  alt: 'Límites',
                }],
              ]
            },
          ],
        },
        // :::::::::::::::: SOMBREROS ::::::::::::::::
        {
          title: 'Sombreros',
          content: [
            { 
              type: 'p', 
              text: 'Es posible poner símbolos encima de otros símbolos, más conocidos como <b>sombreros</b>. Los siguientes comandos sirven para poner distintos tipos de sombreros:' 
            },
            {
              type: 'ul',
              items: [
                '`\\bar{...}`: Linea horizontal para un carácter.',
                '`\\overline{...}`: Línea horizontal para varios caracteres.',
                '`\\hat{...}`: Ángulo para un carácter.',
                '`\\widehat{...}`: Ángulo para varios caracteres.',
                '`\\vec{...}`: Flecha para un carácter.',
                '`\\overrightarrow{...}`: Flecha para varios caracteres.',
              ],
            },
            {
              type: 'table',
              rows: [
                [{ 
                  type: 'code', 
                  ...code('tex', [
                    `
                    % CUERPO
                    \\begin{document}
                    Ejemplos de sombreros: $\\overline{xy}$, $\\hat{a}$, $\\widehat{abc}$, $\\vec{u}$.
                    \\end{document}
                    `
                  ])
                }, {
                  type: 'image',
                  src: '/imagenes/latex/latex_formulas_07.png',
                  alt: 'Sombreros',
                }],
              ]
            },
          ],
        },
      ],
    },
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    // :::::::::::::::::::::::::::: EJEMPLO CV ::::::::::::::::::::::::::::
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    {
      slug: 'latex-ejemplo-cv',
      title: 'Ejemplo CV',
      keywords: ['LaTeX', 'latex', 'ejemplo', 'ejemplo cv', 'ejemplo cv latex'],
      summary: '',
      sections: [
        // :::::::::::::::: EJEMPLO CV ::::::::::::::::
        {
          title: 'Ejemplo CV en LaTeX',
          content: [
            { 
              type: 'p', 
              text: 'A continuación se muestra un ejemplo de CV en LaTeX creado en <b>Texstudio</b>.'
            },
            {
              type: 'code',
              ...code('tex', [
                `
                % CLASE 
                \\documentclass[letterpaper,11pt]{article}

                % PREÁMBULO
                % Paquetes
                \\usepackage{fontawesome5}
                \\usepackage{latexsym}
                \\usepackage[empty]{fullpage}
                \\usepackage{titlesec}
                \\usepackage{marvosym}
                \\usepackage[usenames,dvipsnames]{color}
                \\usepackage{verbatim}
                \\usepackage{enumitem}
                \\usepackage[hidelinks]{hyperref}
                \\usepackage{fancyhdr}
                \\usepackage{tabularx}
                \\input{glyphtounicode}
                \\usepackage[spanish]{babel}

                % Custom font
                %\\usepackage[default]{lato}

                \\pagestyle{fancy}
                \\fancyhf{} % clear all header and footer fields
                \\fancyfoot{}
                \\renewcommand{\\headrulewidth}{0pt}
                \\renewcommand{\\footrulewidth}{0pt}

                % Adjust margins
                \\addtolength{\\oddsidemargin}{-0.5in}
                \\addtolength{\\evensidemargin}{-0.5in}
                \\addtolength{\\textwidth}{1in}
                \\addtolength{\\topmargin}{-.5in}
                \\addtolength{\\textheight}{1.0in}

                \\urlstyle{same}

                \\raggedbottom
                \\raggedright
                \\setlength{\\tabcolsep}{0in}

                % Sections formatting
                \\titleformat{\\section}{
                \\vspace{-4pt}\\scshape\\raggedright\\large
                }{}{0em}{}[\\color{black}\\titlerule\\vspace{-5pt}]

                % Ensure that generate pdf is machine readable/ATS parsable
                \\pdfgentounicode=1

                %-------------------------%

                % Título, autor y fecha
                \\title{Esto es un título}
                \\author{Autor}
                \\date{Fecha}

                % Cuerpo
                \\begin{document}

                % --------------------------------------------
                % ---------- Custom commands -----------------
                % --------------------------------------------
                \\newcommand{\\resumeItem}[1]{
                  \\item\\small{
                    {#1 \\vspace{-2pt}}
                  }
                }

                \\newcommand{\\resumeSubheading}[4]{
                  \\vspace{-2pt}\\item
                    \\begin{tabular*}{0.97\\textwidth}[t]{l@{\\extracolsep{\\fill}}r}
                      \\textbf{#1} & #2 \\
                      \\textit{\\small#3} & \\textit{\\small #4} \\
                  \\end{tabular*}\\vspace{-7pt}
                }

                \\newcommand{\\resumeSubSubheading}[2]{
                  \\item
                  \\begin{tabular*}{0.97\\textwidth}{l@{\\extracolsep{\\fill}}r}
                    \\textit{\\small#1} & \\textit{\\small #2} \\
                  \\end{tabular*}\\vspace{-7pt}
                }

                \\newcommand{\\resumeProjectHeading}[2]{
                  \\item
                  \\begin{tabular*}{0.97\\textwidth}{l@{\\extracolsep{\\fill}}r}
                    \\small#1 & #2 \\
                  \\end{tabular*}\\vspace{-7pt}
                }

                \\newcommand{\\resumeSubItem}[1]{\\resumeItem{#1}\\vspace{-4pt}}

                \\renewcommand\\labelitemii{$\\vcenter{\\hbox{\\tiny$\\bullet$}}$}

                \\newcommand{\\resumeSubHeadingListStart}{\\begin{itemize}[leftmargin=0.15in, label={}]}
                \\newcommand{\\resumeSubHeadingListEnd}{\\end{itemize}}
                \\newcommand{\\resumeItemListStart}{\\begin{itemize}}
                \\newcommand{\\resumeItemListEnd}{\\end{itemize}\\vspace{-5pt}}

                \\definecolor{Black}{RGB}{0, 0, 0}
                \\newcommand{\\seticon}[1]{\\textcolor{Black}{\\csname #1\\endcsname}}

                % --------------------------------------------
                % --------- Fin de los Custom comands --------
                % --------------------------------------------

                %-------------------------------------------%
                %%%%%%  RESUME STARTS HERE  %%%%%

                %----------HEADING----------%
                \\begin{center}
                  \\textbf{\\Huge \\scshape Felipe Barber Villalobos} \\ \\vspace{10pt}
                  
                  \\textbf{ \\scshape Desarrollador Full Stack} \\ \\vspace{10pt}
                  
                  \\seticon{faMapMarker} \\ \\small Santiago, Chile \\quad
                  \\seticon{faPhone} \\ \\small (+56) 991976462 \\quad
                  \\href{mailto:felipe.barber.dev@gmail.com}{\seticon{faEnvelope} \\underline{felipe.barber.dev@gmail.com}} \\quad
                  \\href{https://www.linkedin.com/in/felipe-barber/}{\seticon{faLinkedin} \\underline{linkedin.com/in/felipe-barber}} \\quad
                  %\\href{https://github.com/}{\seticon{faGithub} \\underline{github.com/firstlast}}
                \end{center}

                %----------- PERFIL PROFESIONAL -----------%
                \\section {\\textbf{Perfil Profesional}}
                Desarrollador con amplia experiencia en el diseño y desarrollo web, robots de scraping, integraciones con APIs, servicios Cloud y experiencia de usuario (UX/UI). También he participado en proyectos relacionados a la optimización de procesos internos e integraciones entre distintos sistemas, enfocado siempre en soluciones que se adapten a la problemática real del cliente. 
                
                %----------- EXPERIENCIA -----------%
                \\section{\\textbf{Experiencia}}
                \\resumeSubHeadingListStart

                  \\resumeSubheading
                  {Analista Desarrollador}{Dic. 2020 -- Ago. 2026}
                  {Audibots}{}
                  \\resumeItemListStart
                  \\resumeItem{Diseño, desarrollo y mantenimiento del portal Audibots, plataforma SaaS de auditoría que permite revisar el estado de cumplimiento tributario, laboral, contable y fiscal de las empresas de los clientes, en tiempo real.}
                  \\resumeItem{Desarrollo y mantenimiento de robots de scraping, para obtener información de SII, Previred, TGR, DT y Municipalidades, etc. usando servicios en la nube e inteligencia artifi cial.}
                  \\resumeItem{Creación y consumo de APIs e integraciones con sistemas Kiptor (ASP.Net Core 8)}
                  \\resumeItem{Diseño y Desarrollo del nuevo portal interno para Auditeris (antes JR Consultores).}
                  \\resumeItemListEnd
                  
                  \\resumeSubheading
                  {Analista Desarrollador}{Ago. 2019 -- May. 2020}
                  {Optasalud}{}
                  \\resumeItemListStart
                  \\resumeItem{Desarrollo de integraciones con buses de servicio (Jboss Fuse, WSO2) entre clínicas e isapres, para el envío de cuentas médicas electrónicas.}
                  \\resumeItem{Gestión de proyectos asociados a plataformas para el manejo de cargas de cuentas y pagos en clínicas.}
                  \\resumeItemListEnd
                  
                  \\resumeSubheading
                  {Ingeniero I + D}{Jun 2016 -- Dic. 2018}
                  {Nisum}{}
                  \\resumeItemListStart
                  \\resumeItem{Desarrollo del proyecto SIAM, el cual consistió en generar un modelo (MDD) que permite ingresar los procesos internos de una empresa, y mediante relaciones basadas en metodologías ágiles, y estándares de calidad, es posible conocer la situación actual de la empresa y el plan de mejora.}
                  \\resumeItemListEnd

                \\resumeSubHeadingListEnd
                
                %-----------EDUCATION-----------%
                \\section{\\textbf{Formación Académica}}
                \\resumeSubHeadingListStart

                  \\resumeSubheading
                  {Universidad Andrés Bello}{2009 - 2015}
                  {Ingeniería Civil Informática}{Santiago, Chile} \\

                \\resumeSubHeadingListEnd

                %-----------PROGRAMMING SKILLS-----------%
                \\section{\\textbf{Habilidades Técnicas}}
                \\begin{itemize}[leftmargin=0.15in, label={}]
                  \\small{\\item{
                  
                  \\textbf{Frontend}{: PHP 8 (Laravel 11 + Typescript + Tailwind), PHP 7 (CakePHP3) y C\# (ASP.Core Net)} \\
                  
                  \\textbf{Backend}{: Node.js (Express + Nestjs), RESTful APIs, JWT Authentication, Nodemailer, Axios} \\
                  
                  \\textbf{Bases de datos}{: Mysql, PostgreSQL, MongoDB, SQL Server} \\
                  
                  \\textbf{Servicios Cloud}{: AWS (S3, EC2, Lambda, Api Gatewway, RDS, IAM), GCP (Functions, Compute Engine, Storage), Azure (Key Vault, Storage, Functions)} \\
                  
                  \\textbf{CI/CD}{: Git (Github, Bitbucket), Docker básico, Kubernetes básico} \\
                  
                  \\textbf{Scraping Web}{: Node.js (Puppeteer), Python (Selenium), Rocketbot} \\
                  
                  }}
                \\end{itemize}

                %----------- IDIOMAS -----------%
                \\section{\\textbf{Idiomas}}
                \\begin{itemize}[leftmargin=0.15in, label={}]
                \\small{\\item{

                \\textbf{Español}{: Nativo} \\

                \\textbf{Ingles}{: Avanzado (conversacional intermedio)} \\

                }}
                \\end{itemize}

                %-------------------------------------------%
                \\end{document}
                `
              ])
            },
            { 
              type: 'p', 
              text: '<b>Vista previa del CV generado al compilar el archivo LaTeX:</b>' 
            },
            {
              type: 'image',
              src: '/imagenes/latex/latex_cv_ejemplo.png',
              alt: 'Vista previa del CV generado al compilar el archivo LaTeX'
            },
          ],
        },
      ]
    },
  ],
}
