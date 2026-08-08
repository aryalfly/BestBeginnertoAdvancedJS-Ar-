//function functionName(parameters){
// code to be executed
//return result; // optional return statements
//}
// 3 students at a same time wants to find the sum of two numbers
// var a = 5,
//   b = 10;
// var sum1 = a + b;
// console.log(sum1);
// //2nd
// var a = 5,
//   b = 20;
// var sum2 = a + b;
// console.log(sum2);
// //3rd
// var a = 15,
//   b = 20;
// var sum3 = a + b;
// console.log(sum3);

// lets make a reusable code
// function sum(c, d) {
//   return c + d;
// }
//console.log(sum(5, 5));
//console.log(sum(5, 15));
//console.log(sum(5, 25));

// write a function to find the sum of two numbers
// function sum() {
//   var a = 5,
//     b = 36;
//   console.log(a + b);
// }
// sum();

function greet(name) {
  console.log("Hello " + name + ", Welcome");
}
greet("Ram");
greet("Sita");

// write a function to find the sum of two numbers with parameters.

// function sum(a, b) {
//   console.log(a + b);
// }
// sum(5, 10);
// sum(15, 10);

// function expressions

// var results = function sum(a, b) {
//   console.log(a + b);
// };
// results(15, 10);

//Anonymous Function
// var results = function (a, b) {
//   console.log(a + b);
// };
// results(15, 10);

//return keywords
function sum(c, d) {
  return c + d;
}
console.log(sum(5, 5));
console.log(sum(5, 15));
console.log(sum(5, 25));

//IIFE (Immediately invoked Function expressions)
//syntax
// (function (){
// })();

// (function (a, b) {
//   console.log(a + b);
// })(5, 10);

// console.log(calculator(5, 2, "+"));

// function calculator(num1, num2, operator) {
//   let result;
//   // if (operator==="+"){

//   // }

//   switch (operator) {
//     case "+":
//       result = num1 + num2;
//       return result;
//       break;
//     case "-":
//       result = num1 - num2;
//       return result;
//       break;
//     case "*":
//       result = num1 * num2;
//       return result;
//       break;
//     case "/":
//       if (num2 === 0) {
//         return "O is not allowed";
//       } else {
//         result = num1 / num2;
//         return result;
//         break;
//       }

//     default:
//       return "No operator found";
//   }
// }
// console.log(calculator(5, 2, "-"));
// console.log(calculator(5, 2, "*"));
// console.log(calculator(5, 2, "+"));
// console.log(calculator(5, 0, "/"));

// lets converts fat arrow function

// const calculator = (num1, num2, operator) => {
//   let result;
//  switch (operator) {
//     case "+":
//       result = num1 + num2;
//       return result;
//       break;
//     case "-":
//       result = num1 - num2;
//       return result;
//       break;
//     case "*":
//       result = num1 * num2;
//       return result;
//       break;
//     case "/":
//       if (num2 === 0) {
//         return "O is not allowed";
//       } else {
//         result = num1 / num2;
//         return result;
//         break;
//       }

//     default:
//       return "No operator found";
//   }
// }
// console.log(calculator(5, 2, "-"));
// console.log(calculator(5, 2, "*"));
// console.log(calculator(5, 2, "+"));
// console.log(calculator(5, 0, "/"));

// reverse  a string
//? write a function to reverse a given string without using built-in reverse methods

// const isReverse = (str) => {
//   for (let char = 0; char <= str.length; char++) {
//     console.log(str[char]);
//   }
// };
// isReverse("Aryal Ramesh");

// let str = "Aryal";
// console.log(str[3]);

// const isReverse = (str) => {
//   for (let char = str.length - 1; char >= 0; char--) {
//     console.log(str[char]);
//   }
// };
// isReverse("Aryal Ramesh");

// const isReverse = (str) => {
//   let reverse = " ";
//   for (let char = str.length - 1; char >= 0; char--) {
//     reverse = reverse + str[char];
//   }
//   return reverse;
// };
// console.log(isReverse("Aryal Ramesh"));

//palindrome  check...

const isPalindrome = (str) => {
  let reverse = "";
  for (let char = str.length - 1; char >= 0; char--) {
    reverse = reverse + str[char];
  }
  // if (str === reverse) {
  //   return true;
  // } else {
  //   return false;
  // }
  return str === reverse ? true : false;
};
console.log(isPalindrome("level"));
