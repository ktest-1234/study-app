import SearchBar from "./SearchBar";
import CourseCard from "./CourseCard"
import { GiMaterialsScience } from "react-icons/gi";
import { FaEarthAsia } from "react-icons/fa6";
import { FaTasks, FaPlus } from "react-icons/fa";
import { SiSagemath } from "react-icons/si";
import { handleDeleteRequest, handlePostRequest, handleGetRequest } from "./fetch_api"
import { useEffect, useRef, useState } from "react";

function getIcon(iconNum){
    console.log(iconNum);
    if (!iconNum) {
        return FaTasks;
    }
    const icons = [
        {index: 1, icon: FaTasks},
        {index: 2, icon: GiMaterialsScience},
        {index: 3, icon: SiSagemath},
        {index: 4, icon: FaEarthAsia},
    ]

    return icons.find((item) => (item.index === Number(iconNum)))?.icon;
}

function RenderedCourses({ courses, finishGetCourses}){
    if (!finishGetCourses) {
        return (
            <></>
        )
    }
    return (
        <>
            {courses.map((course) => (
                <CourseCard 
                    key={course.id}
                    title={course.title}
                    description={course.description}
                    category={course.category}
                    bgColor={course.bg_color}
                    lessonsCompleted={course.lessons_completed}
                    lessonsTotal={course.total_lessons}
                    icon={getIcon(course.icon)}
                />
            ))}
        </>
    );
}

export default function MyCoursesPage(){
    const [courses, setCourses] = useState({});
    const [finishGetCourses, setFinishGetCourses] = useState(false);
    const [searchInput, setSearchInput] = useState(null)

    useEffect(() => {
        const fetchData = async () => {
            setFinishGetCourses(false);
            const response = await handlePostRequest({
                title:null,
                category:searchInput,
                description:null
            }, "api/courses/search_relevant/" )
            const courses = JSON.parse(response?.courses)
            console.log(courses)
            setCourses(courses)
            setFinishGetCourses(true);
        };
        fetchData();
    }, [searchInput]);

    

    return (
        <div className="p-6">
            {/* <h2 className="text-black font-mono font-bold text-3xl">My Courses</h2> */}
            
            {/*Search bar*/}
            <SearchBar 
                placeholderText="Search my courses"
                searchOnInput={setSearchInput} 
                additionalButtons={
                    <>
                        <button 
                            className="flex w-[3rem] h-[3rem] justify-center items-center text-black hover:bg-gradient-to-r hover:from-cyan-500 hover:to-blue-600 hover:text-white hover:duration-200 rounded-md shadow-md" 
                            onClick={() => {}}
                        >
                            <FaPlus className="w-4 h-4"/>
                        </button>
                    </>
                }
            />

            <div className="flex flex-wrap [&>*]:mt-4 [&>*]:mb-4 [&>*]:mr-4">
                <RenderedCourses courses={courses} finishGetCourses={finishGetCourses}/>
            </div>
        </div>
    );
};