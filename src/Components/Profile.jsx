
const name = "Shahzaib";
const myProfession = "Web Developer";
const country = "Pakistan";
const favProgrammingLanguage = "React";

function Profile() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-slate-900 to-blue-950 p-5">

            <div className="w-full max-w-sm bg-white rounded-2xl shadow-2xl p-8 text-center transition duration-300 hover:-translate-y-2">

                <div className="w-28 h-28 mx-auto rounded-full bg-linear-to-r from-indigo-500 to-purple-600 flex items-center justify-center text-white text-5xl font-bold shadow-lg mb-5">
                    S
                </div>

                <h1 className="text-3xl font-bold text-gray-800 mb-2">
                    {name}
                </h1>

                <h2 className="text-lg font-semibold text-indigo-600 mb-6">
                    {myProfession}
                </h2>

                <div className="bg-gray-100 rounded-xl p-4 text-left space-y-4">

                    <p className="text-gray-600">
                          Country:
                        <span className="font-bold text-gray-900 ml-2">
                            {country}
                        </span>
                    </p>

                    <p className="text-gray-600">
                          Favourite Language:
                        <span className="font-bold text-gray-900 ml-2">
                            {favProgrammingLanguage}
                        </span>
                    </p>

                </div>

                <button className="mt-7 w-full bg-indigo-400 hover:bg-purple-500 text-white font-semibold py-3 rounded-full transition duration-300 shadow-md">
                    Contact Me
                </button>

            </div>
        </div>
    );
}

export default Profile;
