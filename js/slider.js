
document.addEventListener('DOMContentLoaded', function () {
    var slider = document.querySelector('.slider');
    var slides = document.querySelectorAll('.slide');
    var prevBtn = document.querySelector('.slider-prev');
    var nextBtn = document.querySelector('.slider-next');
    var dots = document.querySelectorAll('.dot');

    if (!slider || slides.length === 0) return;

    var currentSlide = 0;
    var slideCount = slides.length;
    var slideInterval;

    function goToSlide(n) {
        if (n >= slideCount) n = 0;
        if (n < 0) n = slideCount - 1;

        currentSlide = n;
        slider.style.transform = 'translateX(-' +

            (currentSlide * 100) + '%)';

        for (var i = 0; i < dots.length; i++) {
            if (i === currentSlide) {
                dots[i].className += ' active';
            } else {
                dots[i].className = dots[i].className.replace(' active', '');
            }
        }
    }

    function startSlideShow() {
        stopSlideShow();
        slideInterval = setInterval(function () {
            goToSlide(currentSlide + 1);
        }, 4000);
    }

    function stopSlideShow() {
        if (slideInterval) {
            clearInterval(slideInterval);
            slideInterval = null;
        }

    }

    if (prevBtn) {
        prevBtn.onclick = function () {
            stopSlideShow();
            goToSlide(currentSlide - 1);
            startSlideShow();
        };
    }

    if (nextBtn) {
        nextBtn.onclick = function () {
            stopSlideShow();
            goToSlide(currentSlide + 1);
            startSlideShow();
        };
    }

    for (var i = 0; i < dots.length; i++) {
        dots[i].onclick = (function (index) {
            return function () {
                stopSlideShow();
                goToSlide(index);
                startSlideShow();

            };
        })(i);
    }

    startSlideShow();

    if (slider) {
        slider.onmouseenter = stopSlideShow;
        slider.onmouseleave = startSlideShow;
    }
});