const container = document.getElementById("container");
const input = document.getElementById("gridSizeInput");
const resizeBtn = document.getElementById("resizeBtn");

const modeBlack = document.getElementById("modeBlack");
const modeGray = document.getElementById("modeGray");
const modePastel = document.getElementById("modePastel");

let currentMode = "black"; // default

// 🎯 Create Grid
function createGrid(size) {
  container.innerHTML = "";

  const squareSize = 960 / size;

  for (let i = 0; i < size * size; i++) {
    const square = document.createElement("div");

    square.classList.add("square");
    square.style.flexBasis = `${100 / size}%`;
    square.style.height = `${960 / size}px`;

    // track opacity for shading
    square.dataset.opacity = 0;

    square.addEventListener("mouseover", () => {
      if (currentMode === "black") {
        let opacity = parseFloat(square.dataset.opacity);
        opacity += 0.1;
        square.dataset.opacity = opacity;

        square.style.backgroundColor = `rgba(0,0,0,${opacity})`;
      } else if (currentMode === "gray") {
        let opacity = parseFloat(square.dataset.opacity);
        opacity += 0.1;
        square.dataset.opacity = opacity;

        square.style.backgroundColor = `rgba(128,128,128,${opacity})`;
      } else if (currentMode === "pastel") {
        const r = Math.floor(Math.random() * 127 + 127);
        const g = Math.floor(Math.random() * 127 + 127);
        const b = Math.floor(Math.random() * 127 + 127);

        square.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
      }
    });

    container.appendChild(square);
  }
}

// 🔄 Resize Grid
resizeBtn.addEventListener("click", () => {
  let size = parseInt(input.value);

  if (isNaN(size) || size < 1 || size > 100) {
    alert("Enter a number between 1 and 100");
    return;
  }

  createGrid(size);
});

// 🎨 Mode Switching
modeBlack.addEventListener("click", () => (currentMode = "black"));
modeGray.addEventListener("click", () => (currentMode = "gray"));
modePastel.addEventListener("click", () => (currentMode = "pastel"));

// default grid
createGrid(16);
