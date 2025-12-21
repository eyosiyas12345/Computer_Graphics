
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

drawOromiaFlag();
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