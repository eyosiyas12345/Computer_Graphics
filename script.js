

const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
// const ctx = canvas.getContext("2d", { willReadFrequently: true });//if we want to read pixel data frequently

//>   strokeRect(x, y, width, height)//draw rectangle outline x,y = top-left corner

// drawIsraelFlag();
drawOromiaFlag();

function drawIsraelFlag() {
ctx.strokeStyle = "blue";
ctx.strokeRect(20, 20, 300, 30);
ctx.strokeStyle = "blue";
ctx.strokeRect(20, 50, 300, 30);
ctx.fillStyle = "blue";
ctx.fillRect(20, 50, 300, 30);

ctx.strokeStyle = "blue";
ctx.strokeRect(20, 80, 300, 50);

ctx.strokeStyle = "blue";
ctx.strokeRect(20, 130, 300, 30);
ctx.fillStyle = "blue";
ctx.fillRect(20, 130, 300, 30);
ctx.strokeStyle = "blue";
ctx.strokeRect(20, 160, 300, 30);

//draw the star of David
ctx.beginPath();
ctx.moveTo (170, 85);
ctx.lineTo(200,115);
ctx.lineTo(140,115);
ctx.lineTo(170, 85);
ctx.lineWidth = 5;
ctx.lineCap = "square";
ctx.stroke();
ctx.closePath();

ctx.beginPath();
ctx.moveTo(170, 125);
ctx.lineTo(200, 95);
ctx.lineTo(140, 95);
ctx.lineTo(170, 125);
ctx.stroke();
ctx.closePath();
}
//oromia flag
function drawOromiaFlag()
{
  ctx.strokeStyle = "black";
  
  ctx.strokeRect(20,20, 300, 40);
  ctx.fillStyle = "red";
  ctx.fillRect(20,20,300,40);
  
  ctx.strokeRect(20,60,300,40);
  ctx.fillStyle = "white";
  ctx.fillRect(20,60,300,40);
  
  ctx.strokeRect(20,100,300,40);
  ctx.fillStyle = "black";
  ctx.fillRect(20,100,300,40);

//draw the oda tree circle around-leaf
ctx.beginPath();
ctx.moveTo(110, 85);
ctx.quadraticCurveTo(120, 90, 130, 85);
ctx.lineTo(130, 85);
ctx.lineTo(140, 80);
ctx.lineTo(180, 80);
ctx.lineTo(190, 85);
ctx.quadraticCurveTo(200, 90, 210, 85);
ctx.lineTo(210, 85);
ctx.quadraticCurveTo(215, 77.5, 200, 70);
ctx.lineTo(200, 70);
ctx.quadraticCurveTo(190, 62, 180, 65);
ctx.lineTo(180, 65);
ctx.quadraticCurveTo(175, 60, 170, 62);
ctx.lineTo(170, 62);
ctx.quadraticCurveTo(160, 59, 150, 62);
ctx.lineTo(150, 62);
ctx.lineTo(140, 65);
ctx.quadraticCurveTo(130, 63, 120, 70);
ctx.lineTo(120, 70);
ctx.quadraticCurveTo(105, 77.5, 110, 85);
ctx.lineTo(110, 85);
ctx.fillStyle="green";
ctx.fill();
ctx.stroke();
ctx.closePath();
 //draw the tree trunk
 ctx.beginPath();
 ctx.moveTo(148, 80);
 ctx.quadraticCurveTo(150, 85, 148, 90);
 ctx.lineTo(148, 90);
 ctx.quadraticCurveTo(145, 95, 130, 100);
 ctx.lineTo(130, 100);
 ctx.lineTo(190, 100);
 ctx.quadraticCurveTo(175, 95, 173, 90);
 ctx.lineTo(173, 90);
 ctx.quadraticCurveTo(170, 85, 173, 80);
 ctx.lineTo(173, 80);
 ctx.lineTo(148, 80);
 ctx.fillStyle="gray";
 ctx.fill();
 ctx.stroke();
 ctx.closePath();

}
// order of strokeStyle and strokeRect matters
//>   fillRect(x, y, width, height)
// ctx.fillStyle = "blue";
// ctx.fillRect(50, 0, 100, 100);

//** TODO: draw a pixel at 50,50
// ctx.strokeStyle = "black";
// ctx.strokeRect(50, 50, 1, 1);
// can be drawn by using fillRect as well

//>   clearRect(x, y, width, height) -- clear part of the canvas
// ctx.fillRect(45, 45, 60, 60);
// setTimeout(() => {
//   ctx.clearRect(55, 55, 60, 60);
// }, 2000);

//>   clearRect(x, y, width, height) -- erasing the whole canvas
// ctx.fillRect(45, 45, 60, 60);
// ctx.fillRect(50, 0, 100, 100);
// ctx.strokeRect(20, 20, 150, 100);
// setTimeout(() => {
//   ctx.clearRect(0, 0, canvas.width, canvas.height);
// }, 1000);

//> lineTo(x, y)
// ctx.beginPath();
// ctx.moveTo(10, 10);
// ctx.lineTo(250, 250);
// ctx.lineTo(10, 470);
// ctx.lineWidth = 5;
// ctx.lineCap = "round";
// ctx.strokeStyle = "red";
// ctx.setLineDash([18, 20]);
// ctx.stroke();
// ctx.closePath();

