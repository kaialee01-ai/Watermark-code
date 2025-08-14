let t = 0; // time variable
let spacing = 100; // distance between grid points
let rectW = 80; // rectangle width
let rectH = 60; // rectangle height
let speedX = 1;  // horizontal speed
let rectStartCol = 128; //rectangle Color
//let speedY = 0.5; // vertical speed

function setup() {
  createCanvas(windowWidth, windowHeight);
  noStroke();
}

function draw() {
  //orange-yellow background
  //background(255, 188, 71);
  //aqua
  background(56, 255, 248);
  // Offsets for infinite looping
  let offsetX = (t * speedX) % spacing;
  //let offsetY = (t * speedY) % spacing;

  // Draw enough rectangles to cover the screen + overflow
  for (let x = -spacing; x < width + spacing; x += spacing) {
    for (let y = -spacing; y < (height) + spacing; y += spacing) {
      rect(x + offsetX, y, rectW, rectH);
      //magenta rect
      fill(232, 116, 166, 120);
    }
  }
  for (let x = -spacing; x < width + spacing; x += spacing) {
    for (let y = -spacing; y < height + spacing; y += spacing) {
      rect(x - offsetX, y /*+ offsetY*/, rectW, rectH);
      //yellow rect
      fill(238, 220, 130, 120);
    }
  }
  // Move forward in time
  t += 1/2;
}