// Add Component
// import React from 'react';

// const Add = ({chetan}) => {
//     return (
//         <>
//             <div>hii</div>
//             <h1>{chetan}</h1>
//         </>
//     );
// };



import React from 'react';

const Add = ({ Name, arr }) => {
  return (
    <div>
      <h1>chetan</h1>
      {arr.map((ap, index) => {
        return <h1 key={index}>{ap}</h1>;  // Ensure you return the element inside map()
      })}

      <button onClick={Name}>Click</button>
    </div>
  );
};

export default Add;



