
import { useState } from "react";
import "./App.css";
const App =()=>
{
  const[todo,setTodo] =useState("");
  const[todos,setTodos] =useState([]);
  const[editId,setEditId] =useState(0);

  const handleSubmit=(e)=>
  {
    e.preventDefault();
    if(!todo) return;

    if(editId)
    {
      const updateTodo= todos.map(item=>
          item.id === editId ? 
            (item={id:item.id,todo})
             : 
             {id:item.id,todo:item.todo}
          );
          
        setTodos([...updateTodo])
          setEditId(0);
          setTodo("");
        return;
    }
    setTodos([{
      id:`${todo}-${Date.now()}`,
      todo
    },...todos])

    setTodo("");
  }

  function handleEdit(id)
  {
    const filterTodo= todos.find(item=>
          item.id === id)
        setTodo(filterTodo.todo)
        setEditId(id);
  }
  function handleDelete(id)
  {
        const filterTodo= todos.filter(item=>
          item.id !== id
        )

        setTodos([...filterTodo])
  }
  return <div className="App">
    <div className="container">
      <h1>Todo List App</h1>
      <form className="todoForm" onSubmit={handleSubmit}>
        <input type='text' value={todo} 
        onChange={e=>setTodo(e.target.value)} />
        <button type="submit">{editId ? "Edit": "GO"}</button>
      </form>

      <ul className="allTodos">
        {todos.length >0 ?(                     
          todos.map(item =>
          <li key={item.id} className="singleTodo"> 
          <span className="todoText">{item.todo}</span>
          <button onClick={()=>handleEdit(item.id)}>Edit</button>
          <button onClick={()=>handleDelete(item.id)}>Delete</button>
          </li>
           )
         
        )
          : <p>No todos Found...</p>}
      </ul>
    </div>
  </div>

}

export default App;