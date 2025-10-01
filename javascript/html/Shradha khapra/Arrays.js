// let marks = {
//     stu
// }

// let marks = [97, 82, 75, 64, 36,];
//  console.log(marks);
//  console.log(marks.length);

//  let heroes = ["King", "Raj", "Teni", "Done", "Kalu", "Hitu",];
// console.log(heroes);


//array indices =  = = =  =  = =  = 

//looping over an array-=================---------====  


// let heroes = ["King", "Raj", "Teni", "Done", "Kalu",];

// for (let idx = 0; idx <heroes.length; idx++) {
//     console.log(heroes[idx]);
// }

// let cities = ["delhi", "puna", "mumbai", "hydrabad", "guroga",];

// for (let city of cities){
//     console.log(city);
// }


// let marks = [85, 97, 44, 37, 76, 60];

// let sum= 0;

// for (let val of marks){
//     sum += val;
// }

// let avg = sum / marks.length;
// console.log(`avg marks of the class = ${avg}`);


// let marks = [85, 97, 44, 37, 76, 60];

// let sum = 0;

// for (let val of marks){
//     sum = sum + val;
// }
// let avg = sum / marks.length;
//   console.log(`avg marks of the class = ${avg}`);

// let items = [100, 200, 300, 50, 90];

// let idx = 0;

// for (let val of items){
//     console.log(`value at index ${idx} = ${val}`);
//     idx++;
// }

// let items = [22, 33, 44, 55, 66, 88, 77];

// let idx = 0;

// for(let val of items){
//     console.log(`valu at index ${idx} = ${val}`);
//     idx++;
// }

// let items = [9, 122, 22, 32 ,];

// let idx = 0;

// for(let val of items){
//     console.log(`valu at the index ${idx} = ${val}`)
//     idx++;
// }

// let items = [12, 22, 33, 55, 44, 87];

// let idx = 0;

// for (let  val of items){
//     console.log(`value at the index ${idx} = ${val}`);
//     idx++;
// }

// let items = [250, 645, 300, 900, 50];

// for (let i = 0; i < items.length; i++){
//      let offer = items[i] /10;
//      items[i] -= offer;
// }
// console.log("10 % in offer =",items)


//  let items = [250, 645, 300, 900, 50];

//  let i = 0; 

//  for (let val of items){
//      console.log(`value at index ${i} = ${val}`);
//      let offer = val / 10;
//      items[i] = items[i] - offer;
//      console.log(`value after offer = ${items[i]}`);
//      i++;
//  }

// let items = [250, 645, 300, 900, 50];

// for (let i = 0; i<items.length; i++) {
//     let offer = items[i] / 10;
//     items[i] -=offer;
// }
// console.log(items);


//  let items = [250, 645, 300, 900, 50];

//  for (let i = 0; i<items.length; i++){
//      let offer = items[i] / 10;
//      items[i] -=offer;
//  } 
//  console.log(items);


// let fooditems = ["potato", "apple", "litchi", "tomato"];

// fooditems.push ("chips", "burger", "paneer");

// console.log(fooditems);

// let fooditems = ["potato", "apple", "litchi", ];

// fooditems .pop();
// console.log(fooditems);


// let fooditems = ["potato", "apple", "litchi", ];

// console.log(fooditems);

// console.log(fooditems.toString());

// let marvelheroes = ["kal", "Don"];

// let dcheroes = ["teni", "jaj"];

// let heroes = marvelheroes.concat(dcheroes);
// console.log(heroes);

// let don = ["ssss", "oooo"]

// let fodon = ["c", "a"];

// let a = don.concat(fodon);
// console.log(a);


// let name = ["chetan", "ayu", "king"];

// let val =name.shift();

// console.log(name);


// let marvelheroes = ["thri", "soidrman", "ironman", "antman"];

// console.log(marvelheroes.slice(0, 2));

// let heroes = ["ram", "raj", "don", "king"];

// console.log(heroes.slice(0,2));
//splice=================

// let arr = [1,2,3,4,5,6,];

// arr.splice(0,1,100);
// console.log(arr);








//-----------=-=-=-=============--------------------
//==================function======------=======???
//;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;


// function myFunction(msg){
//     console.log(msg);
// }
// myFunction("I LOVE JS");


//function -> 2 number, sum  --


// function sum (x, y){
//     s = x + y;
//     console.log("before return");
//     return s;
//     console.log("before return");
// }

// let val = sum(3, 4);
// console.log(val);



// let arrowmul = (a, b) => {
//     return a * b;
// };
// console.log(arrowmul, 2  9);

// let data=["a","b","c"]

// data.map((value)=>{
//     console.log(value)
// })

// function sum (a , b){
//     return a + b;
//     console.log()
// }
// console.log(sum(2,5))
// let abc =()=>{
//     console.log("hello word")
// }

