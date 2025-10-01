import React, { useState } from 'react'
import { useDispatch } from 'react-redux';
import { addHotel } from '../features/hotel/hotelSlice';

const AddRoom = () => {

    const [input, setInput] = useState({
        name: '', reservation: '', location: ''
    });
    const [errors, setErrors] = useState({})

    const dispatch = useDispatch();

    const handleChange = (e) => {
        setInput({ ...input, [e.target.id]: e.target.value })
    }

    const handleSubmit = async (e) => {
        e.preventDefault();

        const validationError = {}

        if (input.name.trim() === '') {
            validationError.name = "Enter Valid name";
        }

        if (input.reservation.trim() === '') {
            validationError.reservation = "Enter Valid reservation";
        }
        if (input.location.trim() === '') {
            validationError.location = "Enter Valid location";
        }

        setErrors(validationError)

        if (Object.keys(validationError).length > 0) return;

        dispatch(addHotel(input));
    }

    console.log(input)

    return (
        <div className='bg-blue-600 flex justify-center items-center h-screen'>
            <form className="max-w-sm mx-auto" onSubmit={handleSubmit}>
                <div className="mb-5">
                    <label htmlFor="email" className="block mb-2 text-sm font-medium text-gray-900 ">Hotel Name</label>
                    <input type="text" id="name" value={input.name} className="shadow-xs bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 " placeholder="name@flowbite.com" onChange={handleChange} />
                    {
                        errors.name && <p className='text-red-600 font-semibold'>{errors.name}</p>
                    }
                </div>
                <div className="mb-5">
                    <label htmlFor="password" className="block mb-2 text-sm font-medium text-gray-900">
                        Reservation
                    </label>
                    <input type="text" id="reservation" value={input.reservation} className="shadow-xs bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 " onChange={handleChange} />
                    {
                        errors.reservation && <p className='text-red-600 font-semibold'>{errors.reservation}</p>
                    }
                </div>
                <div className="mb-5">
                    <label htmlFor="repeat-password" className="block mb-2 text-sm font-medium text-gray-900">
                        location
                    </label>
                    <input type="text" id="location" value={input.location} className="shadow-xs bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 " onChange={handleChange} />
                    {
                        errors.location && <p className='text-red-600 font-semibold'>{errors.location}</p>
                    }
                </div>

                <button type="submit" className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center">
                    Add Hotel
                </button>
            </form>


        </div>
    )
}

export default AddRoom