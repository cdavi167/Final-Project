let scene = "menu"; // Track which part of the story we're in
let pRed = 0,
    pOra = 0,
    pYel = 0,
    pGre = 0,
    pBlu = 0,
    pVio = 0,
    hiVal = 0;
let myFont, predict;

// Button positions and sizes
let button1 = { x: 50, y: 300, w: 200, h: 40, label: "" };
let button2 = { x: 50, y: 250, w: 200, h: 40, label: "" };
let button3 = { x: 50, y: 200, w: 200, h: 40, label: "" };
let button4 = { x: 350, y: 300, w: 200, h: 40, label: "" };
let button5 = { x: 350, y: 250, w: 200, h: 40, label: "" };
let button6 = { x: 350, y: 200, w: 200, h: 40, label: "" };

async function setup() {
  createCanvas(600, 400);
  textSize(18);
  textAlign(LEFT, TOP);
  noLoop();
  myFont = await loadFont("fonts/ZenMaruGothic-Bold.ttf");
}

function draw() {
  background(220);
  textFont(myFont);
  // Draw scenes and buttons
  if (scene == "menu") {
    background(240);
    for (let i = 0; i < 150; i++) {
      fill(random(255), random(255), random(255), 150);
      noStroke();
      circle(random(600), random(400), random(10, 60));
    }
    fill(255);
    stroke(0);
    strokeWeight(4);
    text("Welcome to the Color Test!\n\nThis test shows off what color matches your personality the most. Answer these few questions and to see what color resembles you the most!", 50, 50, 500);
    button1.label = "Begin Test";
    button2.label = "";
    button3.label = "";
    button4.label = "";
    button5.label = "";
    button6.label = "";
  } else if (scene == "qAdjective") {
    background(150, 200, 255);
    for (let i = 0; i < 150; i++) {
      fill(random(100, 150), random(100, 150), random(100, 150), 150);
      noStroke();
      circle(random(600), random(400), random(10, 60));
    }
    fill(255);
    stroke(0);
    strokeWeight(4);
    text("Which of these words describes you the most?", 50, 50, 500);
    button1.label = "Laidback";
    button2.label = "Bubbly";
    button3.label = "Confident";
    button4.label = "Sensitive";
    button5.label = "Thoughtful";
    button6.label = "Talkative";
  } else if (scene == "qHobby") {
    background(150, 205, 165);
    for (let i = 0; i < 150; i++) {
      fill(random(255), random(255), random(255), 150);
      noStroke();
      circle(random(600), random(400), random(10, 60));
    }
    fill(255);
    stroke(0);
    strokeWeight(4);
    text("How would you spend a free day?", 50, 50, 500);
    button1.label = "Sleep in";
    button2.label = "Read a book";
    button3.label = "";
    button4.label = "Call friends";
    button5.label = "Walk around town";
    button6.label = "";
  } else if (scene == "qH_Dream") {
    background(200, 200, 255); 
    for (let i = 0; i < 15; i++) {
      fill(random(75, 175), random(25), random(75, 175), 150);
      noStroke();
      circle(random(600), random(400), random(100, 200));
    }
    fill(255);
    stroke(0);
    strokeWeight(4);
    text("What makes sleeping more comfortable and easier for you?", 50, 50, 500);
    button1.label = "Millions of blankets";
    button2.label = "White noise";
    button3.label = "";
    button4.label = "A sleep mask";
    button5.label = "I sleep anywhere";
    button6.label = "";
  } else if (scene == "qH_Book") {
    background(165, 125, 75); 
    for (let i = 0; i < 150; i++) {
      fill(random(255), random(255), random(255), 150);
      noStroke();
      circle(random(600), random(400), random(10, 60));
    }
    fill(255);
    stroke(0);
    strokeWeight(4);
    text("What genre of books pique your interest the most?", 50, 50, 500);
    button1.label = "Romance";
    button2.label = "Nonfiction";
    button3.label = "Science Fiction";
    button4.label = "A huge mix of genres";
    button5.label = "Fantasy";
    button6.label = "Mystery";
  } else if (scene == "qH_Friends") {
    background(125, 100, 120); 
    for (let i = 0; i < 150; i++) {
      fill(random(255), random(255), random(255), 150);
      noStroke();
      circle(random(600), random(400), random(10, 60));
    }
    fill(255);
    stroke(0);
    strokeWeight(4);
    text("What would you and your friends talk about?", 50, 50, 500);
    button1.label = "Gossip";
    button2.label = "Catch up";
    button3.label = "";
    button4.label = "Potential future plans";
    button5.label = "Personal news";
    button6.label = "";
  } else if (scene == "qH_Town") {
    background(196, 167, 167); 
    for (let i = 0; i < 150; i++) {
      fill(random(255), random(255), random(255), 150);
      noStroke();
      circle(random(600), random(400), random(10, 60));
    }
    fill(255);
    stroke(0);
    strokeWeight(4);
    text("Where do you always go to when you're in town?", 50, 50, 500);
    button1.label = "The museum";
    button2.label = "A local restaurant";
    button3.label = "";
    button4.label = "No stops, only walking";
    button5.label = "A park";
    button6.label = "";
  } else if (scene == "qAnimal") {
    background(160, 150, 115); 
    for (let i = 0; i < 150; i++) {
      fill(random(255), random(255), random(255), 150);
      noStroke();
      circle(random(600), random(400), random(10, 60));
    }
    fill(255);
    stroke(0);
    strokeWeight(4);
    text("What kinds of animals do you typically like?", 50, 50, 500);
    button1.label = "Exotic animals";
    button2.label = "Tiny bugs";
    button3.label = "Domestic animals";
    button4.label = "Wild animals";
    button5.label = "Marine life";
    button6.label = "Birds";
  } else if (scene == "qCandy") {
    background(250, 160, 240); 
    for (let i = 0; i < 150; i++) {
      fill(random(255), random(255), random(255), 150);
      noStroke();
      circle(random(600), random(400), random(10, 60));
    }
    fill(255);
    stroke(0);
    strokeWeight(4);
    text("What candy do you like to eat?", 50, 50, 500);
    button1.label = "Any kinds";
    button2.label = "Sour candy";
    button3.label = "Chocolate";
    button4.label = "I don't like candy";
    button5.label = "Taffy";
    button6.label = "Candy bars";
  } else if (scene == "qParty") {
    background(100, 10, 170); 
    for (let i = 0; i < 150; i++) {
      fill(random(50, 255), random(50, 255), random(50, 255), 150);
      noStroke();
      circle(random(600), random(400), random(10, 60));
    }
    fill(255);
    stroke(0);
    strokeWeight(4);
    text("What's the first thing you're doing at a party?", 50, 50, 500);
    button1.label = "Petting the dog";
    button2.label = "Talking with friends";
    button3.label = "Singing at karaoke";
    button4.label = "Leaving";
    button5.label = "Dancing";
    button6.label = "Eating food";
  } else if (scene == "qParty") {
    background(150, 200, 255); 
    for (let i = 0; i < 150; i++) {
      fill(random(255), random(255), random(255), 150);
      noStroke();
      circle(random(600), random(400), random(10, 60));
    }
    fill(255);
    stroke(0);
    strokeWeight(4);
    text("What's the first thing you're doing at a party?", 50, 50, 500);
    button1.label = "Petting the dog";
    button2.label = "Talking with friends";
    button3.label = "Singing at karaoke";
    button4.label = "Leaving";
    button5.label = "Dancing";
    button6.label = "Eating food";
  } else if (scene == "qShoes") {
    background(205, 205, 205); 
    for (let i = 0; i < 150; i++) {
      fill(random(255), random(255), random(255), 150);
      noStroke();
      circle(random(600), random(400), random(10, 60));
    }
    fill(255);
    stroke(0);
    strokeWeight(4);
    text("What kinds of shoes do you like to wear?", 50, 50, 500);
    button1.label = "Platformers";
    button2.label = "Sandals";
    button3.label = "Sneakers";
    button4.label = "I stay barefoot";
    button5.label = "Crocs";
    button6.label = "High heels";
  } else if (scene == "qFinal") {
    background(10); 
    fill(255);
    stroke(0);
    strokeWeight(4);
    text("Last question! What color do you think you got? (Won't affect your final answer)", 50, 50, 500);
    button1.label = "Blue";
    button2.label = "Yellow";
    button3.label = "Red";
    button4.label = "Violet";
    button5.label = "Green";
    button6.label = "Orange";
  } else if (scene == "red") {
    background(200, 0, 0); 
    for (let i = 0; i < 150; i++) {
      fill(random(0, 255), random(0, 25), random(0, 25), 150);
      noStroke();
      circle(random(600), random(400), random(10, 60));
    }
    fill(255);
    stroke(0);
    strokeWeight(3);
    text("Your color is: Red!\n\n\tMany people claim you're someone that's bursting with passion, and they're correct. Your passion for your interests is very apparent, and you walk on this world with vigor in each step.\n\nYou predicted " + predict + ".", 50, 50, 500);
    button1.label = "Return to start";
    button2.label = "";
    button3.label = "";
    button4.label = "";
    button5.label = "";
    button6.label = "";
  } else if (scene == "orange") {
    background(250, 200, 110);
    for (let i = 0; i < 150; i++) {
      fill(random(100, 175), random(75, 100), random(50, 75), 150);
      noStroke();
      circle(random(600), random(400), random(10, 60));
    }
    fill(255);
    stroke(0);
    strokeWeight(3);
    text("Your color is: Orange!\n\n\tYour boundless energy seems to get you through life, and it sticks with those you run into as well. Any conversation with you helps motivate those around you.\n\nYou predicted " + predict + ".", 50, 50, 500);
    button1.label = "Return to start";
    button2.label = "";
    button3.label = "";
    button4.label = "";
    button5.label = "";
    button6.label = "";
  } else if (scene == "yellow") {
    background(250, 255, 155);
    for (let i = 0; i < 150; i++) {
      fill(random(200, 255), random(200, 255), random(0, 25), 150);
      noStroke();
      circle(random(600), random(400), random(10, 60));
    }
    fill(255);
    stroke(0);
    strokeWeight(3);
    text("Your color is: Yellow!\n\n\tYour sense of optimism is a beacon of light for those around you. Even if it may not be enough, your selflessness and kindness will be sure to get those around you in a better mood.\n\nYou predicted " + predict + ".", 50, 50, 500);
    button1.label = "Return to start";
    button2.label = "";
    button3.label = "";
    button4.label = "";
    button5.label = "";
    button6.label = "";
  } else if (scene == "green") {
    background(0, 200, 0); 
    for (let i = 0; i < 150; i++) {
      fill(random(0, 25), random(200, 255), random(0, 25), 150);
      noStroke();
      circle(random(600), random(400), random(10, 60));
    }
    fill(255);
    stroke(0);
    strokeWeight(3);
    text("Your color is: Green!\n\n\tYour sense of curiosity never dies down, and only grows stronger every day. You curiosity keeps you extremely intelligent, a gift that must never be undermined.\n\nYou predicted " + predict + ".", 50, 50, 500);
    button1.label = "Return to start";
    button2.label = "";
    button3.label = "";
    button4.label = "";
    button5.label = "";
    button6.label = "";
  } else if (scene == "blue") {
    background(0, 0, 200); 
    for (let i = 0; i < 100; i++) {
      fill(random(0, 10), random(0, 10), random(125, 175), 150);
      noStroke();
      circle(random(600), random(400), random(10, 100));
    }
    fill(255);
    stroke(0);
    strokeWeight(3);
    text("Your color is: Blue!\n\n\tYou have a very romantic point of view of the world, as well as a very empathetic heart. Your ability to understand everything and everyone around you is strong and encourages those around you to be similar.\n\nYou predicted " + predict + ".", 50, 50, 500);
    button1.label = "Return to start";
    button2.label = "";
    button3.label = "";
    button4.label = "";
    button5.label = "";
    button6.label = "";
  } else if (scene == "violet") {
    background(200, 0, 200); 
    for (let i = 0; i < 100; i++) {
      fill(random(125, 175), random(0, 50), random(125, 175), 150);
      noStroke();
      circle(random(600), random(400), random(10, 100));
    }
    fill(255);
    stroke(0);
    strokeWeight(3);
    text("Your color is: Violet!\n\n\tYou house unlimited creative and unique ideas in your head. You do whatever it takes to make those dreams reality, even if it seems impossible to others.\n\nYou predicted " + predict + ".", 50, 50, 500);
    button1.label = "Return to start";
    button2.label = "";
    button3.label = "";
    button4.label = "";
    button5.label = "";
    button6.label = "";
  }
  // Draw buttons if they have labels
  drawButton(button1);
  drawButton(button2);
  drawButton(button3);
  drawButton(button4);
  drawButton(button5);
  drawButton(button6);
}

