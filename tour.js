const PATH_PANORAMA = 'assets/panorama.jpg'; 
const panoramaContainer = document.getElementById( 'panorama-container' );
const viewer = new PANOLENS.Viewer({ 
    container: panoramaContainer, 
    autoHideControlBar: true, 
    controlBar: true 
});

const panorama = new PANOLENS.ImagePanorama( PATH_PANORAMA );
viewer.add( panorama );

function crearHotspot(posicion, icono, handler) {
    const customHotspot = new PANOLENS.DataImage();
    customHotspot.element.className = 'hotspot';
    customHotspot.element.textContent = icono;

    const hotspot = new PANOLENS.Infospot( 500, customHotspot ); 
    hotspot.position.set( posicion[0], posicion[1], posicion[2] ); 
    hotspot.addEventListener( 'click', handler );
    
    panorama.add( hotspot );
}

crearHotspot( [3000, 500, 1000], 'Comentario💬', function(){
    Swal.fire({
        title: 'El Púlpito Central',
        text: 'Construido en madera de caoba en 1890. Era el centro de la vida social y religiosa de la comunidad colonial.',
        icon: 'info',
        confirmButtonText: 'Cerrar',
    });
});

crearHotspot( [-4000, 700, -1000], 'marco', function(){
    Swal.fire({
        title: 'Exposición de Archivos',
        html: `
            <p>Una foto de un antiguo registro de la parroquia de 1850.</p>
            <img src="https://picsum.photos/400/250" style="width: 100%; border-radius: 8px; margin-top: 10px;">
        `,
        confirmButtonText: 'Ver Detalle'
    });
});

crearHotspot( [0, -1000, 4500], 'camara', function(){
    Swal.fire({
        title: 'Video sobre la Arquitectura',
        html: `
            <p>Documental corto sobre el diseño neogótico de este edificio.</p>
            <video width="100%" controls autoplay style="border-radius: 8px;">
                <source src="https://www.w3schools.com/html/mov_bbb.mp4" type="video/mp4">
                Tu navegador no soporta la etiqueta de video.
            </video>
        `,
        width: 700,
        showConfirmButton: false,
    });
});

crearHotspot( [1000, 1800, -3500], 'sonido', function(){
    Swal.fire({
        title: 'Narración del Guía',
        html: `
            <p>Escucha la explicación sobre la historia de la congregación.</p>
            <audio controls style="width: 100%;">
                <source src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" type="audio/mp3">
                Tu navegador no soporta el elemento de audio.
            </audio>
        `,
        confirmButtonText: 'Hecho'
    });
});

crearHotspot( [-4000, 0, 1000], 'papel', function(){
    Swal.fire({
        title: 'Ficha Técnica del Edificio',
        text: 'Descarga el informe completo de las especificaciones de construcción.',
        icon: 'question',
        showCancelButton: true,
        confirmButtonText: 'Descargar PDF',
        cancelButtonText: 'No, gracias'
    }).then((result) => {
        if (result.isConfirmed) {
            window.open('https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf', '_blank');
        }
    });
});

crearHotspot( [500, 2500, -500], 'techo', function(){
    Swal.fire({
        title: 'Detalle del Techo',
        text: 'La madera de cedro utilizada en el techo fue importada de la región de Suroeste.',
        icon: 'success',
        confirmButtonText: 'Cerrar'
    });
});

crearHotspot( [4500, -500, 0], 'vela', function(){
    Swal.fire({
        title: 'La Mesa de Comunión',
        html: `
            <p>La mesa de mármol se añadió en el último siglo. Foto de la mesa antes de la restauración.</p>
            <img src="https://picsum.photos/300/180?random=1" style="width: 100%; border-radius: 4px;">
        `,
        confirmButtonText: 'Entendido'
    });
});

crearHotspot( [-2000, 1500, -3500], 'cadena', function(){
    Swal.fire({
        title: 'Estudio de la Luz',
        text: 'Lee el artículo sobre cómo la luz natural afecta la conservación de interiores antiguos.',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Leer Artículo',
        cancelButtonText: 'Cancelar'
    }).then((result) => {
        if (result.isConfirmed) {
            window.open('https://es.wikipedia.org/wiki/Arquitectura_colonial_española', '_blank'); 
        }
    });
});

crearHotspot( [1000, -500, -4000], 'silla', function(){
    Swal.fire({
        position: 'top-end',
        icon: 'error',
        title: 'Bancas Originales',
        text: 'Estas bancas son piezas de museo. No se permite sentarse.',
        showConfirmButton: false,
        timer: 3000
    });
});

crearHotspot( [-4800, 100, 0], 'Estrella', function(){
    Swal.fire({
        title: '¡FIN DEL TOUR!',
        text: 'El Tour Interactivo 360 ha concluido. ¡Gracias por su visita!',
        icon: 'question',
        footer: '<a href="portada.html">Volver a la Portada</a>'
    });
});

crearHotspot( [2500, 1000, 2000], 'Televisor', function(){
    Swal.fire({
        title: 'Documental Adicional',
        html: `
            <p>Vea un corto documental complementario.</p>
            <video width="100%" controls autoplay style="border-radius: 8px;">
                <source src="https://www.w3schools.com/html/mov_bbb.mp4" type="video/mp4">
                Tu navegador no soporta la etiqueta de video.
            </video>
        `,
        width: 700,
        showConfirmButton: false,
    });
});

crearHotspot( [-2500, -100, -3000], 'Oir', function(){
    Swal.fire({
        title: 'Música Sacra',
        html: `
            <p>Escuche la composición original del siglo XIX.</p>
            <audio controls style="width: 100%;">
                <source src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" type="audio/mp3">
                Tu navegador no soporta el elemento de audio.
            </audio>
        `,
        confirmButtonText: 'Hecho'
    });
});

crearHotspot( [4900, 500, 500], 'Puerta', function(){
    Swal.fire({
        title: 'Regreso a Portada',
        text: '¿Desea volver a la página de inicio para comenzar de nuevo?',
        icon: 'question',
        showCancelButton: true,
        confirmButtonText: 'Sí, volver',
        cancelButtonText: 'No, seguir explorando'
    }).then((result) => {
        if (result.isConfirmed) {
            window.location.href = 'portada.html';
        }
    });
});