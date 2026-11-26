
const name = "Ali";
const age = 22;
const course = "React Development";
const marks = 90;

function Student() {
    return (
        <div className="max-w-sm mx-auto mt-8 bg-white shadow-md rounded-xl p-5 border">

            <h1 className="text-xl font-bold text-gray-800 mb-4">
                Name: {name}
            </h1>

            <p className="text-gray-600 mb-2">
                Age: <span className="font-semibold text-gray-900">{age}</span>
            </p>

            <p className="text-gray-600 mb-2">
                Course: <span className="font-semibold text-gray-900">{course}</span>
            </p>

            <p className="text-gray-600">
                Marks: <span className="font-bold text-green-600">{marks}/100</span>
            </p>

        </div>
    );
}

export default Student;
