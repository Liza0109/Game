let secretNumber = Math.floor(Math.random()*10)+1
let n=0
do{
n=+prompt("Вгадайте число від 1-10")
if(n < secretNumber){
    alert("Занадто маленьке число")
}
else if(n > secretNumber){
  alert("Занадто велике число")
}
}
while(n!==secretNumber)
    alert("Вітаю ви вгадали число"+  secretNumber)