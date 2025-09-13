import { Swiper } from 'swiper';
import 'swiper/css';
import { Navigation, EffectFade } from 'swiper/modules';
import 'swiper/css/navigation';
import 'swiper/css/effect-fade';
import 'swiper/css/pagination';



document.querySelectorAll('.btn-prev, .btn-next').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.currentTarget.blur();
  });
});

let swiperReviewsInstance = null;

const initReviewsSwiper = () => {
  const container = document.querySelector('.swiper-reviews');
  if (!container) return;

  const isDesktop = window.innerWidth > 1442;

  if (isDesktop && !swiperReviewsInstance) {
    swiperReviewsInstance = new Swiper(container, {
      modules: [Navigation],
      navigation: {
        nextEl: '.btn-next-reviews',
        prevEl: '.btn-prev-reviews',
      },

      loop: true,
      centeredSlides: true,
      spaceBetween: 36,
      speed: 800,
      slidesPerView: 3,
      initialSlide: 2,
    });
  } else if (!isDesktop && swiperReviewsInstance) {
    swiperReviewsInstance.destroy(true, true);
    swiperReviewsInstance = null;
  }
};

window.addEventListener('resize', () => {
  initReviewsSwiper();
});

window.addEventListener('load', initReviewsSwiper);
