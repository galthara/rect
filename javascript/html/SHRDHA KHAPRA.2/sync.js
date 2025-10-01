// console.log("one");
// console.log("two");
// console.log("three");

//---------------------------------------


// console.log("one");



// setTimeout(() => {
//     console.log("hello");
//  },4000) //timeout; 

//  console.log("two");
//  console.log("three")


//-----------------------------------------
//==============callabcks=====================
//---------------------------------------------


// function sum (a, b) {
//     console.log(a + b);
// }

// function calculator(a, b, sumCallback){
//     sumCallback(a, b);
// }
 
// calculator (1, 2, sum);

//--------------------------------------

// const hello = () => {
//     console.log("hello");
// };

// setTimeout(hello, 3000);


// let age = 19;
// if (age >= 18) {
//     if (age >= 60) {
//         console.log("senior");
//     } else {
//         console.log("middle");
//     }
// } else {
//     console.log("child");
// }
//=======================================
// for(let i=0; i<5; i++) {
//    let str ="";
//     for(let j=0; j<5; j++) {
//         str = str + j;
//     }
//     console.log(i, str);
// }
//-----------------------------------

// function getData(dataid, getNextData) {
//     setTimeout(() => {
//         console.log("data",dataid);
//         if (getNextData) {
//             getNextData ();
//         }
//     }, 2000);
// }

// getData(1, () => {
//     getData(2, () => {
//         getData(3, () => {
//             getData(4) 

//             });
//         });
//     });

//---------------------------------------
//==================promise=================
//------------------------------------


// let promise = new Promise ((resolve, reject) => {
//     console.log("I am a promise");
//     // resolve(123);
//     reject("some error");
// });

//-------------------------------------


// const getPromise = () => {
//     return new Promise((resolve, reject) => {
//         console.log("I am a promise");
//         resolve("success");
//     });
// };

// let promise = getPromise();
// promise.then((res) => {
//     console.log("promise fulfilled", res)
// });

// promise.catch((err) => {
//     console.log("rejected", err)
// });
//----------------------------------------------


// function asyncFunc () {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//            console.log("some data1"); 
//            resolve("success");
//         }, 4000);
//     });
// }
// console.log("fetchingdata1")
// let p1 = asyncFunc();
// p1.then((res) => {
//     console.log(res);
// })

//.--------------------------------------------

// function api () {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             console.log("wether data");
//             resolve(200);
//         }, 2000);
//     });
// }
// async function getWeatheData() {
//     await api();//1st
//     await api();//2st
// }

    

//---Async-await-----------

// function getData (dataid) {
//     return new Promise((resolve, reject) => {
//         setTimeout (() => {
//             console.log("data", dataid);
//             resolve("success");
//         }, 2000);
//     });
// }



// (async function () {
//     console.log("getting data1....");
//     await getData(1)
//     console.log("getting data2....");
//     await getData(2);

   
// })();



//----------------------------------------------
//==========fetch API===========================
//----------------------------------------------


const URL = "https://cat-fact.herokuapp.com/facts";
const faactPara = document.querySelector("#fact");
const btn = document.querySelector("#btn");





const getFacts = async () => {
    console.log("getting data .....");
    let response = await fetch(URL);
    console.log(response);//JSON format
        let data = await response.json();
        faactPara.innerText = data [3].text;
};
btn.addEventListener("click", getFacts);