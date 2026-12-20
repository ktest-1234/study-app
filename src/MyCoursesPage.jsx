import { FaPlus } from "react-icons/fa";
import CourseCard from "./CourseCard"

export default function MyCoursesPage(){
    return (
        <div className="p-6">
            <h2 className="text-black font-mono font-bold text-3xl">My Courses</h2>
            <hr className="border-t-2 border-gray-200 border-solid"/>
            <div className="flex flex-wrap gap-[1rem]">
                <CourseCard 
                    title="Course 1" 
                    description="This is an example course only for testing purposes."
                    bgColor="#1e3a8a"
                    lessonsCompleted={5}
                    lessonsTotal={10}
                />
                <CourseCard 
                    title="Course 2" 
                    description="This is an another example course only for testing purposes."
                    bgColor="#7f1d1d"
                    lessonsCompleted={1}
                    lessonsTotal={5}
                />
                <CourseCard 
                    title="Course 3" 
                    description="This is the third example course only for testing purposes."
                    bgColor="#14532d"
                    lessonsCompleted={6}
                    lessonsTotal={20}
                />
            </div>
        </div>
    );
};