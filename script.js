const canvas = document.getElementById("canvas")
const ctx = canvas.getContext("2d")

const gallery = document.getElementById("gallery")
const palette = document.getElementById("palette")

const images = [
"images/photo1.jpg",
"images/photo2.jpg",
"images/photo3.jpg"
]

let selectedColorIndex = 0
let colorMap = []
let paletteColors = []

images.forEach(src=>{

let img = document.createElement("img")
img.src = src
img.className = "thumb"

img.onclick = ()=>loadImage(src)

gallery.appendChild(img)

})


function loadImage(src){

let img = new Image()

img.onload = function(){

canvas.width = img.width
canvas.height = img.height

ctx.drawImage(img,0,0)

createPaintByNumber()

}

img.src = src

}


function createPaintByNumber(){

let imageData = ctx.getImageData(0,0,canvas.width,canvas.height)
let data = imageData.data

paletteColors = []

for(let i=0;i<data.length;i+=4){

let r = Math.round(data[i]/64)*64
let g = Math.round(data[i+1]/64)*64
let b = Math.round(data[i+2]/64)*64

let key = r+","+g+","+b

if(!paletteColors.includes(key)){

paletteColors.push(key)

}

data[i]=r
data[i+1]=g
data[i+2]=b

}

ctx.putImageData(imageData,0,0)

drawNumbers()

createPalette()

}


function drawNumbers(){

ctx.font="12px Arial"
ctx.fillStyle="black"

for(let y=0;y<canvas.height;y+=40){

for(let x=0;x<canvas.width;x+=40){

let pixel = ctx.getImageData(x,y,1,1).data

let key = pixel[0]+","+pixel[1]+","+pixel[2]

let index = paletteColors.indexOf(key)+1

ctx.fillText(index,x+10,y+20)

}

}

}


function createPalette(){

palette.innerHTML=""

paletteColors.forEach((c,i)=>{

let div=document.createElement("div")
div.className="color"

let rgb=c.split(",")

div.style.background=`rgb(${rgb[0]},${rgb[1]},${rgb[2]})`

div.onclick=()=>selectedColorIndex=i

palette.appendChild(div)

})

}


canvas.addEventListener("click",function(e){

const rect = canvas.getBoundingClientRect()

const x = (e.clientX-rect.left)*canvas.width/rect.width
const y = (e.clientY-rect.top)*canvas.height/rect.height

let pixel = ctx.getImageData(x,y,1,1).data

let key = pixel[0]+","+pixel[1]+","+pixel[2]

let index = paletteColors.indexOf(key)

if(index === selectedColorIndex){

ctx.fillStyle = `rgb(${pixel[0]},${pixel[1]},${pixel[2]})`

ctx.fillRect(x-10,y-10,20,20)

}

})