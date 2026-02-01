import React from "react";
import './Todo.css'
import { IoMdDoneAll } from "react-icons/io";
import { CiEdit } from "react-icons/ci";
import { MdDelete } from "react-icons/md";
import { useState,useRef,useEffect } from "react";

function Todo() {

const [todo, setTodo] = useState("");
const [todos, setTodos] = useState([]);
const [editId, setEditID] = useState(0);

const inputRef = useRef("null");

useEffect(() => {inputRef.current.focus();});

const handleSubmit = (e) => {
    e.preventDefault();
};

const addTodo = () => {
    if (todo !== "") {
        setTodos([...todos,{list : todo ,id : Date.now(),status : false}])
        console.log(todos);
        setTodo('');
    }
    if (editId) {
        const editTodo = todos.find((todo)=>todo.id == editId)
        const updateTodo = todos.map((to)=>to.id === editTodo.id
        ? (to = {id : to.id , list : todo})
        : (to = {id: to.id , list :to.list }))
        setTodos(updateTodo)
        setEditID(0);
        setTodo('');
    }
    
};

const handleDelete = (id) => {
    setTodos(todos.filter((to) => to.id !== id));
};

const handleComplete = (id) => {
    let complete = todos.map((list) => {
        if (list.id === id) {
        return ({ ...list, status: !list.status });
        }
        return list;
    });
    setTodos(complete);
};

const handleEdit = (id) => {
    const editTodo = todos.find((to) => to.id === id);
    setTodo(editTodo.list);
    setEditID(editTodo.id);
};

    return (
        <div className="container">
        <h2>My Todo</h2>
        <form className="form-group" onSubmit={handleSubmit}>
            <input type="text" placeholder="Enter Your Todo" ref={inputRef  } className="form-control" value={todo} onChange={(e)=>setTodo(e.target.value)}/>
            <button onClick={addTodo}>{editId ? 'EDIT' : 'ADD'}</button>
        </form>
        <div className="list"> 
            <ul>
                {
                    todos.map((i)=>(
                        <li className="list-items" >
                        <div className="list-item-list" id={i.status ? 'list-item' : ''}>{i.list}</div>
                        <span>
                            <IoMdDoneAll className="icons" id="done" title="Completed" onClick={()=>handleComplete(i.id)}/>
                            <CiEdit className="icons" id="edit"  title="Edit" onClick={()=>handleEdit(i.id)}/>
                            <MdDelete className="icons" id="delete"  title="Delete" onClick={()=>handleDelete(i.id)}/>
                        </span>
                        </li>
                    ))
                }
            </ul>
        </div>
        </div>
    );
}

export default Todo;
