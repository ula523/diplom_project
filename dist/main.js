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

eval("{const modal = __webpack_require__(/*! ./modules/modal */ \"./src/modules/modal.js\");\r\nconst slider = __webpack_require__(/*! ./modules/slider */ \"./src/modules/slider.js\");\r\nconst timer = __webpack_require__(/*! ./modules/timer */ \"./src/modules/timer.js\");\r\nconst scroll = __webpack_require__(/*! ./modules/scroll */ \"./src/modules/scroll.js\");\r\nconst certificate = __webpack_require__(/*! ./modules/certificate */ \"./src/modules/certificate.js\");\r\nconst calc = __webpack_require__(/*! ./modules/calc */ \"./src/modules/calc.js\");\r\nconst sendForm = __webpack_require__(/*! ./modules/sendForm */ \"./src/modules/sendForm.js\");\r\n\r\n\r\n\r\ntimer(\"1 january 2027\"); //вызывает таймер и указывает дедлайн\r\nmodal();\r\nslider();\r\nscroll();\r\ncertificate();\r\ncalc();\r\nsendForm({\r\n  formId: \"form1\",\r\n  someElem: [\r\n    {\r\n      type: \"block\",\r\n      id: \"total\",\r\n    },\r\n  ],\r\n});\r\nsendForm({\r\n  formId: \"form2\",\r\n  someElem: [\r\n    {\r\n      type: \"block\",\r\n      id: \"total\",\r\n    },\r\n  ],\r\n});\r\nsendForm({\r\n  formId: \"form3\",\r\n  someElem: [\r\n    {\r\n      type: \"block\",\r\n      id: \"total\",\r\n    },\r\n  ],\r\n});\r\nsendForm({\r\n  formId: \"form4\",\r\n  someElem: [\r\n    {\r\n      type: \"block\",\r\n      id: \"total\",\r\n    },\r\n  ],\r\n});\r\nsendForm({\r\n  formId: \"form5\",\r\n  someElem: [\r\n    {\r\n      type: \"block\",\r\n      id: \"total\",\r\n    },\r\n  ],\r\n});\r\nsendForm({\r\n  formId: \"form6\",\r\n  someElem: [\r\n    {\r\n      type: \"block\",\r\n      id: \"total\",\r\n    },\r\n  ],\r\n});\r\n\n\n//# sourceURL=webpack://json-sever__lesson/./src/index.js?\n}");

/***/ },

/***/ "./src/modules/calc.js"
/*!*****************************!*\
  !*** ./src/modules/calc.js ***!
  \*****************************/
(module) {

eval("{const calc = () => {\r\n  const calcType = document.getElementById(\"calc-type\");\r\n  const calcSquare = document.getElementById(\"calc-input\");\r\n  const calcTypeMaterial = document.getElementById(\"calc-type-material\");\r\n  const calcTotal = document.getElementById(\"calc-total\");\r\n  const calcBlock = document.getElementById(\"calc\");\r\n\r\n  if (!calcBlock || !calcType || !calcSquare || !calcTypeMaterial || !calcTotal) { return; }\r\n\r\n  // в #calc-input только цифры \r\n  \r\n  const filterDigits = (value) => value.replace(/\\D/g, \"\");\r\n\r\n  const countCalc = () => {\r\n     \r\n    calcSquare.value = filterDigits(calcSquare.value);\r\n\r\n    const area = parseInt(calcSquare.value, 10);\r\n    const type = parseFloat(calcType.value);\r\n    const material = parseFloat(calcTypeMaterial.value);\r\n\r\n   \r\n    if (!Number.isFinite(area) || !Number.isFinite(type) || !Number.isFinite(material)) {\r\n      calcTotal.value = \"\";\r\n      return;\r\n    }\r\n\r\n    //   площадь * value типа балкона * value типа материала \r\n    calcTotal.value = Math.round(area * type * material);\r\n  };\r\n\r\n  calcBlock.addEventListener(\"input\", (e) => {\r\n    \r\n    if (\r\n      e.target === calcType ||\r\n      e.target === calcSquare ||\r\n      e.target === calcTypeMaterial\r\n    ) {\r\n      countCalc();\r\n    }\r\n  });\r\n};\r\n\r\nmodule.exports = calc;\n\n//# sourceURL=webpack://json-sever__lesson/./src/modules/calc.js?\n}");

/***/ },

/***/ "./src/modules/certificate.js"
/*!************************************!*\
  !*** ./src/modules/certificate.js ***!
  \************************************/
