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