// JS --> 
// variable Decleration --> let , var ,const


// Javascript --> mocha was the first name of jS . later it was changed to live script , and currently it is named as Echma script. current version of javascript is (ES6). can be used for both frontend(for writing logics and making website dynamic) and for backend for creating server. 

// Before Node js javascript was used to build client side(frontend) only. because js runs in browser ( and browsers have js engine that run your js code).
                // but with the help of node js you can run your javascript code outside the browser(node js is a run time environment for js code it uses the same js engine named as V8 engine that Chrome browser uses)

    





// variable and its decleration
// Data type --> primitive , nonPrimitive
// Operators --> conditional , logical, mathmatical
// String and its methods
// Array and its methods
// Object and its methods
// functions
// callback functions
// Promises
// Async/Await
// DOM (document object model) -->
// Project

// let --> can not redeclare but reassign
    // let x = 10;
    // let x = 4;
    // console.log(x)

    // let x = 10;
    //      x = 4;
    // console.log(x)

// var --> can redeclare and reassign
// const --> can not redeclare or reassign

// Data types --> Primitive  and Non primitive

// a)Primitive --> data type that can store only single value example number, string , boolean ,undefined , null

// number -->
    // let x = 10 // correct 
    // let y = 10, 12 // incorrect

// String --> " ",  '' , ``
    // let x = "hello" ;
    // let y = 5;
    // let a = true
    // console.log(typeof x)
    // console.log(typeof y)
    // console.log(typeof a)

// Undefined -->  it is a default value used by javascript when a variable is decleared but its value is not assigned
        // let x;
        // console.log(x) // undefined

// null --> it is user defined value that is equal to nothing
    // console.log(typeof null)


// Non primitive --> data type that can store collection of data is known as Non primitive data type. example --> array , object, function

// a ) Array --> can store collection of data in indexing form
    // let x  = [10, true, "hello" ,34 ,44];
    // console.log(x)  //  [10, true, 'hello', 34, 44]
    // console.log(x[2])  //  hello

    // let arr = ["john" , 23 ,  45 , "fullstack"]

    // let arr = ["john" , {name:"nick", age:22} , [10, 20, 30]];
    // console.log(arr[2])
    // console.log(arr[2][1])


// b) Object --> can store collection of data in  key and value pair

    // let data = {
    //     name:"john",
    //     age:23,
    //     rollNumber:45,
    //     course:"fullstack"
    // }

    // console.log(data)
    // console.log(data.course)
    // console.log(data["course"])
    // let data = {
    //     name:"john",
    //     age:34,
    //     languages:["frontend", "backend", "fullstack"],
    //     details:{
    //         houseNo:43,
    //         city:"lucknow"
    //     }
    // }
    // console.log(data.languages) //["frontend", "backend", "fullstack"]
    // console.log(data.languages[2]) //fullstack
    // console.log(data.details)
    // console.log(data.details.city) //lucknow


    // console.log("all is well")


// String --> "" , '' , ``
    // let text = "hello how are you";
    // let text1 = 'hello john'
    // let text2  = `hello again`

    // let x = 5;
            
    // let ans = text + x // string + number  = string
    // console.log(ans)  // "hello how are you10"
    // console.log(typeof ans)  // "hello how are you10"

    // let firstName = "john";
    // let lastName = "xyz"
    // let fullName = firstName+" "+lastName;
    // console.log(fullName)

    // let finalName = `${firstName} ${lastName}`;
    // console.log(finalName)

    // Methods --> 
//1) length and charAt -->  
        // let text = "hello how are you";
        // console.log(text.length)
        // console.log(text[4])
        // console.log(text.charAt(4))

// 2) toUpperCase and lowerCase
//  let text = "hello how are you";
//  console.log(text.toUpperCase())

// 3)Slice method --> can copy a portion from string
        // Syntax --> slice(startIndex, endIndex) ,end will cut 1 less
    
    //  let text = "hello how are you";
    //  let ans = text.slice(6,13);
    //  console.log(ans)

// 4)includes method --> can search and give boolean value
    //  let text = "hello how are you";
    //  console.log(text.includes('aree'))
    //  console.log(text.includes(' '))
    //  console.log(text.includes(''))

// split method (important) --> can convert an string into an Array
    //  let text = "hello how are you";
     //["hello how are you"]
     //["hello" , "how" , "are" , "you"]
    // ['h','e','l','l',o','','a'.....]

    // let ans = text.split() // ["hello how are you"]
    // console.log(ans)

    // let ans1 = text.split(' ')//["hello" , "how" , "are" , "you"]
    // console.log(ans1)

    // let ans2 = text.split("")
    // console.log(ans2) //['h', 'e', 'l', 'l', 'o', ' ', 'h', 'o', 'w', ' ', 'a', 'r', 'e', ' ', 'y', 'o', 'u']