// const student = {
//     fullname: "chetan galthara",
//     marks: 94.4,
//     printmarks: function () {
//         console.log("marks = ",this.marks);
//     },
// };



// const employee = {
//     calctax() {
//         console.log("tex rate is 10%");
//     },
// };

// const karanarjun = {
//     salary: 50000,
//     calctax() {
//         console.log("tex rate is 20%");
//     },
// };

// karanarjun4.__proto__ = employee;



//===============================================
//---------------classes in js --------------------
//-============================================



// class toyotacar {
//     constructor(brand , mileage) {
//         console.log("creating new object");
//         this.brand = brand;
//         this.mileage = mileage;
//     }

//     start() {
//         console.log("start"); 
//     }

//     stop () {
//         console.log("stop");
//     }

    
// };

// let fortuner = new toyotacar("fortuner",10);
// console.log(fortuner);
// let lexus = new toyotacar("lexus",12);
// console.log(lexus);


//------------------------------------------------------
//==============inheritance in js================
//--------------------------------------------------

// class Parent {
//     hello () {
//         console.log("hello");
//     }
// }

// class Child extends Parent{}

// let obj = new Child();


//-----------------------------------------------
//==============super keyword ====================
//-------------------------------------------------

// class Person {
//     constructor (name) {
//         this.species = "homo sapiens";
//         this.name = name;
//     }
//     eat() {
//         console.log("eat");
//     }
// }

// class Engineer extends Person {
//     constructor(name) {
//         super(name); //to invoke parent class constructor
//     }
//     work() {
//     super.eat();
//         console.log("solve problrms, build something");
//     }
// }
//  let engObj = new Engineer("shradha");


//===========pactice======================

// let DATA =  "secret information";

// class User {
//     constructor(name, email) {
//         this.name = name;
//         this.email = email;
//     }

//     viewData() {
//         console.log("data = ",DATA);
//     }
// }

// class Admin extends User {
//     constructor(name, email){
//         super(name, email);

//     }
//     editData() {
//         DATA = "some new value";
//     }
// }

// let student1 = new User("shradha","abc@email.com");
// let student2 = new User("aman","aman@email.com");

// let teacher1 = new User("Dean", "dean@college.com");

// let admin1 = new Admin("admin", "admin@schoole.com")


//------------------------------------------------------------------
//===================Error Handling ==========================
//-----------------------------------------------------------

// let a = 5;
// let b = 10;
// console.log("a =", a);
// console.log("b =", b);
// console.log("a+b=",a + b);
// try {
//     console.log("a+b=",a + c);
// } catch (err) {
//     console.log(err);
// }

// console.log("a+b=",a + b);
//=================++++++++++++++++++++++++++++++++++++++++++++++++++++++




//=========================================================
//----------------------sync in js----------------------------
//============================================================