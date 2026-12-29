import SearchBar from "./SearchBar";
import CourseCard from "./CourseCard"
import { GiMaterialsScience } from "react-icons/gi";
import { FaEarthAsia } from "react-icons/fa6";
import { SiSagemath } from "react-icons/si";
import { handleDeleteRequest, handlePostRequest, handleGetRequest } from "./fetch_api"
import { useEffect, useRef, useState } from "react";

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
        return <></>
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
    const [displayCourses, setDisplayCourses] = useState({});
    const [finishGetCourses, setFinishGetCourse] = useState(false);

    useEffect(() => {
        const fetchData = async () => {
            const response = await handleGetRequest("api/courses/");
            setCourses(response);
            setDisplayCourses(response);
            setFinishGetCourse(true);
        };
        fetchData();
    }, []);

    return (
        <div className="p-6">
            {/* <h2 className="text-black font-mono font-bold text-3xl">My Courses</h2> */}
            
            {/*Search bar*/}
            <SearchBar 
                placeholderText="Search my courses" 
                searchButtonOnClick={() => {
                }}
            />

            <div className="flex flex-wrap [&>*]:mt-4 [&>*]:mb-4 [&>*]:mr-4">
                <RenderedCourses courses={displayCourses} finishGetCourses={finishGetCourses}/>
            </div>
        </div>
    );
};