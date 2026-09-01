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
console.log(typeof sum); // string

// "prompt" takes input as string

var num3 = parseInt(prompt("enter 1st num: ")); // 5
var num4 = parseInt(prompt("enter 1st num: ")); // 5
sum1 = num3 + num4;
console.log("sum is : ", sum1); // 10
console.log(typeof sum1); // number

// // WE COULD HAVE ALSO DONE TYPECASTING later i.e
// var num = prompt("num: ");
// parseInt(num)
// console.log(typeof num); // string
// console.log(typeof parseInt(num)); // number

// to convert string to float : parseFloat

// string to number : Number()
// float or num to string : String()

// confirm() in JS is used to display a modal dialoge box with message and two buttons ; "OK" and "Cancel"

let X = confirm("DO you want to continue? :");
console.log(X);
console.log(typeof(X));

// typeof is both "property" and "method" 

// using typeof as property : console.log(typeof X)
// using typeof as method : console.log(typeof(X))

// ****************************************************************************************************************************

// CONDITIONAL STATEMENTS

let i = 10;

// nested if else
if(i == 10)
{
    if(i < 15)
    {
        console.log(`i is smaller than 15`);
        if(i < 12)
        {
            console.log(`i is smaller than 12 also`);
        }
    }
}

// ladder if else

if(i == 9)
{
    console.log("i = 9");
}
else if(i == 8)
{
    console.log("i == 8");
}
else if(i == 10)
{
    console.log("i == 10");
}

// the below method is called "back tick notation" , "`" is back tick
let Y = 100;
console.log(`Y  = ${Y}`);  // Y = 100

// CALCULATOR

let NUM1 = parseInt(prompt("enter num1"));
let NUM2 = parseInt(prompt("enter num2: "));
let RES = null; // let RES; it's okay also it will be just undefined

let operator = prompt("Enter (+, -, /, *): ");

switch(operator){
    case '+':
        RES = NUM1 + NUM2;
        console.log(RES);
        break;
    case '-':
        RES = NUM1 - NUM2;
        console.log(RES);
        break;
    case '/':
        RES = NUM1 / NUM2;
        console.log(RES);
        break;
    case '*':
        RES = NUM1 * NUM2;
        console.log(RES); 
        break;
    default:
        console.log("Please enter a valid operator only (+, -, /, *) !");               
}
