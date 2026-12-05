const modal = require("./modules/modal");
const slider = require("./modules/slider");
const timer = require("./modules/timer");
const scroll = require("./modules/scroll");
const certificate = require("./modules/certificate");
const calc = require("./modules/calc");
const sendForm = require("./modules/sendForm");



timer("1 january 2027"); //вызывает таймер и указывает дедлайн
modal();
slider();
scroll();
certificate();
calc();
sendForm({
  formId: "form1",
  someElem: [
    {
      type: "block",
      id: "total",
    },
  ],
});
sendForm({
  formId: "form2",
  someElem: [
    {
      type: "block",
      id: "total",
    },
  ],
});
sendForm({
  formId: "form3",
  someElem: [
    {
      type: "block",
      id: "total",
    },
  ],
});
sendForm({
  formId: "form4",
  someElem: [
    {
      type: "block",
      id: "total",
    },
  ],
});
sendForm({
  formId: "form5",
  someElem: [
    {
      type: "block",
      id: "total",
    },
  ],
});
sendForm({
  formId: "form6",
  someElem: [
    {
      type: "block",
      id: "total",
    },
  ],
});
