import { useState } from "react";

function TodoApp() {
  let [text, setText] = useState("");
  let [tasks, setTasks] = useState([]);
  function handleText(event) {
    setText(event.target.value);
  }

  function addTask() {
    let object = {
      text: text,
      status: false,
      id: Date.now() + text,
    };
    let updatedList = [...tasks, object];
    setTasks(updatedList);
  }

  function handleToggle(id) {
    let updatedList = tasks.map((task) => {
      return task.id == id ? { ...task, status: !task.status } : task;
    });
    setTasks(updatedList);
  }

  function handleDelete(id){
    let updatedList = tasks.filter((task)=>{
      return task.id!=id;
    });
    setTasks(updatedList);
  }

  return (
    <div>
      <input
        type="text"
        onChange={handleText}
        placeholder="please enter a task"
      />
      <button onClick={addTask}>addTask</button>
      <div>
        {tasks.map((task) => {
          return (
            <div key={task.id}>
              <h4>{task.text}</h4>
              <button onClick={() => handleToggle(task.id)}>
                {task.status ? "Finished" : "Pending"}
              </button>
              <button onClick={()=>handleDelete(task.id)}>Delete</button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default TodoApp;
