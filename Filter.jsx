import React from 'react'

function Filter({filterData,category,setCategory}) {

  const filterhandler = (title) => {
    setCategory(title)
  }
  return (
    <div className='w-11/12 flex felx-wrap max-w-max space-x-4 gap-y-4 mx-auto py-4 justify-center'>
      {filterData.map((data) => {
        return (<button 
        className={`text-lg px-2 py-1 rounded-md font-medium text-white bg-sky-800 hover:bg-sky-200 border-2 
        ${category === data.title ? "bg-sky-200" : "text-white border-transparent"}
        transition-all duration-300`}  
         key={data.id} onClick={() =>filterhandler(data.title)}>{data.title}</button>)
      })}
    </div>
  )
}

export default Filter;
