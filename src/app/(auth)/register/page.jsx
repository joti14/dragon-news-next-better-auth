'use client';
import { authClient } from '@/lib/auth-client';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import { toast } from 'react-toastify';

const RegisterPage = () => {

    const {
        register,
        handleSubmit,
        formState: { errors },
        watch
    } = useForm();

    const [showPassword, setShowPassword] = useState(false);

    const handleRegisterFunc = async (data) => {
        console.log(data)
        const { email, name, photo, password } = data;

        const { data: res, error } = await authClient.signUp.email({
            name: name, // required
            email: email, // required
            password: password, // required
            image: photo,
            callbackURL: '/',
        });

        console.log(res, error);

        if (error) {
            toast.error(error.message);
        }
        if (res) {
            toast.success('Signup Successful');
        }
    };

    // console.log(watch('email'));
    // console.log(watch('password'));

    return (
        <div className='container mx-auto min-h-[80vh] flex justify-center items-center'>
            <div className='p-4 rounded-xl bg-white shadow-md'>
                <h2 className='font-bold text-3xl text-center mb-6'>Register Your Account</h2>
                <form onSubmit={handleSubmit(handleRegisterFunc)} className='space-y-4'>
                    <fieldset className="fieldset">
                        <label className="label">Name</label>
                        <input
                            type="text"
                            className="input"
                            placeholder="Enter Your Name"
                            {...register("name", { required: 'Name field is required' })}
                        />
                        {errors.name && <p className='text-red-500'>{errors.name.message}</p>}
                    </fieldset>
                    <fieldset className="fieldset">
                        <label className="label">Photo URL</label>
                        <input
                            type="text"
                            className="input"
                            placeholder="Enter Your Photo URL"
                            {...register("photo", { required: 'Photo URL is required' })}
                        />
                        {errors.photo && <p className='text-red-500'>{errors.photo.message}</p>}
                    </fieldset>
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
                            className='absolute right-10 top-10 cursor-pointer'
                            onClick={() => setShowPassword(!showPassword)}>
                            {showPassword ?
                                <FaEye className='text-lg' /> :
                                <FaEyeSlash className='text-lg'
                            />}
                        </span>
                        {errors.password && <p className='text-red-500'>{errors.password.message}</p>}
                    </fieldset>
                    <button className="btn btn-neutral w-full mt-4">Register</button>
                </form>

            </div>
        </div>
    );
};

export default RegisterPage;