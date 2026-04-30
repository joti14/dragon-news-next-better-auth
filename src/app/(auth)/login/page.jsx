'use client';
import { authClient } from '@/lib/auth-client';
import Link from 'next/link';
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import { toast } from 'react-toastify';

const LoginPage = () => {

    const {
        register,
        handleSubmit,
        formState: { errors },
        watch
    } = useForm();

    const [showPassword, setShowPassword] = useState(false);

    const handleLoginFunc = async (data) => {
        console.log(data)

        const { data: res, error } = await authClient.signIn.email({
            email: data.email, // required
            password: data.password, // required
            rememberMe: true,
            callbackURL: "/",
        });

        console.log(res, error);

        if(error) {
            toast.error(error.message);
        }
        if(res) {
            toast.success('Signin Successful');
        }
    }

    // console.log(watch('email'));
    // console.log(watch('password'));

    return (
        <div className='container mx-auto min-h-[80vh] flex justify-center items-center'>
            <div className='p-4 rounded-xl bg-white shadow-md'>
                <h2 className='font-bold text-3xl text-center mb-6'>Login Your Account</h2>
                <form onSubmit={handleSubmit(handleLoginFunc)} className='space-y-4'>
                    <fieldset className="fieldset">
                        <label className="label">Email</label>
                        <input
                            type="email"
                            className="input"
                            placeholder="Enter Your Email"
                            {...register("email", { required: 'Email field is required' })}
                        />
                        {errors.email && <p className='text-red-500'>{errors.email.message}</p>}
                    </fieldset>

                    <fieldset className="fieldset relative">
                        <label className="label">Password</label>
                        <input
                            type={showPassword ? 'text' : "password"}
                            className="input"
                            placeholder="Enter Your Password"
                            {...register("password", { required: 'Password field is required' })}
                        />
                        <span
                            className='absolute right-2 top-10 cursor-pointer'
                            onClick={() => setShowPassword(!showPassword)}>
                            {showPassword ? <FaEye className='text-lg' /> : <FaEyeSlash className='text-lg' />}
                        </span>
                        {errors.password && <p className='text-red-500'>{errors.password.message}</p>}
                    </fieldset>
                    <button className="btn btn-neutral w-full mt-4">Login</button>
                </form>
                <p className='mt-3'>
                    Don't have an account? <Link href={'/register'} className='text-red-500'>Register</Link>
                </p>
            </div>
        </div>
    );
};

export default LoginPage;