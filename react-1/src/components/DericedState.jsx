import { useState } from "react";

// const users = 
 
export const DerivedState = () => {

const [users, setUsers] = useState([
    {name: "Alice", age: 25 },
    {name: "Bob", age: 30 },
    {name: "Charlie", age: 35 },
    {name: "Angles", age: 45 },
]);


console.log(users);
const userCount = users.length;

const AverageAge = users.reduce((accum, curElem) => accum + curElem.age, 0) / userCount;


    return (
        <div className="main-div">
            <h1>Users list</h1>
            <ul>
                {users.map((user, index) => (
                    <li key={index}>
                        {user.name}, {user.age} years old
                    </li>
                ))}
            </ul>
            <p>Total Users: {userCount}</p>
            <p>Average Age: {AverageAge}</p>
        </div>
    );
};