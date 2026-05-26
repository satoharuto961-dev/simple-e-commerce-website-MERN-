import React, { forwardRef } from 'react';
import axios from 'axios'
import Products from "../components/Products";

const SortMenu = forwardRef(({ products, setData, isVisible, setVisibility }, ref) => {
    const sortBtns = [
        { name: "Best sellers", value: "rating", order: "-1" },
        { name: "Price: Low-High", value: "sellPrice", order: "1" },
        { name: "Price: High-Low", value: "sellPrice", order: "-1" },
    ];

    const toggleSortMenu = () => setVisibility(prev => !prev);

    const handleSort = (btn) => {
        const {name, value, order } = btn;
        const res = await axios.get(`${import.meta.env.VITE_BASE_URL}/api/products/${name}/sortby/${value}/${order}`);
        const sortedData = res.data;
        setData(sortedData);
        setVisibility(false);
    };

    return (
        <div className='xs:mx-2 text-sm md:text-base' ref={ref}>
            <button
                className='border-1 border-gray-600 px-4 sm:py-1  hover:bg-gray-900 hover:text-white cursor-pointer'
                onClick={toggleSortMenu}
                aria-expanded={isVisible}
                aria-haspopup="true"
            >
                Sort ↑↓
            </button>
            {isVisible && (
                <div className='flex flex-col z-20 absolute shadow-lg bg-white'>
                    {sortBtns.map((btn, id) => (
                        <button
                            className='w-full pr-6 pl-4 md:py-1 text-left border-1 border-gray-100 hover:bg-gray-900 hover:text-white'
                            onClick={() => handleSort(btn)}
                            key={id}
                        >
                            {btn.name}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
});

export default SortMenu;
