
const counter = document.getElementById("counter");

function increment(){

var val = parseInt(counter.innerText)
val+=1;
counter.innerText = val;
}
function decrement(){

var val = parseInt(counter.innerText);
val-=1;
if(val <= 0) return counter.innerText = 0;
counter.innerText = val; 

}
function multiply(){
var val = parseInt(counter.innerText);
val*=2;
counter.innerText = val;
}
// function updateText(){
//     counter.innerText = val;
// }