function getNumbers() {
let a = Number(document.getElementById("num1").value);
let b = Number(document.getElementById("num2").value);

return [a, b];

}

function addition() {
let [a, b] = getNumbers();
document.getElementById("result").innerHTML = "Result: " + (a + b);
}

function subtraction() {
let [a, b] = getNumbers();
document.getElementById("result").innerHTML = "Result: " + (a - b);
}

function multiplication() {
let [a, b] = getNumbers();
document.getElementById("result").innerHTML = "Result: " + (a * b);
}

function division() {
let [a, b] = getNumbers();

if (b == 0) {
    document.getElementById("result").innerHTML = "Cannot divide by zero";
} else {
    document.getElementById("result").innerHTML = "Result: " + (a / b);
}

}

document.getElementById("add").addEventListener("click", addition);
document.getElementById("sub").addEventListener("click", subtraction);
document.getElementById("mul").addEventListener("click", multiplication);
document.getElementById("div").addEventListener("click", division);