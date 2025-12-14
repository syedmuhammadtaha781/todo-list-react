import { Link } from "react-router-dom";
import { useState } from "react";
function Todo({ setIsLoggedIn }){
    const [addTask,setaddTask]
    function R_login(){
        localStorage.removeItem("isLoggedin");
        setIsLoggedIn(false);
    }     
    return(
    <>
      <button onClick={R_login}>Logout</button>
      <div className="todo-app">
         <input type="text" value='' onChange={} />
         <button>Add</button>
      </div>
    </>
    );
}
export default Todo;