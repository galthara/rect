// (5)
// let arr = [12, 23, 34, 9, 12,];
// const ans = arr.reduce((num, all) =>{
//     return num + all;
// });
//console.log(ans); //====90


//(10)
// const getRandomNumber = (min, max) => {
//     return Math.random() * (max - min) + min
//   }
// const randomNumber = getRandomNumber(1, 2 )

// console.log(randomNumber) //====1.6949453346300944



//(1)
// let original = "Hello World";
// let revers = "";

// for (let i = original.length - 1; i >= 0; i--) {
//     revers += original[i];
// }

// console.log(revers); 
// //==dlroW olleH



//(2)
// function Number(arr) {
//     return Math.max(...arr);
//   }
//   const numbers = [10, 20, 5, 30, 25, 4, 10, 200, 1000];
//   console.log(Number(numbers)); //1000


//(6)
// function fact(n) {
//     let res = 1;
//     for (let i = 1; i <= n; i++) {
//         res *= i;
//     }
//     return res;
// }
// console.log(fact(5));


// (3)

// let num = 3;

// if(num%2 == 0){
//     console.log("odenumber")
// }
// else{
//     console.log("evennumber")
// }
//-----------and------------
// let num = 4;

// if (num %2 === 0){
//     console.log(num,"is even")
// }else{
//     console.log(num, "is odd");
// } //==is even




//(4)



//(7)
// let n = 17;
// let isPrime = true;

// if (n <= 1) {
//     isPrime = false;
// } else {
//     for (let i = 2; i < n; i++) {
//         if (n % i === 0) {
//             isPrime = false;
//             break;
//         }
//     }
// }

// console.log(isPrime ? `${n} is a prime number.` : `${n} is not a prime number.`);




//==(8)

// let a = [10, 20, 4, 45, 99, 99];
// a.sort((a, b) => b - a);

// let first = a[0];
// let res = null;

// for (let i = 1; i < a.length; i++) {
//     if (a[i] < first) {
//         res = a[i];
//         break;
//     }
// }
// console.log(res !== null ? res : "No second largest element");





//..(9)

//==========-==--------------6==== =================


//(1)

// function SmallestNumber(arr) {
//     return Math.min(...arr);
//   }

// let numbers = [12, 5, 7, 19, 3];
// console.log(SmallestNumber(numbers));//3





//(4)
// function findMissingNumber(arr) {
//   const n = arr.length + 1;
//   const totalSum = (n * (n + 1)) / 2;
//   const arraySum = arr.reduce((sum, num) => sum + num, 0);
//   return totalSum - arraySum;
// }
// console.log(findMissingNumber([1, 2, 4, 5])); //= 3





//  (2)
// Reverse an Integer
// Write a function that takes an integer as input and returns it reversed.
// Example: reverseInteger(12345) → 54321




//(3)
// function countOccurrences(str, char) {
//     return str.split(char).length - 1;
//   }
//  
//   console.log(countOccurrences("hello world", "l")); //=(3)
  



//(5)
function Intersection(arr1, arr2) {
      return arr1.filter(value => arr2.includes(value));
  }
  console.log(Intersection([1, 2, 3, 4], [3, 4, 5, 6])); //=3, 4
  