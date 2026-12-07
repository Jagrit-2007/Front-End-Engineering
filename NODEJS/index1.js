// fs.readFileSync() method is used to read the file's content synchronously
// if encoding is not provided it comes in raw

// const fs = require('fs');
// var filename = 'data.json';

// const data = fs.readFileSync(filename, {encoding:'utf-8'});
// console.log(data);

// OR use.toString()

// const fs = require('fs');
// var filename = 'data.json';

// const data = fs.readFileSync(filename);
// console.log(data.toString());


//flag : 'w', it do not append but overwrite, it is default
// fs.writeFileSynch(file,data,{flag:'w'});

// const fs = require('fs');
// var filename = 'sample.txt';

// let data = "THis text is inserted via node.js!";

// fs.writeFileSync(filename, data);
// console.log(`Data written sucessfully in ${filename}\n`);


// write User1 to User5 in different lines, using fs.writeFileSync()

// const fs = require('fs');
// var filename = 'sample.txt';
// let data = '';

// for(let i=1; i <=5; i++)
// {
//     fs.writeFileSync(filename, data += "User" + i + "\n");
// }
// console.log(`Data writeen successfully in ${filename}\n`);


// TO APPEND use flag 'a'
// writeFileSync() - flag: 'a'

// const fs = require('fs');
// var filename = 'sample.txt';

// for(let i=1; i <=5; i++)
// {
//     fs.writeFileSync(filename, "Data" + "User" + i + "\n", {flag: "a"});
// }
// console.log(`Data writeen successfully in ${filename}\n`);



// fs.appendFileSync() method is a synhronous method
// it appends the data to an exisiting file
// flag ki jagah ye method bhi use kr skte

const fs = require('fs');
var filename = 'sample.txt';

fs.appendFileSync(filename, "Hello Guyssss!\n");
console.log(`Data appeneded successfully in ${filename}\n`);