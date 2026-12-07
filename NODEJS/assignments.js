// take input from user and give its table in output but interval should be 1 sec of delay

// let num6 = parseInt(prompt("Enter the number: "));

// const printTable = function(){
//     for(let i = 1; i <= 10; i++)
//     {
//         setTimeout(function(){
//             console.log(`${num6} x ${i} = ${num6 * i}`);
//         }, i * 1000); // delay of i seconds
//     }
// };

// printTable(num6);




// display the random names from an array, but each name should be displayed after delay of second
// and in a single line

// const names = ['Ram', 'Krish', 'Alok', 'Geeta', 'Devishi'];

// for(let i = 0; i<= names.length; i++)
// {
//     setTimeout(function(){
//         let random1 = Math.floor(Math.random(i) * names.length);
//         process.stdout.write(`${names[random1]}    \r`);
//     }, 1000);
// }

// now stop the program when the name "Ram" appears 2nd time

// const names = ['Ram', 'Krish', 'Alok', 'Geeta', 'Devishi'];
// let count = 0;

// function interval(){
//     random1 = Math.floor(Math.random() * names.length);
//     process.stdout.write(`${names[random1]}    \r`);

//     if(names[random1] === "Ram")
//     {
//         count++;
//         if(count == 2){
//             clearInterval(stop);
//         }
//     }
// }

// let stop = setInterval(interval, 1000);
