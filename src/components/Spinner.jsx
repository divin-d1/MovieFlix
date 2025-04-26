import React from 'react';

const Spinner = () => {
  return (
    <div className="flex justify-left items-center h-32">
      <div 
        className=" mt-[-100px] ml-[20px] inline-block h-8 w-8 animate-spin rounded-full border-4 border-indigo-600 border-t-transparent" 
        role="status"
      >
        <span className="sr-only">Loading...</span>
      </div>
    </div>
  );
};

export default Spinner;