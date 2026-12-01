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

eval("{const modal = __webpack_require__(/*! ./modules/modal */ \"./src/modules/modal.js\");\r\n\r\nmodal();\n\n//# sourceURL=webpack://json-sever__lesson/./src/index.js?\n}");

/***/ },

/***/ "./src/modules/modal.js"
/*!******************************!*\
  !*** ./src/modules/modal.js ***!
  \******************************/
(module) {

eval("{  const modal = () => {\r\n  const btnNumber = document.querySelectorAll('.btn-number');\r\n  const modalNumber = document.querySelector('.header-modal');\r\n  const overlay = document.querySelector('.overlay');\r\n  const closeBtn = document.querySelector('.header-modal__close');\r\n\r\n  const btnMeter = document.querySelectorAll('.btn-meter');\r\n  const modalMeter = document.querySelector('.services-modal');\r\n  const closeBtnMeter = document.querySelector('.services-modal__close');\r\n\r\n   const closeModal = () => {\r\n    modalNumber.style.display = \"none\";\r\n    overlay.style.display = \"none\";\r\n    modalMeter.style.display = \"none\";\r\n  };\r\n\r\n     btnNumber.forEach((btn) => {\r\n    btn.addEventListener(\"click\", () => {\r\n      modalNumber.style.display = \"block\";\r\n      overlay.style.display = \"block\";\r\n\r\n    \r\n     \r\n    });\r\n  });\r\n\r\n  btnMeter.forEach((btn) => {\r\n    btn.addEventListener('click', () => {\r\n      modalMeter.style.display = 'block';\r\n      overlay.style.display = 'block';\r\n\r\n    \r\n     \r\n    });\r\n  });\r\n\r\n  closeBtn.addEventListener('click', closeModal);\r\n  closeBtnMeter.addEventListener('click', closeModal);\r\n   \r\n\r\n\r\n   console.log(btnMeter);\r\n//    console.log(btnNumber);\r\n//    console.log(modalNumber);\r\n};\r\n\r\nmodule.exports = modal;\r\n\n\n//# sourceURL=webpack://json-sever__lesson/./src/modules/modal.js?\n}");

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