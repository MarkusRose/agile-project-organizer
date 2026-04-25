import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function CreateTask(props) {


  const [task, setTask] = useState({
    Title: "",
    Description: "",
    Status: 0
  });

  let navigate = useNavigate();

  const submitTask = () => {
    console.log(task);
    const content = {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json;charset=UTF-8',
        'Access-Control-Allow-Origin': '*',
      },
      body: JSON.stringify(task),
    };
    fetch("http://localhost:3002/api/create", content)
      .then((response) => {
        console.log(response);
      })
      .catch((error) => {
        console.log(error);
      });
    navigate("/", { replace: true });
  }

  return (
    <div className="CreatePost">
      <h1>Create a new task</h1>
      <label>Title: </label>
      <input type="text" onChange={(e) => {
        setTask({ ...task, Title: e.target.value });
      }} />
      <label>Description: </label>
      <textarea onChange={(e) => {
        setTask({ ...task, Description: e.target.value });
      }}></textarea>
      <button onClick={submitTask}>Submit Task</button>
    </div>
  );
}


export default CreateTask;
