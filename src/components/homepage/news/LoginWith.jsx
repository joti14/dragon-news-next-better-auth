'use client';
import { authClient } from '@/lib/auth-client';
import React from 'react';
import { FaGithub, FaGoogle } from 'react-icons/fa';

const LoginWith = () => {
    const handleGoogleSignin = async () => {
        const data = await authClient.signIn.social({
            provider: "google",
        });
        console.log('google data', data);

    }

    const handleGithubSignin = async () => {
        const data = await authClient.signIn.social({
            provider: "github",
        });
        console.log('github data', data);

    }

    return (
        <div>
            <h2 className="font-medium text-lg text-center">Login With</h2>
            <div className='flex flex-col gap-2 mt-6'>
                <button
                    className='btn border-blue-500 text-blue-500'
                    onClick={handleGoogleSignin}
                >
                    <FaGoogle />
                    Login with Google
                </button>
                <button
                    className='btn'
                    onClick={handleGithubSignin}
                >
                    <FaGithub />
                    Login with Github
                </button>
            </div>
        </div>
    );
};

export default LoginWith;