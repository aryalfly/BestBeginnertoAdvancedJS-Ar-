//? Function

// function sayHello(name) {
//   return "Hello, " + name + "!";
// }
// var greetFunction = sayHello;
// console.log(greetFunction("Aryal"));

//? Higher order functions

//* callback function

// function processUserInput(name, callback) {
//   console.log("Received input: " + name);
//   callback(name);
// }

// function to be used as a callback

// function greetUser(name) {
//   console.log(`Hello! ${name}`);
// }
// processUserInput("Aryal", greetUser);

//! Write a program to perform mathematical operation using callback functions and two variables in JavaScript.

const mathOperation = (a, b, operation) => {
  return operation(a, b);
};
const add = (a, b) => {
  return a + b;
};
const sub = (a, b) => {
  return b - a;
};
console.log(mathOperation(4, 15, add));
console.log(mathOperation(4, 15, sub));

//? Closure
