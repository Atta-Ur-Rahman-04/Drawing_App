const board = document.querySelector("#board");
const context = board.getContext("2d"); // pin of the canvas

let isDrawing = false;

const colorPicker = document.querySelector("#color-picker");
const brushSize = document.querySelector("#brush-size");
const clearBtn = document.querySelector("#clear-button");
const fillBtn = document.querySelector("#fill-button");
const downloadBtn = document.querySelector("#download-button");

board.addEventListener("pointerdown", () => {
  isDrawing = true;
  // so when we click on the mouse then the drawing should be start
});
board.addEventListener("pointerup", () => {
  isDrawing = false; // when mouse is not clicked then dont draw
  context.beginPath();
});

board.addEventListener("pointerout", () => {
  isDrawing = false;
});
board.addEventListener("pointermove", draw);
board.style.touchAction = "none";

clearBtn.addEventListener("click", clearCanvas);
fillBtn.addEventListener("click", fillCanvas);
downloadBtn.addEventListener("click", downloadImg);

function draw(e) {
  if (!isDrawing) return;

  context.lineWidth = brushSize.value;
  context.lineCap = "round";
  context.strokeStyle = colorPicker.value;

  context.lineTo(e.offsetX, e.offsetY); //  is just tracking the movement of your pointer from one point to another. No ink, no painting — just movement.
  // is just tracking where your pointer is going.Nothing more than that. It is simply saying:
  // "The pointer moved from here to there."
  context.stroke();
  context.beginPath();
  context.moveTo(e.offsetX, e.offsetY);
}

function clearCanvas() {
  context.clearRect(0, 0, board.width, board.height);
  // start from left edge (offsetX)
  // start from top edge (offsetY)
  // go all the way to the right
  // go all the way to the bottom

  // So starting from (0, 0) — the top left corner — it erases everything till the full width and full height of the canvas. That means the entire canvas gets wiped clean.
}

function fillCanvas() {
  context.fillStyle = colorPicker.value;
  context.fillRect(0, 0, board.width, board.height);
}

function downloadImg() {
  const imageLink = document.createElement("a"); // it will create an anchor tag
  imageLink.download = `Atta-${Date.now()}.png`; // we are using date.now cause we want the unique names for image
  imageLink.href = board.toDataURL("image/png");
  imageLink.click();
}
