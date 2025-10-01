//  let heading = document.getElementById("heading");
//  console.dir(heading);

// let headings = document.getElementsByClassName("myclass");
// console.log(headings);

//  let parahs = document.getElementsByTagName("p")
//  console.dir(parahs);

//  let firstEL = document.querySelector("p");
//  console.log(firstEL);

//  let allel = document.querySelectorAll("#myid");
//  console.dir(allel);

//=============================

// let div = document.querySelector("div");
// console.dir(div);

// let heading = document.querySelector("h1")

// let h2 = document.querySelector("h2");

// console.log(h2.innerText);

// h2.innerText = h2.innerText + "from Apna college students";




// pactice

// let divs = document.querySelectorAll(".box");
// let idx = 1;
// for (let div of divs){
//     div.innerText = `new unique value ${idx}`;
//     idx++;
// }
// console.log(idx);

//================================================


//  let div = document.querySelector("div");
//  console.log(div);

// let id = div.getAttribute("id");
// console.log(id);


//  let name = div.getAttribute("name");
//  console.log(name);

// let para = document.querySelector("p");
// console.log(para.getAttribute("class"));


// let para = document.querySelector("p");
// console.log(para.setAttribute ("class", "new class"));

//---------
//  let div = document.querySelector("div");

//  div.style.backgroundColor = "red";

//  div.style.fontSize = "22px";

//  div.innerText = "Hello"
//=============

// let newBtn = document.createElement("button");
// newBtn.innerText = "click me!";
// console.log(newBtn);

// let p = document.querySelector("p");
// p.after(newBtn);

//----
// let newHeading = document.createElement("h1");
// newHeading.innerHTML = "<i>, I am new!<i>";

// document.querySelector("body").prepend(newHeading);


//pactice------------------

// let newBtn = document.createElement("button");
// newBtn.innerText = "click me!";

// newBtn.style.color = "white";
// newBtn.style.backgroundColor = "red";

// document.querySelector("body").prepend(newBtn);


//Qs2---


// let para = document.querySelector("p");
// para.classList.add("newclass");
// para.classList;
//------------------------------------


//---------======EVENTS==============================
//=--------------------------------------=-=---------




//==== <button id="btn1">btn1</button>=====
// let btn1 = document.querySelector("#btn1");

// btn1.onclick = (evt) => {
//     console.log(evt);
//     console.log(evt.type);
//     console.log(evt.target);
//     console.log(evt.clientX, evt.clientY);
//    console.log("btn1 was clicked");
//    let a = 25;
//    a++;
//    console.log(a); 
// };


//====== <div >this is a box</div>========

// let div = document.querySelector("div");
// div.onmouseover = (evt) => {
//     console.log(evt);
//     console.log(evt.type);
//     console.log(evt.target);
//     console.log(evt.clientX, evt.clientY);
//     console.log("you are inside div");
// };


// let btn1 = document.querySelector("#btn1");

// btn1.addEventListener("click", () => {
//     console.log("button1 was clicked - handler1");
// });

// btn1.addEventListener("click", () => {
//     console.log("button1 was clicked - handler2");
// });

// const handler3 = () => {
//     console.log("button1 was clicked - handler3");
// };

// btn1.addEventListener("click", handler3);

// btn1.addEventListener("click", () => {
//     console.log("button1 was clicked - handler4");
// });

// btn1.removeEventListener("click", handler3);



//=======QS===============
//<button id="mode">change mode</button>



let modeBtn = document.querySelector("#mode");
let body = document.querySelector("body");
let currMode = "light";

// Click event to toggle light/dark mode
modeBtn.addEventListener("click", () => {
    if (currMode === "light") {
        currMode = "dark";
        body.classList.add("dark");
        body.classList.remove("light");
    } else {
        currMode = "light";
        body.classList.add("light");
        body.classList.remove("dark");
    }
    console.log(currMode);
});