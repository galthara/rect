import "./EV.css";


export const EventHandling = () => {

    // function handleButtonClick() {
    //     alert("Hey I am onClick Event")
    // }


    const handleButtonClick = (event) => {
        console.log(event);
        console.log(event.target);
        console.log(event.type);//"click"
        alert("Hey I am onClick Event")
    };


    const handleWelcomeUser = (user) => {
        console.log(`Hey ${user}, Welcome`);
    };

    return (
        <>
            {/* function Componets with Named Functions  */}

            <button onClick={handleButtonClick}>click Me</button>
            <br />


            <button onClick={(event) => handleButtonClick(event)}>click Me 2</button>
            <br />
            {/* Inline Event Handling */}
            <button onClick={(event) => console.log(event)}>Inline Function</button>
            <br />
            {/* function Components with Inline Arrow function */}
            <button onClick={() => alert("Hy Iam inline event functio")}>Inline Arr fun</button>

            {/* Passing Arguments to Event HAndling */}
            {/* <button onClick={handleWelcomeUser("vinod")}>click me</button> */}
            <button onClick={() => handleWelcomeUser("vinod")}>click me</button>
            <button onClick={() => handleWelcomeUser("he ram")}>click me</button>
        </>
    );
};
