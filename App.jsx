import React, { useEffect, useState } from 'react';
import Newbar from './Component/Newbar';
import Filter from './Component/Filter';
import Cards from './Component/Cards';
import { apiUrl, filterData } from './Data';
import { toast } from 'react-toastify';
import Spinner from './Component/Spinner';

function App() {
  const [courses, setCourses] = useState("");
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState(filterData[0].title)

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const res = await fetch(apiUrl);
        const output = await res.json();
        setCourses(output.data);
        console.log(output);
      } catch (error) {
        toast.error("Something went wrong");
      }
      setLoading(false);
    };
    fetchData();
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-gray-500">
      <Newbar />
      <div className="w-full bg-gray-500">
        <Filter filterData={filterData} category={category} setCategory={setCategory}/>
        <div className="w-11/12 max-w-[1200px] mx-auto flex flex-wrap justify-center items-center min-h-[50vh]">
          {loading ? <Spinner /> : <Cards courses={courses} category={category} />}
        </div>
      </div>
    </div>
  );
}

export default App;