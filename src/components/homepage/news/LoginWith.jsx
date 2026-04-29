import React from 'react';
import { FaGithub, FaGoogle } from 'react-icons/fa';

const LoginWith = () => {
    return (
        <div>
            <h2 className="font-medium text-lg text-center">Login With</h2>
            <div className='flex flex-col gap-2 mt-6'>
                <button className='btn border-blue-500 text-blue-500'><FaGithub /> Login with Github</button>
                <button className='btn '><FaGoogle /> Login with Google</button>
            </div>
        </div>
    );
};

export default LoginWith;