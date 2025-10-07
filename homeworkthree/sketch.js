/*
* Homework 3 - Form Generator
Jude Howard
AU25
The movement of the cloud blocks the sun, making the environment change
*/
function setup() {
  createCanvas(400, 400);
}

function draw() {
  let cloudX = constrain(mouseX, -50, width + 50);

  let skyDarkness = map(cloudX, 0, width, 95, 30);
  let skyGreen = map(cloudX, 0, width, 164, 100);
  let skyBlue = map(cloudX, 0, width, 201, 120);

  let groundR = map(cloudX, 0, width, 86, 200);
  let groundG = map(cloudX, 0, width, 133, 200);
  let groundB = map(cloudX, 0, width, 45, 50);

  background(skyDarkness, skyGreen, skyBlue);

  drawSun(330, 75);
  drawCloud(cloudX, 75);
  drawGround(groundR, groundG, groundB);
}

function drawSun(x, y) {
  fill(255, 169, 64);
  noStroke();
  circle(x, y, 100);
}

function drawCloud(x, y) {
  fill(255);
  noStroke();
  circle(x - 25, y, 70);
  circle(x, y - 15, 80);
  circle(x + 25, y, 60);
  circle(x + 5, y + 10, 55);
}

function drawGround(r, g, b) {
  fill(r, g, b);
  noStroke();
  rect(0, 300, width, 100);

  circle(20, 300, 100);
  circle(125, 300, 150);
  circle(220, 300, 75);
  circle(300, 300, 125);
  circle(370, 300, 100);
}
