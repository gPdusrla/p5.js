let eyeH = 30; // 왼쪽 눈 높이
let winkH = 30; // 오른쪽 눈 높이
let eyeDir = 0; // 양눈 상태 (0:대기, 1:감기, 2:뜨기)
let winkDir = 0; // 윙크 상태 (0:대기, 1:감기, 2:유지, 3:뜨기)
let winkCounter = 0; // 윙크 유지 프레임 카운터
let earringType = 0; 
let r = 142, g = 205, b = 237; 
let effectAlpha = 0; 
let clickX, clickY; 
let wasKeyPressed = false;
let heartSize = 0;
let heartAlpha = 0;
let heartX = 410;
function setup() {
  createCanvas(600, 400);
}
function draw() {
  if (keyIsPressed && !wasKeyPressed) {
    if (key === '1') earringType = (earringType + 1) % 5;
    if (key === '2') eyeDir = 1;
    if (key === '3') { r = random(255); g = random(255); b = random(255); }
    if (key === '4') {
      winkDir = 1; 
      heartSize = 10; 
      heartAlpha = 255;
      heartX = 410;
    }
    wasKeyPressed = true;
  }
  if (!keyIsPressed) wasKeyPressed = false;
  // 눈 깜빡임 로직
  if (eyeDir === 1) {
    eyeH -= 8; winkH -= 8;
    if (eyeH <= 2) eyeDir = 2;
  } else if (eyeDir === 2) {
    eyeH += 8; winkH += 8;
    if (eyeH >= 30) { eyeH = 30; winkH = 30; eyeDir = 0; }
  }
  //윙크 로직
  if (winkDir === 1) { // 윙크 감기
    winkH -= 6;
    if (winkH <= 2) {
      winkH = 2;
      winkDir = 2; // 유지 상태로 전환
      winkCounter = 20; // 약 0.3초 유지
    }
  } else if (winkDir === 2) { // 윙크 유지
    winkCounter -= 1;
    if (winkCounter <= 0) winkDir = 3; 
  } else if (winkDir === 3) { // 윙크 뜨기
    winkH += 6;
    if (winkH >= 30) { winkH = 30; winkDir = 0; }
  }
  if (heartAlpha > 0) { heartSize += 15; heartAlpha -= 3; }
  if (effectAlpha > 0) effectAlpha -= 10;
  if (mouseIsPressed) { clickX = mouseX; clickY = mouseY; effectAlpha = 180; }
  let mx = (mouseX / width) * 16 - 8;
  let my = (mouseY / height) * 10 - 5;
  background("#FBEAFA");
  // 뒤통수 & 똥머리
  stroke("#1B1B1B"); 
  strokeWeight(5); 
  fill("#1B1B1B");
  circle(310, 190, 220); 
  circle(410, 250, 70); 
  noFill(); 
  arc(430, 250, 70, 70, radians(150), radians(330));
  // 옷
  fill(r, g, b); 
  ellipse(330, 410, 300, 180);
  fill('#FDE3D3');
  curve(280, 380, 280, 328, 370, 325, 370, 380); 
  rect(300, 250, 50, 80); 
  curve(280, 80, 280, 328, 370, 325, 370, 80); 
  stroke("#4898C1"); 
  noFill();
  curve(270, 40, 270, 330, 380, 330, 380, 50);
  // 얼굴 본체
  fill('#FDE3D3'); 
  stroke("#000000"); 
  circle(300, 200, 200);
  curve(0, 400, 390, 180, 390, 250, 0, 20); // 귀
  fill('#F9CAAE'); 
  curve(200, 400, 400, 200, 420, 230, 420, 100);
  noStroke(); 
  fill("#ECB8B8"); 
  circle(235, 230, 50); 
  circle(350, 230, 50); // 볼터치
  stroke("#000000"); 
  strokeWeight(5); 
  fill("#D26565"); // 입
  curve(265, 250, 265, 240, 325, 235, 325, -200); 
  curve(245, 200, 260, 238, 325, 235, 325, 220); 
  fill("#F48234"); // 입 안
  curve(278, 300, 288, 258, 322, 250, 325, 300);
  curve(288, 150, 288, 258, 322, 250, 322, 80);
  // --- 눈 그리기 ---
  noStroke(); 
  fill("#000000"); 
  ellipse(240 + mx, 205 + my, 30, eyeH); // 왼쪽 눈
  ellipse(340 + mx, 205 + my, 30, winkH); // 오른쪽 눈 (윙크 변수 적용)
  // 안광
  if (eyeH > 15) {
    fill(255); 
    circle(240 + mx, 198 + my, 10);
    fill("#B7B7B7"); 
    ellipse(240 + mx, 210 + my, 20, 10);
  }
  if (winkH > 15) {
    fill(255); 
    circle(340 + mx, 198 + my, 10);
    fill("#B7B7B7"); 
    ellipse(340 + mx, 210 + my, 20, 10);
  }
  stroke("#1B1B1B"); 
  fill("#1B1B1B"); 
  arc(310, 150, 95, 80, radians(90), radians(220), CHORD);
  arc(285, 160, 80, 80, radians(115), radians(250), CHORD);
  arc(220, 180, 140, 100, radians(140), radians(275), CHORD);
  arc(200, 145, 100, 80, radians(200), radians(350), CHORD);
  arc(300, 200, 200, 200, radians(250), radians(0), CHORD);
  arc(300, 200, 200, 200, radians(180), radians(270), CHORD);
  curve(275, 0, 275, 115, 200, 200, 250, 0); 
  curve(285, -100, 275, 115, 390, 190, 380, -10); 
  // 머리 광택
  fill(255); 
  noStroke(); 
  ellipse(335, 110, 60, 30); 
  ellipse(370, 130, 30, 15);
  // 안경
  noFill(); 
  stroke("#ADABAA"); 
  strokeWeight(5);
  circle(230, 205, 75); 
  circle(340, 205, 75);
  curve(267, 300, 267, 205, 302, 205, 302, 300);
  line(378, 205, 402, 181);
  strokeWeight(3);
  if (earringType === 0) { 
    stroke("#F1C936"); 
    noFill(); 
    arc(400, 253, 20, 20, radians(10), radians(270)); 
  } else if (earringType === 1) { 
    stroke("#8B0000"); 
    fill("#FF0000"); 
    rect(393, 245, 14, 14); 
  } else if (earringType === 2) { 
    stroke("#006400"); 
    fill("#50C878"); 
    quad(400, 243, 408, 253, 400, 263, 392, 253); 
  } else if (earringType === 3) { 
    stroke("#F1C936"); 
    line(400, 245, 400, 258); 
    noStroke(); 
    fill(255); 
    circle(400, 263, 12); 
  } else if (earringType === 4) { 
    stroke("#B8860B"); 
    fill("#FFD700"); 
    beginShape(); 
    vertex(400,245); 
    vertex(403,251); 
    vertex(409,252); 
    vertex(404,256); 
    vertex(405,262); 
    vertex(400,259); 
    vertex(395,262); 
    vertex(396,256); 
    vertex(391,252); 
    vertex(397,251); 
    endShape(CLOSE); }
  // 코
  stroke("#634237"); 
  strokeWeight(5); 
  line(270, 220, 275, 223); 
  if (heartAlpha > 0) {
    heartX += 5;
    heartSize += 10;
    heartAlpha -= 3;
    noStroke(); 
    fill(255, 50, 100, heartAlpha);
    beginShape(); 
    vertex(heartX, 205); 
    bezierVertex(heartX - 40, 205 - 50, heartX - 100, 205, heartX, 205 + 60); 
    bezierVertex(heartX + 100, 205, heartX + 40, 205 - 50, heartX, 205); 
    endShape();
  }
  // 클릭 효과
  if (effectAlpha > 0) { 
    noStroke(); 
    fill(255, 0, 0, effectAlpha); 
    circle(clickX, clickY, 60); 
  }
}
function keyPressed(){
  if (key==='s'){
    saveGif("20241667_김혜연_과제3",7);
  }
}