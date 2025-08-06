const incBtn = document.getElementById("incBtn")
const resBtn = document.getElementById("resBtn")
const decBtn = document.getElementById("decBtn")
const number = document.getElementById("number")
let count=0;

incBtn.onclick=function(){
    count++;
    number.textContent=count;
}

decBtn.onclick=function(){
    count--;
    number.textContent=count;
}

resBtn.onclick=function(){
    count=0;
    number.textContent=count;
}