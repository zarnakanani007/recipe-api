import React from 'react';
import { Link } from 'react-router-dom';

export default function NotFound() {
    return (
        <div className='flex flex-col items-center justify-center h-[70vh] text-center'>
            <h1 className='text-4xl font-bold text-red-500'>404</h1>
            <p className='mt-2 text-lg text-gray-600'>Oops!Page not found.</p>
            <Link
                to="/"
                className='mt-4 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600'
            >
                Go Back Home
            </Link>
        </div>
    )
}