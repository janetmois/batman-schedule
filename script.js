const musicButton = document.querySelector("#ready");
musicButton.addEventListener("click", function () {
  document.querySelector("#myAudio").play();
});
let newDay = document.querySelector("#stop");

const inputField = document.querySelector("#inputField");
const button = document.querySelector("#btn");
const toDoContainer = document.querySelector(".toDoContainer");

/* список дел по кнопке */
btn.addEventListener("click", function () {
  const item = document.createElement("li");
  item.innerText = inputField.value;
  if (inputField.value.length === 0) {
    return false;
  }
  inputField.value = "";
  item.classList.add("toDoAdded");
  toDoContainer.appendChild(item);

  item.addEventListener("click", function () {
    item.classList.add("toDoComplited");
  });
  item.addEventListener("dblclick", function () {
    toDoContainer.removeChild(item);
  });
});
/* список дел по Enter */
inputField.addEventListener("keypress", (e) => {
  if (e.keyCode === 13) {
    const item = document.createElement("li");
    item.innerText = inputField.value;
    if (inputField.value.length === 0) {
      return false;
    }
    inputField.value = "";
    item.classList.add("toDoAdded");
    toDoContainer.appendChild(item);

    item.addEventListener("click", function () {
      item.classList.add("toDoComplited");
    });
    item.addEventListener("dblclick", function () {
      toDoContainer.removeChild(item);
    });
  }
});

/* таймер по кнопке*/
let buttonTime = document.querySelector("#btnTime");
buttonTime.addEventListener("click", () => {
  const timer = document.querySelector("#inputTime").value;
  inputTime.value = "";
  if (isNaN(timer)) {
    alert("Введите, пожалуйста, число");
  }
  let amountTime = timer * 60;
  function calculateTime() {
    if (timer >= 0) {
      const countdown = document.querySelector("#countdown");
      let minutes = Math.floor(amountTime / 60);
      let seconds = amountTime % 60;
      if (seconds < 10) {
        seconds = "0" + seconds;
      }
      countdown.textContent = `${minutes} : ${seconds}`;
      amountTime--;
      if (amountTime < 0) {
        stopTime();
        amountTime = 0;
      }
      function stopTime() {
        clearInterval(timeId);
      }
      if ((buttonTime = "clicked" && timer >= 0)) {
        countdown.style.display = "block";
        newDay.style.display = "block";
      }
    }
  }
  let timeId = setInterval(calculateTime, 1000);
});

/* таймер по Enter */
inputTime.addEventListener("keypress", (e) => {
  if (e.keyCode === 13) {
    const timer = document.querySelector("#inputTime").value;
    inputTime.value = "";
    if (isNaN(timer)) {
      alert("Введите, пожалуйста, число");
    }
    let amountTime = timer * 60;
    function calculateTime() {
      if (timer >= 0) {
        const countdown = document.querySelector("#countdown");
        let minutes = Math.floor(amountTime / 60);
        let seconds = amountTime % 60;
        if (seconds < 10) {
          seconds = "0" + seconds;
        }
        countdown.textContent = `${minutes} : ${seconds}`;
        amountTime--;
        if (amountTime < 0) {
          stopTime();
          amountTime = 0;
        }
        function stopTime() {
          clearInterval(timeId);
        }
        if ((buttonTime = "clicked" && timer >= 0)) {
          countdown.style.display = "block";
          newDay.style.display = "block";
        }
      }
    }
  }
  let timeId = setInterval(calculateTime, 1000);
});

newDay.addEventListener("click", reload);
function reload() {
  window.location.reload();
}

/* ---- particles.js config ---- */
particlesJS("particles-js", {
  particles: {
    number: {
      value: 180,
      density: {
        enable: true,
        value_area: 1200,
      },
    },
    color: {
      value: "#000000",
    },
    shape: {
      type: "circle",
      stroke: {
        width: 0,
        color: "#000000",
      },
      polygon: {
        nb_sides: 5,
      },
      image: {
        src: "img/github.svg",
        width: 100,
        height: 100,
      },
    },
    opacity: {
      value: 0.5,
      random: false,
      anim: {
        enable: false,
        speed: 1,
        opacity_min: 0.1,
        sync: false,
      },
    },
    size: {
      value: 3,
      random: true,
      anim: {
        enable: false,
        speed: 40,
        size_min: 0.1,
        sync: false,
      },
    },
    line_linked: {
      enable: true,
      distance: 200,
      color: "#000000",
      opacity: 0.4,
      width: 2,
    },
    move: {
      enable: true,
      speed: 6,
      direction: "none",
      random: false,
      straight: false,
      out_mode: "out",
      bounce: false,
      attract: {
        enable: false,
        rotateX: 600,
        rotateY: 1200,
      },
    },
  },
  interactivity: {
    detect_on: "canvas",
    events: {
      onhover: {
        enable: false,
        mode: "grab",
      },
      onclick: {
        enable: false,
        mode: "push",
      },
      resize: true,
    },
    modes: {
      grab: {
        distance: 140,
        line_linked: {
          opacity: 1,
        },
      },
      bubble: {
        distance: 400,
        size: 40,
        duration: 2,
        opacity: 8,
        speed: 3,
      },
      repulse: {
        distance: 200,
        duration: 0.4,
      },
      push: {
        particles_nb: 4,
      },
      remove: {
        particles_nb: 2,
      },
    },
  },
  retina_detect: true,
});
