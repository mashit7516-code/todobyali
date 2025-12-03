import React from 'react'
import "./Navbar.css"
import { useState,useEffect } from "react";
import { v4 as uuidv4 } from 'uuid';

 
function NavBar() {
  const [todo, settodo] = useState("")
  const [todos, settodos] = useState([])

useEffect(() => {
  
let retrived_todos = localStorage.getItem("todos")

settodos(JSON.parse(retrived_todos))
  
}, [])


  const handledelete = (id)=>{
    let index  = todos.findIndex(item=>{
      return item.id === id;
    })
    let newtodos = todos.filter(item=>{
      return item.id != id
    });
   
localStorage.setItem("todos",JSON.stringify(newtodos))

    settodos(newtodos)    


  }
  const handlecheckbox = (e) => {
    let id =e.target.name
    let index  = todos.findIndex(item=>{
      return item.id == id;
    })
    let newtodos = [...todos];
    newtodos[index].isCompleted = !newtodos[index].isCompleted
    console.log(newtodos)
    settodos(newtodos)
  }
  
  const handleadd = ()=>{
    settodos([...todos,{id:uuidv4(),todo,isCompleted: false}])
    localStorage.setItem("todos",JSON.stringify([...todos,{id:uuidv4(),todo,isCompleted: false}]))
    settodo("")
  }
  const handlechange = (e)=>{
    settodo(e.target.value)
  }

  const handleedit = async (id)=>{

    let index  = todos.findIndex(item=>{
      return item.id === id;
    })
    
 console.log(todos[index].todo)
   settodo(todos[index].todo)
let newtodos = todos.filter(item=>{
      return item.id != id
    });
   
    settodos(newtodos)    

  }

  return (
    <div className="navbar">
      <nav className="flex-nav justify-between bg-slate">
        <div className="log">
          <span className='Logo-name'>Ali hassan</span>
        </div>
        <ul className="flex-ul  nav-ul">
          <li href='/' className='List-items'>Home</li>
          <a href='/' target='_blank'><li className='List-items'>GitHub</li></a>
        </ul>
      </nav>
      <div className="main p2">
        <h2 className='Todo-title text-2xl text-center w-[80%] font-bold'>Todo App</h2>
        <div className="add flex justify-between items-center">
        <input type="text" value={todo || ""} placeholder='Enter Your Todo' onChange={handlechange} className="todo-input" />
        <button onClick={handleadd}  className="add-button h-fit px-1 py-2">Add</button>
        </div>
      <div className="your text-center text-xl"><h2>Your Todo</h2></div>
      {todos.length == 0 ? <div>No Todos Found!</div>
      : <div className='w-[90%]'>
         {todos.map(item=>{
        return <div key={item.id} className="list w-full overflow-y-hidden">
          <input  type="checkbox" onChange={handlecheckbox} value={item.isCompleted} name={item.id} className='checkbox-todo'  id="" />
          <div className={`${item.isCompleted ? "linethrough":""} w-[50%] h-auto`}>{item.todo}</div>
          <div className="edit"><button onClick={()=>handleedit(item.id)}  className='edit-button '>Edit</button></div>
          <div className="delete"><button onClick={()=>handledelete(item.id)} className="delete-button">Delete</button></div>
        </div>
        })}
      </div>}
     
     
      </div>
    </div>
  )
}

export default NavBar

