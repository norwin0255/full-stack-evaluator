// import React, { useState } from "react";
// import Crudtask from "./CRUDTASK.jsx";
// import ListTask from "./ListTask.jsx";

// function MainFormTask() {

//     return (
//         <div className="h-full w-full grid grid-cols-3 gap-4 bg-white p-4 rounded-md shadow-md">
//             <Crudtask className="col-span-1 border border-gray-400" onSuccess={handleSuccessSubmit}/>
//             <ListTask className="col-span-2" />
//         </div>
//     );
// }


// export default MainFormTask;

import { useEffect, useState } from "react";
import Crudtask from "./CRUDTASK.jsx";
import ListTask from "./ListTask.jsx";
import api from "../api/axios";

function MainFormTask() {
    const [tasks, setTasks] = useState([]);
    const [selectedTask, setSelectedTask] = useState(null);

    const fetchTasks = () => {
        api.get("/tasks")
            .then(res => setTasks(res.data))
            .catch(err => console.error(err));
    };

    const handleDelete = (taskId) => {
        api.delete(`/tasks/${taskId}`)
            .then(() => {
                fetchTasks();

                if (selectedTask?.id === taskId) {
                    setSelectedTask(null);
                }
            })
            .catch(err => console.error(err));
    };


    useEffect(() => {
        fetchTasks();
    }, []);

    return (
        <div className="h-full w-full grid grid-cols-3 gap-4 bg-white p-4 rounded-md shadow-md">
            <Crudtask
                className="col-span-1 border border-gray-400"
                onSuccess={fetchTasks}
                selectedTask={selectedTask}
            />
            <ListTask
                className="col-span-2"
                tasks={tasks}
                onEdit={setSelectedTask}
                onDelete={handleDelete}
            />
        </div>
    );
}

export default MainFormTask;
