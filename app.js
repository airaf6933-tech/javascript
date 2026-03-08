// Assignment No1

// var city = Number(prompt("Enter your city name")

// if (city == "Karachi") { alert("Welcome to city of lights"); }

// Assignment 2

// var gender = Number(prompt("Whats your gender?")

// if (gender == "male") { alert("Good Morning Sir") }
// if (gender == "female") { alert("Good Morning Ma'am") }

// Assignment 3

// var color = Number(prompt("Whats the color of traffic signal")

// if (color == "red") { alert("You must stop.") }
// if (color == "yellow") { alert("Get ready to move.") }
// if (color == "green") { alert("Move now.") }

// Assignment 4

// var fuel = Number(prompt("Whats the amount of fuel remaning in your vehicle? (in litres)")

// if (fuel < 0.25) { alert("Please refill fuel in your car") }

// Assignment 5

// var a = 4;
// if (++a === 5) {
//     alert("given condition for variable a is true");
// }

// var b = 82;
// if (b++ === 83) {
//     alert("given condition for variable b is true");
// }

// var c = 12;
// if (c++ === 13) {
//     alert("condition 1 is true");
// }
// if (c === 13) {
//     alert("condition 2 is true");
// }
// if (++c < 14) {
//     alert("condition 3 is true");
// }
// if (c === 14) {
//     alert("condition 4 is true");
// }

// var materialCost = 20000;
// var laborCost = 2000;
// var totalCost = materialCost + laborCost;
// if (totalCost === laborCost + materialCost) {
//     alert("The cost equals");
// }

// if (true) {
//     alert("True");
// }
// if (false) {
//     alert("False");
// }

// if ("car" < "cat") {
//     alert("car is smaller than cat");
// }

// Assignment 6

// var sub1 = Number(prompt("Enter your marks of subject 1"))
// var sub2 = Number(prompt("Enter your marks subject 2"))
// var sub3 = Number(prompt("Enter your marks subject 3"))
// var TotalMarks = Number(prompt("Enter your total marks"))

// var obtained = sub1 + sub2 + sub3;
// var percentage = (obtained / TotalMarks) * 100

// var grade;
// var remarks;

// if (percentage >= 80) 
//     {grade= "A-one"
//     remarks= "Excellent"
// }else if (percentage >= 70){
//     grade= "A"
//     remarks= "Good"
// }
// else if (percentage >= 60){
//     grade= "B"
//     remarks= "You should improve"
// }
// else {
//     grade= "Fail"
//     remarks= "Sorry"
// }

// document.write("<h1>Marks sheet<h1>")
// document.write("<p>Total Marks: " + TotalMarks + "</p>");
// document.write("<p>Marks Obtained: " + obtained + "</p>");
// document.write("<p>Percentage: " + percentage + "%</p>");
// document.write("<p>Grade: " + grade + "</p>");
// document.write("<p>Remarks: " + remarks + "</p>");

// Assignment 7
// var number = 8;
// var guess = Number(prompt("Guess the number:"));

// if (guess === number) {
//     alert("Bingo! Correct Answer");
// }else if (guess + 1 === number){
//     alert("Close enough to correct answer");
// }

// Assignment 8

// var number = Number(prompt("Enter a number"));

// if (number % 3 === 0) {
//   alert(number + " is divisible by 3")}

// var number = Number(prompt("Enter a number"));

// if (number % 2 === 0) {
//     alert (number +  " is an even number")
// }else {
//     alert (number +  " is an odd number")
// }

// Assignment 10

// var temperature = Number(prompt("Enter a number"))

// if (temperature > 40){
//     alert("It is too hot outisde")
// }
// else if (temperature > 30){
//     alert("The weather today is normal")
// }
// else if (temperature > 20){
//     alert("The weather today is cool")
// }
// else if (temperature > 10){
//     alert("OMG! Today's weather is so Cool")
// }

// Assignment 11

var num1 = Number(prompt("Enter your first number"))
var num2 = Number(prompt("Enter your second number"))
var operation = prompt ("Enter operation")

if (operation === "+") {
  alert(num1 + " + " + num2 + " = " + (num1 + num2));
} else if (operation === "-") {
  alert(num1 + " - " + num2 + " = " + (num1 - num2));
} else if (operation === "*") {
  alert(num1 + " * " + num2 + " = " + (num1 * num2));
} else if (operation === "/") {
    alert(num1 + " / " + num2 + " = " + (num1 / num2));
} else if (operation === "%") {
    alert(num1 + " % " + num2 + " = " + (num1 % num2));
}