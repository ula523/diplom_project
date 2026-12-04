const scroll = () => {
  const button = document.querySelector(".smooth-scroll");
  const firstSection = document.querySelector(".section");

  const originalDisplay = button.style.display;

  const updateButtonVisibility = () => {
    const sectionBottom = firstSection.getBoundingClientRect().bottom;

    button.style.display = sectionBottom <= 0
      ? originalDisplay
      : "none";
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  button.addEventListener("click", (event) => {
    event.preventDefault();
    scrollToTop();
  });

  window.addEventListener("scroll", updateButtonVisibility, {
    passive: true,
  });

  window.addEventListener("resize", updateButtonVisibility);
  window.addEventListener("load", updateButtonVisibility);

 
  updateButtonVisibility();

 
 
};

module.exports = scroll;