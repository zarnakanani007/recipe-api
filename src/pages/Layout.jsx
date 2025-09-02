import React from 'react';
import { Link,Outlet } from 'react-router-dom';

export default function Layout(){
    return(
        <div className='p-4'>
            {/* Navbar */}
            <nav className='flex gap-4 bg-gray-200 p-2 rounded-md'>
                <Link to='/' className='hover:underline'>Home</Link>
                <Link to='/favorites' className='hover:underline'>Favorites</Link>
            </nav>

            {/* Main content (changes with route) */}
            <div className='mt-4'>
                <Outlet />
            </div>
        </div>
    )
}