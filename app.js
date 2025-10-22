document.addEventListener('DOMContentLoaded', () => {

    // --- LÓGICA DEL MENÚ DE HAMBURGUESA (Tu código existente) ---
    const menuToggle = document.querySelector('.menu-toggle');
    const navbar = document.querySelector('.navbar');
    const navLinks = document.querySelectorAll('.navbar ul li a');

    const toggleMenu = () => {
        navbar.classList.toggle('open');
        menuToggle.classList.toggle('open');
        document.body.classList.toggle('no-scroll');
    };

    if (menuToggle) {
        menuToggle.addEventListener('click', toggleMenu);
    }

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navbar.classList.contains('open')) {
                toggleMenu();
            }
        });
    });

    // --- LÓGICA PARA RESALTAR ENLACE ACTIVO (Tu código existente) ---
    const sections = Array.from(navLinks)
        .map(link => document.querySelector(link.getAttribute('href')))
        .filter(section => section !== null);

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.5
    };

    const observerCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                });
                const currentSectionId = entry.target.id;
                const activeLink = document.querySelector(`.navbar ul li a[href="#${currentSectionId}"]`);
                if (activeLink) {
                    activeLink.classList.add('active');
                }
            }
        });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    sections.forEach(section => {
        observer.observe(section);
    });

    // ========================================================
    // --- LÓGICA DEL SLIDER FULLPAGE (TRANSICIÓN SLIDE) ---
    // ========================================================

    const sliderWrapper = document.querySelector('.slider-wrapper');
    const slides = document.querySelectorAll('.slide');
    const dotsContainer = document.querySelector('.slider-pagination');
    const slideImagesContainers = document.querySelectorAll('.slide-images'); // Seleccionamos todos los contenedores de imágenes

    if (sliderWrapper && slides.length > 0 && dotsContainer) {

        let currentIndex = 0;
        let slideInterval;
        let dots = [];

        const AUTOPLAY_DURATION = 6000; // 6 segundos

        // --- Función para ir a un slide específico ---
        function goToSlide(index, manualAction = false) {

            // Si es una acción manual (clic en punto o imagen), resetea el autoplay
            if (manualAction) {
                clearInterval(slideInterval);
            }

            // Actualiza el índice
            currentIndex = index;

            // Calcula el desplazamiento: Mueve el wrapper a la izquierda
            // basado en el índice del slide actual.
            const offset = currentIndex * -100; // Mueve -100% por cada slide
            sliderWrapper.style.transform = `translateX(${offset}%)`;

            // Actualiza la clase 'active' en los puntos (ya no en los slides)
            dots.forEach((dot, i) => {
                if (i === currentIndex) {
                    dot.classList.add('active');
                } else {
                    dot.classList.remove('active');
                }
            });

            // Si es una acción manual, reinicia el autoplay
            if (manualAction) {
                startAutoplay();
            }
        }

        // --- Función para ir al siguiente slide ---
        function nextSlide(manualClick = false) { // Acepta un parámetro opcional
            const nextIndex = (currentIndex + 1) % slides.length;
            // Pasa 'manualClick' a goToSlide si se hizo clic en la imagen
            goToSlide(nextIndex, manualClick);
        }

        // --- Función para iniciar el autoplay ---
        function startAutoplay() {
            clearInterval(slideInterval);
            slideInterval = setInterval(() => nextSlide(false), AUTOPLAY_DURATION); // Autoplay no es manual
        }

        // --- Función de Inicialización ---
        function initSlider() {
            dotsContainer.innerHTML = '';
            dots = [];

            slides.forEach((slide, i) => {
                const dot = document.createElement('div');
                dot.classList.add('pagination-dot');
                dot.dataset.index = i;

                dot.addEventListener('click', () => {
                    goToSlide(i, true); // Clic en punto es manual
                });

                dotsContainer.appendChild(dot);
                dots.push(dot);
            });

            // Añadir event listener a CADA contenedor de imágenes
            slideImagesContainers.forEach(container => {
                container.addEventListener('click', () => {
                    nextSlide(true); // Clic en imagen es manual
                });
            });


            goToSlide(0); // Inicia en el primer slide
            startAutoplay();
        }

        initSlider();
    }
    

}); // Fin del DOMContentLoaded