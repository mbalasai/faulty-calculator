let random = Math.random();
console.log(random);
let a = Number(prompt("Enter the first number:"));
let c = prompt("Enter the operation");
let b = Number(prompt("Enter the second number:"));

let obj = {
    "+":"-",
    "*":"+",
    "-":"/",
    "/":"**",
}


if(random > 0.1){
    console.log(`the result is ${a} ${c} ${b}`);
    alert(`the result is ${eval(`${a} ${c} ${b}`)}`);
}

else{
    c = obj[c];
    console.log(`the result is ${a} ${c} ${b}`);
    alert(`the result is ${eval(`${a} ${c} ${b}`)}`);
}