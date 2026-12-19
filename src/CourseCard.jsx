const CourseCard = ({
  title,
  description,
  category,
  lessons,
  duration,
  progress,
  icon: Icon,
  color = "emerald",
}) => {
  const completed = Math.round(
    (progress / 100) * lessons
  );

  return (
    <div className="w-full max-w-sm rounded-2xl border
                    border-gray-200 bg-white p-4
                    shadow-sm hover:shadow-md
                    transition-shadow">

      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <span className="text-xs font-semibold uppercase
                         tracking-wider text-gray-500">
          {category}
        </span>

        <button className="text-gray-400 hover:text-gray-700">
          <span>♡</span>
        </button>
      </div>

      {/* Course information */}
      <div className={`rounded-xl bg-${color}-50 p-4 mb-4`}>
        <div className="flex justify-between items-center mb-3">
          <Icon className={`w-9 h-9 text-${color}-600`} />

          <span className="text-xs rounded-full bg-white
                           px-3 py-1 text-gray-600">
            Beginner
          </span>
        </div>

        <h2 className="text-xl font-bold text-gray-800 mb-2">
          {title}
        </h2>

        <p className="text-sm text-gray-600">
          {description}
        </p>
      </div>

      {/* Metadata */}
      <div className="flex gap-4 text-xs text-gray-500 mb-5">
        <span>{lessons} Lessons</span>
        <span>{duration}</span>
      </div>

      {/* Progress */}
      <div className="flex justify-between text-sm mb-2">
        <span className="text-gray-600">Your progress</span>
        <span className="font-semibold">{progress}%</span>
      </div>

      <div className="w-full h-2 rounded-full bg-gray-100
                      overflow-hidden mb-2">
        <div
          className="h-full rounded-full bg-emerald-500"
          style={{ width: `${progress}%` }}
        />
      </div>

      <p className="text-xs text-gray-400 mb-4">
        {completed} of {lessons} lessons completed
      </p>

      {/* Action */}
      <button className="w-full rounded-xl bg-emerald-600
                         text-white py-3 text-sm font-semibold
                         hover:bg-emerald-700 transition">
        Continue learning →
      </button>

    </div>
  );
};

export default CourseCard;