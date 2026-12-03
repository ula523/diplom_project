const slider = () => {
  const section = document.querySelector("#benefits");

  const sliderBlock = section.querySelector(".benefits-inner");
  const sliderLine = section.querySelector(".benefits-wrap");
  const slides = section.querySelectorAll(".benefits__item");

  const prevButton = section.querySelector(".benefits__arrow--left");
  const nextButton = section.querySelector(".benefits__arrow--right");

  let currentSlide = 0;
  let visibleSlides = 3;
  let slideWidth = 0;
  let timer;

 
  sliderBlock.style.overflow = "hidden";
  sliderBlock.style.padding = "0";
  sliderBlock.style.minWidth = "0";

   
  sliderLine.style.display = "flex";
  sliderLine.style.flexWrap = "nowrap";
  sliderLine.style.justifyContent = "flex-start";
  sliderLine.style.width = "100%";
  sliderLine.style.maxWidth = "none";
  sliderLine.style.gap = "0";
  sliderLine.style.margin = "0";
  sliderLine.style.padding = "0";

  function moveSlider() {
    sliderLine.style.transform =
      `translateX(-${currentSlide * slideWidth}px)`;
  }

  function setSliderSize() {
    if (window.innerWidth >= 576) {
      visibleSlides = 3;
    } else {
      visibleSlides = 1;
    }

    slideWidth = sliderBlock.clientWidth / visibleSlides;

    slides.forEach((slide) => {
      slide.style.display = "block";
      slide.style.flex = `0 0 ${slideWidth}px`;
      slide.style.width = `${slideWidth}px`;
      slide.style.minWidth = "0";
      slide.style.maxWidth = "none";
      slide.style.margin = "0";
      slide.style.boxSizing = "border-box";
    });

    currentSlide = 0;

    sliderLine.style.transition = "none";
    moveSlider();

    
    void sliderLine.offsetWidth;
    sliderLine.style.transition = "transform 0.4s ease";
  }

  function nextSlide() {
    const maxSlide = Math.max(0, slides.length - visibleSlides);

    if (currentSlide >= maxSlide) {
      currentSlide = 0;
    } else {
      currentSlide = Math.min(
        currentSlide + visibleSlides,
        maxSlide
      );
    }

    moveSlider();
  }

  function prevSlide() {
    const maxSlide = Math.max(0, slides.length - visibleSlides);

    if (currentSlide === 0) {
      currentSlide = maxSlide;
    } else {
      currentSlide = Math.max(currentSlide - visibleSlides, 0);
    }

    moveSlider();
  }

  function startAutoSlide() {
    clearInterval(timer);
    timer = setInterval(nextSlide, 2000);
  }

  if (nextButton) {
    nextButton.addEventListener("click", (event) => {
      event.preventDefault();
      nextSlide();
      startAutoSlide();
    });
  }

  if (prevButton) {
    prevButton.addEventListener("click", (event) => {
      event.preventDefault();
      prevSlide();
      startAutoSlide();
    });
  }

  window.addEventListener("resize", setSliderSize);

  setSliderSize();
  startAutoSlide();
};

module.exports = slider;