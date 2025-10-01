import { getAuth, signInWithEmailAndPassword } from 'firebase/auth'
import React, { useState } from 'react'
import { toast } from 'react-toastify'
import { app } from '../config/firebase'
import { useNavigate } from 'react-router-dom'


const SignIn = () => {
    const auth = getAuth(app);

    const [input, setInput] = useState({
        email: '', password: ''
    })
    const [errors, setErrors] = useState({})

    const navigate = useNavigate();

    const handleChange = (e) => {
        setInput({ ...input, [e.target.id]: e.target.value });
        setErrors({ ...errors, [e.target.id]: "" })
    }

    const handleSubmit = async (e) => {
        e.preventDefault();

        const validationError = {}

        if (input.email.trim() === '') {
            validationError.email = "Enter Valid Email";
        }

        if (input.password.trim() === '') {
            validationError.password = "Password is required";
        } else if (input.password.length < 8) {
            validationError.password = "Password must be at least 8 characters";
        }

        setErrors(validationError);

        if (Object.keys(validationError).length > 0) return;

        try {
            const login = await signInWithEmailAndPassword(auth, input.email, input.password);
            console.log(login)
            navigate("/")
        } catch (error) {
            window.alert("something went wrong");
        }

    }

    return (
        <div className='flex items-center justify-center h-screen bg-gray-500'>
            <div className="w-full lg:max-w-xl p-6 space-y-8 sm:p-8 bg-white rounded-lg shadow-xl dark:bg-gray-800">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                    Sign in to your account
                </h2>
                <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
                    <div>
                        <label htmlFor="email" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Your email</label>
                        <input type="email" value={input.email} name="email" id="email" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="7700.Abhishekdubey02@gmail.com" onChange={handleChange} />
                        {
                            errors.email && <p className='text-red-600 font-semibold'>{errors.email}</p>
                        }
                    </div>
                    <div>
                        <label htmlFor="password" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Your password</label>
                        <input type="password" value={input.password} name="password" id="password" placeholder="Abhishek13" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" onChange={handleChange} />
                        {
                            errors.password && <p className='text-red-600 font-semibold'>{errors.password}</p>
                        }
                    </div>

                    <button type="submit" className="w-full px-5 py-3 text-base font-medium text-center text-white bg-blue-700 rounded-lg hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 sm:w-auto dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">Login to your account</button>

                </form>
            </div>

        </div>
    )
}

export default SignIn