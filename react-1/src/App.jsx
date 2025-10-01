// import React from "react";
// export const App = () => {
// return React.createElement("h1",null,"hello ,world!");
// };
// console.log (React.createElement("h1",null,"hello ,world!"));


//=========================================
// our First react .js Component
//-------------------------------------------


// export const App = () => {
//   return (
// <div>
//   <NetflixSeries />
//   <NetflixSeries />
//   <NetflixSeries />
//   <NetflixSeries />
//   <NetflixSeries />
// </div>
//   );
// };

// const NetflixSeries = () => {
//   return (
//     <div>
//     <div>
//       <img src="qot.jpg" alt="jpg" width="40%" height="40%" />

//     </div>
//    <h2>Name: Queen of tears</h2>
//   <h3>Rating:8.2</h3>
//   <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Adipisci rem eius exercitationem itaque similique nemo. Natus voluptatum consequuntur tenetur quaerat numquam voluptas totam aspernatur, fugit animi mollitia. </p>
//   </div>
//   );
// };




//=====fragment===========
//------------------------


// import { Fragment } from "react";

// export const App = () => {

//   return (
// <Fragment>
//   //<>
//   <NetflixSeries />
//   <NetflixSeries />
//   <NetflixSeries />
//   <NetflixSeries />
//   <NetflixSeries />
//  // </>
// </Fragment>
//   );
// };

// const NetflixSeries = () => {
//   return (
//     <div>
//     <div>
//       <img src="qot.jpg" alt="jpg" width="40%" height="40%" />

//     </div>
//    <h2>Name: Queen of tears</h2>
//   <h3>Rating:8.2</h3>
//   <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Adipisci rem eius exercitationem itaque similique nemo. Natus voluptatum consequuntur tenetur quaerat numquam voluptas totam aspernatur, fugit animi mollitia. </p>
//   </div>
//   );
// };



//--------------------------------------------------
//================Dynamic value=====================
//--------------------------------------------------


// import { Fragment } from "react";

// export const App = () => {

//   return (

//   <>
//   <NetflixSeries />
//   <NetflixSeries />
//   <NetflixSeries />
//   <NetflixSeries />
//   <NetflixSeries />
//  </>

//   );
// };

// const NetflixSeries = () => {

// const name = " Queen of tears";
// const Rating = "8.2";
// const Sumamry = "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Adipisci rem eius exercitationem itaque similique nemo. Natus voluptatum consequuntur tenetur quaerat numquam voluptas totam aspernatur, fugit animi mollitia.";
// const returnGenre = () => {
//   const genre = "RomCom";
// return  genre ;
// }

//   return (
//     <div>
//     <div>
//       <img src="qot.jpg" alt="jpg" width="40%" height="40%" />

//     </div>
//    <h2>Name: {name}</h2>
//   <h3>Rating: {5 + 3.2}</h3>
//   <p>Sumamry: {Sumamry} </p>
//   <p>Genre: {returnGenre()} </p>
//   </div>
//   );
// };





//--------------------------------------------------------------
//==============Conditional  in JSX====================
//--------------------------------------------------------------


// // import NetflixSeries from "./components/NetflixSeries";
// // import Add from "./components/Add";
// // import "./components/Netflix.module.css";
// // import { EventHandling } from "./components/EventHandling";
// // import { EventProps } from "./components/EventProps";
// // import "./components/EV.css";
// // import { EventPropagation } from "./components/EventPropagation";

// // export const App = () => {
// //   return (
// //     <section className="container">
//       {/* <h1 className="card-heading">List of Best Netfix Series</h1> */}
//       {/* <NetflixSeries /> */}
//       {/* <Add /> */}
//       {/* <EventProps /> */}
//       {/* <EventPropagation />
//     </section>

//   );
// }; */}


import { DerivedState } from "./components/DericedState";
import "./components/EV.css";



export const App = () => {
  return (
    <section className="container">
      <DerivedState />
    </section>

  );
};
