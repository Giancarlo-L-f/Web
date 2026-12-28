REDISEÑO WEB - LA 6
===================

CONCEPTO
--------
Diseño inspirado en la estructura comercial de grandes tiendas de muebles:
- hero promocional
- categorías destacadas
- inspiración de ambientes
- catálogo
- fabricación a medida
- venta empresarial
- red de seis locales

La 6 aparece como fábrica y showroom principal.
Los otros cinco aparecen como puntos de venta de la red.

PALETA
------
#A4202B rojo principal
#76222F vino
#1D1D1A negro cálido
#F4EBDD beige claro

IMÁGENES
--------
Reemplaza los archivos de assets/images/ manteniendo exactamente sus nombres.

HERO
----
hero-1.jpg
hero-2.jpg
hero-3.jpg

Cambian automáticamente cada 15 segundos.

PROCESO
-------
proceso-idea.jpg
proceso-diseno.jpg
proceso-materiales.jpg
proceso-fabricacion.jpg
proceso-acabados.jpg
proceso-entrega.jpg

LOGOS
-----
assets/logos/logo-principal.png
assets/logos/local-2.png
assets/logos/local-3.png
assets/logos/local-4.png
assets/logos/local-5.png
assets/logos/local-6.png

WHATSAPP
--------
Abre assets/js/main.js y reemplaza:
573000000000
por el número real de la empresa.

GITHUB PAGES
------------
Sube index.html y assets/ directamente a la raíz del repositorio.


REDES SOCIALES
--------------
En index.html, busca la sección:
TOPBAR / REDES Y CONTACTO

Reemplaza los href="#" por los enlaces reales de:
- Instagram
- Facebook
- TikTok

El botón de WhatsApp superior y el botón flotante utilizan el mismo número
configurado en assets/js/main.js.


MULTIMEDIA PREMIUM
------------------
La nueva versión incluye:

1. Video automático en el primer slide del hero:
   assets/videos/hero-fabrica.mp4

2. Galería interactiva con videos:
   assets/videos/fabricacion.mp4
   assets/videos/acabados.mp4
   assets/videos/ambientes.mp4

3. Carrusel horizontal de ambientes:
   assets/images/room-1.jpg a room-5.jpg

Los MP4 incluidos son demostrativos. Reemplázalos por videos reales
manteniendo exactamente los mismos nombres.

RECOMENDACIÓN PARA VIDEO
------------------------
- Formato MP4 H.264
- Sin audio para el hero
- 1920x1080 o 1280x720
- 5 a 15 segundos para hero
- 10 a 45 segundos para videos de proceso
- Comprimirlos antes de subir para no ralentizar la web


CAMBIOS SOLICITADOS
-------------------
- Tipografía Aileron en los títulos grandes.
- Eliminada la sección/formulario "Cuéntanos qué quieres fabricar".
- Añadida sección final con WhatsApp, Instagram, Facebook y TikTok.
- Se mantienen videos, carruseles, imágenes interactivas y diseño responsive.

CONFIGURACIÓN
-------------
1. WhatsApp:
   assets/js/main.js
   Cambia 573000000000 por el número real.

2. Redes:
   index.html
   Reemplaza href="#" de Instagram, Facebook y TikTok por las URLs reales.


REVISION FINAL
--------------
Se corrigieron:
- "Ver catàlogo" -> "Ver catálogo".
- "Muebleria Arcoiris" -> "Mueblería Arcoíris".
- "Cienaga" -> "Ciénaga".
- Formato de direcciones.
- Enlaces WhatsApp de los 5 locales secundarios con prefijo internacional +57.
- Enlaces del footer a Instagram, Facebook y WhatsApp.
- Se eliminó la franja de beneficios.
- Se eliminó la sección estática "Inspírate" para evitar repetición.
- Se conserva "Explora ambientes" por ser más interactiva.

PENDIENTE DEL CLIENTE
---------------------
Muebles Yeimmi todavía no tiene un enlace completo de Google Maps.
El botón "Cómo llegar" quedó deshabilitado hasta recibir el enlace correcto.

NOTA FACEBOOK
-------------
El enlace actual suministrado es https://www.facebook.com/share
Si existe una URL directa de la página de Muebles La 6, conviene reemplazarla.


