// Arrays in javascript

//let arr = ""; // string
// let arr = []; //empty array
// console.log(typeof arr); // object

// ? using array constructor

// let fruits = new Array("Apple", "Orange", "Banana");
// console.log(fruits);

//? using array literal

// let fruits = ["Apple", "Orange", "Banana"];
// console.log(fruits);

// Accessing Elements:

// let fruits = ["apple", "banana", "orange"];
// console.log(fruits[1]);
// console.log(fruits[0]);

//Modifying Elements

// let fruits = ["apple", "banana", "orange"];
// fruits[2] = "Mango";
// console.log(fruits);

// Array Traversal / Iterating Over Arrays

// let fruits = ["apple", "banana", "Mango", "Grapes", "orange"];

// 1 for of loop

// for (let items of fruits) {
//   console.log(items);
// }
// for (let items = 0; items < fruits.length; items++) {
//   console.log(fruits[items]);
// }

//2 for in loop

// for (let items in fruits) {
//   console.log(items);
// }

//3 forEach Method
//Syn.
// array.forEach(function callback(current value,index,array){
//     //logic
// },thisValue);

// fruits.forEach((curValue, index, arr) => {
//     console.log(`${curValue} ${index}`);
// //   console.log(arr);
// });

//4 map function
// fruits.map((curEle, index, arr) => {
//   console.log(`${curEle} ${index}`);
//   console.log(arr);
// });
// const myMapArr = fruits.map((curEle, index, arr) => {
//   return `${curEle} ${index}`;
//   //   console.log(arr);
// });
// console.log(myMapArr);
// console.log(fruits);

// write  a program to multiply each element with 2
// const number = [1, 2, 3, 4, 4];
// number.forEach((curEle) => {
//   console.log(curEle * 2);

//   // forEach : perform an action on each element
// });
// const doubleValue = number.map((curEle) => {
//   return curEle * 2;
// });
// console.log(doubleValue);

// map : creates a new array with transformed elements

//How to insert ,add , replace and delete elements in array(CRUD)
// push(): end ma add garxa

// let fruits = ["apple", "mango", "orange", "grapes", "banana"];
// fruits.push("guava");
// console.log(fruits);
// // pop(): last element remove garxa
// fruits.pop();
// // console.log(fruits.pop());
// console.log(fruits);
// // unshift(): beginning ma add garchha
// fruits.unshift("Oranges");
// console.log(fruits);
// // shift(): first element remove garchha
// fruits.shift();
// console.log(fruits);

// what if we want to add or remove anywhere in an elements
// splice() : splice(start,deleteCount,item1,item2,...)
// let fruits = ["apple", "mango", "orange", "grapes", "banana"];
// console.log(fruits.splice(1, 1, "grapes"));
// console.log(fruits);

//what if we want to add the element at the end
// console.log(fruits.splice(-1, 0, "grapes"));
// console.log(fruits);
// fruits.splice(fruits.length, 0, "grapes");
// console.log(fruits);

// searching and filter in array

// const numbers = [1, 2, 3, 4, 6, 5, 6, 7, 8, 9];
// console.log(numbers.indexOf(6));
// console.log(numbers.lastIndexOf(6));

// includes
// const numbers = [1, 2, 3, 4, 6, 5, 6, 7, 8, 9];
// console.log(numbers.includes(6));
// console.log(numbers.includes(16));

// todo challenge

// add Dec at the end of an array ?

// const months = ["Jan", "Feb", "march", "April", "June"];
// months.splice(months.length, 0, "Dec");
// console.log(months);

// What is the return value of splice mehtod?
// this return empty element ([])

// update march to March (update);
// const indexToUpdate = months.indexOf("march");
// months.splice(indexToUpdate, 2, "March");
// console.log(indexToUpdate);
// console.log(months);

// delete june from array?

// const indexTodelete = months.indexOf("June");
// months.splice(indexTodelete, 4);
// // console.log(indexTodelete);
// console.log(months);

