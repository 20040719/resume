$(document).ready(function() {
    $('a[href^="#"]').on('click', function(event) {
        if (this.hash !== '') {
            event.preventDefault();
            const hash = this.hash;
            $('html, body').animate({
                scrollTop: $(hash).offset().top - 80
            }, 800, function() {
                window.location.hash = hash;
            });
        }
    });

    $(window).scroll(function() {
        const scroll = $(window).scrollTop();
        
        if (scroll >= 50) {
            $('.navbar').addClass('scrolled');
        } else {
            $('.navbar').removeClass('scrolled');
        }

        const sections = ['home', 'about', 'skills', 'experience', 'projects', 'contact'];
        sections.forEach(function(section) {
            const offset = $('#' + section).offset().top - 100;
            const height = $('#' + section).outerHeight();
            
            if (scroll >= offset && scroll < offset + height) {
                $('.nav-link').removeClass('active');
                $('.nav-link[href="#' + section + '"]').addClass('active');
            }
        });
    });

    $(window).scroll(function() {
        const scrollTop = $(window).scrollTop();
        
        if (scrollTop > 100) {
            $('.navbar').css('transform', 'translateY(-100%)');
        } else {
            $('.navbar').css('transform', 'translateY(0)');
        }
    });

    $('.navbar').css('transition', 'transform 0.3s ease');

    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                $(entry.target).addClass('fade-in');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.info-item, .skill-category, .timeline-card, .project-card, .contact-item').forEach(function(el) {
        observer.observe(el);
    });

    console.log('贾炫烽 - AI 训练师求职简历已加载完成');
});
