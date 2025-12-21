canvas = document.querySelector("canvas");
ctx = canvas.getContext("2d");

//set canvas size equal to css size
canvas.width = canvas.clientWidth;
canvas.height = canvas.clientHeight;

//draing a triangle
const shape = [
  {x:300, y:460},
  {x:330, y:380},
  {x:360, y:460},
  {x:300, y:460},
];
let angle = 0;
// ctx.fillStyle = "grey";
// ctx.beginPath();
// ctx.moveTo(300,460);
// ctx.lineTo(330,380);
// ctx.lineTo(360,460);
// ctx.lineTo(300,460);
// ctx.closePath();
// ctx.fill();
drawTriangle(shape);

function drawTriangle(points){
  ctx.fillStyle = "grey";
  ctx.beginPath();
  points.forEach((point, index) => {
    if(index == 0){
      return ctx.moveTo(point.x, point.y);
    }else{
      return ctx.lineTo(point.x, point.y);
    }
  });
  ctx.closePath();
  ctx.fill();
}

//moving the trinagle up
window.onkeydown = (event) => {
 transform(event);
}

function transform(event) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (event.key == "ArrowUp") moveUp();
    else if (event.key == "ArrowDown") moveDown();
    else if (event.key == "ArrowLeft") angle -= 10; // Change the angle
    else if (event.key == "ArrowRight") angle += 10;

    // --- DRAWING LOGIC ---
    const center = getCenterPoint();

    ctx.save(); // 1. Save normal state
    
    // 2. Move "pin" to center, rotate, move back
    ctx.translate(center.cx, center.cy);
    ctx.rotate(angle * Math.PI / 180);
    ctx.translate(-center.cx, -center.cy);

    drawTriangle(shape); // 3. Draw the shape
    
    ctx.restore(); // 4. Restore to normal for the next keypress
}

//move Up function
function moveUp(){
  const increasingValue = 10;
  if(shape[1].y - increasingValue < 0){
    return drawTriangle(shape);
  }
  else{
shape.forEach((point) => {
      point.y -=increasingValue;
  });
  }
}

//move Down function
function moveDown(){
  const increasingValue = 10;
  if(shape[2].y + increasingValue > canvas.height){
    return drawTriangle(shape);
  }
  else{
shape.forEach((point) => {
      point.y +=increasingValue;
  });
  }
}

//move Left function
function moveLeft(){
  angle += 10;
  // cx,cy =getCenterPoint();
  // angle -= 10;
  // ctx.clearRect(0,0,canvas.width, canvas.height);
  // ctx.rotate(angle * Math.PI / 180);
  // drawTriangle(shape);
}
function getCenterPoint(){
  let cx = (shape[0].x+shape[2].x)/2;
  let cy = (shape[0].y+shape[1].y)/2;
  return {cx, cy};
}