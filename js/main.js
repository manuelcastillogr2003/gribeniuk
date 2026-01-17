(function () {
    'use strict';

    //ESTRUCTURA GENERAL
        // 1.- CONSTANTES DEL DOM (Línea 9)
        // 2.- FUNCIONES Y EVENTOS (Línea 48)
        // 3.- ASIGNACIONES (Línea 175)

    // 1.- CONSTANTES DEL DOM

    // Elementos del menú móvil
    const menuMovil = document.querySelector(".main__aside--mobile");
    const btnAbrirMenu = document.querySelector(".header__button--mobile");
    const btnCerrarMenu = document.querySelector(".aside__button--close");

    // Elementos de los submenús del menú móvil
    const itemsMenuMobile = document.querySelectorAll(".main__li--mobile");
    const submenusMobile = document.querySelectorAll(".main__ul--mobile");

    // Botones de redirección de la página principal
    const btnContacto = document.querySelector('#botonContacto');
    const btnSobreMi = document.querySelector('#botonGribeniuk');
    const btnProyectos = document.querySelector('#botonProyectos');

    // Elementos de las tarjetas de proyecto (Para acortar texto cuando pasa de 3 líneas)
    const textosProyectos = document.querySelectorAll(".section__div--proyectos p");

    // Elementos del Lightbox (Galería)
    const lightbox = document.querySelector(".lightbox");
    const imgsLightbox = document.querySelectorAll(".main__img--lightbox");
    const imgGrande = document.querySelector(".main__img--grande");
    const btnCerrarLightbox = document.querySelector(".main__button--close");

    // Elementos del Slider
    const slides = document.querySelectorAll(".slider");
    const dots = document.querySelectorAll(".dot");
    const btnPrev = document.querySelector(".prev");
    const btnNext = document.querySelector(".next");
    let slideIndex = 1;

    // Elementos para animación de la página 'Sobre Gribeniuk'
    const elementosAnimados = document.querySelectorAll('.animar-izquierda, .animar-derecha');

    // Referencia al body
    const body = document.body;


    // 2.- FUNCIONES Y EVENTOS

    // Función para bloquear o desbloquear el scroll
    const setBodyScroll = (isLocked) => {
        body.style.overflow = isLocked ? "hidden" : "";
    };

    // Función para poner o quitar la clase 'visible'
    const setElementVisibility = (element, isVisible) => {
        isVisible ? element.classList.add("visible") : element.classList.remove("visible");
    };

    // Handlers del menú móvil
    const handlerAbrirMenu = (e) => {
        e.stopPropagation();
        setElementVisibility(menuMovil, true);
        setBodyScroll(true);
    };

    const handlerCerrarMenu = (e) => {
        e.stopPropagation();
        setElementVisibility(menuMovil, false);
        setBodyScroll(false);
    };

    const handlerClickFueraMenu = (e) => {
        const isVisible = menuMovil && menuMovil.classList.contains("visible");
        const isClickInside = menuMovil.contains(e.target);
        const isClickButton = btnAbrirMenu && btnAbrirMenu.contains(e.target);

        (isVisible && !isClickInside && !isClickButton) && (() => {
            setElementVisibility(menuMovil, false);
            setBodyScroll(false);
        })();
    };

    // Handlers del acordeón
    const handlerAlternarSubmenu = (e, submenu) => {
        e.preventDefault();
        const isSubmenuVisible = submenu.classList.contains("visible");
        submenusMobile.forEach((ul) => setElementVisibility(ul, false));
        !isSubmenuVisible ? setElementVisibility(submenu, true) : null;
    };

    // Handlers de redirección
    const handlerIrAContacto = () => window.location.href = 'contacto.html';
    const handlerIrASobreMi = () => window.location.href = 'sobre_gribeniuk.html';
    const handlerIrAProyectos = () => window.location.href = 'proyectos.html';

    // Handler de recorte de texto
    const handlerRecortarTextos = () => {
        textosProyectos.forEach((p) => {
            !p.dataset.textoOriginal && (p.dataset.textoOriginal = p.innerText);
            p.innerText = p.dataset.textoOriginal;

            const estilo = window.getComputedStyle(p);
            const lineHeight = parseFloat(estilo.lineHeight);
            const valLineHeight = isNaN(lineHeight) ? parseFloat(estilo.fontSize) * 1.4 : lineHeight;
            const maxAltura = valLineHeight * 3;

            while (p.scrollHeight > maxAltura) {
                p.innerText = p.innerText.replace(/\W*\s(\S)*\s*\.{3}$|\W*\s(\S)*$/, '...');
                if (p.innerText === '...') break;
            }
        });
    };

    // Handlers del Lightbox
    const handlerAbrirLightbox = (src) => {
        if (lightbox && imgGrande) {
            imgGrande.src = src;
            setElementVisibility(lightbox, true);
            setBodyScroll(true);
        }
    };

    const handlerCerrarLightbox = () => {
        setElementVisibility(lightbox, false);
        setBodyScroll(false);
    };

    const handlerClickFondoLightbox = (e) => {
        (e.target === lightbox) && handlerCerrarLightbox();
    };

    // Handlers del Slider de las páginas de proyectos
    const showSlides = (n) => {
        if (slides.length === 0) return;

        let i;
        if (n > slides.length) { slideIndex = 1; }
        if (n < 1) { slideIndex = slides.length; }

        for (i = 0; i < slides.length; i++) {
            slides[i].style.display = "none";
        }
        for (i = 0; i < dots.length; i++) {
            dots[i].className = dots[i].className.replace(" active", "");
        }

        slides[slideIndex - 1].style.display = "block";
        if (dots.length > 0) {
            dots[slideIndex - 1].className += " active";
        }
    };

    const handlerNextSlide = () => showSlides(slideIndex += 1);
    const handlerPrevSlide = () => showSlides(slideIndex -= 1);
    const handlerDotClick = (index) => showSlides(slideIndex = index + 1);

    // Lógica de Animación Scroll (Intersection Observer)
    const iniciarObserverAnimaciones = () => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('aparecer');
                    observer.unobserve(entry.target); // Dejar de observar tras animar
                }
            });
        }, {
            threshold: 0.15 // Se activa cuando el 15% del elemento es visible
        });

        elementosAnimados.forEach(el => observer.observe(el));
    };


    // 3.- ASIGNACIONES

    // Eventos del menú móvil
    btnAbrirMenu && btnAbrirMenu.addEventListener("click", handlerAbrirMenu);
    btnCerrarMenu && btnCerrarMenu.addEventListener("click", handlerCerrarMenu);
    document.addEventListener("click", handlerClickFueraMenu);

    // Eventos de los submenús
    itemsMenuMobile.forEach((item) => {
        const link = item.querySelector("a");
        const submenu = item.querySelector(".main__ul--mobile");
        (link && submenu) && link.addEventListener("click", (e) => handlerAlternarSubmenu(e, submenu));
    });

    // Eventos de redirección
    btnContacto && btnContacto.addEventListener('click', handlerIrAContacto);
    btnSobreMi && btnSobreMi.addEventListener('click', handlerIrASobreMi);
    btnProyectos && btnProyectos.addEventListener('click', handlerIrAProyectos);

    // Recorte de texto
    if (textosProyectos.length > 0) {
        window.addEventListener("resize", handlerRecortarTextos);
        handlerRecortarTextos();
    }

    // Eventos del Lightbox
    if (lightbox) {
        imgsLightbox.forEach((img) => {
            img.addEventListener("click", () => handlerAbrirLightbox(img.src));
        });
        btnCerrarLightbox && btnCerrarLightbox.addEventListener("click", handlerCerrarLightbox);
        lightbox.addEventListener("click", handlerClickFondoLightbox);
    }

    // Eventos del Slider
    if (slides.length > 0) {
        btnNext && btnNext.addEventListener("click", handlerNextSlide);
        btnPrev && btnPrev.addEventListener("click", handlerPrevSlide);
        dots.forEach((dot, index) => {
            dot.addEventListener("click", () => handlerDotClick(index));
        });
        showSlides(slideIndex);
    }

    // Inicio de animaciones en 'Sobre Gribeniuk'
    if (elementosAnimados.length > 0) {
        iniciarObserverAnimaciones();
    }

})();