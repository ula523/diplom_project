const certificate = () => {

 const links = document.querySelectorAll(".sertificate-document");
  const modal = document.createElement("dialog");
  const image = document.createElement("img");
  const style = document.createElement("style");

  modal.className = "certificate-modal";

  style.textContent = `
    .certificate-modal::backdrop {
      background: rgba(0, 0, 0, 0.8);
    }
  `;

  document.head.append(style);

  modal.style.cssText = "border: none; padding: 0;";
  image.style.cssText = "display: block; max-width: 85vw; max-height: 85vh;";

  modal.append(image);
  document.body.append(modal);

  links.forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();

      image.src = link.href;
      image.alt = "Сертификат";
      modal.showModal();
    });
  });

  modal.addEventListener("click", () => {
    modal.close();
  });


};

module.exports = certificate;