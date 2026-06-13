import $ from 'jquery';

export function initCards() {
  const allCardsLists = document.querySelectorAll('.cards__list');

  if (allCardsLists.length === 0) return;

  allCardsLists.forEach((cardsList, index) => {
    if (!$(cardsList).hasClass('slick-initialized')) {
      const cardsItems = cardsList.querySelectorAll('.cards__item');
      const slidesToShow = Math.min(3, cardsItems.length);
      const slidesToScroll = Math.min(3, cardsItems.length);

      $(cardsList).slick({
        slidesToShow: slidesToShow,
        slidesToScroll: slidesToScroll,
        infinite: cardsItems.length > slidesToShow,
        centerMode: false,
        variableWidth: false,
        dots: true,
        arrows: true,
        responsive: [
          {
            breakpoint: 1024,
            settings: {
              slidesToShow: Math.min(2, cardsItems.length),
              slidesToScroll: Math.min(2, cardsItems.length),
            },
          },
          {
            breakpoint: 768,
            settings: {
              slidesToShow: 1,
              slidesToScroll: 1,
            },
          },
        ],
      });
    }
  });
}
