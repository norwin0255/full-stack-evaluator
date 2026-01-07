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
import Crudtask from "./CrudUser.jsx";
import ListTask from "./ListUser.jsx";
import api from "../api/axios.js";

function MainFormUser() {
    const [users, setUsers] = useState([]);
    const [selectedUser, setSelectedUser] = useState(null);

    const fetchUsers = () => {
        api.get("/users")
            .then(res => setUsers(res.data))
            .catch(err => console.error(err));
    };

    const handleDelete = (userId) => {
        api.delete(`/users/${userId}`)
            .then(() => {
                fetchUsers();

                if (selectedUser?.id === userId) {
                    setSelectedUser(null);
                }
            })
            .catch(err => console.error(err));
    };


    useEffect(() => {
        fetchUsers();
    }, []);

    return (
        <div className="h-full w-full grid grid-cols-3 gap-4 bg-white p-4 rounded-md shadow-md">
            <Crudtask
                className="col-span-1 border border-gray-400"
                onSuccess={fetchUsers}
                selectedUser={selectedUser}
            />
            <ListTask
                className="col-span-2"
                users={users}
                onEdit={setSelectedUser}
                onDelete={handleDelete}
            />
        </div>
    );
}

export default MainFormUser;
