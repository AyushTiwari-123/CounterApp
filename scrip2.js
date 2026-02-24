const input = document.getElementById("input");
const namee = document.getElementById("name");
const btn = document.getElementById("btn");
// function changeName(){
 
    
//     namee.innerText = input.value;
//     console.log(input.value)
// }
// or 
btn.addEventListener('click', function(){
    namee.innerText = input.value;

})