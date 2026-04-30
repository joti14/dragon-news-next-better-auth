'use client';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import userAvatar from '@/assets/user.png';
import NavLink from './NavLink';
import { authClient } from '@/lib/auth-client';

const Navbar = () => {
    const { data: session, isPending } = authClient.useSession();
    const user = session?.user;
    // console.log('user image', user?.image);


    return (
        <div className='flex justify-between gap-4 container mx-auto mt-6'>
            <div></div>
            <ul className='flex justify-between items-center gap-3 text-gray-700'>
                <li>
                    <NavLink href={'/'}>Home</NavLink>
                </li>
                <li>
                    <NavLink href={'/about-us'}>About</NavLink>
                </li>
                <li>
                    <NavLink href={'/career'} className={'text-pink-600'}>Career</NavLink>
                </li>
            </ul>
            {isPending ?
                <span className="loading loading-infinity loading-lg"></span>
                : user ?
                    (<div className='flex items-center gap-2'>
                        <h2>Hello, {user.name}</h2>
                        <Image
                            src={user?.image || userAvatar}
                            alt='User avatar'
                            width={40}
                            height={40}
                        />
                        <button
                            className='btn bg-zinc-700 text-white px-8'
                            onClick={async () => await authClient.signOut()}>
                            <Link href={'/login'}>Logout</Link>
                        </button>
                    </div>)
                    : (
                        <button className='btn bg-zinc-700 text-white px-8'>
                            <Link href={'/login'}>Login</Link>
                        </button>
                    )}

        </div>
    );
};

export default Navbar;