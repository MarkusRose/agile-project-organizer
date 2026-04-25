import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';


function MainPage() {
  const [taskList, setTaskList] = useState([]);

  let navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    fetch("http://localhost:3002/api/get").then((res) => res.json()).then((data) => {
      setTaskList(data);
    });
  }, [location]);

  return (
    <div className="MainPage">
      <div className="TaskContainter">
        <h1> Task List </h1>
        {taskList.map((val, key) => {
          console.log(val, key);
          return (
            <div key={key} className="Task" >
              <h1 className="task-title" onClick={() => (navigate(`/task/${val.TaskID}`))}>{val.Title}</h1>
              <p>{val.Description.length > 300 ? val.Description.substring(0, 300) + " ..." : val.Description}</p>
              <h4>{val.Status}</h4>
            </div>
          )
        })}
      </div>
    </div>
  );
}

export default MainPage;
