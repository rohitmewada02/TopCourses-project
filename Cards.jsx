import React from 'react'
import Card from './Card';

function Cards({courses,category}) {

   
    const arrayformat = () => {
      if(category === "All"){
        const allformat = [];
        Object.values(courses).forEach((coursesinfo) => {
          coursesinfo.forEach((data) => {
              allformat.push(data)
              console.log(data);

          })
      })
      return allformat;

      } else {
        return courses[category] || [];
      }
       
    }
   


  return (
    <div className='flex flex-wrap justify-center gap-4 mb-4'>
      {
        arrayformat().map((data) => {
           return( <Card key={data.id} course={data} />)
        })
      }
    </div>
  )
}

export default Cards
