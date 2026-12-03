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

eval("{const slider = () => {\r\n \r\n  const createSlider = ({\r\n    section,\r\n    viewport,\r\n    track,\r\n    slides,\r\n    desktopCount,\r\n    prevSelector,\r\n    nextSelector,\r\n  }) => {\r\n    \r\n\r\n    const prevButton = section.querySelector(prevSelector);\r\n    const nextButton = section.querySelector(nextSelector);\r\n\r\n    let currentSlide = 0;\r\n    let visibleSlides = 1;\r\n    let slideWidth = 0;\r\n    let timer;\r\n    let isHovered = false;\r\n\r\n    Object.assign(viewport.style, {\r\n      overflow: \"hidden\",\r\n      width: \"100%\",\r\n      minWidth: \"0\",\r\n      padding: \"0\",\r\n      boxSizing: \"border-box\",\r\n    });\r\n\r\n    Object.assign(track.style, {\r\n      display: \"flex\",\r\n      flexWrap: \"nowrap\",\r\n      justifyContent: \"flex-start\",\r\n      width: \"100%\",\r\n      maxWidth: \"none\",\r\n      gap: \"0\",\r\n      margin: \"0\",\r\n      padding: \"0\",\r\n    });\r\n\r\n    const moveSlider = () => {\r\n      track.style.transform =\r\n        `translateX(-${currentSlide * slideWidth}px)`;\r\n    };\r\n\r\n    const getMaxSlide = () =>\r\n      Math.max(0, slides.length - visibleSlides);\r\n\r\n    const nextSlide = () => {\r\n      const maxSlide = getMaxSlide();\r\n\r\n      currentSlide = currentSlide >= maxSlide\r\n        ? 0\r\n        : Math.min(currentSlide + visibleSlides, maxSlide);\r\n\r\n      moveSlider();\r\n    };\r\n\r\n    const prevSlide = () => {\r\n      currentSlide = currentSlide === 0\r\n        ? getMaxSlide()\r\n        : Math.max(currentSlide - visibleSlides, 0);\r\n\r\n      moveSlider();\r\n    };\r\n\r\n    const stopAutoSlide = () => {\r\n      clearInterval(timer);\r\n    };\r\n\r\n    const startAutoSlide = () => {\r\n      stopAutoSlide();\r\n\r\n      if (isHovered || getMaxSlide() === 0) return;\r\n\r\n      timer = setInterval(nextSlide, 2000);\r\n    };\r\n\r\n    const setSliderSize = () => {\r\n      visibleSlides = window.innerWidth >= 576 ? desktopCount : 1;\r\n      slideWidth = viewport.clientWidth / visibleSlides;\r\n\r\n      slides.forEach((slide) => {\r\n        Object.assign(slide.style, {\r\n          display: \"block\",\r\n          flex: `0 0 ${slideWidth}px`,\r\n          width: `${slideWidth}px`,\r\n          minWidth: \"0\",\r\n          maxWidth: \"none\",\r\n          float: \"none\",\r\n          margin: \"0\",\r\n          boxSizing: \"border-box\",\r\n        });\r\n      });\r\n\r\n      currentSlide = 0;\r\n\r\n      track.style.transition = \"none\";\r\n      moveSlider();\r\n\r\n    \r\n      void track.offsetWidth;\r\n      track.style.transition = \"transform 0.4s ease\";\r\n\r\n      startAutoSlide();\r\n    };\r\n\r\n    if (nextButton) {\r\n      nextButton.addEventListener(\"click\", (event) => {\r\n        event.preventDefault();\r\n\r\n        nextSlide();\r\n        startAutoSlide();\r\n      });\r\n    }\r\n\r\n    if (prevButton) {\r\n      prevButton.addEventListener(\"click\", (event) => {\r\n        event.preventDefault();\r\n\r\n        prevSlide();\r\n        startAutoSlide();\r\n      });\r\n    }\r\n\r\n    section.addEventListener(\"mouseenter\", () => {\r\n      isHovered = true;\r\n      stopAutoSlide();\r\n    });\r\n\r\n    section.addEventListener(\"mouseleave\", () => {\r\n      isHovered = false;\r\n      startAutoSlide();\r\n    });\r\n\r\n    window.addEventListener(\"resize\", setSliderSize);\r\n\r\n    setSliderSize();\r\n  };\r\n\r\n  //Выгоды для клиентов - 3 карточки от 576px\r\n  const benefits = document.querySelector(\"#benefits\");\r\n\r\n  if (benefits) {\r\n    createSlider({\r\n      section: benefits,\r\n      viewport: benefits.querySelector(\".benefits-inner\"),\r\n      track: benefits.querySelector(\".benefits-wrap\"),\r\n      slides: [...benefits.querySelectorAll(\".benefits__item\")],\r\n      desktopCount: 3,\r\n      prevSelector: \".benefits__arrow--left\",\r\n      nextSelector: \".benefits__arrow--right\",\r\n    });\r\n  }\r\n\r\n  // Наши услуги - 2 карточки от 576px\r\n  const services = document.querySelector(\"#services\");\r\n  const servicesRow = services?.querySelector(\".row\");\r\n\r\n  if (servicesRow) {\r\n    \r\n    const slides = [...servicesRow.children].filter((element) =>\r\n      element.querySelector(\".service-block\")\r\n    );\r\n\r\n    if (!slides.length) return;\r\n\r\n     \r\n    const viewport = document.createElement(\"div\");\r\n    const track = document.createElement(\"div\");\r\n\r\n    viewport.className = \"services-slider\";\r\n    track.className = \"services-slider__track\";\r\n\r\n    servicesRow.insertBefore(viewport, slides[0]);\r\n    viewport.append(track);\r\n\r\n    \r\n    slides.forEach((slide) => track.append(slide));\r\n\r\n   \r\n    servicesRow.style.display = \"block\";\r\n\r\n    createSlider({\r\n      section: services,\r\n      viewport,\r\n      track,\r\n      slides,\r\n      desktopCount: 2,\r\n      prevSelector: \".services__arrow--left\",\r\n      nextSelector: \".services__arrow--right\",\r\n    });\r\n  }\r\n};\r\n\r\nmodule.exports = slider;\n\n//# sourceURL=webpack://json-sever__lesson/./src/modules/slider.js?\n}");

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