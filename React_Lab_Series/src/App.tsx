import { useState } from 'react'
import './App.css'
import StudentCard from './Component/StudentCard.tsx'
import image from '../public/image.png'
function App() {

    const student1 = {
        name: "Sandipon Mondal",
        id: "23-53666-3",
        avatar: "image.png",
        gpa: 3.85,
        major: "Computer Science"
    };

        const student2 = {
        name: "Rahim Ahmed",
        id: "23-12345-3",
        avatar: "image.png",
        gpa: 3.72,
        major: "Software Engineering"
    };
    const student3={
      name:"Karim",
      id: "23-53678-3",
        avatar: "image.png",
        gpa: 3.22,
        major: "Software Engineering"
    };

        const student4={
      name:"Joshim",
      id: "23-53698-3",
        avatar: "image.png",
        gpa: 3.77,
        major: "Software Engineering"
    };
    

  return (
    <>
<StudentCard 
                name={student1.name}
                id={student1.id}
                avatar={student1.avatar}
                gpa={student1.gpa}
                major={student1.major}/>
<StudentCard 
                name={student2.name}
                id={student2.id}
                avatar={student2.avatar}
                gpa={student2.gpa}
                major={student2.major}/>
<StudentCard 
                name={student3.name}
                id={student3.id}
                avatar={student3.avatar}
                gpa={student3.gpa}
                major={student3.major}/>
<StudentCard 
                name={student4.name}
                id={student4.id}
                avatar={student4.avatar}
                gpa={student4.gpa}
                major={student4.major}/>
    </>
  )
}

export default App
