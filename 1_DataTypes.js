// number : repersents numeric values . including integers and floating-point numbers.
var myFavNum = 5;
console.log(myFavNum);

// string: characters enclosed in single or double quotes
var myName = "Ar";
console.log(myName);

// boolean : true or false
var isRaining = true;
console.log(isRaining);

// underdefined : absence of a value or uninitialized variable
var ae;
console.log(ae);

// null : absence of a value.
var badMemories = null;
console.log(badMemories);
console.log(typeof badMemories);
//bigint:
const bigNumber = 122122222222222222222222222222222222222212222n;
console.log(bigNumber);

// convert string to number ?
// we just to need to add the "+" sign before the string
// example:
var myFirstNum = "10";
console.log(typeof +myFirstNum);
console.log(typeof Number(myFirstNum));

// convert number to string ?
// we just need to add an empty string after the number
//Example:
let string = 5;
console.log(typeof string);
console.log(typeof (string + ""));
console.log(typeof String(string));

// explain the concepts of truthy and falsy values in javaScript
// boolean context truthy
// true
// non-empty string
// non-zero number
// arrays and objects even if they are not empty
//falsy
// false
// 0 (Zzero)
// '' (an empty string)
// null
// undefined
//NaN (Not a number)

var myNames = "";
if (myNames) {
  console.log("This is truthy value");
} else {
  console.log("Its a falsy value");
}

// parseInt: parseInt is used to parse a string and covert it to an integer (whole number)

console.log(parseInt("&123"));
console.log(parseInt("-123"));
console.log(parseInt("xyz"));
//NaN: not a number

// NaN==NaN , Why is it false ?
if (NaN == NaN) {
  console.log("Both are equal.");
} else {
  console.log("Both are not equal.");
}
