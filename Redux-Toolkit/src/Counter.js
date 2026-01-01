import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { increment, decrement } from "./counterSlice";

function Counter() {
  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();

  return (
    <div style={{ textAlign: "center", marginTop: "30px" }}>
      <h2>Redux Counter</h2>
      <h3>{count}</h3>
      <button onClick={() => dispatch(decrement())} style={{ marginRight: "10px" }}>
        -
      </button>
      <button onClick={() => dispatch(increment())}>+</button>
      
    </div>
  );
}

export default Counter;
