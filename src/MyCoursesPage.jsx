import SearchBar from "./SearchBar";
import CourseCard from "./CourseCard"
import { GiMaterialsScience } from "react-icons/gi";
import { FaEarthAsia } from "react-icons/fa6";
import { SiSagemath } from "react-icons/si";
import { handleDeleteRequest, handlePostRequest, handleGetRequest } from "./fetch_api"
import { useEffect, useRef, useState } from "react";
import { TailSpin } from "react-loader-spinner";

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function getIcon({ iconNum }){
    if (iconNum == "2") {
        return GiMaterialsScience;
    } else if (iconNum == "3") {
        return SiSagemath;
    } else {
        return FaEarthAsia;
    }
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
            await delay(1000);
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
            />

            <div className="flex flex-wrap [&>*]:mt-4 [&>*]:mb-4 [&>*]:mr-4">
                <RenderedCourses courses={courses} finishGetCourses={finishGetCourses}/>
            </div>
        </div>
    );
};