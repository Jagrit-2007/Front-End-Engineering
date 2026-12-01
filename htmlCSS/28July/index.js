// JAVASCRIPT IS DYNAMIC AND INTERPRETED
// BUT JAVA IS STATIC

// INSTALL NODE JS : sudo apt install nodejs -y
// CHECK VERSIONS : node -v && npm -v

// ****************************************************************************************************************************

console.log(`Hello world`);
console.log(typeof `Hello world`)

// DATA TYPES :
// 1. PRIMITIVE DATA TYPE
// 2. NON PRIMITIVE DATA TYPE 

// ****************************************************************************************************************************

// PRIMITIVE DATA TYPES

// string

let name = "Jagrit";
console.log(name);
console.log(typeof name);

// number

let a = 30;
let b = 15;

console.log(a + b);
console.log(typeof a);

// boolean

let isTrue = true;
let isFalse = false;

console.log(isTrue);
console.log(isFalse);
console.log(typeof isTrue);
console.log(typeof isFalse);

// symbol

let ch = '*';

console.log(ch);
console.log(typeof ch);

// ****************************************************************************************************************************
// bigint

let num =  104897938438402384023840349316438749237982927947239;

console.log(num);
console.log(typeof num);

// null : EVEN ITS A PRIMITIVE DATA TYPE , IT'S DATATYPE IS "object"

let k = null;

console.log(k);
console.log(typeof k); // null IS A PRIMITIVE DATA TYPE BUT IT GIVES "object" as DATA TYPE

// undefined , means not assigning any value

let m;

console.log(m);
console.log(typeof m);

// ****************************************************************************************************************************