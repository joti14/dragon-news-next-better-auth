import Link from 'next/link';
import React from 'react';

const AllCategories = ({ categories, activeId }) => {
    
    return (
        <div>
            <h2 className="font-medium text-lg">All Category</h2>
            <ul className="flex flex-col gap-3 mt-6">
                {categories.news_category.map((category) => {
                    return (
                        <li
                            key={category.category_id}
                            className={`
                                ${activeId === category.category_id && 'bg-slate-200'}
                                  rounded-md font-bold text-base`}
                        >
                            <Link 
                            href={`/category/${category.category_id}`}
                            className='block p-2'
                            >{category.category_name}</Link>
                        </li>
                    );
                })}
            </ul>
        </div>
    );
};

export default AllCategories;