import React from 'react';
import LatestProducts from './LatestProducts/LatestProducts';

// http://localhost:3000/latest-products
const latestProductsPromise = fetch(`${import.meta.env.VITE_SERVER_BASE_URL}/latest-products`).then((res) => res.json());

const Home = () => {



    return (
        <div>
            <h1>Home Page</h1>
            <LatestProducts latestProductsPromise={latestProductsPromise} />
        </div>
    );
};

export default Home;