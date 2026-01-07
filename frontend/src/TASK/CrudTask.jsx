
import { useEffect, useState } from 'react';
import api from "../api/axios"

function CrudTask({ onSuccess, selectedTask }) {

    const initialFormState = {
        Mode: "New Task",
        Title: "",
        isDone: "",
        UserId: ""
    };

    const [formData, setFormData] = useState(initialFormState);

    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        const { name, value } = e.target;

        let parsedValue = value;

        if (name === "isDone") {
            parsedValue = value === "true";
        }

        if (name === "UserId") {
            parsedValue = Number(value);
        }

        setFormData({
            ...formData,
            [name]: parsedValue
        });
    };

    const validate = () => {
        const newErrors = {};
        if (formData.Title === "") newErrors.Title = 'Title is required';
        if (formData.isDone === "") newErrors.isDone = 'Status is required';
        if (formData.UserId === "") newErrors.UserId = 'User is required';
        return newErrors;
    }

    const handleSubmit = (e) => {
        e.preventDefault();

        const validationErrors = validate();
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }

        const payload = {
            Title: formData.Title,
            isDone: Boolean(formData.isDone),
            UserId: Number(formData.UserId),
        };

        console.log("Payload:", payload);

        const request = selectedTask
            ? api.put(`/tasks/${selectedTask.id}`, payload)
            : api.post("/tasks", payload);

        request
            .then(() => {
                setFormData(initialFormState);
                setErrors({});
                onSuccess();
            })
            .catch(err => console.error(err));
    };


    const [user, setUser] = useState([]);

    useEffect(() => {
        api.get('/users')
            .then(res => setUser(res.data))
            .catch(err => console.error(err));
    }, []);

    useEffect(() => {
        console.log("Selected Task:", selectedTask);
        if (selectedTask) {
            setFormData({
                Mode: "Edit Task",
                Title: selectedTask.title,
                isDone: selectedTask.isDone,
                UserId: selectedTask.userId
            });
        }
    }, [selectedTask]);


    return (
        <>
            <div className="flex h-auto bg-white flex-col rounded-md p-6 shadow-md">
                <label className="text-lg font-bold text-gray-900">
                    {formData.Mode}
                </label>
                <form action="#" method="POST" className="h-full mt-10 w-full grid grid-cols-1 gap-y-2 w-full" onSubmit={handleSubmit}>
                    <div className="gap-x-4 gap-y-2 grid grid-cols-7 flex w-full items-center">
                        <label className="col-span-2 col-start-1 col-end-3 text-sm/6 font-semibold text-gray-900">*Task Name {errors.Title && <span className='text-red-500 font-normal'>{errors.Title}</span>} </label>
                        <input
                            id="Title"
                            type="text"
                            name="Title"
                            placeholder='Task Name'
                            value={formData.Title} onChange={handleChange}
                            className="col-span-3 col-start-3 col-end-8 w-full rounded-md bg-white px-3.5 py-2 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600"
                        />
                    </div>

                    <div className='w-full flex flex-rows gap-4 items-center grid grid-cols-7'>
                        <label className="col-span-2 col-start-1 col-end-3 text-sm/6 font-semibold text-gray-900">
                            *Status {errors.isDone && <span className='text-red-500 font-normal'>{errors.isDone}</span>}
                        </label>
                        <select name="isDone" id="isDone" value={formData.isDone} onChange={handleChange} className="col-span-3 col-start-3 col-end-8 block w-full rounded-md bg-white px-3.5 py-2 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600">
                            <option value="">==SELECT STATUS==</option>
                            <option value="true">Done</option>
                            <option value="false">Pending</option>
                        </select>
                    </div>

                    <div className='w-full flex flex-rows gap-4 items-center grid grid-cols-7'>
                        <label className="col-span-2 col-start-1 col-end-3 text-sm/6 font-semibold text-gray-900">
                            *User {errors.UserId && <span className='text-red-500 font-normal'>{errors.UserId}</span>}
                        </label>
                        <select name="UserId" id="UserId" value={formData.UserId} onChange={handleChange} className="col-span-3 col-start-3 col-end-8 block w-full rounded-md bg-white px-3.5 py-2 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600">
                            <option value="">==SELECT USER==</option>
                            {user.map((usr) => (
                                <option key={usr.id} value={usr.id}>{usr.email}</option>
                            ))}
                        </select>
                    </div>

                    <div className="flex w-1/2 mx-auto h-full items-center justify-center">
                        <button type="submit" className='block w-full rounded-md bg-indigo-600 px-3.5 py-2.5 text-center text-sm font-semibold text-white shadow-xs hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600'>SUBMIT</button>
                    </div>
                </form>
            </div>
        </>
    );
}

export default CrudTask;