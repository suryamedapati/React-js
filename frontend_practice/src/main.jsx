/*const user={
  username : "Siva",
  email : "surya@gmail.com"

}

const{username, email} = user;
//const email= user.email;
console.log(username,email);
console.log(email);
//console.log(user.username);
//console.log(user["email"]);

function greet(){
  console.log("Hello!");
}
greet();

const namaste = () =>
  console.log("Namaste");

namaste();

const products = ["iphone","Iwatch","Macbook"];

const list = products.map((product) => 
  `<li>${product}</li>` );

console.log(list);*/

import React from "react";
import ReactDOM from "react-dom/client";
import Card from "./components/Card.jsx";
import Todo_list from "./components/Todo_list.jsx/index.js";


const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <React.StrictMode>
       <Todo_list/>
  </React.StrictMode>
);