// Helper to draw a button
function drawButton(btn) {
  if (btn.label != "") {
    fill(255);
    stroke(0);
    rect(btn.x, btn.y, btn.w, btn.h, 5);
    fill(0);
    noStroke();
    text(btn.label, btn.x + 10, btn.y + 10);
  }
}

// Handle mouse clicks for buttons
function mousePressed() {
  if (overButton(button1)) {
    handleChoice(1);
    redraw();
  }
  if (overButton(button2)) {
    handleChoice(2);
    redraw();
  }
  if (overButton(button3)) {
    handleChoice(3);
    redraw();
  }
  if (overButton(button4)) {
    handleChoice(4);
    redraw();
  }
  if (overButton(button5)) {
    handleChoice(5);
    redraw();
  }
  if (overButton(button6)) {
    handleChoice(6);
    redraw();
  }
}

// Check if mouse is over a button
function overButton(btn) {
  return (
    mouseX > btn.x &&
    mouseX < btn.x + btn.w &&
    mouseY > btn.y &&
    mouseY < btn.y + btn.h
  );
}

// Change scenes based on choice
function handleChoice(choice) {
  if (scene == "menu") {
    if (choice == 1) scene = "qAdjective";
  } else if (scene == "qAdjective") {
         if (choice == 1) pYel += 1;
    else if (choice == 2) pOra += 1;
    else if (choice == 3) pRed += 1;
    else if (choice == 4) pBlu += 1;
    else if (choice == 5) pVio += 1;
    else if (choice == 6) pGre += 1;
    scene = "qHobby";
  } else if (scene == "qHobby") {
         if (choice == 1) {pBlu += 1; scene = "qH_Dream";}
    else if (choice == 2) {pGre += 1; scene = "qH_Book";}
    else if (choice == 4) {pYel += 1; scene = "qH_Friends";}
    else if (choice == 5) {pOra += 1; scene = "qH_Town";}
  } else if (scene == "qH_Dream") {
         if (choice == 1) pBlu += 1;
    else if (choice == 2) pGre += 1;
    else if (choice == 4) pYel += 1;
    else if (choice == 5) pRed += 1;
    scene = "qAnimal";
  } else if (scene == "qH_Book") {
         if (choice == 1) pRed += 1;
    else if (choice == 2) pGre += 1;
    else if (choice == 3) pOra += 1;
    else if (choice == 4) pYel += 1;
    else if (choice == 5) pVio += 1;
    else if (choice == 6) pBlu += 1;
    scene = "qAnimal";
  } else if (scene == "qH_Friends") {
         if (choice == 1) pRed += 1;
    else if (choice == 2) pYel += 1;
    else if (choice == 4) pOra += 1;
    else if (choice == 5) pBlu += 1;
    scene = "qAnimal";
  } else if (scene == "qH_Town") {
         if (choice == 1) pGre += 1;
    else if (choice == 2) pRed += 1;
    else if (choice == 4) pOra += 1;
    else if (choice == 5) pVio += 1;
    scene = "qAnimal";
  } else if (scene == "qAnimal") {
         if (choice == 1) pOra += 1;
    else if (choice == 2) pBlu += 1;
    else if (choice == 3) pYel += 1;
    else if (choice == 4) pGre += 1;
    else if (choice == 5) pVio += 1;
    else if (choice == 6) pRed += 1;
    scene = "qCandy";
  } else if (scene == "qCandy") {
         if (choice == 1) pYel += 1;
    else if (choice == 2) pRed += 1;
    else if (choice == 3) pOra += 1;
    else if (choice == 4) pBlu += 1;
    else if (choice == 5) pGre += 1;
    else if (choice == 6) pVio += 1;
    scene = "qParty";
  } else if (scene == "qParty") {
         if (choice == 1) pYel += 1;
    else if (choice == 2) pRed += 1;
    else if (choice == 3) pOra += 1;
    else if (choice == 4) pGre += 1;
    else if (choice == 5) pVio += 1;
    else if (choice == 6) pBlu += 1;
    scene = "qShoes";
  } else if (scene == "qShoes") {
         if (choice == 1) pBlu += 1;
    else if (choice == 2) pGre += 1;
    else if (choice == 3) pVio += 1;
    else if (choice == 4) pOra += 1;
    else if (choice == 5) pYel += 1;
    else if (choice == 6) pRed += 1;
    scene = "qFinal";
  } else if (scene == "qFinal") {
         if (choice == 1) predict = "Blue";
    else if (choice == 2) predict = "Yellow";
    else if (choice == 3) predict = "Red";
    else if (choice == 4) predict = "Violet";
    else if (choice == 5) predict = "Green";
    else if (choice == 6) predict = "Orange";
    if(hiVal < pRed) hiVal = pRed;
    if(hiVal < pOra) hiVal = pOra;
    if(hiVal < pYel) hiVal = pYel;
    if(hiVal < pGre) hiVal = pGre;
    if(hiVal < pBlu) hiVal = pBlu;
    if(hiVal < pVio) hiVal = pVio;
    if(hiVal == pRed) scene = "red";
    if(hiVal == pOra) scene = "orange";
    if(hiVal == pYel) scene = "yellow";
    if(hiVal == pGre) scene = "green";
    if(hiVal == pBlu) scene = "blue";
    if(hiVal == pVio) scene = "violet";
  } else if (scene == "red" || scene == "orange" || scene == "yellow" || scene == "green" || scene == "blue" || scene == "violet") {
    scene = "menu";
  }
}