// Search + Filter

// const numbers = [1, 2, 3, 4, 5, 4, 6, 7, 8, 6, 9];
// find method
// const result = numbers.find((curElem) => {
//   return curElem > 5;
// });
// console.log(result);

// find index
// const result1 = numbers.map((curElem) => curElem * 5);
// console.log(result1);
// const result2 = result1.findIndex((curElem) => {
//   return curElem > 10;
// });
// console.log(result2);

// filter

// const result = numbers.filter((curElem) => {
//   return curElem > 4;
// });
// console.log(result);

// lets say user wants to delete value 6
// let value = 6;
// const numbers = [1, 2, 3, 6, 4, 5, 6, 7, 8, 9];
// let updatedCart = numbers.filter((curElem) => {
//   return curElem !== value;
// });
// console.log(updatedCart);

// filtering products by price

// const products = [
//   {
//     name: "Laptop",
//     price: 1200,
//   },
//   {
//     name: "Phone",
//     price: 800,
//   },
//   {
//     name: "Tablet",
//     price: 300,
//   },
//   {
//     name: "Smartwatch",
//     price: 150,
//   },
// ];
// const filterProduct = products.filter((curElem) => {
//   //   console.log(curElem.price);
//   return curElem.price <= 500;
// });
// console.log(filterProduct);

// filter unique values
// const numbers = [1, 2, 3, 4, 6, 5, 6, 7, 8, 9];
// let uniqueValues = numbers.filter((curElem, index, arr) => {
//   //   console.log(arr);
//   console.log(index);
//   console.log(arr.indexOf(curElem));
//   //   console.log(arr[index]);
//   return arr.indexOf(curElem) === index;
// });
// console.log(uniqueValues);

// How to sort and compare an array
// const fruits = ["banana", "apple", "Mango", "Grapes", "orange"];
// fruits.sort();
// console.log(fruits);

// const numbers = [1, 2, 4, 3, 6, 5, 6, 7, 4, 8, 9];
// // numbers.sort((a, b) => {
// //   if (a > b) return 1;
// //   if (b > a) return -1;
// // });
// // console.log(numbers);
// numbers.sort((a, b) => {
//   if (a > b) return -1;
//   if (b > a) return 1;
// });
// console.log(numbers);

// using map to square each number and create a new array
// const numbers = [1, 2, 3, 4];
// let result = numbers.map((curElem) => {
//   return curElem * curElem;
// });
// console.log(result);
// const numbers = [1, 2, 3, 4];
// let result = numbers.map((curElem) => curElem * curElem);
// console.log(result);

//using the map method, write a function that takes an array or string and returns a new array
//where each string is capitalized.

// original array of strings
// const words = ["apple", "banana", "cherry", "date"];
// const result = words.map((curElem) => {
//   return curElem.toUpperCase();
// });
// console.log(result);

// const words = ["APPLE", "BANANA", "banana", "cherry", "date"];
// const result = words.map((curElem) => {
//   return curElem.toLowerCase();
// });
// console.log(result);

//using the map method, write a function that take an array of numbers and returns a new
//array where each number is squared,but only if its an even numbers.

// const numbers = [1, 2, 3, 4, 5, 6];
// const result = numbers
//   .map((curElem) => {
//     if (curElem % 2 === 0) {
//       return curElem * curElem;
//     }
//   })
//   .filter((curElem) => curElem != undefined);
// console.log(result);

// const names = ["ram", "sitaRam", "Laxman"];
// const prefixName = names.map((curName) => `Mr.${curName}`);
// console.log(prefixName);

//reduce method
// Write a JS Function that calculates the total price of items in a shopping cart.
// The function should take an array of item prices as input and return the total price.

const productPrices = [100, 200, 300, 400, 5500];
const totalPrice = productPrices.reduce((accum, curElem) => {
  return accum + curElem;
}, 0);
console.log(totalPrice);
