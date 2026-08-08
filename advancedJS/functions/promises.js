//? a promise is like a place holder for the result of an asynchronous operation.

//* It can be in one of three states

//? Pending
//* Fulfilledd
//! Rejected

//Syntax

// function myPromiseFunction (){
//     return new Promise((resolve,reject)=>{
//         //Asynchronous operations here
//     })
// }

const pr = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("Hey I miss You");
  }, 2000);
});
pr.then((res) => {
  console.log(res);
})
  .catch((error) => {
    console.log(error);
  })
  .finally(() => {
    console.log("Dont Worry Keep Smiling");
  });