(module) {

eval("{const certificate = () => {\r\n\r\n const links = document.querySelectorAll(\".sertificate-document\");\r\n  const modal = document.createElement(\"dialog\");\r\n  const image = document.createElement(\"img\");\r\n  const style = document.createElement(\"style\");\r\n\r\n  modal.className = \"certificate-modal\";\r\n\r\n  style.textContent = `\r\n    .certificate-modal::backdrop {\r\n      background: rgba(0, 0, 0, 0.8);\r\n    }\r\n  `;\r\n\r\n  document.head.append(style);\r\n\r\n  modal.style.cssText = \"border: none; padding: 0;\";\r\n  image.style.cssText = \"display: block; max-width: 85vw; max-height: 85vh;\";\r\n\r\n  modal.append(image);\r\n  document.body.append(modal);\r\n\r\n  links.forEach((link) => {\r\n    link.addEventListener(\"click\", (event) => {\r\n      event.preventDefault();\r\n\r\n      image.src = link.href;\r\n      image.alt = \"Сертификат\";\r\n      modal.showModal();\r\n    });\r\n  });\r\n\r\n  modal.addEventListener(\"click\", () => {\r\n    modal.close();\r\n  });\r\n\r\n\r\n};\r\n\r\nmodule.exports = certificate;\n\n//# sourceURL=webpack://json-sever__lesson/./src/modules/certificate.js?\n}");

/***/ },

/***/ "./src/modules/modal.js"
/*!******************************!*\
  !*** ./src/modules/modal.js ***!
  \******************************/
(module) {

eval("{  const modal = () => {\r\n  const btnNumber = document.querySelectorAll('.btn-number');\r\n  const modalNumber = document.querySelector('.header-modal');\r\n  const overlay = document.querySelector('.overlay');\r\n  const closeBtn = document.querySelector('.header-modal__close');\r\n\r\n  const btnMeter = document.querySelectorAll('.btn-meter');\r\n  const modalMeter = document.querySelector('.services-modal');\r\n  const closeBtnMeter = document.querySelector('.services-modal__close');\r\n\r\n   const closeModal = () => {\r\n    modalNumber.style.display = \"none\";\r\n    overlay.style.display = \"none\";\r\n    modalMeter.style.display = \"none\";\r\n  };\r\n\r\n     btnNumber.forEach((btn) => {\r\n    btn.addEventListener(\"click\", () => {\r\n      modalNumber.style.display = \"block\";\r\n      overlay.style.display = \"block\";\r\n\r\n    \r\n     \r\n    });\r\n  });\r\n\r\n  btnMeter.forEach((btn) => {\r\n    btn.addEventListener('click', () => {\r\n      modalMeter.style.display = 'block';\r\n      overlay.style.display = 'block';\r\n\r\n    \r\n     \r\n    });\r\n  });\r\n\r\n  closeBtn.addEventListener('click', closeModal);\r\n  closeBtnMeter.addEventListener('click', closeModal);\r\n    \r\n\r\n};\r\n\r\nmodule.exports = modal;\r\n\n\n//# sourceURL=webpack://json-sever__lesson/./src/modules/modal.js?\n}");

/***/ },

/***/ "./src/modules/scroll.js"
/*!*******************************!*\
  !*** ./src/modules/scroll.js ***!
  \*******************************/
(module) {

eval("{const scroll = () => {\r\n  const button = document.querySelector(\".smooth-scroll\");\r\n  const firstSection = document.querySelector(\".section\");\r\n\r\n  const originalDisplay = button.style.display;\r\n\r\n  const updateButtonVisibility = () => {\r\n    const sectionBottom = firstSection.getBoundingClientRect().bottom;\r\n\r\n    button.style.display = sectionBottom <= 0\r\n      ? originalDisplay\r\n      : \"none\";\r\n  };\r\n\r\n  const scrollToTop = () => {\r\n    window.scrollTo({\r\n      top: 0,\r\n      behavior: \"smooth\",\r\n    });\r\n  };\r\n\r\n  button.addEventListener(\"click\", (event) => {\r\n    event.preventDefault();\r\n    scrollToTop();\r\n  });\r\n\r\n  window.addEventListener(\"scroll\", updateButtonVisibility, {\r\n    passive: true,\r\n  });\r\n\r\n  window.addEventListener(\"resize\", updateButtonVisibility);\r\n  window.addEventListener(\"load\", updateButtonVisibility);\r\n\r\n \r\n  updateButtonVisibility();\r\n\r\n \r\n \r\n};\r\n\r\nmodule.exports = scroll;\n\n//# sourceURL=webpack://json-sever__lesson/./src/modules/scroll.js?\n}");

/***/ },

