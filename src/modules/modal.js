  const modal = () => {
  const btnNumber = document.querySelectorAll('.btn-number');
  const modalNumber = document.querySelector('.header-modal');
  const overlay = document.querySelector('.overlay');
  const closeBtn = document.querySelector('.header-modal__close');

  const btnMeter = document.querySelectorAll('.btn-meter');
  const modalMeter = document.querySelector('.services-modal');
  const closeBtnMeter = document.querySelector('.services-modal__close');

   const closeModal = () => {
    modalNumber.style.display = "none";
    overlay.style.display = "none";
    modalMeter.style.display = "none";
  };

     btnNumber.forEach((btn) => {
    btn.addEventListener("click", () => {
      modalNumber.style.display = "block";
      overlay.style.display = "block";

    
     
    });
  });

  btnMeter.forEach((btn) => {
    btn.addEventListener('click', () => {
      modalMeter.style.display = 'block';
      overlay.style.display = 'block';

    
     
    });
  });

  closeBtn.addEventListener('click', closeModal);
  closeBtnMeter.addEventListener('click', closeModal);
   


   console.log(btnMeter);
//    console.log(btnNumber);
//    console.log(modalNumber);
};

module.exports = modal;
