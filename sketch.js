let rings = [];
let scene = "home";
let song;
let songStarted = false;

function preload() {
  song = loadSound('viola2.mp3');
}


function setup() {
  createCanvas(500, 500);
  background(0);
  noStroke();
  textAlign(CENTER, CENTER);
}

function draw() {
  background(0, 40);
  drawBackgroundScene();

  drawPulsingHalo(); 
  drawBody();
  drawBlink();
  drawSkip();
  drawRings();
  drawEmoji();

  
   if (!songStarted) {
    fill(255);
    textSize(20);
    text("Press SPACE to play 🎧", width / 2, height - 40);
  }
  
  
  if (random(1) < 0.05) {
    rings.push(new Ring(random(width), random(height)));
  }
}



// Body
function drawBody() {
  fill(127);
  noStroke();
  arc(width / 2, height, 400, 400, PI, TWO_PI);
  ellipse(width / 2, height / 2 - 80, 220);

// Headphone
  let headX = width / 2;
  let headY = height / 2 - 90;
  let earSize = 80;
  let offset = 130;
  ellipse(headX - offset, headY, earSize);
  ellipse(headX + offset, headY, earSize);

  noFill();
  stroke(127);
  strokeWeight(20);
  arc(headX, headY - 10, 300, 220, PI, TWO_PI);
}

// Blink
function drawBlink() {
  noStroke();
  for (let i = 0; i < 8; i++) {
    let x = random(width);
    let y = random(0, height / 2 + 100);
    let s = random(10, 20);
    fill(random(180, 255), random(180, 255), random(200, 255), random(100, 200));
    ellipse(x, y, s);
  }
}

// Skip 
function drawSkip() {
  let headX = width / 2 - 10;
  let headY = height / 2 - 80;
  fill(255);
  noStroke();
  push();
  translate(headX, headY);
  scale(1.5);
  triangle(-25, -20, -25, 20, 0, 0);
  triangle(0, -20, 0, 20, 25, 0);
  rect(30, -18, 6, 36, 2);
  pop();
}

// Continuous
class Ring {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.r = random(10, 30);
    this.speed = random(1, 2);
    this.alpha = 255;
    this.strokeW = random(2, 6);
    this.color = color(random(150, 255), random(150, 255), random(255));
  }

  update() {
    this.r += this.speed;
    this.alpha -= 3;
  }

  display() {
    noFill();
    stroke(this.color);
    strokeWeight(this.strokeW);
    this.color.setAlpha(this.alpha);
    ellipse(this.x, this.y, this.r * 2);
  }

  isDead() {
    return this.alpha <= 0;
  }
}

function drawRings() {
  for (let i = rings.length - 1; i >= 0; i--) {
    rings[i].update();
    rings[i].display();
    if (rings[i].isDead()) {
      rings.splice(i, 1);
    }
  }
}

// Loop 
function drawPulsingHalo() {
  let centerX = width / 2;
  let centerY = height - 100;
  noFill();

  for (let i = 0; i < 5; i++) {
    let pulse = sin(frameCount * 0.05 + i * 0.5) * 100 + 250; 
    let alpha = map(i, 0, 4, 80, 20); 
    stroke(200, 220, 255, alpha);
    strokeWeight(2);
    ellipse(centerX, centerY, pulse + i * 30); 
  }
}

function drawEmoji() {
  textAlign(CENTER, CENTER);
  textSize(60); 
  let heartX = width / 2 + 80; 
  let heartY = height - 90;    
  text('❤️', heartX, heartY);
}

// Background
function drawBackgroundScene() {
  if (scene === "subway") {
    for (let y = 0; y < height; y++) {
      let inter = map(y, 0, height, 0, 1);
      let c = lerpColor(color("#3B321B"), color("#92AC86"), inter);
      stroke(c);
      line(0, y, width, y);
    }
  }

  
  else if (scene === "commute") {
    background(20, 30, 50);
    noStroke();
    for (let i = 0; i < 5; i++) {
      fill(80, 120, 255, 50);
      let x = (frameCount * 2 + i * 100) % width;
      rect(x, 0, 40, height);
    }
  }
}



// Pressed
function mousePressed() {
  let headX = width / 2 - 10;
  let headY = height / 2 - 80;
  let skipW = 80;
  let skipH = 60;

  if (
    mouseX > headX - skipW / 2 &&
    mouseX < headX + skipW / 2 &&
    mouseY > headY - skipH / 2 &&
    mouseY < headY + skipH / 2
  ) {
    if (scene === "home") scene = "subway";
    else if (scene === "subway") scene = "commute";
    else scene = "home";
  }
}

function keyPressed() {
  if (key === ' ') { 
    userStartAudio(); 
    if (!songStarted) {
      song.loop();
      songStarted = true;
    } else {
      if (song.isPlaying()) song.pause();
      else song.play();
    }
  }
}