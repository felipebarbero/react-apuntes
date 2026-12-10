import { code } from '../code.ts';

// Categoría Nodejs. El formato de cada apunte está descrito en src/data/catalog.js.

export const nodejs = {
  id: 'nodejs',
  title: 'Nodejs',
  icon: '/imagenes/categorias-iconos/nodejs-svgrepo-com.svg',
  description: 'Runtime para ejecutar JavaScript fuera del navegador.',
  version: '24.13',
  items: [
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    // :::::::::::::::::::::::::::: INTRODUCCION ::::::::::::::::::::::::::::
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    {
      slug: 'nodejs-introduccion',
      title: 'Introducción',
      keywords: ['Nodejs', 'nodejs', 'introduccion', 'introduccion nodejs', 'introduccion nodejs nodejs'],
      summary: '',
      sections: [
        // :::::::::::::::: QUE ES NODEJS? ::::::::::::::::
        {
          title: 'Que es Nodejs?',
          content: [
            {
              type: 'image', 
              //compact: true,
              src: '/imagenes/nodejs/nodejs_logo.png',
              alt: 'Logo de Nodejs',
              center: true
            },
            { 
              type: 'p', 
              text: '<b>Node.js</b> es un entorno de ejecución de <b>Javascript</b> que permite ejecutar código Javascript en el lado del <b>servidor</b>. Utiliza el motor <b>V8</b> de <b>Google Chrome</b> para ejecutar código <b>Javascript</b> de forma rápida y eficiente fuera del navegador web.' 
            },
            { 
              type: 'p', 
              text: '<b>Node.js</b> es especialmente conocido por su capacidad para manejar <b>conexiones de red</b> de manera asíncrona y escalable, lo que lo hace ideal para construir <b>aplicaciones web</b> en tiempo real y <b>servicios de red</b>. Además, cuenta con un amplio ecosistema de <b>bibliotecas y módulos</b> que facilitan el desarrollo de aplicaciones web y de servidor.'
            },
            {
              type: 'alert',
              variant: 'warning',
              title: 'Documentación oficial',
              paragraphs: [
                'La documentación oficial de Node.js la puedes encontrar en el siguiente enlace: <a href="https://nodejs.org/es/docs/" target="_blank">https://nodejs.org/es/docs/</a>'
              ]
            },
            {
              type: 'p',
              text: '<b>Ejemplo:</b> Si quieres crear un servidor HTTP básico en Node.js, puedes usar el siguiente código:'
            },
            { 
              type: 'code', 
              ...code('javascript', [
                `
                const http = require('http');
                const server = http.createServer((req, res) => {
                  res.statusCode = 200;
                  res.setHeader('Content-Type', 'text/plain');
                  res.end('Hello World');
                });
                server.listen(3000, () => {
                  console.log('Server running on port 3000');
                });
                `
              ])
            }
          ],
        },
        // :::::::::::::::: CARACTERISTICAS DE NODEJS? ::::::::::::::::
        {
          title: 'Caracteristicas de Nodejs',
          content: [
            {
              type: 'p',
              text: '<b>Servidor HTTP:</b> Node.js permite crear servidores web de forma sencilla. Con el módulo http, puedes crear un servidor HTTP básico para manejar solicitudes y respuestas web. Esto es especialmente útil para construir aplicaciones web y APIs.'
            },
            {
              type: 'p',
              text: '<b>Desarrollo de aplicaciones en tiempo real:</b> Node.js es muy adecuado para construir aplicaciones en tiempo real, como chats, juegos multijugador, sistemas de notificaciones en tiempo real, etc. gracias a su capacidad para manejar conexiones de red de manera asíncrona.'
            },
            { 
              type: 'p', 
              text: '<b>Entrada/salida asíncrona (I/O):</b> Node.js puede manejar múltiples solicitudes de entrada/salida simultaneamente sin bloquear el hilo principal de ejecución. Esto es fundamental para aplicaciones web que necesitan manejar muchas conexiones concurrentes.' 
            },
            { 
              type: 'p', 
              text: '<b>Manejo de paquetes y dependencias:</b> Node.js cuenta con un gestor de paquetes integrado llamado npm (Node Package Manager). npm es una herramienta poderosa que permite instalar, gestionar y compartir paquetes de código Javascript fácilmente.' 
            },
          ],
        },
      ],
    },
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    // :::::::::::::::::::::::::::: INTRODUCCION ::::::::::::::::::::::::::::
    // ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    {
      slug: 'nodejs-fs',
      title: 'Módulo fs (File System)',
      keywords: ['Nodejs', 'nodejs', 'file system', 'file system nodejs', 'file system nodejs nodejs'],
      summary: '',
      sections: [
        // :::::::::::::::: MÓDULO FS (FILE SYSTEM) ::::::::::::::::
        {
          title: 'Módulo fs (File System)',
          content: [
            { 
              type: 'p', 
              text: 'En <b>Node.js</b>, <b>fs</b> (abreviatura de <b>File System</b>) es el módulo nativo que te permite leer, crear, modificar, renombrar y eliminar archivos y carpetas en el sistema operativo. Como viene integrado en Node.js, no necesitas instalarlo con npm' 
            },
            {
              type: 'alert',
              variant: 'secondary',
              title: 'Qué puedes hacer con fs?',
              paragraphs: [
                '<b>Leer y escribir archivos:</b> `readFile`, `writeFile`, `appendFile`.',
                '<b>Gestionar carpetas:</b> `mkdir`, `readdir`, `rmdir` o `rm`.',
                '<b>Mover, copiar o borrar:</b> `rename`, `cp` / `copyFile`, `unlink`.',
                '<b>Ver información y cambios:</b> `stat` / `lstat` (tamaño, fechas, permisos) y `watch` (observar cambios en un archivo).',
              ]
            },
          
          ],
        },
      ],
    },
  ],
}
