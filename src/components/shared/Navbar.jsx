import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import userAvatar from '@/assets/user.png';
import NavLink from './NavLink';

const Navbar = () => {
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
            <div className='flex items-center gap-2'>
                <Image src={userAvatar} alt='User avatar' width={40} height={40} />
                <button className='btn bg-zinc-700 text-white px-8'>
                    <Link href={'/login'}>Login</Link>
                </button>
            </div>
        </div>
    );
};

export default Navbar;