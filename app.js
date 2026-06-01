// City Greeting
let city = prompt("Enter your city name");

if (city === "Karachi") {
    alert("Welcome to city of lights");
} else {
    alert("Welcome");
}
// Traffic Signal
let color = prompt("Enter traffic signal color");

if (color === "red") {
    alert("Must Stop");
} else if (color === "yellow") {
    alert("Ready to move");
} else if (color === "green") {
    alert("Move now");
} else {
    alert("Invalid color");
}
// Calculator
let num1 = +prompt("Enter first number");
let num2 = +prompt("Enter second number");
let operator = prompt("Enter operator (+, -, *, /)");

if (operator === "+") {
    alert(num1 + num2);
} else if (operator === "-") {
    alert(num1 - num2);
} else if (operator === "*") {
    alert(num1 * num2);
} else if (operator === "/") {
    alert(num1 / num2);
} else {
    alert("Invalid operator");
}
//Number Validation
let number = +prompt("Enter a number");

if (number > 0) {
    alert("Positive Number");
} else if (number < 0) {
    alert("Negative Number");
} else {
    alert("Zero");
}
// Bonus Task: Even or Odd Number 
let num = +prompt("Enter a number");

if (num % 2 === 0) {
    alert("Even Number");
} else {
    alert("Odd Number");
}
// Bonus Task: Marks & Grade
let marks = +prompt("Enter your marks");

if (marks >= 80) {
    alert("Grade A+");
} else if (marks >= 70) {
    alert("Grade A");
} else if (marks >= 60) {
    alert("Grade B");
} else if (marks >= 50) {
    alert("Grade C");
} else {
    alert("Fail");
}
