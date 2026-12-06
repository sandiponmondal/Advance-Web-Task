 interface StudentProps {
    name: string;
    id: string;
    avatar: string;
    gpa: number;
    major: string;
}

 export default function StudentCard({name,id,avatar,gpa,major}:StudentProps){

    return(
        <>
        <div className="studentcard">
<div className="student-info">

    <img src={avatar} alt="avater" height={40} width={40}/>
</div>
         <div>
            <h2>Name:{name}</h2>
            <p>Id:{id}</p>
            <p>Gpa:{gpa}</p>
            <p>{major}</p>
         </div>



        </div>
        
        
        
        
        </>
    )
 }