import React from 'react';

const Filter = ({ filterData, category, setCategory }) => {

       function filterHandler(title){
              setCategory(title);
       }
  return (
    <div className='w-11/12 flex flex-wrap max-w-max space-x-7 mx-auto py-5 justify-center'>
      {filterData.map((data) => (
       
              <button
                     className={`text-lg px-4 py-2 rounded-md font-medium 
                            bg-indigo-800/90 text-white 
                            hover:bg-indigo-700/80 
                            ${category === data.title ? "bg-opacity-100 border-2 border-white" : "bg-opacity-50"} 
                            transition-all duration-200 shadow-md`}
                     key={data.id}
                     onClick={() => filterHandler(data.title)}> {data.title} 
              </button>
       
       ))}
    </div>
  );
};

export default Filter;
