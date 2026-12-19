import { FaPlus } from "react-icons/fa";

function AddCourseCard(){
    return 
}

function CourseCard({}){
    return (
        <div className="inline-flex grow basis-[16rem] max-w-[20rem] h-[25rem] flex-row p-2 gap-2 rounded-md shadow-xl bg-slate-100 items-center justify-center mt-5 text-black hover:bg-gradient-to-r hover:from-cyan-500 hover:to-blue-600 hover:text-white hover:duration-200">

        </div>
    );
}

export default function MyCoursesPage(){
    return (
        <div className="p-6">
            <h2 className="text-black font-mono font-bold text-3xl">My Courses</h2>
            <div className="flex flex-wrap gap-[1rem] justify-center">
                <button className="inline-flex grow basis-[16rem] max-w-[20rem] h-[25rem] flex-row p-2 gap-2 rounded-md shadow-xl bg-slate-100 items-center justify-center mt-5 text-black hover:bg-gradient-to-r hover:from-cyan-500 hover:to-blue-600 hover:text-white hover:duration-200">
                    <FaPlus className="w-4 h-4"/>1
                </button>
                <button className="inline-flex grow basis-[16rem] max-w-[18rem] h-[25rem] flex-row p-2 gap-2 rounded-md shadow-xl bg-slate-100 items-center justify-center mt-5 text-black hover:bg-gradient-to-r hover:from-cyan-500 hover:to-blue-600 hover:text-white hover:duration-200">
                    <FaPlus className="w-4 h-4"/>2
                </button>
                <button className="inline-flex grow basis-[16rem] max-w-[18rem] h-[25rem] flex-row p-2 gap-2 rounded-md shadow-xl bg-slate-100 items-center justify-center mt-5 text-black hover:bg-gradient-to-r hover:from-cyan-500 hover:to-blue-600 hover:text-white hover:duration-200">
                    <FaPlus className="w-4 h-4"/>3
                </button>
                <button className="inline-flex grow basis-[16rem] max-w-[18rem] h-[25rem] flex-row p-2 gap-2 rounded-md shadow-xl bg-slate-100 items-center justify-center mt-5 text-black hover:bg-gradient-to-r hover:from-cyan-500 hover:to-blue-600 hover:text-white hover:duration-200">
                    <FaPlus className="w-4 h-4"/>4
                </button>
                <button className="inline-flex grow basis-[16rem] max-w-[18rem] h-[25rem] flex-row p-2 gap-2 rounded-md shadow-xl bg-slate-100 items-center justify-center mt-5 text-black hover:bg-gradient-to-r hover:from-cyan-500 hover:to-blue-600 hover:text-white hover:duration-200">
                    <FaPlus className="w-4 h-4"/>5
                </button>
            </div>
        </div>
    );
};