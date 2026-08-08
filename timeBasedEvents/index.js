// function delayedFunction(x) {
//   console.log("This function was delayed by 2000 milliseconds (2 seconds).", x);
// }
// setTimeout(delayedFunction, 2000);
// setTimeout(() => delayedFunction(5), 2000);

// Set interval

// function repeatedFunction() {
//   console.log("This function repeated every 1000 milliseconds (1 second).");
// }
// setInterval(repeatedFunction, 1000);

//?  clearing timeout with clerTimeout

//* clearTimeout(timeoutID);
//* clearInterval(timeoutID);

//! function repeatedFunction() {
//!   console.log("This function repeated every 5000 milliseconds (5 second).");
//! }
//! const intervalId = setInterval(repeatedFunction, 1000);
//! clearInterval(intervalId);

//? Examples

const repeatedFunction = () => {
  console.log("This function repeated every 1000 milliseconds (1 second).");
};

const intervalId = setInterval(repeatedFunction, 1000);
setTimeout(() => {
  clearInterval(intervalId);
}, 5000);
