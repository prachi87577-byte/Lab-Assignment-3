import React from "react";
import Heading from "./Components/Heading";
import Addstudent from "./Components/Addstudent";
import StudentsSummary from "./Components/StudentsSummary";
import AllDetails from "./Components/AllDetails"
import { useState } from "react";
function App() {
  const initialStudents = [
    { id:1, name: "John Doe", score: 85 },
    { id:2, name: "Jane Smith", score: 92 },
    { id:3, name: "Alice Johnson", score: 78 },
    { id:4, name: "Bob Brown", score: 90 },
  ];
  const [students, setStudents] = useState(initialStudents);  
  const updatescore=(index,newscore )=>{
    const updated=students.map(s=>s.id === index+1 ?{ ...s,score:Number(newscore)}:s)
    setStudents(updated)
  }

  return (
    <div className="w-full flex flex-col items-center gap-10 p-20-h-screen bg-gradient-to-br from-[#D8ABD8] via-[#A40AA4] to-[#3F073F] ">
      <Heading />
      <Addstudent students={students} setStudents={setStudents} />
      <StudentsSummary students={students} />
      <AllDetails students={students} updatescore={updatescore}/>
    </div>
  );
}

export default App;