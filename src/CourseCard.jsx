export default function CourseCard({title, description, category, bgColor, icon: Icon, lessonsCompleted, lessonsTotal }){
    return (
        <div className="inline-flex grow basis-[16rem] max-w-[20rem] h-[25rem] flex-col gap-2 rounded-md shadow-xl bg-slate-100 items-center justify-center text-center">
            <div style={{"--bg-color":bgColor}} className="bg-[var(--bg-color)] opacity-100 rounded-md w-full h-[15rem]"></div>
            <h2 className="font-bold text-xl text-gray-900 mt-2">{title}</h2>
            <p className="font-mono text-sm font-semibold text-gray-900 mt-1">{description}</p>
            {/*Progress Bar*/}

            <div className="w-[18rem] h-2 rounded-full bg-gray-300 overflow-hidden mb-2">
                <div
                    className="h-full rounded-full bg-[var(--bg-color)]"
                    style={{ width: `${Math.round((lessonsCompleted / lessonsTotal) * 100)}%`, "--bg-color":bgColor}}
                />
            </div>
            <h4 className="font-semibold text-sm">{lessonsCompleted} out of {lessonsTotal} lessons completed.</h4>
        </div>
    );
}