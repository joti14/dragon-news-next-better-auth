import AllCategories from '@/components/homepage/news/AllCategories';
import LoginWith from '@/components/homepage/news/LoginWith';
import NewsCard from '@/components/homepage/news/NewsCard';
import { getCategories, getNewsByCategoryId } from '@/lib/data';
import React from 'react';


const NewsCategoryPage = async ({ params }) => {
    const { id } = await params;
    console.log('paramsRes', id);

    const categories = await getCategories();
    // console.log(categories.news_category);

    const news = await getNewsByCategoryId(id);
    console.log("news", news);

    return (
        <div className="container mx-auto grid grid-cols-12 gap-4 text-center my-15">
            <div className="col-span-3">
                <AllCategories categories={categories} activeId={id} />
            </div>

            <div className=" text-lg col-span-6">
                <h2 className="font-medium text-lg">Dragon News Home</h2>
                <div className="space-y-4 mt-6">
                    {news.length > 0 ? news.map((n) => {
                        return (
                        <NewsCard key={n._id} news={n}>
                        </NewsCard>);
                    }): <h2 className='text-pink-700'>No News Found!</h2>}
                </div>
            </div>

            <div className="col-span-3">
                <LoginWith />
            </div>
        </div>
    );
};

export default NewsCategoryPage;