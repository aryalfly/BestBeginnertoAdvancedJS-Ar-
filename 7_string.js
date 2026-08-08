// let text = "My Name is khan but i am not a programmer!!!"; // this ""
// let texts = 'My Name is "khan" but i am not a "programmer"!!!'; // this '
// let texts = 'My Name is "khan" & \n i am \\not a "programmer"!!!';
// console.log(text);
// console.log(texts);

// Search Mehod
// indexOf(searchString)
// indexOf(searchString,position)

// let text = "Ramesh Aryal";
// // console.log(text.indexOf("Aryal"));
// // the indexOf is case sensitive

// let strArray = Array.from(text);
// // console.log(strArray);
// let strMap = strArray.map((curElem, index) => `${curElem}-${index}`);
// console.log(strMap);

//B.lastIndexOf();

// let text =
//   "My name is Aryal ramesh,Welcome to our world best javascript course";
// let index = text.lastIndexOf("javascript");
// console.log(index);

//C.search()

// let text =
//   "My name is Aryal ramesh,Welcome to our world best javascript course";
// let result = text.search("Aryal");
// console.log(result);

//match()
// let text = "Hello JavaScript, welcome to our world  best JavaScript course";
// let result = text.match("JavaScript");
// console.log(result);

//matchAll()
// let text = "Hello JavaScript, welcome to our world  best JavaScript course";
// // let result = text.matchAll("Javascript");
// let result = text.matchAll("JavaScript");
// // console.log(result);
// // console.log(...result);

// for (let item of result) {
//   console.log(item);
//   console.log(item[0]);
//   console.log(item[1]);
// }

//includes();

// let text = "Hello JavaScript, welcome to our world  best JavaScript course";
// let includeResult = text.includes("Java");
// console.log(includeResult);

//startWith()
// let text = "Hello JavaScript, welcome to our world  best JavaScript course";
// let result = text.startsWith("welcome");
// console.log(result);

//endWith()
// let text = "Hello JavaScript, welcome to our world  best JavaScript course";
// let result = text.endsWith("course");
// console.log(result);

//! Extracting String Parts
// A .slice()
// let text = "Hello JavaScript, welcome to our world  best JavaScript course";
// // let result = text.slice(6);
// let result = text.slice(6, 14);
// console.log(result);

//substring()
// let text = "Hello JavaScript, welcome to our world  best JavaScript course";
// // let result = text.substring(6);
// let result = text.substring(-6);
// // let result = text.substring(6, 14);
// console.log(result);

//Extra Parts
// let text = "Hello JavaScript, welcome to our world  best JavaScript course";
// // let result = text.slice(1);
// // let result = text.replace("H", "J");
// // let result = text.replaceAll("H", "J");
// let result = text.substring(1);
// console.log(result);

// Extracting String Characters
// charAt(position)
// charCodeAt(position)
// at(position)
// let text = "Hello JavaScript, welcome to our world  best JavaScript course";
// // let result = text.charAt(6);
// //let result = text.charCodeAt(6);
// // let result = text.at(6);
// let result = text.at(-6);
// console.log(result);

// Replacement
// let originalString = "Hello, World! How are you,World?";
// let replaceString = originalString.replace(/world/i, "Aryal");
// let replaceString = originalString.replace(/world/gi, "Aryal");
// console.log(replaceString);

// const str = "aRyaL";
// console.log(str.toLowerCase());
// console.log(str.toUpperCase());

//1? write a JS function that prints the letters 'a' through "z" in the console. you should use a loop
// to iterate through the letters and prints each one on a new line
// console.log("a".charCodeAt(0));
// console.log("z".charCodeAt(0));
// for (let char = 97; char <= 122; char++) {
//   console.log(String.fromCharCode(char));
// }

//2? write a function to count the numbers of vowels in a string?
// const countVowels = (str) => {
//   const vowels = "aeiou";
//   let count = 0;
//   for (let char of vowels) {
//     // console.log(char);
//     // console.log(str.includes(char));
//     if (str.includes(char)) {
//       count++;
//     }
//   }
//   return count;
// };
// console.log(countVowels("Hello a i o u world"));

//3? write a function to check if all the vowels presents in a string or not?
// const checkAllVowelPresentOrNot = (str) => {
//   const vowels = "aeiou";
//   for (let char of vowels) {
//     // console.log(char);
//     // console.log(str.includes(char));
//     if (!str.includes(char)) {
//       return false;
//     }
//   }
//   return true;
// };
// console.log(checkAllVowelPresentOrNot("my name is aryal uo @ thapa"));

//? is Pangram or not ? // all letters includes or not

// const pangramChecker = (str) => {
//   let totalAlpha = "";
//   for (let char = 97; char <= 122; char++) {
//     totalAlpha = totalAlpha + String.fromCharCode(char);
//   }
//   console.log(totalAlpha);
// };
// console.log(pangramChecker("The quick brown fox jumps over the lazy dog"));

// const pangramChecker = (str) => {
//   let inputArr = str.toLowerCase().split("");
//   console.log(inputArr);
//   const values = inputArr.filter(
//     (curElem) =>
//       curElem.charCodeAt() >= "a".charCodeAt() &&
//       curElem.charCodeAt() <= "z".charCodeAt(),
//   );
//   console.log(values);
//   return [...new Set(values)].length === 26;
// };
// console.log(pangramChecker("The quick brown fox jumps over the lazy dog"));
