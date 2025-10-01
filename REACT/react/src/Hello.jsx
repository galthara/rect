function Hello() {

    let myName = 'chetan';
    let number = 456;
    let fullName = () => {
        return 'galthara Chetan';
    }

    return <h3>
        messageNo:       {number} I am your Master {fullName()}
    </h3>
}
export default Hello;