// abc();
// abc();
// console.log("here");



// const arrowMul = (a, b) => {
//     console.log(a-b);
// };


// arrowMul(52,30);



// function myFunction () {
//     console.log("Welcome to Apna college!");
//     console.log("We are learnig js:")
// }
// myFunction();


// function myFunction (msg){
//     console.log(msg)

// }
// myFunction("I LOVE JS",);


//function -> 2 numbers, sum

// function sum(x, y) {
//     console.log(x + y);
// }


// function sum(x, y){
//     s = x + y;
//     console.log("before return");
//     return s; 
// }
// let val = sum (4, 9);
// console.log(val);

//====
// const arrowsum = (a, b) => {
//     console.log(a + b);
// }
// arrowsum(9, 3);


// const arrowMul = (x, y) =>{
//     return x * y;
// }
// console.log(arrowMul(7, 7));

// const printhello = () => {
//     console.log("HELLO");
// }
// printhello();



//pectice---

// function countVowels (str) {
//     let count = 0;
//     for (const char of str){
//         if (
//             char === "a" ||
//              char === "e" ||
//               char === "i" ||
//                char === "0" ||
//                 char === "u" 
//             ) {
//             count++;
//           }
//         }
//     console.log(count);
// }

// function countvowels (str){
//     let count = 0;
//     for (let che of str){
//         if(che === "a" || che === "b" || che === "c"){
//             count++;
//         }
//     }
//     return count; 
// };

//arrow shem==========

// let countvow = (str) =>{
//     count = 0;
//     for (let as of str){
//         if (as === "a" || as === "b" || as === "d"){
//             count++;
//         }
//     }
//     console.log(count);
// }


//   let arr = [1, 2, 3, 4, 5,];

//   arr.forEach(function printval(val){
//       console.log(val)
//   });

//  let arr = ["don", "you", "king"];
//  arr.forEach((val, idx, arr)=>{
//      console.log(val.toUpperCase(), idx, arr);
//  });


// let nums = [2, 3, 4, 5, 6,];

// nums.forEach((num) =>{
//     console.log(num * num);
// });

// let nums = [22, 55, 66, 45, ];

// nums.forEach((num) =>{
//     console.log(num*num);
// });

// let nums = [11, 22, 33, 44, 99,];

// nums.forEach((num) =>{
//     console.log(num * num);
// })


// let nums = [12, 22, 78, 465];

// nums.forEach((nummm) =>{
//     console.log(nummm*nummm)
// });

// let nums = [10, 20, 30];

// let newArr = nums.map((val) => {
//     return val * 2;
// })
// console.log(newArr);


//  let nums = [10, 20, 30];

//  let newarr = nums.map((val) =>{
//      return val * 3;
//  })
//  console.log(newarr);


//filter =======method====-==--=
//======================
//=========================


//  let arr = [1, 2, 3, 4, 5, 6, 7];

//  let evennum = arr.filter((val) =>{
//      return val % 2 === 0;
//  })
//  console.log(evennum);

// let arr = [1, 2, 3, 4, 5, ];

// let evenarr = arr.filter((val) =>{
//     return val % 2 === 0;
// })
// console.log(evenarr);

// let arr = [1, 2, 3, 4, 5, 6, 7];

// let evenarr = arr.filter ((val) =>{
//     return val % 2 === 0;
// })
// console.log(evenarr);


//===============================
//========reduce ================
//=======--------------============

// let arr = [1, 2, 3, 4];

// const output = arr.reduce((res, curr) =>{
//    return res + curr; 
// })
// console.log(output);


// let arr = [5, 6, 1, 101, 3];

// const output = arr.reduce((prev, curr) =>{
//     return prev > curr ? prev : curr;
// })
// console.log(output);




//prectice==============
// let marks = [87, 67, 74, 99, 98];

// let newarr = marks.filter((val) =>{
//     return val < 90;
// });
// console.log(newarr);










//prectice============
// let n = prompt("enter a number : ");

// let arr = [];

// for (let i=1; i<=n; i++){
//     arr[i-1] = i;
// }
// console.log(arr);

//  let sum = arr.reduce((res, curr) =>{
//      return res + curr;
//  })
//  console.log("sum =",sum);

//  let factorial = arr.reduce((res, curr) =>{
//     return res * curr;
//  });
//  console.log("factorial =",factorial);




// let num = prompt ("enter a number:");

// let arr = [];

// for (let i=1; i<=num; i++){
//     arr[i-1] = i;
// }
// console.log(arr);

// let sum = arr.reduce((res, curr) =>{
//     return res + curr;
// })
// console.log("sum",sum);

// let factorial = arr.reduce((res, curr) =>{
//     return res * curr;
// })
// console.log("factorial",factorial);




