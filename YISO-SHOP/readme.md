╔═══════════════════════════════════════════════════════════════╗
║                    TIENDA DIGITAL YISO SHOP                   ║
║                  Proyecto HTML/CSS/JavaScript                 ║
╚═══════════════════════════════════════════════════════════════╝

========================================================================
                           INSTRUCCIONES DE USO
========================================================================

📁 ESTRUCTURA DEL PROYECTO:
├── index.html          (Archivo principal HTML)
├── styles.css          (Estilos CSS)
├── js/                 (Carpeta con todos los scripts JavaScript)
│   ├── main.js         (Punto de entrada principal)
│   ├── product.js      (Gestión de productos)
│   ├── cart.js         (Gestión del carrito)
│   ├── comments.js      (Gestión de comentarios)
│   ├── admin.js        (Panel de administración)
│   ├── storage.js      (Persistencia de datos)
│   └── ui.js           (Interfaz de usuario)
└── assets/             (Carpeta para imágenes, opcional)

========================================================================
⚠️ IMPORTANTE: NO ABRIR DIRECTAMENTE EL ARCHIVO HTML
========================================================================

Este proyecto usa módulos ES6 que requieren un servidor HTTP.
Abriendo index.html directamente desde el sistema de archivos causará
errores CORS y las funciones no funcionarán correctamente.

========================================================================
🖥️ MÉTODOS PARA EJECUTAR EL PROYECTO (SERVIDOR LOCAL):
========================================================================

MÉTODO 1: USANDO VS CODE CON LIVE SERVER (RECOMENDADO)
--------------------------------------------------------
1. Instalar Visual Studio Code (si no lo tienes)
2. Abrir la carpeta del proyecto en VS Code
3. Instalar la extensión "Live Server" de Ritwick Dey
4. Hacer clic derecho en index.html
5. Seleccionar "Open with Live Server"
6. La aplicación se abrirá en http://localhost:5500

MÉTODO 2: USANDO PYTHON (Windows/Mac/Linux)
--------------------------------------------
1. Abrir terminal/consola en la carpeta del proyecto
2. Ejecutar uno de estos comandos:

   # Python 3.x:
   python -m http.server 8000
   
   # Python 2.x:
   python -m SimpleHTTPServer 8000

3. Abrir navegador y visitar: http://localhost:8000

MÉTODO 3: USANDO NODE.JS CON HTTP-SERVER
-----------------------------------------
1. Instalar Node.js (si no lo tienes)
2. Instalar http-server globalmente:
   npm install -g http-server

3. En la carpeta del proyecto ejecutar:
   http-server

4. Abrir la URL que aparece en la terminal (normalmente: http://localhost:8080)

MÉTODO 4: USANDO XAMPP/WAMP/MAMP
---------------------------------
1. Instalar XAMPP, WAMP o MAMP según tu sistema operativo
2. Colocar la carpeta del proyecto en:
   - XAMPP: htdocs/
   - WAMP: www/
   - MAMP: htdocs/
3. Iniciar el servidor Apache
4. Abrir navegador y visitar: http://localhost/nombre-del-proyecto

========================================================================
🚀 MÉTODO RÁPIDO PARA PRUEBAS
========================================================================

Si tienes Python instalado (viene preinstalado en Mac/Linux, 
en Windows puedes descargarlo de python.org):

1. Abre la terminal en la carpeta del proyecto
2. Ejecuta este comando:
   python -m http.server
3. Abre tu navegador en: http://localhost:8000

Si no tienes Python, descarga e instala VS Code + Live Server.

========================================================================
🔧 REQUISITOS DEL SISTEMA
========================================================================

NAVEGADORES COMPATIBLES:
- Google Chrome 61+ (RECOMENDADO)
- Firefox 60+
- Edge 79+
- Safari 11+

SOFTWARE NECESARIO (uno de estos):
- Visual Studio Code con extensión Live Server
- Python 2.7+ o 3.x
- Node.js con http-server
- XAMPP/WAMP/MAMP

========================================================================
❓ SOLUCIÓN DE PROBLEMAS COMUNES
========================================================================

PROBLEMA: "Access to script at 'file:///...' from origin 'null' has been blocked by CORS policy"
SOLUCIÓN: Debes usar un servidor local, NO abrir el archivo directamente.

PROBLEMA: "Failed to load module script"
SOLUCIÓN: Usa uno de los métodos de servidor local mencionados arriba.

PROBLEMA: No veo las imágenes de los productos
SOLUCIÓN: Usa el método de VS Code Live Server o Python http.server.

PROBLEMA: No se guardan los datos
SOLUCIÓN: Verifica que estés usando http://localhost y no file://

PROBLEMA: Los botones no funcionan
SOLUCIÓN: Abre la consola del navegador (F12 > Console) para ver errores.

========================================================================
📋 FUNCIONALIDADES PRINCIPALES
========================================================================

✅ CATÁLOGO DE PRODUCTOS:
   - Ver productos con imágenes
   - Precios en tiempo real
   - Agregar al carrito

✅ CARRITO DE COMPRAS:
   - Gestión de cantidades
   - Eliminar productos
   - Total automático

✅ COMENTARIOS COMUNITARIOS:
   - Publicar opiniones
   - Subir imágenes de diseños sugeridos
   - Ver imágenes ampliadas

✅ PANEL ADMINISTRATIVO:
   - Agregar nuevos productos
   - Subir imágenes para productos
   - Eliminar productos existentes

========================================================================
🛠️ PARA DESARROLLADORES
========================================================================

ESTRUCTURA DE CÓDIGO:
- Cada módulo JavaScript tiene una responsabilidad única
- Uso de módulos ES6 (import/export)
- Persistencia en localStorage
- Principios SOLID aplicados

EXTENDER EL PROYECTO:
1. Agregar nuevos módulos en la carpeta js/
2. Importarlos en main.js
3. Sigue los patrones existentes

MODIFICAR ESTILOS:
- Variables CSS en :root en styles.css
- Diseño responsive

========================================================================
📝 NOTAS IMPORTANTES
========================================================================

1. Los datos se guardan automáticamente en localStorage
2. Las imágenes se convierten a Base64 para persistencia
3. El proyecto está optimizado para móviles y desktop
4. No se requiere base de datos externa
5. Todo funciona completamente offline después de cargado

========================================================================
🎮 GUÍA RÁPIDA DE PRUEBA
========================================================================

1. Usa VS Code Live Server o Python http.server
2. Navega a http://localhost:puerto
3. Prueba estas acciones:
   - Agrega productos al carrito
   - Publica un comentario con imagen
   - Agrega un nuevo producto desde Admin
4. Verifica que los datos persistan al recargar

========================================================================
📞 SOPORTE
========================================================================

Si tienes problemas:
1. Asegúrate de usar un servidor local
2. Revisa la consola del navegador (F12)
3. Verifica que todos los archivos estén en las carpetas correctas
4. Prueba con otro método de servidor local

¡Disfruta desarrollando con la YISO SHOP :D! 

Última actualización: Enero 2026