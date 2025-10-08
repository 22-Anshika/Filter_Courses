import "./App.css";
import { apiUrl, filterData } from "./data";
import Navbar from "./components/Navbar";
import Cards from "./components/Cards";
import Filter from "./components/Filter";
import { useEffect } from "react";
import { toast } from "react-toastify";
import { useState } from "react";
import Spinner from "./components/Spinner";

function App() {
  
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState(filterData[0].title);
  
  useEffect( () => {
    //jab tk data aa ra hai 
    setLoading(true);

    const fetchData = async () => {
      try{
        const response = await fetch(apiUrl);
        const output = await response.json();

        //save data into variable
        setCourses(output.data);

        //sara data fetch hote hi loading false karega
        setLoading(false);

      }
      catch(error){
        toast.error("Error fetching data");
        setLoading(false);
      }
    }
    fetchData();
  },[])
  
  
  return (
    <div className="min-h-screen flex flex-col bg-slate-300">
      <div>
        <Navbar></Navbar>
      </div>

      <div>
        <Filter filterData = {filterData} category = {category} setCategory = {setCategory}></Filter>
      </div>

      <div className="w-11/12 max-w-[1200px] mx-auto flex flex-wrap justify-center items-center min-h-[50vh]">
        {
          loading ? (<Spinner />) : (<Cards courses={courses} category={category} ></Cards>)
        }
      </div>

    </div>
  );
}

export default App;
