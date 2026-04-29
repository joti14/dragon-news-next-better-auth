import Link from 'next/link';
import React from 'react';

const NotFoundPage = () => {
    return (
        <div className='h-[80vh] flex justify-center items-center flex-col gap-5'>
            <h2 className='font-bold text-5xl text-zinc-700'>This page is not Found!</h2>
            <Link href={'/'}>
                <button className='btn bg-zinc-400 text-white'>Back to Home</button>
            </Link>
        </div>
    );
};

export default NotFoundPage;