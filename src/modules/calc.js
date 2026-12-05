const calc = () => {
  const calcType = document.getElementById("calc-type");
  const calcSquare = document.getElementById("calc-input");
  const calcTypeMaterial = document.getElementById("calc-type-material");
  const calcTotal = document.getElementById("calc-total");
  const calcBlock = document.getElementById("calc");

  if (
    !calcBlock ||
    !calcType ||
    !calcSquare ||
    !calcTypeMaterial ||
    !calcTotal
  ) {
    return;
  }

  // в #calc-input только цифры

  const filterDigits = (value) => value.replace(/\D/g, "");

  const countCalc = () => {
    calcSquare.value = filterDigits(calcSquare.value);

    const area = parseInt(calcSquare.value, 10);
    const type = parseFloat(calcType.value);
    const material = parseFloat(calcTypeMaterial.value);

    if (
      !Number.isFinite(area) ||
      !Number.isFinite(type) ||
      !Number.isFinite(material)
    ) {
      calcTotal.value = "";
      return;
    }

    //   площадь * value типа балкона * value типа материала
    calcTotal.value = Math.round(area * type * material);
  };

  calcBlock.addEventListener("input", (e) => {
    if (
      e.target === calcType ||
      e.target === calcSquare ||
      e.target === calcTypeMaterial
    ) {
      countCalc();
    }
  });
};

module.exports = calc;
