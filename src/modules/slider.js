const slider = () => {
 
  const createSlider = ({
    section,
    viewport,
    track,
    slides,
    desktopCount,
    prevSelector,
    nextSelector,
  }) => {
    

    const prevButton = section.querySelector(prevSelector);
    const nextButton = section.querySelector(nextSelector);

    let currentSlide = 0;
    let visibleSlides = 1;
    let slideWidth = 0;
    let timer;
    let isHovered = false;

    Object.assign(viewport.style, {
      overflow: "hidden",
      width: "100%",
      minWidth: "0",
      padding: "0",
      boxSizing: "border-box",
    });

    Object.assign(track.style, {
      display: "flex",
      flexWrap: "nowrap",
      justifyContent: "flex-start",
      width: "100%",
      maxWidth: "none",
      gap: "0",
      margin: "0",
      padding: "0",
    });

    const moveSlider = () => {
      track.style.transform =
        `translateX(-${currentSlide * slideWidth}px)`;
    };

    const getMaxSlide = () =>
      Math.max(0, slides.length - visibleSlides);

    const nextSlide = () => {
      const maxSlide = getMaxSlide();

      currentSlide = currentSlide >= maxSlide
        ? 0
        : Math.min(currentSlide + visibleSlides, maxSlide);

      moveSlider();
    };

    const prevSlide = () => {
      currentSlide = currentSlide === 0
        ? getMaxSlide()
        : Math.max(currentSlide - visibleSlides, 0);

      moveSlider();
    };

    const stopAutoSlide = () => {
      clearInterval(timer);
    };

    const startAutoSlide = () => {
      stopAutoSlide();

      if (isHovered || getMaxSlide() === 0) return;

      timer = setInterval(nextSlide, 2000);
    };

    const setSliderSize = () => {
      visibleSlides = window.innerWidth >= 576 ? desktopCount : 1;
      slideWidth = viewport.clientWidth / visibleSlides;

      slides.forEach((slide) => {
        Object.assign(slide.style, {
          display: "block",
          flex: `0 0 ${slideWidth}px`,
          width: `${slideWidth}px`,
          minWidth: "0",
          maxWidth: "none",
          float: "none",
          margin: "0",
          boxSizing: "border-box",
        });
      });

      currentSlide = 0;

      track.style.transition = "none";
      moveSlider();

    
      void track.offsetWidth;
      track.style.transition = "transform 0.4s ease";

      startAutoSlide();
    };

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

    section.addEventListener("mouseenter", () => {
      isHovered = true;
      stopAutoSlide();
    });

    section.addEventListener("mouseleave", () => {
      isHovered = false;
      startAutoSlide();
    });

    window.addEventListener("resize", setSliderSize);

    setSliderSize();
  };

  //Выгоды для клиентов - 3 карточки от 576px
  const benefits = document.querySelector("#benefits");

  if (benefits) {
    createSlider({
      section: benefits,
      viewport: benefits.querySelector(".benefits-inner"),
      track: benefits.querySelector(".benefits-wrap"),
      slides: [...benefits.querySelectorAll(".benefits__item")],
      desktopCount: 3,
      prevSelector: ".benefits__arrow--left",
      nextSelector: ".benefits__arrow--right",
    });
  }

  // Наши услуги - 2 карточки от 576px
  const services = document.querySelector("#services");
  const servicesRow = services?.querySelector(".row");

  if (servicesRow) {
    
    const slides = [...servicesRow.children].filter((element) =>
      element.querySelector(".service-block")
    );

    if (!slides.length) return;

     
    const viewport = document.createElement("div");
    const track = document.createElement("div");

    viewport.className = "services-slider";
    track.className = "services-slider__track";

    servicesRow.insertBefore(viewport, slides[0]);
    viewport.append(track);

    
    slides.forEach((slide) => track.append(slide));

   
    servicesRow.style.display = "block";

    createSlider({
      section: services,
      viewport,
      track,
      slides,
      desktopCount: 2,
      prevSelector: ".services__arrow--left",
      nextSelector: ".services__arrow--right",
    });
  }
};

module.exports = slider;