// //1. Log your favourite food and city to the console.
// let favFood = "Biryani";
// let city = "Bhopal";

// console.log(`favourite food :${favFood}`);
// console.log(`favourite city :${city}`);

// //2. Print the result of 150 / 3 + 20.

// let result = 150/3+20;
// console.log(result);

// //4. Display the current month name in the console.
// const months = ["january","february", "march","april", "may","june","july","august","september","october","november","december"];
// const currentMonth = months[new Date().getMonth()];
// console.log(currentMonth);
// //[
// //1.Display the current year in the console
// const year = new Date().getFullYear();
// console.log(year)

// //2.Display the current day name (Monday, Tuesday, etc.) in the console.
// const days = ["sunday", "monday","tuesday","wednesday","thursday","friday","saturday"];
// const currentDay = days[new Date().getDay()];
// console.log(currentDay);

// //4.Print the current date in this format:
// //DD/MM/YYYY
// // const day = new Date().getDate();
// // const month = new Date().getMonth()+1;
// // const years = new Date().getFullYear();

// // const formatedDay = String(day).padStart(2,"0");
// // const formatedMonth = String(month).padStart(2,"0");
// // const currentDate = `${formatedDay}/${formatedMonth}/${years}`
// // console.log(currentDate)

// // const day = String(new Date().getDate()).padStart(2, "0");
// // const month = String(new Date().getMonth()+1).padStart(2,"0");
// // const years = new Date().getFullYear();
// // const currentDate = `${day}/${month}/${years}`;
// // console.log(currentDate)

// //4.Print the previous month name.

// // const month = ["january","february", "march","april", "may","june","july","august","september","october","november","december"];
// // const currentMonthIndex = new Date().getMonth();
// // let previousMonthIndex;
// // if(currentMonthIndex ===0){
// //     previousMonthIndex=11;
// // }else{
// //     previousMonthIndex = currentMonthIndex-1;
// // }
// // const previousMonth = months[previousMonthIndex]
// // console.log(previousMonth)

// //5.Check if the current month is a summer month (April–June). If yes, print "It's summer!", otherwise print "Not summer".
// const month = ["january","february", "march","april", "may","june","july","august","september","october","november","december"];
// const currentMonthIndex = new Date().getMonth();
// if(currentMonthIndex >= 3 && currentMonthIndex <= 5){
//     console.log("its summer");
// }else{
//     console.log("not summer");
// }
// //]

// //5.Create a variable for full name and print it using template literals.
// const fullName = "Geeta Mistry";
// console.log(`Hello my name is ${fullName}`);

// //6.Log the value of a variable, update it twice, and log after each update.
// let a= 20;
// console.log(a);
// a=30;
// console.log(a);
// a=10 ;        
// console.log(a)

// //7.Use console.warn() to show a warning message.
// console.warn("Warning:it is harmful");

// //7.Log the cube of number 4.
// // let num = 4;
// // console.log(Math.pow(num,3));

// //8.Print the type of a variable holding null.
// let value =null;
// console.log(value)
// console.log(typeof(value));

// //9.Store a number in a variable and log whether it's less than 100.
// // let number = Number(prompt("enter a number"));
// // let number = 85
// // if(number < 100){
// //     console.log(`${number} is less than 100`);
// // }else if(number == 100){
// //     console.log(`${number } is eqaul to 100`);
// // }else{
// //     console.log(`${number } is greater than 100`)
// // }

// //10.Log the result of "50" - 10 and observe output.
// console.log("50"-10)

// //2. Variables and Data Types (10 Questions)

// //11.Declare a variable using const and log its value.
// const name = "rahul";
// console.log(name)

// //12.Create a constant storing your college name and print it.
// const clgName = "nri instititue of bhopal"
// console.log(`my college name is ${clgName}`);

// //13 Declare a variable with let, assign 10, then reassign it to 25.
// let x = 10;
// x=25;
// console.log(`value of x is ${x}`);

// //14 Check the type of NaN.
// let values = NaN;
// console.log(values);
// console.log(typeof values)
// ;
// //15. Create a variable with the string "123" and convert it to a number.
// let str = "123";
// let num = Number(str);
// console.log(typeof str)
// console.log(num);
// console.log("type of num:" ,typeof num)

// // Store a boolean in a variable and log its type.
// const bool = true;
// console.log(bool);
// console.log("type of bool is",typeof bool);

// // Create variables of types: object, array, and function; log all.
// const obj = {name: "geeta",age:"24"};
// const arr = [1,2,3,4];
// let fun = function(){return "Hello";};
// console.log("object:", obj);
// console.log("array:",arr);
// console.log("function ", fun());

// // Declare a variable without a value; log its value.
// let val;
// console.log("val:", val);
// console.log("typeof val is:", typeof val)

// // Create a variable with null and log its type.
// const b = null;
// console.log("value of b:", b);
// console.log("type of b is:", typeof b)

// // 20.Try reassigning a const object and observe the error.
// const person = { name: "geeta", age: "24"};
// console.log(person);
// // person = {name : "geeta", age: "23"};
// // console.log(person)
// person.age = 23;
// console.log(person)

//3. Loops (10 Questions)

//21. Print numbers from 10 to 1 using a for loop.
// let n=10;
// for(let i = n; i>=1; i--){
//     console.log(i)
// }

// Use a while loop to calculate the product of numbers 1 to 5.
let i = 1;
let product = 1;
while(i<=5){
    product = product*i;
    i++
}
console.log("product of numbers: ", product)

// Use for...of to log every element in array ["JS", "HTML", "CSS"].
const arr = ["JS", "HTML","CSS"];

for (let ele of arr) {
    console.log(ele)
};

//24. Write a loop that prints only multiples of 3 from 1 to 30.
// for (let i = 1; i <=30; i++) {
//     if(i%3 === 0){
//         console.log(i)
//     }
    
// };

// Use a do...while loop to print numbers from 1 to 5.
let num =1;

do {
console.log(num);
num++;
} while (num<=5);

// Write a loop to calculate the sum of the first 20 even numbers.

// Create a nested loop to print a 4×4 pattern of "#".

// Reverse an array using a for loop (no reverse()).

// Write a while loop to print numbers from 50 to 100.

// Use for...in to log all values of an object.