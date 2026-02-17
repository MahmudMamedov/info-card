// Ждем полной загрузки DOM
document.addEventListener('DOMContentLoaded', function() {

    // 1. Устанавливаем текущий год в футере
    document.getElementById('currentYear').textContent = new Date().getFullYear();

    // 2. Плавная прокрутка для навигационных ссылок
    const navLinks = document.querySelectorAll('.nav-link, .footer-links a, .hero-buttons a');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            // Если это якорная ссылка (начинается с #)
            if(targetId.startsWith('#')) {
                const targetElement = document.querySelector(targetId);
                if(targetElement) {
                    // Плавная прокрутка к элементу
                    window.scrollTo({
                        top: targetElement.offsetTop - 80, // Учитываем высоту фиксированного хедера
                        behavior: 'smooth'
                    });

                    // Обновляем активный пункт меню (только для основных ссылок навигации)
                    if(this.classList.contains('nav-link')) {
                        document.querySelectorAll('.nav-link').forEach(item => item.classList.remove('active'));
                        this.classList.add('active');
                    }
                }
            }
        });
    });

    // 3. Меню-бургер для мобильных устройств
    const menuToggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('.nav');

    if(menuToggle) {
        menuToggle.addEventListener('click', function() {
            nav.classList.toggle('active');
            // Меняем иконку
            const icon = this.querySelector('i');
            if(nav.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });

        // Закрываем меню при клике на ссылку
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                nav.classList.remove('active');
                menuToggle.querySelector('i').classList.remove('fa-times');
                menuToggle.querySelector('i').classList.add('fa-bars');
            });
        });
    }

    // 4. Обработка формы (имитация отправки)
    const contactForm = document.getElementById('contactForm');
    if(contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Собираем данные формы (в реальном проекте здесь был бы fetch на сервер)
            const formData = new FormData(this);
            const name = formData.get('...'); // Здесь нужно указать name инпутов
            
            // Просто показываем alert для демо
            alert('Сообщение отправлено! (Это демо, в реальном проекте данные ушли бы на сервер)');
            this.reset(); // Очищаем форму
        });
    }

    // 5. Подсветка активного раздела при прокрутке
    const sections = document.querySelectorAll('section[id]');
    
    function highlightNavOnScroll() {
        let scrollY = window.pageYOffset;
        
        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100;
            const sectionId = section.getAttribute('id');
            const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
            
            if(scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                if(navLink) {
                    document.querySelectorAll('.nav-link').forEach(item => item.classList.remove('active'));
                    navLink.classList.add('active');
                }
            }
        });
    }

    window.addEventListener('scroll', highlightNavOnScroll);

    // 6. Анимация появления элементов при скролле (простая реализация)
    const animateOnScroll = function() {
        const elements = document.querySelectorAll('.skill-card, .about-content > *');
        
        elements.forEach(el => {
            const elementPosition = el.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.2;
            
            if(elementPosition < screenPosition) {
                el.style.opacity = '1';
                el.style.transform = 'translateY(0)';
            }
        });
    };

    // Устанавливаем начальные стили для анимации
    document.querySelectorAll('.skill-card, .about-content > *').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    });

    window.addEventListener('scroll', animateOnScroll);
    // Запускаем один раз при загрузке
    animateOnScroll();
});