/***/ "./src/modules/sendForm.js"
/*!*********************************!*\
  !*** ./src/modules/sendForm.js ***!
  \*********************************/
(module) {

eval("{const sendForm = ({ formId, someElem = [] }) => {\r\n\r\n  const typeName = document.querySelectorAll('input[name=\"fio\"]');\r\n  const typePhone = document.querySelectorAll('input[name=\"phone\"]');\r\n\r\n  typePhone.forEach(input => {\r\n    input.addEventListener(\"input\", e => {\r\n      e.target.value = e.target.value.replace(/[^0-9+()\\s-]/g, \"\");\r\n    });\r\n  });\r\n\r\n  typeName.forEach(input => {\r\n    input.addEventListener(\"input\", e => {\r\n      e.target.value = e.target.value.replace(/[^A-Za-zА-Яа-яЁё\\s]/g, \"\");\r\n    });\r\n  });\r\n\r\n  const form = document.getElementById(formId);\r\n  const statusBlock = document.createElement(\"div\");\r\n  const loadText = \"Загрузка...\";\r\n  const errorText = \"Ошибка...\";\r\n  const successText = \"Спасибо! Наш менеджер свяжется с вами.\";\r\n\r\n  const validate = list => {\r\n    let success = true;\r\n\r\n    list.forEach(input => {\r\n      const val = input.value.trim();\r\n\r\n      if (!val) {\r\n        success = false;\r\n        return;\r\n      }\r\n\r\n      if (input.name === \"fio\") {\r\n        if (!/^[а-яА-ЯёЁ]+(?:\\s+[а-яА-ЯёЁ]+){0,2}$/.test(val)) {\r\n          success = false;\r\n        }\r\n      }\r\n\r\n      if (input.name === \"phone\") {\r\n        if (!/^[0-9+()\\s-]{6,}$/.test(val)) {\r\n          success = false;\r\n        }\r\n      }\r\n    });\r\n\r\n    return success;\r\n  };\r\n\r\n  const sendData = data => {\r\n    return fetch(\"https://jsonplaceholder.typicode.com/posts\", {\r\n      method: \"POST\",\r\n      body: JSON.stringify(data),\r\n      headers: {\r\n        \"Content-Type\": \"application/json\",\r\n      },\r\n    }).then(res => {\r\n      if (!res.ok) throw new Error(\"HTTP \" + res.status);\r\n      return res.json();\r\n    });\r\n  };\r\n\r\n  const submitForm = () => {\r\n    const formElements = form.querySelectorAll(\"input, textarea, select\");\r\n    const formData = new FormData(form);\r\n    const formBody = {};\r\n\r\n    statusBlock.textContent = loadText;\r\n    form.append(statusBlock);\r\n\r\n    formData.forEach((val, key) => {\r\n      formBody[key] = val;\r\n    });\r\n\r\n    someElem.forEach(elem => {\r\n      const element = document.getElementById(elem.id);\r\n      if (!element) return;\r\n\r\n      if (elem.type === \"block\") {\r\n        formBody[elem.id] = element.textContent.trim();\r\n      } else if (elem.type === \"input\") {\r\n        formBody[elem.id] = element.value.trim();\r\n      }\r\n    });\r\n\r\n    const calcTotalEl = document.getElementById(\"calc-total\"); \r\n    if (calcTotalEl) { \r\n      formBody[\"calc-total\"] = calcTotalEl.value.trim(); \r\n    }\r\n\r\n    if (validate(formElements)) {\r\n      sendData(formBody)\r\n        .then(data => {\r\n          statusBlock.textContent = successText;\r\n\r\n          formElements.forEach(input => {\r\n            if (input.value !== undefined) input.value = \"\";\r\n          });\r\n        })\r\n        .catch(() => {\r\n          statusBlock.textContent = errorText;\r\n        });\r\n    } else {\r\n      alert(\"Данные не валидны!\");\r\n      statusBlock.textContent = \"\";\r\n    }\r\n  };\r\n\r\n  try {\r\n    if (!form) {\r\n      throw new Error(\"Верни форму\");\r\n    }\r\n    form.addEventListener(\"submit\", event => {\r\n      event.preventDefault();\r\n      submitForm();\r\n    });\r\n  } catch (error) {\r\n    console.log(error.message);\r\n  }\r\n};\r\n\r\nmodule.exports = sendForm;\n\n//# sourceURL=webpack://json-sever__lesson/./src/modules/sendForm.js?\n}");

/***/ },

