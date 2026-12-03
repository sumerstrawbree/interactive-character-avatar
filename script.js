/* VARIABLES */
let eyeWidth = 50;
let eyeHeight = 40;
let pupilWidth = 22;
let pupilHeight = 25;

/* SETUP RUNS ONCE */
function setup() {
  //sets the screen size
  createCanvas(400, 400); 

  //sets the background color
  background(255, 192, 203);  
} 

/* DRAW LOOP REPEATS */
function draw() {
  angleMode(DEGREES);
  rectMode(CENTER);

   // Space buns hairstyle
  fill(45, 30, 20);
  noStroke();
  
  // Left bun
  ellipse(135, 105, 65, 65);
    
  // Right bun
  ellipse(265, 105, 65, 65);
  
  // Face
  fill(184,115,51);
  strokeWeight(2)
  ellipse(width / 2, height / 2, 175, 200);
  
  // Eyes
  if (mouseIsPressed) {
    // Eyes closed
    fill(0);
    ellipse(170, 170, eyeWidth, eyeHeight/8);
    ellipse(230, 170, eyeWidth, eyeHeight/8);
  } else {
    // Eyes open
    fill(255,255,255);
    ellipse(170, 170, eyeWidth, eyeHeight);
    ellipse(230, 170, eyeWidth, eyeHeight);
    fill(72,60,50);
    ellipse(170, 170, pupilWidth, pupilHeight);
    ellipse(230, 170, pupilWidth, pupilHeight);
  }

  // Lashes
  if (!mouseIsPressed) {
  stroke(0);
  strokeWeight(2);

  // Left lashes
  line(155, 150, 150, 140);
  line(170, 148, 170, 137);
  line(185, 150, 190, 140);

  // Right lashes
  line(215, 150, 210, 140);
  line(230, 148, 230, 137);
  line(245, 150, 250, 140);
  }

  // Brows
  stroke(72,60,50);
  strokeWeight(4);
  line(145, 135, 185, 140);
  line(215, 140, 255, 135);
  
  // Mouth
  strokeWeight(1.5);
  fill(248,131,121);
  arc(200, 230, 50, 50, 0, 180);

  // Nose
  fill(184,115,51);
  triangle(190,220,200,200,210,220);
  
  // Draw an ellipse
  // ellipse(60, 320, 100, 150);
  
  // Draw a rectangle 
  // rect(200,200,120,40);

  // Draw an arc
  // arc(320,50,100,100,0,100);

  // Draw a line
  strokeWeight(1.5);
  line(150, 380, 380, 380);
  
  // Sign your name
  fill(224,17,96);
  noStroke()
  textSize(40);
  text('Lauryn', 190, 380);
  
  // Instructions
  fill(224,17,96);
  noStroke()
  textSize(15);
  text('Hi!\nClick me so I can blink!\nMy eyes are getting dry :<', 20, 20);
}