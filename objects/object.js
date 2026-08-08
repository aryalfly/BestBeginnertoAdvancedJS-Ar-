//? There are several ways to create objects in javaScript. The most common one is using object literals;

// const product = {
//   id: 1,
//   pName: "laptop",
// };

// let person = {
//   name: "Ar",
//   age: 26,
//   isStudent: false,
//   greet: function () {
//     console.log("Welcome to world best JS Course");
//   },
// };

let person = {
  name: "Ar",
  age: 26,
  "is'Student": false, //Key
  greet: function () {
    console.log("Welcome to world best JS Course");
  },
};

//* Accessing Properties:

console.log(person.age);
console.log(person.name);
console.log(person[`is'Student`]);

//* adding and modifying properties

person.job = "FullStack Developer";
person.age = 25;
//person["age"] = 25;
console.log(person);

//* Methods

console.log(person.greet());

//* we can add dynamic keys in an object

let idType = "studentId";
let student = {
  [idType]: "A1234",
  sName: "Aryal",
  sAge: 25,
  isStudent: true,
  greet: function () {
    console.log(
      `Hey, My ${idType} is ${student[idType]} and my name is ${student.sName}`,
    );
  },
};

student.greet();

//* Data Modeling

let car = {
  brand: "Toyota",
  model: "Camry",
  Year: 2022,
  start: function () {
    console.log("Engine Started!!!");
  },
};

//! the difference between passing objects by reference and by value in js.

//? Passing by value

// let a = 10;
// const modifyValue = (x) => (x = 20);
// console.log(modifyValue(a));
// console.log(a);

//? Passing by reference

// let obj = {
//   id: 5,
//   name: "kodyfier",
// };

// let obj1 = obj;
// obj1.name = "Aryal Ramesh";
// console.log(obj1);
// console.log("Original", obj);

//* Comparison by Reference

const obj1 = { name: "Aryal" };
const obj2 = { name: "Aryal" };
const obj3 = obj1;

// const isEqual = obj1 == obj2 ? true : false;
const isEqual = obj1 == obj3 ? true : false;

console.log(isEqual);

//* JSON (JavaScript Object Reference)

let students = {
  id: 1,
  sName: "Ra",
  isStudent: false,
  greet: function () {
    console.log(
      `Hey My id is ${students.identity} and my name is ${students.sName}`,
    );
  },
};
let jsonData = JSON.stringify(students);
console.log(jsonData);
let parsedObject = JSON.parse(jsonData);
console.log(parsedObject);

//* "this" object

// const obj = {
//   name: "kodyfier",
//   greet() {
//     console.log(this);
//   },
// };
// obj.greet();

const obj = {
  name: "kodyfier",
  greet: () => {
    console.log(this);
  },
};
obj.greet();

//* Object useful methods

const product = {
  id: 1,
  name: "laptop",
  category: "Computers",
  brand: "ExampleBrand",
  price: 999.99,
  stock: 50,
  description: "Powerful laptop with a quad-core i5 processor, 8GB RAM",
  image: "Image link",
};

//? Object.keys()

// let keys = Object.keys(product);
// console.log(keys);

//? Object.values()

let values = Object.values(product);
console.log(values);

//? Object.entries()

let entries = Object.entries(product);
console.log(entries);

//? Object.hasOwnProperty()

console.log(product.hasOwnProperty("name"));
console.log(product.hasOwnProperty("isStudent"));

//? Object.assign()

const target = { a: 1, b: 2 };
const source = { b: 3, c: 4 };
const mergedObject = Object.assign({}, target, source);
console.log(mergedObject);

//? Object.freeze()

Object.freeze(product);
product.id = "544545";
console.log(product);

//! Given an object representing a student, write a function to add a new subject with its corresponding grade to the student's record. Also check if the grade property is present or not?

let studentss = {
  name: "anjana",
  age: 20,
  grades: {
    math: 90,
    science: 85,
    history: 88,
  },
};
const addSubjectGrade = (studentss, subject, marks) => {
  if (!studentss.grades) {
    studentss.grades = {};
  }
  return (studentss.grades[subject] = marks);
};

addSubjectGrade(studentss, "computer", 92);
console.log(studentss);

//! Write a function that compares two objects to determine if they have the same properties and values.

const areObjectsEqual = (obj6, obj7) => {
  let o1 = Object.keys(obj6);
  let o2 = Object.keys(obj7);
  if (o1.length != o2.length) {
    console.log("There keys are not same");
    return false;
  }
  for (let key in obj6) {
    if (obj6[key] === obj7[key]) {
      return false;
    }
  }
};

let objA = { name: "Alice", age: 26, city: "New York" };
let objB = { name: "Alice", age: 26, city: "New York" };
let objC = { name: "Bob", age: 30, city: "San Francisco" };

console.log(areObjectsEqual(objA, objB));
console.log(areObjectsEqual(objA, objC));

//! Write a function that transforms an array of an objects into an object where the keys are the object' ids.

let inputArray = [
  { id: 1, name: "Alice" },
  { id: 2, name: "Alice" },
  { id: 3, name: "Alice" },
];

const arrayToObj = (arr) => {
  //   console.log(arr[0].id);
  let obj10 = {};
  for (let key of arr) {
    console.log(key.id, key);
    obj10[key.id] = key;
  }
  return obj10;
};
console.log(arrayToObj(inputArray));
