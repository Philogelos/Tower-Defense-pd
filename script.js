const canvas = document.getElementById("myCanvas")
const ctx = canvas.getContext("2d")
canvas.width = window.innerWidth - 10
canvas.height = window.innerHeight - 10
let x = 0
function backGround(){
    ctx.fillStyle = "green"
    ctx.fillRect(0, 0, canvas.width, canvas.height)
    ctx.fillStyle = "brown"
    ctx.fillRect(0, canvas.height / 2, canvas.width, canvas.height /10)
}
function drawCircle(x = 0, y, radius, color){
    ctx.fillStyle = color
    ctx.beginPath()
    ctx.arc(x, y, radius, 0, 2 * Math.PI)
    ctx.fill()
}
function drawTower(x, y, radius, color = "grey"){

}
function drawMob(x, y, radius, color){
    drawCircle(x, 1.79, 10, "red")
}
function gameLoop(){
    backGround()
    drawCircle(x, 97, canvas.height / 20, "grey")
    x+=5
    requestAnimationFrame(gameLoop)
}
gameLoop()