/***/ "./src/modules/slider.js"
/*!*******************************!*\
  !*** ./src/modules/slider.js ***!
  \*******************************/
(module) {

eval("{const slider = () => {\r\n \r\n  const createSlider = ({\r\n    section,\r\n    viewport,\r\n    track,\r\n    slides,\r\n    desktopCount,\r\n    prevSelector,\r\n    nextSelector,\r\n  }) => {\r\n    \r\n\r\n    const prevButton = section.querySelector(prevSelector);\r\n    const nextButton = section.querySelector(nextSelector);\r\n\r\n    let currentSlide = 0;\r\n    let visibleSlides = 1;\r\n    let slideWidth = 0;\r\n    let timer;\r\n    let isHovered = false;\r\n\r\n    Object.assign(viewport.style, {\r\n      overflow: \"hidden\",\r\n      width: \"100%\",\r\n      minWidth: \"0\",\r\n      padding: \"0\",\r\n      boxSizing: \"border-box\",\r\n    });\r\n\r\n    Object.assign(track.style, {\r\n      display: \"flex\",\r\n      flexWrap: \"nowrap\",\r\n      justifyContent: \"flex-start\",\r\n      width: \"100%\",\r\n      maxWidth: \"none\",\r\n      gap: \"0\",\r\n      margin: \"0\",\r\n      padding: \"0\",\r\n    });\r\n\r\n    const moveSlider = () => {\r\n      track.style.transform =\r\n        `translateX(-${currentSlide * slideWidth}px)`;\r\n    };\r\n\r\n    const getMaxSlide = () =>\r\n      Math.max(0, slides.length - visibleSlides);\r\n\r\n    const nextSlide = () => {\r\n      const maxSlide = getMaxSlide();\r\n\r\n      currentSlide = currentSlide >= maxSlide\r\n        ? 0\r\n        : Math.min(currentSlide + visibleSlides, maxSlide);\r\n\r\n      moveSlider();\r\n    };\r\n\r\n    const prevSlide = () => {\r\n      currentSlide = currentSlide === 0\r\n        ? getMaxSlide()\r\n        : Math.max(currentSlide - visibleSlides, 0);\r\n\r\n      moveSlider();\r\n    };\r\n\r\n    const stopAutoSlide = () => {\r\n      clearInterval(timer);\r\n    };\r\n\r\n    const startAutoSlide = () => {\r\n      stopAutoSlide();\r\n\r\n      if (isHovered || getMaxSlide() === 0) return;\r\n\r\n      timer = setInterval(nextSlide, 2000);\r\n    };\r\n\r\n    const setSliderSize = () => {\r\n      visibleSlides = window.innerWidth >= 576 ? desktopCount : 1;\r\n      slideWidth = viewport.clientWidth / visibleSlides;\r\n\r\n      slides.forEach((slide) => {\r\n        Object.assign(slide.style, {\r\n          display: \"block\",\r\n          flex: `0 0 ${slideWidth}px`,\r\n          width: `${slideWidth}px`,\r\n          minWidth: \"0\",\r\n          maxWidth: \"none\",\r\n          float: \"none\",\r\n          margin: \"0\",\r\n          boxSizing: \"border-box\",\r\n        });\r\n      });\r\n\r\n      currentSlide = 0;\r\n\r\n      track.style.transition = \"none\";\r\n      moveSlider();\r\n\r\n    \r\n      void track.offsetWidth;\r\n      track.style.transition = \"transform 0.4s ease\";\r\n\r\n      startAutoSlide();\r\n    };\r\n\r\n    if (nextButton) {\r\n      nextButton.addEventListener(\"click\", (event) => {\r\n        event.preventDefault();\r\n\r\n        nextSlide();\r\n        startAutoSlide();\r\n      });\r\n    }\r\n\r\n    if (prevButton) {\r\n      prevButton.addEventListener(\"click\", (event) => {\r\n        event.preventDefault();\r\n\r\n        prevSlide();\r\n        startAutoSlide();\r\n      });\r\n    }\r\n\r\n    section.addEventListener(\"mouseenter\", () => {\r\n      isHovered = true;\r\n      stopAutoSlide();\r\n    });\r\n\r\n    section.addEventListener(\"mouseleave\", () => {\r\n      isHovered = false;\r\n      startAutoSlide();\r\n    });\r\n\r\n    window.addEventListener(\"resize\", setSliderSize);\r\n\r\n    setSliderSize();\r\n  };\r\n\r\n  //Выгоды для клиентов - 3 карточки от 576px\r\n  const benefits = document.querySelector(\"#benefits\");\r\n\r\n  if (benefits) {\r\n    createSlider({\r\n      section: benefits,\r\n      viewport: benefits.querySelector(\".benefits-inner\"),\r\n      track: benefits.querySelector(\".benefits-wrap\"),\r\n      slides: [...benefits.querySelectorAll(\".benefits__item\")],\r\n      desktopCount: 3,\r\n      prevSelector: \".benefits__arrow--left\",\r\n      nextSelector: \".benefits__arrow--right\",\r\n    });\r\n  }\r\n\r\n  // Наши услуги - 2 карточки от 576px\r\n  const services = document.querySelector(\"#services\");\r\n  const servicesRow = services?.querySelector(\".row\");\r\n\r\n  if (servicesRow) {\r\n    \r\n    const slides = [...servicesRow.children].filter((element) =>\r\n      element.querySelector(\".service-block\")\r\n    );\r\n\r\n    if (!slides.length) return;\r\n\r\n     \r\n    const viewport = document.createElement(\"div\");\r\n    const track = document.createElement(\"div\");\r\n\r\n    viewport.className = \"services-slider\";\r\n    track.className = \"services-slider__track\";\r\n\r\n    servicesRow.insertBefore(viewport, slides[0]);\r\n    viewport.append(track);\r\n\r\n    \r\n    slides.forEach((slide) => track.append(slide));\r\n\r\n   \r\n    servicesRow.style.display = \"block\";\r\n\r\n    createSlider({\r\n      section: services,\r\n      viewport,\r\n      track,\r\n      slides,\r\n      desktopCount: 2,\r\n      prevSelector: \".services__arrow--left\",\r\n      nextSelector: \".services__arrow--right\",\r\n    });\r\n  }\r\n};\r\n\r\nmodule.exports = slider;\n\n//# sourceURL=webpack://json-sever__lesson/./src/modules/slider.js?\n}");

/***/ },

