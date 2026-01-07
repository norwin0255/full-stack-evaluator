
import { useEffect, useState } from 'react';
import api from "../api/axios"

function CrudUser({ onSuccess, selectedUser }) {

    const initialFormState = {
        Mode: "New User",
        Email: "",
        Password: ""
    };

    const [formData, setFormData] = useState(initialFormState);

    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        const { name, value } = e.target;

            let parsedValue = value;

            if (name === "Email") {
                parsedValue = value.toLowerCase();
            }

        setFormData({
            ...formData,
            [name]: parsedValue
        });
    };

    const validate = () => {
        const newErrors = {};
        if (formData.Email === "") newErrors.Email = 'Email is required';
        if (formData.Password === "") newErrors.Password = 'Password is required';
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
            Email: formData.Email,
            passwordHash: formData.Password,
        };        

        const request = selectedUser
            ? api.put(`/users/${selectedUser.id}`, payload)
            : api.post("/users", payload);

        request
            .then(() => {
                setFormData(initialFormState);
                setErrors({});
                onSuccess();
            })
            .catch(err => console.error(err));
    };


    useEffect(() => {
        if (selectedUser) {
            setFormData({
                Mode: "Edit User",
                Email: selectedUser.email,
                Password: selectedUser.password
            });
        } else {
            setFormData(initialFormState);
        }
    }, [selectedUser]);


    return (
        <>
            <div className="flex h-auto bg-white flex-col rounded-md p-6 shadow-md">
                <label className="text-lg font-bold text-gray-900">
                    {formData.Mode}
                </label>
                <form action="#" method="POST" className="h-full mt-10 w-full grid grid-cols-1 gap-y-2 w-full" onSubmit={handleSubmit}>
                    <div className="gap-x-4 gap-y-2 grid grid-cols-7 flex w-full items-center">
                        <label className="col-span-2 col-start-1 col-end-3 text-sm/6 font-semibold text-gray-900">*Email {errors.Email && <span className='text-red-500 font-normal'>{errors.Email}</span>} </label>
                        <input
                            id="Email"
                            type="text"
                            name="Email"
                            placeholder='Email'
                            value={formData.Email} onChange={handleChange}
                            className="col-span-3 col-start-3 col-end-8 w-full rounded-md bg-white px-3.5 py-2 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600"
                        />
                    </div>

                    <div className="gap-x-4 gap-y-2 grid grid-cols-7 flex w-full items-center">
                        <label className="col-span-2 col-start-1 col-end-3 text-sm/6 font-semibold text-gray-900">*Password {errors.Password && <span className='text-red-500 font-normal'>{errors.Password}</span>} </label>
                        <input
                            id="Password"
                            type="password"
                            name="Password"
                            placeholder='Password'
                            value={formData.Password} onChange={handleChange}
                            className="col-span-3 col-start-3 col-end-8 w-full rounded-md bg-white px-3.5 py-2 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600"
                        />
                    </div>

                    <div className="flex w-1/2 mx-auto h-full items-center justify-center">
                        <button type="submit" className='block w-full rounded-md bg-indigo-600 px-3.5 py-2.5 text-center text-sm font-semibold text-white shadow-xs hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600'>SUBMIT</button>
                    </div>
                </form>
            </div>
        </>
    );
}

export default CrudUser;