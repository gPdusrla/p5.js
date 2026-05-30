function setup() {
  createCanvas(600, 400);
  background("#FBEAFA");
  stroke("#1B1B1B") // 머리카락(뒤통수)
  strokeWeight(5);
  fill("#1B1B1B");
  circle(310,190,220);
  circle(410,250,70); // 똥머리
  noFill();
  arc(430,250,70,70,radians(150), radians(330)); // 잔머리
  // 옷
  fill("#8ECDED");
  ellipse(330,410,300,180);
  fill('#FDE3D3');
  curve(280, 380, 280, 328, 370, 325, 370, 380); // 넥라인1
  rect(300, 250, 50, 80); // 목
  curve(280, 80, 280, 328, 370, 325, 370, 80); // 넥라인2
  stroke("#4898C1");
  noFill();
  curve(270, 40, 270, 330, 380, 330, 380, 50);
  fill('#FDE3D3');
  stroke("#000000") // 얼굴 
  circle(300,200,200);
  curve(0,400, 390, 180, 390, 250, 0, 20); // 귀
  fill('#F9CAAE');
  curve(200,400, 400, 200, 420, 230, 420, 100);
  noStroke(); //볼터치
  fill("#ECB8B8"); 
  circle(235,230,50);
  circle(350,230,50);
  stroke("#000000") // 입술
  strokeWeight(5);
  fill("#D26565");
  curve(265, 250, 265, 240, 325, 235, 325, -200); // 아랫입술
  curve(245, 200, 260, 238, 325, 235, 325, 220); // 윗입술
  fill("#F48234"); // 입 안
  curve(278, 300, 288, 258, 322, 250, 325, 300);
  curve(288, 150, 288, 258, 322, 250, 322, 80);
  noStroke();
  fill("#000000"); // 눈 바탕
  circle(240,205,30);
  circle(340,205,30);
  fill("#FFFFFF"); // 안광1
  circle(240,198,10);
  circle(340,198,10);
  fill("#B7B7B7"); // 안광2
  ellipse(240, 210, 20, 10);
  ellipse(340, 210, 20, 10);
  stroke("#1B1B1B") // 머리카락 세부 표현
  fill("#1B1B1B");
  arc(310, 150, 95, 80, radians(90), radians(220),CHORD);
  arc(285, 160, 80, 80, radians(115), radians(250),CHORD);
  arc(220, 180, 140, 100, radians(140), radians(275),CHORD);
  arc(200, 145, 100, 80, radians(200), radians(350),CHORD);
  arc(300, 200, 200, 200, radians(250), radians(0), CHORD);
  arc(300, 200, 200, 200, radians(180), radians(270), CHORD);
  curve(275, 0, 275, 115, 200, 200, 250, 0);
  curve(285, -100, 275, 115, 390, 190, 380, -10);
  fill("#FFFFFF") // 머리 표현
  noStroke();
  ellipse(335, 110, 60, 30);
  ellipse(370, 130, 30, 15);
  // 얼굴 특징
  // 안경
  noFill();
  stroke("#ADABAA")
  strokeWeight(5);
  circle(230,205,75);
  circle(340,205,75);
  curve(267, 300, 267, 205, 302, 205, 302, 300);
  line(378, 205, 402, 181);
  // 귀걸이
  stroke("#F1C936");
  arc(400, 253, 20, 20, radians(10), radians(270));
  stroke("#634237") // 코
  line(270, 220, 275, 223);
}