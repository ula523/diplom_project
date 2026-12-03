/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	var __webpack_modules__ = ({

/***/ "./src/index.js"
/*!**********************!*\
  !*** ./src/index.js ***!
  \**********************/
(__unused_webpack_module, __unused_webpack_exports, __webpack_require__) {

eval("{const modal = __webpack_require__(/*! ./modules/modal */ \"./src/modules/modal.js\");\r\nconst slider = __webpack_require__(/*! ./modules/slider */ \"./src/modules/slider.js\");\r\n\r\nmodal();\r\nslider();\n\n//# sourceURL=webpack://json-sever__lesson/./src/index.js?\n}");

/***/ },

/***/ "./src/modules/modal.js"
/*!******************************!*\
  !*** ./src/modules/modal.js ***!
  \******************************/
(module) {

eval("{  const modal = () => {\r\n  const btnNumber = document.querySelectorAll('.btn-number');\r\n  const modalNumber = document.querySelector('.header-modal');\r\n  const overlay = document.querySelector('.overlay');\r\n  const closeBtn = document.querySelector('.header-modal__close');\r\n\r\n  const btnMeter = document.querySelectorAll('.btn-meter');\r\n  const modalMeter = document.querySelector('.services-modal');\r\n  const closeBtnMeter = document.querySelector('.services-modal__close');\r\n\r\n   const closeModal = () => {\r\n    modalNumber.style.display = \"none\";\r\n    overlay.style.display = \"none\";\r\n    modalMeter.style.display = \"none\";\r\n  };\r\n\r\n     btnNumber.forEach((btn) => {\r\n    btn.addEventListener(\"click\", () => {\r\n      modalNumber.style.display = \"block\";\r\n      overlay.style.display = \"block\";\r\n\r\n    \r\n     \r\n    });\r\n  });\r\n\r\n  btnMeter.forEach((btn) => {\r\n    btn.addEventListener('click', () => {\r\n      modalMeter.style.display = 'block';\r\n      overlay.style.display = 'block';\r\n\r\n    \r\n     \r\n    });\r\n  });\r\n\r\n  closeBtn.addEventListener('click', closeModal);\r\n  closeBtnMeter.addEventListener('click', closeModal);\r\n   \r\n\r\n\r\n   console.log(btnMeter);\r\n//    console.log(btnNumber);\r\n//    console.log(modalNumber);\r\n};\r\n\r\nmodule.exports = modal;\r\n\n\n//# sourceURL=webpack://json-sever__lesson/./src/modules/modal.js?\n}");

/***/ },

/***/ "./src/modules/slider.js"
/*!*******************************!*\
  !*** ./src/modules/slider.js ***!
  \*******************************/
(module) {

eval("{const slider = () => {\r\n  const section = document.querySelector(\"#benefits\");\r\n\r\n  const sliderBlock = section.querySelector(\".benefits-inner\");\r\n  const sliderLine = section.querySelector(\".benefits-wrap\");\r\n  const slides = section.querySelectorAll(\".benefits__item\");\r\n\r\n  const prevButton = section.querySelector(\".benefits__arrow--left\");\r\n  const nextButton = section.querySelector(\".benefits__arrow--right\");\r\n\r\n  let currentSlide = 0;\r\n  let visibleSlides = 3;\r\n  let slideWidth = 0;\r\n  let timer;\r\n\r\n \r\n  sliderBlock.style.overflow = \"hidden\";\r\n  sliderBlock.style.padding = \"0\";\r\n  sliderBlock.style.minWidth = \"0\";\r\n\r\n   \r\n  sliderLine.style.display = \"flex\";\r\n  sliderLine.style.flexWrap = \"nowrap\";\r\n  sliderLine.style.justifyContent = \"flex-start\";\r\n  sliderLine.style.width = \"100%\";\r\n  sliderLine.style.maxWidth = \"none\";\r\n  sliderLine.style.gap = \"0\";\r\n  sliderLine.style.margin = \"0\";\r\n  sliderLine.style.padding = \"0\";\r\n\r\n  function moveSlider() {\r\n    sliderLine.style.transform =\r\n      `translateX(-${currentSlide * slideWidth}px)`;\r\n  }\r\n\r\n  function setSliderSize() {\r\n    if (window.innerWidth >= 576) {\r\n      visibleSlides = 3;\r\n    } else {\r\n      visibleSlides = 1;\r\n    }\r\n\r\n    slideWidth = sliderBlock.clientWidth / visibleSlides;\r\n\r\n    slides.forEach((slide) => {\r\n      slide.style.display = \"block\";\r\n      slide.style.flex = `0 0 ${slideWidth}px`;\r\n      slide.style.width = `${slideWidth}px`;\r\n      slide.style.minWidth = \"0\";\r\n      slide.style.maxWidth = \"none\";\r\n      slide.style.margin = \"0\";\r\n      slide.style.boxSizing = \"border-box\";\r\n    });\r\n\r\n    currentSlide = 0;\r\n\r\n    sliderLine.style.transition = \"none\";\r\n    moveSlider();\r\n\r\n    \r\n    void sliderLine.offsetWidth;\r\n    sliderLine.style.transition = \"transform 0.4s ease\";\r\n  }\r\n\r\n  function nextSlide() {\r\n    const maxSlide = Math.max(0, slides.length - visibleSlides);\r\n\r\n    if (currentSlide >= maxSlide) {\r\n      currentSlide = 0;\r\n    } else {\r\n      currentSlide = Math.min(\r\n        currentSlide + visibleSlides,\r\n        maxSlide\r\n      );\r\n    }\r\n\r\n    moveSlider();\r\n  }\r\n\r\n  function prevSlide() {\r\n    const maxSlide = Math.max(0, slides.length - visibleSlides);\r\n\r\n    if (currentSlide === 0) {\r\n      currentSlide = maxSlide;\r\n    } else {\r\n      currentSlide = Math.max(currentSlide - visibleSlides, 0);\r\n    }\r\n\r\n    moveSlider();\r\n  }\r\n\r\n  function startAutoSlide() {\r\n    clearInterval(timer);\r\n    timer = setInterval(nextSlide, 2000);\r\n  }\r\n\r\n  if (nextButton) {\r\n    nextButton.addEventListener(\"click\", (event) => {\r\n      event.preventDefault();\r\n      nextSlide();\r\n      startAutoSlide();\r\n    });\r\n  }\r\n\r\n  if (prevButton) {\r\n    prevButton.addEventListener(\"click\", (event) => {\r\n      event.preventDefault();\r\n      prevSlide();\r\n      startAutoSlide();\r\n    });\r\n  }\r\n\r\n  window.addEventListener(\"resize\", setSliderSize);\r\n\r\n  setSliderSize();\r\n  startAutoSlide();\r\n};\r\n\r\nmodule.exports = slider;\n\n//# sourceURL=webpack://json-sever__lesson/./src/modules/slider.js?\n}");

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	const __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		const cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		const module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		if (!(moduleId in __webpack_modules__)) {
/******/ 			delete __webpack_module_cache__[moduleId];
/******/ 			const e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	let __webpack_exports__ = __webpack_require__("./src/index.js");
/******/ 	
/******/ })()
;