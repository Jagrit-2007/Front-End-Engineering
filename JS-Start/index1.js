const person = {
    name: "Shiva",
    age: 17,
    profession: "Designer"
};
console.log(person); // {name: 'Shiva', age: 17, profession: 'Designer' }

console.table(person); 
/*(index)     | Values
   -----------------------
   name       | 'Shiva'
   age        | 17
   profession | 'Desginer' */

// JS VARIABLES : CASE SENSITIVE 
/* 1. BY DEFAULT ASSIGNED VARIABLE HAVE SPECIAL VALUE 'undefined' if no value is assigned to it
2. variable must start from (a to z) or (A to Z) or (_) NO OTHER PUNCTUATIONS OR SYMBOILS OR NUMBERS , NO SPACES*/

// let a;
// let x = 10; let y = 20;
// let z = x + y;
// document.write("The sum is ", z); // The sum is 30
// document.write("Value of a: ", a); //  undefined

// null is a datatype which should have datatype as "null" but it gives "object" : js bug from starting

let q = null;
let p = "null"

console.log(q); // null
console.log(typeof q); // object

console.log(p); // null
console.log(typeof p); // string


// SWAP WITH THIRD VARIABLE
let m = 31;
let n = 15;

let temp = m;
m = n ; n = temp;
console.log(m); // 15
console.log(n); // 31

// SWAP WITHOUT THIRD VARIABLE
let A = 31;
let B = 15;

[A,B] = [B,A]; // uses square brackets

console.log(A); // 15
console.log(B); // 31

// LOCAL VS. GLOBAL VARIABLES

let j = 5; // global variable

function a(){
    let x = 100; // local variable
    b(x); // calling function b()
}

function b(x){
    let y = 50;
    let sum =  x + y;
    console.log("Sum is : ",sum);
}

a();

// ***************************************************************************************************************

// "let" vs. "var"

// Scope of 'let' is limited to curly braces while the variables declared using 'var' can be access outside its defined scope

// gives error cus x is out of scope

// for(let x = 1; x <= 5; i++)
// {
//     console.log(x);
// }
// console.log(x);

// no error while using var out of scope

for(var x = 1; x <=5; x++)
{
    console.log(x);
}
console.log(x); // 6

// TYPECASTING

var num1 = prompt("enter first number: "); // 5
var num2 = prompt("enter second number: "); // 5
sum = num1 + num2;
console.log("sum is : ", sum); // 55 NOT 10 because 5 and 5 are string not int its string by default

// "prompt" takes input as string

var num3 = parseInt(prompt("enter 1st num: "));
var num4 = parseInt(prompt("enter 1st num: "));
sum1 = num3 + num4;
console.log("sum is : ", sum1);

