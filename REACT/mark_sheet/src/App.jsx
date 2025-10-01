import { useState } from "react";

const App = () => {
  const [gujarati, setGujarati] = useState("");
  const [hindi, setHindi] = useState("");
  const [english, setEnglish] = useState("");
  const [maths, setMaths] = useState("");
  const [science, setScience] = useState("");
  const [result, setResult] = useState({
    percentage: null,
    result: null,
    grade: null,
  });

  const handleSubmit = () => {
    const marks = [
      parseFloat(gujarati) || 0,
      parseFloat(hindi) || 0,
      parseFloat(english) || 0,
      parseFloat(maths) || 0,
      parseFloat(science) || 0,
    ];

    const total = marks.reduce((sum, mark) => sum + mark, 0);
    const percentage = (total / 500) * 100;

    const hasFailed = marks.some((mark) => mark < 34);
    const result = hasFailed || percentage < 35 ? "Fail" : "Pass";

    let grade;
    if (percentage >= 90) grade = "A+";
    else if (percentage >= 80) grade = "A";
    else if (percentage >= 70) grade = "b";
    else if (percentage >= 60) grade = "c";
    else if (percentage >= 50) grade = "d";
    else if (percentage >= 40) grade = "d-";
    else grade = "F";

  //   let grade =
  // percentage >= 90 ? "A+" :
  // percentage >= 80 ? "A" :
  // percentage >= 70 ? "B" :
  // percentage >= 60 ? "C" :
  // percentage >= 50 ? "D" :
  // percentage >= 40 ? "D-" :
  // "F";


    setResult({
      percentage: percentage.toFixed(2),
      result,
      grade,
    });
  };

  return (
    <>
      <div className="border-2 border-solid border-gray-800 flex flex-col items-center gap- p-15 m-4 max-w-[900px] mx-auto rounded-3xl h-165 bg-amber-300 ">
        <h1 className=" font-mono font-bold text-4xl">Mark sheet</h1>
        <div className="flex flex-col  space-y-4 w-full ">
          <div className="flex items-center ml-14">
            <span className="w-24 font-semibold">Gujarati:</span>
            <input
              type="number"
              name="gujarati"
              className="border-2 ml-4 border-solid border-b-blue-700 w-[500px] p-2 rounded bg-amber-100"
              value={gujarati}
              onChange={(e) => setGujarati(e.target.value)}
              placeholder="Enter marks"
            />
          </div>
          <div className="flex items-center ml-14">
            <span className="w-24 font-semibold">Hindi:</span>
            <input
              type="number"
              name="hindi"
              className="border-2 ml-4 border-solid border-b-blue-700 w-[500px] p-2 rounded bg-amber-100"
              value={hindi}
              onChange={(e) => setHindi(e.target.value)}
              placeholder="Enter marks"
            />
          </div>
          <div className="flex items-center ml-14">
            <span className="w-24 font-semibold">English:</span>
            <input
              type="number"
              name="english"
              className="border-2 ml-4 border-solid border-b-blue-700 w-[500px] p-2 rounded bg-amber-100"
              value={english}
              onChange={(e) => setEnglish(e.target.value)}
              placeholder="Enter marks"
            />
          </div>
          <div className="flex items-center ml-14">
            <span className="w-24 font-semibold">Maths:</span>
            <input
              type="number"
              name="maths"
              className="border-2 ml-4 border-solid border-b-blue-700 w-[500px] p-2 rounded bg-amber-100"
              value={maths}
              onChange={(e) => setMaths(e.target.value)}
              placeholder="Enter marks"
            />
          </div>
          <div className="flex items-center ml-14">
            <span className="w-24 font-semibold">Science:</span>
            <input
              type="number"
              name="science"
              className="border-2 ml-4 border-solid border-b-blue-700 w-[500px] p-2 rounded bg-amber-100"
              value={science}
              onChange={(e) => setScience(e.target.value)}
              placeholder="Enter marks"
            />
          </div>
          <div className="mt-4">
            <button
              className="border-2 border-solid border-gray-800 bg-gray-400 text-white px-8 py-3 text-center w-125 ml-42 rounded hover:bg-gray-700 "
              onClick={handleSubmit}
            >
              Submit
            </button>
          </div>
          <div className="mt-4">
            <h1 className="w-full text-center font-semibold text-4xl text-amber-700">
              Result
            </h1>
          </div>
          <div className="flex items-center">
            <span className="w-24 font-semibold text-blue-700">
              Percentage:
            </span>
            <p className="ml-4 font-medium">
              {result.percentage !== null ? `${result.percentage}%` : ""}
            </p>
          </div>
          <div className="flex items-center">
            <span className="w-24 font-semibold text-blue-700">Result:</span>
            <p className="ml-4 font-medium">{result.result || ""}</p>
          </div>
          <div className="flex items-center">
            <span className="w-24 font-semibold text-blue-700">Grade:</span>
            <p className="ml-4 font-medium">{result.grade || ""}</p>
          </div>
        </div>
      </div>
    </>
  );
};
export default App;
