// conditional statements section
// if statement

// Syntax
//  if (condition){
//  code
//  } else {
// code
//  }

var temperature = 25;
if (temperature >= 30) {
  console.log("let's go to Swimming");
} else if (temperature > 20 && temperature < 30) {
  console.log("Let's go to tea shop");
} else {
  console.log("Nothing to do");
}

//? if the person is 18 years or older ,a citizen,
//  and registered to vote , display a message saying they are eligible to vote.
//? if the person is yonger than 18, not a citizen, or
// not registered to vote, display a message saying they are not eligible to vote.
//? if the person is 18 or older but not a citizen,
//  display a message saying they are not eligible due to citizenship status.
//? if the person is 18 or older but not registered to vote,
//  display a message saying they are not eligible due to registered status.

var userAge = 19;
var isCitizen = true;
let isRegisterd = true;
if (userAge >= 18) {
  if (isCitizen) {
    if (isRegisterd) {
      console.log(" You are  eligible to vote!!!");
    } else {
      console.log("You are not eligible to vote for registered status!!!");
    }
  } else {
    console.log("You are not eligible to vote for citizenship status!!!");
  }
} else {
  console.log("You are not eligible to vote (Younger)!!!");
}

// Write a program to check if a number is even or odd
// var num = 6;
// if (num % 2 === 0) {
//   console.log("Number is Even");
// } else {
//   console.log("Number is odd");
// }

// write  a program to check if a number is prime
// write a program to check if a number is positive, negative, or Zero

// var num = 0;
// if (num === 0) {
//   console.log("The num is Zero");
// } else if (num > 0) {
//   console.log("Num is Positive");
// } else {
//   console.log("Num is Negative");
// }

//? Switch Statement: The switch statement is
//  used to perform different actions based on different conditions
//? Syntax:
// Switch(expression){
// case value1:
//     code
//     break;
// case value2:
//     code
//     break;
//     default:
//}

var day = "Wednesday";
switch (day) {
  case "Monday":
    console.log("Today is monday");
    break;
  case "Friday":
    console.log("Omg lets have party today");
    break;
  case "Sunday":
    console.log("Lets go to movie");
    break;
  default:
    console.log("No condition match");
}

//? Write a javascript switch statement that takes a variable areaOfshapes representing different shapes,
// and based on its value, calculates and logs the area of the corresponding shape. Consider three shapes
//:'Rectangle', "Circle",and "square".  for "Rectangle" use variable a and b as the sides;for "circle"
// use a variable r as the radius and for square use variable a as the side length. if the provided shape is
//not recognized. log a message saying "sorry the shape is not available" test your switch statement with
// areaOfshapes set to "square" and sides a and b is 5 and 10 respectively. ensure that the correct area
// (25in this case ) is logged to the connsole.

var areaOfShape = "circle";
var a = 5;
var b = 10;
var result;
switch (areaOfShape) {
  case "square":
    result = a * a;
    console.log(result);
    break;
  case "rectangle":
    result = a * b;
    console.log(result);
    break;
  case "circle":
    var r = 2;
    result = 3.142 * (r * r);
    console.log(result);
    break;
  default:
    console.log("No Shape match");
}

//While loop
//while(condition){
//code to be executed as long as the condition is true
//}

//do{
//code
//}while(condition);
// for loop
// for (initializer;conditon;iteratio){ code to execured}

// let i = 1;
// while (i <= 10) {
//   console.log(i);
//   i++;
// }

// let j = 1;
// do {
//   console.log(j);
//   j++;
// } while (j <= 10);

// for (let k = 1; k <= 10; k++) {
//   console.log(k);
// }

// simple while loop to count 1 to 9
// var num = 1;
// while (num <= 9) {
//   console.log(num);
//   num++;
// }

//let,s create a table of 5
// var num = 1;
// while (num <= 10) {
//   console.log("5 * " + num + " =" + 5 * num);
//   num++;
// }

// validating user input with a Do...While loop(user need to write a valid number)
// let userInput;
// let positiveNumber;
// do {
//   userInput = prompt("Enter a positive number");
//   positiveNumber = parseFloat(userInput);
// } while (isNaN(positiveNumber) || positiveNumber < 0);
// console.log("You entered a valid positive number:", positiveNumber);

// for(;;){
//update.game.logic.and. render. frames
//}

// calculate the sum of numbers from 1 to 10 a for loop
// var sum = 0;
// for (var number = 1; number <= 10; number++) {
//   // debugger;
//   var sum = sum + number;
// }
// console.log(sum);

// write a program to check if a number is prime

var num = 13;
var isPrime = true;
for (var i = 2; i < num; i++) {
  if (num % i === 0) {
    isPrime = false;
    break;
  }
}
if (isPrime) {
  console.log("Num is prime");
} else {
  console.log("Num is not prime");
}

//? program to check if a year is a leap year, if a year is
// divisible by 4 and not divisible by 100, or if a year is divisible by 400,
// then it is a leap year. otherwise, it is not a leap year.
// var year = 2002;
// if ((year % 4 === 0 && year % 100 !== 0)(year % 400 === 0)) {
//   console.log("its a leap year");
// } else {
//   console.log("Not");
// }

for (var i = 1; i <= 5; i++) {
  var pattern = "";
  for (var j = 1; j <= i; j++) {
    pattern = pattern + " *";
  }
  console.log(pattern);
}
