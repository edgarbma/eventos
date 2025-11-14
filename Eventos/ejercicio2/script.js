const imagenes = [
    {
        id: 1,
        src: 'https://picsum.photos/400/300?random=1',
        titulo: 'Foto ramdom 1',
        descripcion: 'Fotografía ramdom de algo no en especifico',
        likes: 0
    },
    {
        id: 2,
        src: 'https://picsum.photos/400/300?random=2',
        titulo: 'Foto ramdom 2',
        descripcion: 'Fotografía ramdom de algo no en especifico',
        likes: 0
    },
    {
        id: 3,
        src: 'https://picsum.photos/400/300?random=3',
        titulo: 'Foto ramdom 3',
        descripcion: 'Fotografía ramdom de algo no en especifico',
        likes: 0
    },
    {
        id: 4,
        src: 'https://picsum.photos/400/300?random=4',
        titulo: 'Foto ramdom 4',
        descripcion: 'Fotografía ramdom de algo no en especifico',
        likes: 0
    },
    {
        id: 5,
        src: 'https://picsum.photos/400/300?random=5',
        titulo: 'Foto ramdom 5',
        descripcion: 'Fotografía ramdom de algo no en especifico',
        likes: 0
    },
    {
        id: 6,
        src: 'https://picsum.photos/400/300?random=6',
        titulo: 'Foto ramdom 6',
        descripcion: 'Fotografía ramdom de algo no en especifico',
        likes: 0
    }
];

document.addEventListener('DOMContentLoaded', function() {
    const galeria = document.getElementById('galeria');
    const modal = document.getElementById('modal');
    const modalImagen = document.getElementById('modalImagen');
    const btnCerrar = document.getElementById('btnCerrar');
    const btnVolverArriba = document.getElementById('btnVolverArriba');
    
    //tarjetas de la galería
    function crearGaleria() {
        imagenes.forEach(imagen => {
            const tarjeta = document.createElement('div');
            tarjeta.className = 'tarjeta';
            tarjeta.innerHTML = `
                <div class="imagen-container">
                    <img src="${imagen.src}" alt="${imagen.titulo}" class="imagen-galeria" data-id="${imagen.id}">
                </div>
                <div class="titulo">${imagen.titulo}</div>
                <div class="descripcion">${imagen.descripcion}</div>
                <div class="botones">
                    <button class="btn-like" data-id="${imagen.id}">
                        ❤️ Me gusta <span class="contador-likes">${imagen.likes}</span>
                    </button>
                    <button class="btn-eliminar" data-id="${imagen.id}">X Eliminar</button>
                </div>
            `;
            galeria.appendChild(tarjeta);
        });
    }
    
    //Clics en la galería
    galeria.addEventListener('click', function(event) {
        const elemento = event.target;
        
        //Botón "Me gusta"
        if (elemento.classList.contains('btn-like')) {
            event.stopPropagation();
            manejarLike(elemento.dataset.id);
        }
        
        //Botón "Eliminar"
        if (elemento.classList.contains('btn-eliminar')) {
            event.stopPropagation();
            eliminarTarjeta(elemento.dataset.id);
        }
        
        //Imagen (para el modal)
        if (elemento.classList.contains('imagen-galeria')) {
            event.stopPropagation();
            abrirModal(elemento.src, elemento.alt);
        }
    });
    
    //Mostrar/ocultar descripción
    galeria.addEventListener('mouseover', function(event) {
        if (event.target.classList.contains('tarjeta')) {
            const descripcion = event.target.querySelector('.descripcion');
            descripcion.style.display = 'block';
        }
    });
    
    galeria.addEventListener('mouseout', function(event) {
        if (event.target.classList.contains('tarjeta')) {
            const descripcion = event.target.querySelector('.descripcion');
            descripcion.style.display = 'none';
        }
    });
    
    //Ampliar imagen
    galeria.addEventListener('dblclick', function(event) {
        if (event.target.classList.contains('imagen-galeria')) {
            event.stopPropagation();
            abrirModal(event.target.src, event.target.alt);
        }
    });
    
    //Manejar "Me gusta"
    function manejarLike(id) {
        const imagen = imagenes.find(img => img.id == id);
        if (imagen) {
            imagen.likes++;
            actualizarContadorLikes(id, imagen.likes);
            
            // Cambiar estilo del botón
            const botonLike = document.querySelector(`.btn-like[data-id="${id}"]`);
            botonLike.classList.add('activo');
            
            // Quitar el estilo después de 1 segundo
            setTimeout(() => {
                botonLike.classList.remove('activo');
            }, 1000);
        }
    }
    
    //Función para actualizar el contador de likes
    function actualizarContadorLikes(id, likes) {
        const contador = document.querySelector(`.btn-like[data-id="${id}"] .contador-likes`);
        contador.textContent = likes;
    }
    
    //Función para eliminar la tarjeta
    function eliminarTarjeta(id) {
        const tarjeta = document.querySelector(`.tarjeta .btn-eliminar[data-id="${id}"]`).closest('.tarjeta');
        if (tarjeta) {
            tarjeta.style.opacity = '0';
            tarjeta.style.transform = 'scale(0.8)';
            
            setTimeout(() => {
                tarjeta.remove();
                const index = imagenes.findIndex(img => img.id == id);
                if (index !== -1) {
                    imagenes.splice(index, 1);
                }
            }, 300);
        }
    }
    
    //Función para abrir modal con imagen ampliada
    function abrirModal(src, alt) {
        modalImagen.src = src;
        modalImagen.alt = alt;
        modal.style.display = 'flex';
    }
    
    //Cerrar modal al hacer clic en el botón
    btnCerrar.addEventListener('click', function() {
        modal.style.display = 'none';
    });
    
    //Cerrar modal al hacer clic fuera de la imagen
    modal.addEventListener('click', function(event) {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });
    
    //Mostrar botón "Volver arriba"
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            btnVolverArriba.style.display = 'block';
        } else {
            btnVolverArriba.style.display = 'none';
        }
    });
    
    //Volver arriba al hacer clic en el botón
    btnVolverArriba.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    //Inicializar la galería
    crearGaleria();
});