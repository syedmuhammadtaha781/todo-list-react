import logo from './logo.svg';
import './App.css';
import { BrowserRouter,Routes,Route } from 'react-router-dom';
import Login from './Login';
import Signup from './Signup';
import Todo from './Todo';
import { useState } from 'react';

function App() {
  // const isloginned = true;
  const [isLoginned,setIsLoggedIn]= useState(localStorage.getItem("isLoggedin")=== true);
  const if_LoggedIn = localStorage.getItem("isLoggedin");
  let value;
  if (if_LoggedIn === true) {
    value = true;
  }else{
    value = false;
  }
  return (
      <>
      {if_LoggedIn?
      (
        <Routes>
        <Route path='/' element={<Todo setIsLoggedIn={setIsLoggedIn}/>}/>
      </Routes>
      ):(
        <Routes>
        <Route path='/' element={<Login setIsLoggedIn={setIsLoggedIn}/>}/>
        <Route path='/signup' element={<Signup/>}/>
      </Routes>
      )
      }
      </>
  );
}

export default App;
