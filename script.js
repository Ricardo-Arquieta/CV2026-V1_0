// ===== MENÚ HAMBURGUESA MEJORADO =====
let menu = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

if (menu) {
    menu.onclick = () => {
        menu.classList.toggle('bx-x');
        navbar.classList.toggle('open');
    };
}

// Cerrar menú al hacer clic en cualquier enlace
document.querySelectorAll('.navbar a').forEach(link => {
    link.addEventListener('click', () => {
        menu.classList.remove('bx-x');
        navbar.classList.remove('open');
    });
});

const sr = ScrollReveal ({
    distance: '40px',
    duration: 2500,
    reset: true
});

sr.reveal('.logo' ,{delay:200, origin: 'left'});
sr.reveal('.navbar' ,{delay:400, origin:'top'});
sr.reveal('.menu-btn' ,{delay:520, origin: 'right'});

sr.reveal ('.home-text span' ,{delay:600, origin: 'top'});
sr.reveal ('.home-text h1' ,{delay:680, origin: 'left'});
sr.reveal('.home-text p' ,{delay:750, origin: 'right'});
sr.reveal('.main-btn' ,{delay:860, origin: 'left'});

sr.reveal('.share' ,{delay:950, origin: 'bottom'});

sr.reveal('.home-img',{delay:1000, origin: 'right'});


// ===== OCULTAR HEADER AL BAJAR, MOSTRAR AL SUBIR (VERSIÓN MEJORADA) =====
let lastScrollTop = 0;
const header = document.querySelector('header');

window.addEventListener('scroll', function() {
    let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    // Si el usuario está en el TOPE SUPERIOR, siempre mostrar el header
    if (scrollTop === 0) {
        header.classList.remove('hide');
        lastScrollTop = scrollTop;
        return;
    }
    
    if (scrollTop > lastScrollTop) {
        // BAJANDO - Oculta el header
        header.classList.add('hide');
    } else {
        // SUBIENDO - Muestra el header
        header.classList.remove('hide');
    }
    
    lastScrollTop = scrollTop;
});