// TODO: Draw a triangle
// ctx.beginPath();
// ctx.moveTo(10, 10);
// ctx.lineTo(250, 250);
// ctx.lineTo(10,470);
// ctx.linTo(17,5);
// ctx.strokeStyle = "green";
// ctx.lineCap = "square";
// ctx.lineWidth = 5;
// ctx.stroke();
// ctx.closePath();

//> arc(x, y, radius, startAngle, endAngle, ?counterclockwise=false) -- radian
// ctx.beginPath();
// ctx.arc(250, 75, 50, 0, Math.PI*2, false);
// ctx.stroke();

// TODO: Draw a circle

//> arc(x, y, radius, startAngle, endAngle, ?counterclockwise=false) -- degree
// function degRad(d) {
//   return d * (Math.PI / 180) - Math.PI / 2;
// }
// ctx.beginPath();
// ctx.arc(100, 75, 50, degRad(0), degRad(90));
// ctx.stroke();

//> ellipse(x, y, radiusX, radiusY, rotation, startAngle, endAngle, ?counterclockwise=false)
// ctx.beginPath();
// ctx.ellipse(100, 100, 50, 100, 0, 0, Math.PI);
// ctx.stroke();

// TODO: Draw a sticky person

//> generate line drawing  using DDA using strokeRect(x,y,1,1 )
// function drawLineDDA(x1, y1, x2, y2) {
//   let dx = x2 - x1;
//   let dy = y2 - y1;
//   let steps = Math.abs(dx) > Math.abs(dy) ? Math.abs(dx) : Math.abs(dy);
//   let xInc = dx / steps;
//   let yInc = dy / steps;
//   let x = x1;
//   let y = y1;
//   for (let i = 0; i < steps; i++) {
//     x += xInc;
//     y += yInc;
//     ctx.strokeRect(x, y, 0.1, 0.1);
//   }
// }
// drawLineDDA(0, 0, 100, 100);

// generate line drawing  using Bresenham
// function drawLineBresenham(x1, y1, x2, y2) {
//   let dx = x2 - x1;
//   let dy = y2 - y1;
//   let p = 2 * dy - dx;
//   let x = x1;
//   let y = y1;

//   while (x < x2) {
//     if (p >= 0) {
//       y++;
//       p += 2 * dy - 2 * dx;
//     } else {
//       p += 2 * dy;
//     }
//     x++;
//     ctx.strokeRect(x, y, 0.5, 0.5);
//   }
// }
// drawLineBresenham(0, 0, 100, 100);

// generate full circle using Bresenham in 1st octant only
// function drawCircleBresenham(xc, yc, r) {
//   let x = 0;
//   let y = r;
//   let d = 3 - 2 * r;
//   while (x <= y) {
//     ctx.strokeRect(xc + x, yc + y, 0.5, 0.5);
//     if (d < 0) {
//       d += 4 * x + 6;
//     } else {
//       d += 4 * (x - y) + 10;
//       y--;
//     }
//     x++;
//   }
// }
// drawCircleBresenham(100, 100, 50);

// generate full circle using Bresenham in all octants
// function drawCircleBresenham(xc, yc, r) {
//   let x = 0;
//   let y = r;
//   let d = 3 - 2 * r;
//   ctx.strokeStyle = "red";
//   while (x <= y) {
//     ctx.strokeRect(xc + x, yc + y, 0.5, 0.5);
//     ctx.strokeRect(xc - x, yc + y, 0.5, 0.5);
//     ctx.strokeRect(xc + x, yc - y, 0.5, 0.5);
//     ctx.strokeRect(xc - x, yc - y, 0.5, 0.5);
//     ctx.strokeRect(xc + y, yc + x, 0.5, 0.5);
//     ctx.strokeRect(xc - y, yc + x, 0.5, 0.5);
//     ctx.strokeRect(xc + y, yc - x, 0.5, 0.5);
//     ctx.strokeRect(xc - y, yc - x, 0.5, 0.5);
//     if (d < 0) {
//       d += 4 * x + 6;
//     } else {
//       d += 4 * (x - y) + 10;
//       y--;
//     }
//     x++;
//   }
// }
// drawCircleBresenham(100, 100, 50);

// generate full circle using Midpoint in all octants
// function drawCircleMidpoint(xc, yc, r) {
//   let x = 0;
//   let y = r;
//   let d = 1 - r;
//   while (x <= y) {
//     // ctx.strokeRect(xc + x, yc + y, 0.5, 0.5);
//     // ctx.strokeRect(xc - x, yc + y, 0.5, 0.5);
//     // ctx.strokeRect(xc + x, yc - y, 0.5, 0.5);
//     // ctx.strokeRect(xc - x, yc - y, 0.5, 0.5);
//     ctx.strokeRect(xc + y, yc + x, 0.5, 0.5);
//     // ctx.strokeRect(xc - y, yc + x, 0.5, 0.5);
//     // ctx.strokeRect(xc + y, yc - x, 0.5, 0.5);
//     // ctx.strokeRect(xc - y, yc - x, 0.5, 0.5);
//     if (d < 0) {
//       d += 2 * x + 3;
//     } else {
//       d += 2 * (x - y) + 5;
//       y--;
//     }
//     x++;
//   }
// }
// drawCircleMidpoint(100, 100, 100);
