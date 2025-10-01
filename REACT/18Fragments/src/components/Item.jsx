import styles from "./Item.module.css";

const Item = ({ foodItem, bought, hendleBuyButton}) => {


    return (
        <li className={`${styles["Kg-item"]} list-group-item ${bought && 'active'}`}>
            <span className={styles["kg-span"]}>{foodItem}</span>
            <button
             className={`${styles.button} btn btn-info`}
                onClick={hendleBuyButton}
            >Buy</button>
        </li>
    );
};

export default Item;