let x = 5;
let y = 10;

console.log(`Sum is ${x+y}`);

function square(n){
    return n*n;
}
console.log(`Square is ${square(5)}`)

// Two global variables : __dirname , __filename

console.log(__dirname); // abs path of directory
console.log(__filename); // abs path of file

// user input

const prompt = require('prompt-sync')();

const name = prompt('What is your name? ');
console.log(`Welcome ${name}!`);

// show table

function table(num){
    for(let i = 1; i <= num; i++){
        console.log(`${num} x ${i} = ${num*i}`);
    }
}

num1 = parseInt(prompt("Enter the number: "));
table(num1);

const { create } = require('domain');
// WORKING WITH FILES, use "fs" module, File System, which is pre-installed

// read files

var fs = require("fs");

function readData(err, data){
    
    // 1. err : it's an error object, when program fails to open or read data from a file
    // then, FS module writes some error message into this parameter

    // 2. data : it's a variable to hold the data
    console.log(data);
}

fs.readFile('data.json', 'utf8', readData);

// write a file

var writeStream = fs.createWriteStream("sample.txt");
writeStream.write("Hi, this is a simple textfile.\n");
writeStream.write("Thank You!");
writeStream.end();

// reading the file just created

function readData2(err, data){
    console.log(data);
}

fs.readFile('sample.txt', 'utf-8', readData2);

// Ask a number from user and write its table into a new file

let num2 = parseInt(prompt("Enter a number: "));
var writeStream2 = fs.createWriteStream("multiplication.txt");

for(let i = 1; i <= 10; i++){
    writeStream2.write(`${num2} x ${i} = ${num2*i}\n`);
}
writeStream2.end();


// appending to a text file, (no need to end cus it automatically reads and exit the file)
// there is no stream in .appendFile

var appendLine = "\n appending a new line in a new file or existing file";

fs.appendFile('sample.txt', appendLine, 'utf-8',
    function(err){
        if(err){
            throw err;
        }
        else{
            console.log("Data is appened to file successfully");
        }
    }
)

// Ask a number from user and appends its table into an existing file

let num4 = parseInt(prompt("Enter a number: "));
var table = '';

function appendTable(num){
    for(let i = 1; i <= 10; i++){
        table += `${num} x ${i} = ${num*i}\n`;
    }
    return table;
}

var tableappend = appendTable(num4);

fs.appendFile('multiplication.txt', tableappend, 'utf-8',
    function(err){
        if(err){
            throw err;
        }
        else{
            console.log("Data is appeneded successfully");
        }
    }
);


// setInterval() , it's global timer function of Node.js

// setInterval(function(){
//     console.log('Hello! after every 1 second..');
// }, 1000);

// var i = 0;
// console.log(i);
// setInterval(function(){
//     i++;
//     console.log(i);
// }, 1000);

// setTimeout() , it's global timer function of node.js
// executes callback function after specified seconds

// setTimeout(function(){
//     console.log("Hey!, appears after 3 seconds!..");
// }, 3000);

// var recursive = function(){
//     console.log("Hey! recursively printing..");
//     setTimeout(recursive, 1000);
// }

// recursive();


// display a running clock on console window

// var time = setInterval(timer, 1000);

// function timer(){
//     var d = new Data();

//     hh = d.getHours();
//     mm = d.getMinutes();
//     ss = d.getSeconds();

//     console.log(`${hh} : ${mm} : ${ss}`);
// }

