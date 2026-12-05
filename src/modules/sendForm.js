const sendForm = ({ formId, someElem = [] }) => {
  const typeName = document.querySelectorAll('input[name="fio"]');
  const typePhone = document.querySelectorAll('input[name="phone"]');

  typePhone.forEach((input) => {
    input.addEventListener("input", (e) => {
      e.target.value = e.target.value.replace(/[^0-9+()\s-]/g, "");
    });
  });

  typeName.forEach((input) => {
    input.addEventListener("input", (e) => {
      e.target.value = e.target.value.replace(/[^A-Za-zА-Яа-яЁё\s]/g, "");
    });
  });

  const form = document.getElementById(formId);
  const statusBlock = document.createElement("div");
  const loadText = "Загрузка...";
  const errorText = "Ошибка...";
  const successText = "Спасибо! Наш менеджер свяжется с вами.";

  const validate = (list) => {
    let success = true;

    list.forEach((input) => {
      const val = input.value.trim();

      if (!val) {
        success = false;
        return;
      }

      if (input.name === "fio") {
        if (!/^[а-яА-ЯёЁ]+(?:\s+[а-яА-ЯёЁ]+){0,2}$/.test(val)) {
          success = false;
        }
      }

      if (input.name === "phone") {
        if (!/^[0-9+()\s-]{6,}$/.test(val)) {
          success = false;
        }
      }
    });

    return success;
  };

  const sendData = (data) => {
    return fetch("https://jsonplaceholder.typicode.com/posts", {
      method: "POST",
      body: JSON.stringify(data),
      headers: {
        "Content-Type": "application/json",
      },
    }).then((res) => {
      if (!res.ok) throw new Error("HTTP " + res.status);
      return res.json();
    });
  };

  const submitForm = () => {
    const formElements = form.querySelectorAll("input, textarea, select");
    const formData = new FormData(form);
    const formBody = {};

    statusBlock.textContent = loadText;
    form.append(statusBlock);

    formData.forEach((val, key) => {
      formBody[key] = val;
    });

    someElem.forEach((elem) => {
      const element = document.getElementById(elem.id);
      if (!element) return;

      if (elem.type === "block") {
        formBody[elem.id] = element.textContent.trim();
      } else if (elem.type === "input") {
        formBody[elem.id] = element.value.trim();
      }
    });

    const calcTotalEl = document.getElementById("calc-total");
    if (calcTotalEl) {
      formBody["calc-total"] = calcTotalEl.value.trim();
    }

    if (validate(formElements)) {
      sendData(formBody)
        .then((data) => {
          statusBlock.textContent = successText;

          formElements.forEach((input) => {
            if (input.value !== undefined) input.value = "";
          });
        })
        .catch(() => {
          statusBlock.textContent = errorText;
        });
    } else {
      alert("Данные не валидны!");
      statusBlock.textContent = "";
    }
  };

  try {
    if (!form) {
      throw new Error("Верни форму");
    }
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      submitForm();
    });
  } catch (error) {
    console.log(error.message);
  }
};

module.exports = sendForm;
