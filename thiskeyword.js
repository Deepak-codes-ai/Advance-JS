// // This keywords
// the this keyword refers to the object that is currently executing the function.

// // global scope
// console.log(this); // this works as a window


// // inside funstion 
// function abc(params) {
//   console.log(this); // this works as a window
// }
// abc()

// let obj = {
//   name: "Deepak",
//   age: 20,
//   sayName: function () {
//     console.log(this.name);  // this works as an object
//   }
// }
// obj.sayName()


// // using class
class abcd {
  constructor() {
    console.log("hey");
    this.a = 12;
  }
}

new abcd()