/***/ "./src/modules/timer.js"
/*!******************************!*\
  !*** ./src/modules/timer.js ***!
  \******************************/
(module) {

eval("{const timer = (deadline) => {\r\n  const timerDays = document.querySelectorAll(\".count_1 > span\");\r\n  const timerHours = document.querySelectorAll(\".count_2 > span\");\r\n  const timerMinutes = document.querySelectorAll(\".count_3 > span\");\r\n  const timerSeconds = document.querySelectorAll(\".count_4 > span\");\r\n\r\n  const dateStop = new Date(deadline).getTime();\r\n\r\n  if (Number.isNaN(dateStop)) {\r\n    console.error(\"Неверная дата окончания таймера:\", deadline);\r\n    return;\r\n  }\r\n\r\n  const getTimerRemaining = () => {\r\n    const dateNow = Date.now();\r\n\r\n    \r\n    const timeRemaining = Math.max(\r\n      0,\r\n      Math.floor((dateStop - dateNow) / 1000)\r\n    );\r\n\r\n    const days = Math.floor(timeRemaining / 60 / 60 / 24);\r\n    const hours = Math.floor((timeRemaining / 60 / 60) % 24);\r\n    const minutes = Math.floor((timeRemaining / 60) % 60);\r\n    const seconds = timeRemaining % 60;\r\n\r\n    return {\r\n      timeRemaining,\r\n      days,\r\n      hours,\r\n      minutes,\r\n      seconds,\r\n    };\r\n  };\r\n\r\n   \r\n  const setValue = (elements, value) => {\r\n    elements.forEach((element) => {\r\n      element.textContent = String(value).padStart(2, \"0\");\r\n    });\r\n  };\r\n\r\n  const updateClock = () => {\r\n    const time = getTimerRemaining();\r\n\r\n    setValue(timerDays, time.days);\r\n    setValue(timerHours, time.hours);\r\n    setValue(timerMinutes, time.minutes);\r\n    setValue(timerSeconds, time.seconds);\r\n\r\n    if (time.timeRemaining === 0) {\r\n      clearInterval(interval);\r\n    }\r\n  };\r\n\r\n  \r\n  const interval = setInterval(updateClock, 1000);\r\n\r\n  \r\n  updateClock();\r\n};\r\n\r\nmodule.exports = timer;\n\n//# sourceURL=webpack://json-sever__lesson/./src/modules/timer.js?\n}");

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