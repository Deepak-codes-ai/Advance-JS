

// // Variable Scope : Functional --------------

function abc(params) {
  var a = 30
}
console.log(a); // error : a is not defined



// // Block Scope ------------

{
  var x = 10; // this works bcs not a block scope
  let y = 20;  // this not works bcs a block scope
  const z = 30; // this not works bcs a block scope
}

console.log(x); // 10
console.log(y); // ReferenceError
console.log(z); // ReferenceError


// // Global Scope ----------- Global Scope variables ARE accessible inside functions.

var A = 20;
let B = 20;
const C = 20;

function abcd() {
  console.log(A)
  console.log(B)
  console.log(C)
}
console.log(A)
console.log(B)
console.log(C)
abcd()



// // lexical scoping :-> JavaScript decides variable accessibility based on where a function is defined, not where it is called.


function lexical() {
  let l = 12;
  function def() {
    function hgf() {
      console.log(l);
    }
    hgf()
  }
  def()
}

lexical()


// // Dynamic Scoping :-> Dynamic scoping means a variable's value/accessibility depends on where the function is called from, rather than where the function is defined.


let ab = 12

function dynamic() {
  console.log(ab);
}

function defg() {
  let ab = 13;
  dynamic()
}

defg()

// // Clouser :-> Its a function who is present inside parent function and the child function is return itself 
// // Closure is a combination of a function and its lexical environment.

function parent() {
  let a = 10;

  return function child() {
    console.log(a);
  }
}

let rsult = parent()
rsult()


// 2nd one 

function test() {
  let x = 0;
  return function () {
    if (x < 5) {
      x += 1;
      console.log(x);
    } else {
      console.error("limit exceeded");
    }
  }
}

let output = test()

output()
output()
output()
output()
output()
output()