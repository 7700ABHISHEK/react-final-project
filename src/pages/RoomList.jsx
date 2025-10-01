import React from 'react'
import { useNavigate } from 'react-router-dom'

const RoomList = () => {

    const navigate = useNavigate();

    return (
        <div className='flex items-center justify-center'>
            <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
                <div className='flex items-center justify-between'>
                    <h1 className='text-black font-semibold text-2xl mb-4'>Room List</h1>
                    <button className='bg-blue-500 text-white px-2 py-2' onClick={() => { navigate("/add-room") }} >Add Room</button>
                </div>
                <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
                    <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                        <tr>
                            <th scope="col" className="px-6 py-3">
                                Hotel name
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Reservation
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Location
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Action
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr className="odd:bg-white odd:dark:bg-gray-900 even:bg-gray-50 even:dark:bg-gray-800 border-b dark:border-gray-700 border-gray-200">
                            <th scope="row" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
                                Krsna restaurant
                            </th>
                            <td className="px-6 py-4">
                                yes
                            </td>
                            <td className="px-6 py-4">
                                bharthana
                            </td>
                            <td className="px-6 py-4 flex gap-5">
                                <a href="#" className="font-medium text-blue-600 dark:text-blue-500 hover:underline">Edit</a>
                                <a href="#" className="font-medium text-blue-600 dark:text-blue-500 hover:underline">Update</a>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>

        </div>
    )
}

export default RoomList