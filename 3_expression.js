// expression and operators section
// 5 + 75
// 5 is operand "+" is operator and 75 is Operand
// conbination between operand and operator this is called expression
// Types of operators
//1: Assignment Operators

var myFavNum = 15;

//2: Arithmetic operators
// let x = 5;
// let y = 10;
// let sum = x + y;
// console.log(sum);

var m = 15;
var n = 3;
var quotient = m / n;
console.log(quotient);

var c = 17;
var d = 5;
var remainder = c % d; // modulus operators
console.log(remainder);

var result = "hello" / 2;
console.log(result); //NaN
// console.log(0.2 + 0.3);

var results = 0.1 + 0.2;
console.log(results); // binary conversions
console.log(results.toFixed(2));

// string operators
var str1 = "Aryal";
var str2 = "Ramesh ";
var str3 = str1 + str2;
console.log(str3);

// comparison operators

// equal ==
// strict equal ===

// console.log(5 == "5");
// console.log(5 === "5");

// Not equal !=
// console.log(5 != 5);

// greater than >
// less than <
console.log(5 < 2);

//greater than or equal >=
//less than or equal <=

let num1 = 1;
let num2 = "1"; // strict equal check also data types
if (num1 === num2) {
  console.log("Equal");
} else {
  console.log("Not Equl");
}

// logical operators

// logical AND (&&): returns true if both operands are true, otherwise  it return false.
// var x = 1;
// var y = 5;
// console.log(x > 0 && y < 0);

// logicel OR (||): Returns if at least one of the operands is true, otherwise, it returns false.

// var a = 12;
// var b = 0;
// console.log(a > 10 || b > 10);

// logical NOT (!):  Returns true if the operand is false, and false if the operand is true.

var isOpen = false;
console.log(!isOpen);

// write a program that determines if a person is eligible to drive based on their age being greater than or equal to 18 and having a valid drivers license?
// var age = 18;
// var hadDrivingLicense = true;
//  age>18
//  age==18;
// console.log(age >= 18 && hadDrivingLicense);

// ternary operator
// syntax: condition ? expressionIfTrue : expressionIfFalse;

var age = 15;
var result = age >= 18 ? "Yes" : "No";
console.log(result);
console.log("5" - 3);
console.log(typeof ("5" - 3));
console.log(2 < 12 < 5); // true because 2<12 is true its means this is 1 after 1<5 then its true
console.log("20" + 10 + 10); //201010
