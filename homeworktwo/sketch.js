/*
* Homework 2 - Random Dots
Jude Howard
AU25
dots of random sizes, color, and transparency bounce around screen
let it run!!
*/

function setup() {
  createCanvas(500, 500);
}

function draw() {
  background(0);
  //noLoop()
  frameRate(7);

  let n = 4;
  let m = 5;

  for (let i = 0; i < n; i++) {
    for (let j = 0; j < m; j++) {
      noStroke();
      var r = int(random(1, 250));
      var g = int(random(1, 500));
      var b = int(random(1, 500));
      var a = int(random(120, 250));

      fill(r, g, b, a);
      circle(g ^ j, i * b, n * j);
      circle(g * j, i * b, 50 * i);
    }
  }
}
