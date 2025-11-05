import { useState } from "react";

const Todo_list = () => {
  const[count,setCount]=useState(0);
  const[input, setInput]=useState("");
  const handleChange = (e) => {
    console.log(e.target.value);
    setInput(e.target.value);
  };
  const handleClick = () => {
    console.log({count});
    setCount(count + 1);
  };    
    const tasks = 5;
  return (
    <>
      <h1>Tasks :{tasks}</h1>
      <input type='text' onChange={handleChange}/>
      <button onClick={handleClick} value='Add Task'>
        Add Task
      </button>
      <h1>Input:{input}</h1>
    </>
  ); 
}; 
export default Todo_list;