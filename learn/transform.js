const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

// ctx.beginPath();
// ctx.moveTo(300, 100);
// ctx.lineTo(250, 150);
// ctx.lineTo(250, 200);
// ctx.lineTo(350,200);
// ctx.lineTo(350,150);
// ctx.lineTo(300,100);
// ctx.stroke();

const shape = [
  {x:300, y:100},
  {x:250, y:150},
  {x:250, y:200},
  {x:350, y:200},
  {x:350, y:150},
  {x:300, y:100},
];
draw();
pivot();
//draw function
function draw(){
  shape.forEach((p,i) => {
   if(i == 0){
  ctx.moveTo(p.x, p.y);
    }
    else{
  ctx.lineTo(p.x, p.y);
    }
  });
    ctx.stroke();
}
function pivot(){
   const pivotx = (shape[-1].x+shape[-2]/2);
   const pivoty = (shape[0].y+shape[2]/2);
   fillStyle = "black";
   fillRect(pivotx,pivoty,10,10);
}

//tranlate 
function translate(tfx,tfy){
ctx.clearRect(0,0,canvas.width,canvas.height);
ctx.beginPath();
  shape.forEach((p,i)=>{
 p.x += tfx;
 p.y += tfy;
 ctx.begin;
 if(i === 0){
 ctx.moveTo(p.x, p.y);
  }
  else{
 ctx.lineTo(p.x, p.y);
  }
}

);
  ctx.stroke();
  ctx.closePath();
}

document.addEventListener("keydown", (event) =>{
  if(event.key === "ArrowUp"){
    translate(0, -5);
    // ctx.clearRect(0,0,canvas.width, canvas.height);
  }
  if(event.key === "ArrowRight"){

  }
});