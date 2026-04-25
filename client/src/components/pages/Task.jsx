import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";


function Task(props) {

  const params = useParams();
  const [task, setTask] = useState([]);

  useEffect(() => {
    fetch(`http://localhost:3002/api/getFromId/${params.taskId}`).then((res) => res.json()).then((data) => {
      setTask(data[0]);
      console.log(data[0]);
    });
  }, [params]);


  return (
    <div>
      <h1>{task.Title}</h1>
      <p>{task.Description}</p>
      <h4>{task.Status}</h4>
      <button>Complete</button>
      <button>Delete</button>
    </div>
  );
}


export default Task;
