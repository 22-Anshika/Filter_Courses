import React from 'react';
import { FcLike, FcLikePlaceholder } from "react-icons/fc";
import { toast } from "react-toastify";

const Card = ({ course, likedCourses, setLikedCourses }) => {

  function clickHandler() {
    if (likedCourses.includes(course.id)) {
      setLikedCourses((prev) => prev.filter((cid) => cid !== course.id));
      toast.warning("Like removed");
    } else {
      setLikedCourses((prev) => [...prev, course.id]);
      toast.success("Like added");
    }
  }

  return (
    <div className='w-[300px] space-y-3 rounded-md bg-indigo-500/50 overflow-hidden'>
      <div className='relative'>
        <img src={course.image.url} alt={course.title} />

        <div className='w-[35px] grid place-items-center h-[35px] bg-white rounded-full absolute right-1 -bottom-5'>
          <button onClick={clickHandler} className='text-2xl'>
            {
              likedCourses.includes(course.id) ? (<FcLike />) : (<FcLikePlaceholder />)
            }
          </button>
        </div>
      </div>

      <div className='px-4 flex flex-col space-y-2 py-3 '>
        <p className='text-lg font-bold text-start'>{course.title}</p>
        <p className='text-start text-sm pb-3'>
          {
            course.description.length > 100
              ? course.description.substr(0, 101) + "..."
              : course.description
          }
        </p>
      </div>
    </div>
  );
};

export default Card;
