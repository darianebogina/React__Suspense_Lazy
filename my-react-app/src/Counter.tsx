import {useState} from "react";
import cat from "./assets/cat.jpg";

const Counter = () => {
    const [count, setCount] = useState(0);
    return (
        <div className="wrapper">
            <h2>It's counter</h2>
            <p>{count}</p>
            <button onClick={() => setCount(count + 1)}>+1</button>
            <img src={cat} alt="Counter"/>
        </div>
    )
}

export default Counter;