REVISION PROFESIONAL - CAMBIOS APLICADOS
-----------------------------------------
- Se corrigieron enlaces del menú que apuntaban a una sección inexistente (#categorias).
- Dormitorios, Salas, Comedores y Colchones ahora llevan al catálogo.
- Se reemplazaron textos internos/de desarrollo por textos comerciales para el cliente.
- "Acabados que marcan diferencia" -> "Acabados que marcan la diferencia".
- Se eliminó un posible texto duplicado "DESDE LA FÁBRICA".
- Se limpió el <source src=""> vacío del modal de video.
- Los CTA de WhatsApp ahora tienen enlace real incluso si JavaScript falla.
- Se añadió TikTok al footer.
- Se mejoraron textos alternativos de productos.
- Se ajustaron direcciones y nombre de marca en el copyright.
- Se eliminó el archivo duplicado/erróneo logo-principa.png.
- Se añadieron estilos básicos de accesibilidad y reducción de movimiento.

PENDIENTES REALES
-----------------
1. Muebles Yeimmi todavía no tiene enlace de Google Maps.
2. El enlace de Facebook suministrado (https://www.facebook.com/share) es genérico.
   Conviene reemplazarlo por la URL directa de la página oficial cuando la tengan.

AUDITORIA
---------
Enlaces internos rotos detectados después de la corrección: []
Rutas locales faltantes: []


CORRECCIONES APLICADAS EN ESTA VERSION
--------------------------------------
- WhatsApp y Como llegar ahora tienen exactamente el mismo ancho y alto en cada tarjeta.
- Se eliminaron reglas CSS duplicadas y contradictorias de .store-buttons.
- Se elimino un selector suelto "media-overlay" que estaba mal escrito en el CSS.
- Los botones Cotizar de cama, sofa, comedor y personalizado conservan su mensaje especifico.
- Ver catalogo digital abre el Google Drive suministrado.
- Se mantuvieron los enlaces individuales de WhatsApp y Google Maps de los seis locales.
- Se agrego validacion simple para el anio del footer.


CAMBIOS NUEVOS
--------------
- Se agregó la categoría/producto "Mecedoras" al catálogo destacado.
- Imagen asociada: assets/images/producto-mecedoras.jpg
- El banner se cambió al color #A4202B.


CAMBIO FINAL
------------
La sección "Desliza, descubre e inspírate" ahora usa de forma forzada:
#A4202B

También se ajustaron sus títulos/textos a blanco para mantener contraste.


CAMBIO FINAL - CATÁLOGO
-----------------------
La sección completa de "CATÁLOGO DESTACADO", donde aparecen:
- Cama tapizada
- Sofá modular
- Comedor contemporáneo
- Mueble a medida
- Mecedoras

ahora tiene fondo #A4202B.
Los títulos/enlaces del encabezado quedan blancos y las tarjetas permanecen blancas.


CAMBIO FINAL - SOLUCIONES PARA EMPRESAS
---------------------------------------
La sección "Soluciones para empresas / Fabricamos a escala para tu proyecto"
ahora usa fondo #EAD9C8 (beige-2) de forma forzada.

También se ajustaron:
- títulos y textos a color oscuro;
- etiquetas empresariales para mantener contraste;
- botón empresarial a rojo #A4202B.


CORRECCIÓN REAL - SECCIÓN EMPRESAS
----------------------------------
Se encontró un error estructural en el HTML:
el atributo id de la sección estaba mal formado y contenía parte del style.

Se reconstruyó completamente la sección:
- id="empresas" correcto
- fondo #EAD9C8
- textos oscuros
- botón dentro de la columna correcta
- responsive para PC, tablet y celular


CAMBIO FINAL - DESLIZA, DESCUBRE E INSPÍRATE
--------------------------------------------
La sección "Desliza, descubre e inspírate" ahora tiene fondo #EAD9C8.
También se ajustaron sus textos a color oscuro para mantener contraste.


CAMBIO
------
- "Desliza, descubre e inspírate" permanece en beige #EAD9C8.
- La sección Empresas se restauró al tono oscuro original #1D1D1A.


CATEGORÍA CLÓSETS
----------------
El catálogo destacado tiene seis tarjetas (3 columnas en escritorio, 2 en tablet y 1 en celular).
La imagen del clóset se encuentra en assets/images/producto-closet.webp.
El botón Clósets del menú conduce a esta tarjeta. Al seleccionar su imagen, se abre
el catálogo de clósets en Drive. Cotizar abre WhatsApp con un mensaje específico.


RED DE SEDES
------------
La fábrica principal se destaca con su fotografía real existente.
Los otros cinco puntos conservan sus logos.
Todas las sedes muestran el horario de 8:00 a. m. a 6:00 p. m. (no se indican
días ni festivos hasta confirmar esta información).
El mapa usa Google Maps incorporado en vista satelital. El selector actualiza
la posición exacta, la dirección y el enlace de Cómo llegar. La vista general
muestra la región de Santa Marta y Ciénaga; no contiene seis marcadores simultáneos.
La visualización depende de Google Maps y de la conexión a internet.

OPCIONAL: MAPA GOOGLE MY MAPS CON LOS SEIS MARCADORES
----------------------------------------------------
Se incluye sedes-muebles-la6.kml con las seis coordenadas exactas.
1. Entra a https://www.google.com/mymaps con la cuenta de la empresa.
2. Crea un mapa e importa sedes-muebles-la6.kml en una capa.
3. Selecciona el mapa base Satélite, identifica la fábrica principal y comparte
   el mapa de forma pública.
4. En el menú del mapa elige Insertar en mi sitio. Copia la URL del atributo
   src del iframe. En assets/js/main.js pega esa URL entre las comillas de
   const mapaGeneralPersonalizado = "";
5. Guarda los cambios. El botón Vista general usará ese mapa con los seis puntos.
No se necesita una clave API para el iframe generado por My Maps.
