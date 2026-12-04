const timer = (deadline) => {
  const timerDays = document.querySelectorAll(".count_1 > span");
  const timerHours = document.querySelectorAll(".count_2 > span");
  const timerMinutes = document.querySelectorAll(".count_3 > span");
  const timerSeconds = document.querySelectorAll(".count_4 > span");

  const dateStop = new Date(deadline).getTime();

  if (Number.isNaN(dateStop)) {
    console.error("Неверная дата окончания таймера:", deadline);
    return;
  }

  const getTimerRemaining = () => {
    const dateNow = Date.now();

    
    const timeRemaining = Math.max(
      0,
      Math.floor((dateStop - dateNow) / 1000)
    );

    const days = Math.floor(timeRemaining / 60 / 60 / 24);
    const hours = Math.floor((timeRemaining / 60 / 60) % 24);
    const minutes = Math.floor((timeRemaining / 60) % 60);
    const seconds = timeRemaining % 60;

    return {
      timeRemaining,
      days,
      hours,
      minutes,
      seconds,
    };
  };

   
  const setValue = (elements, value) => {
    elements.forEach((element) => {
      element.textContent = String(value).padStart(2, "0");
    });
  };

  const updateClock = () => {
    const time = getTimerRemaining();

    setValue(timerDays, time.days);
    setValue(timerHours, time.hours);
    setValue(timerMinutes, time.minutes);
    setValue(timerSeconds, time.seconds);

    if (time.timeRemaining === 0) {
      clearInterval(interval);
    }
  };

  
  const interval = setInterval(updateClock, 1000);

  
  updateClock();
};

module.exports = timer;