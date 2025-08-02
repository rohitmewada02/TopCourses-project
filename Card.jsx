import React, { useState } from 'react'
import { FcLike, FcLikePlaceholder } from 'react-icons/fc'
import { toast } from 'react-toastify';

function Card({course}) {

  const [likecourse,setLikecourse] = useState([]);

  const handelclick = () => {
    if(likecourse.includes(course.id)) {
      //pahle se like hua pada hai
      setLikecourse((prev) => prev.filter((cid) => (cid !==course.id)));
      toast.warning("like removed"); 
  }
  else{
    // pahle se like nhi hai ye course
    // insert karna hai ye course like course me
    if(likecourse.length ===0) {
      setLikecourse([course.id])
    }
    else{
      //non-emepy pahle se
      setLikecourse((prev) => [...prev,course.id])
    }
    toast.success("Liked succefully")

  }
}
  return (
    <div className='w-[300px] bg-gray-700 bg-opacity-80 rounded-md overflow-hidden'>
      <div className='relative'>
        <img src={course.image.url} />

        <div className='w-[40px] h-[40px] bg-white rounded-full absolute right-2  top-35 grid place-items-center'>
            <button onClick={handelclick}>
                {
                  likecourse.includes(course.id) ? (<FcLike fontSize="1.75rem"/>) : (<FcLikePlaceholder fontSize="1.75rem"/>) 
                }
            </button>
        </div>
      </div>
      <div>
        <p className='text-white font-bold text-lg leading-6 ml-2'>{course.title}</p>
        <p className='mt-2 ml-2 text-white'>
        {
          course.description.length>100 ? (course.description.substr(0,100)) + "...." : (course.description)
          }</p>
      </div>
    </div>
  )
}

export default Card;
