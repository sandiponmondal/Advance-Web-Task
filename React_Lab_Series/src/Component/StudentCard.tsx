
import type { Student } from "../types/student";
import CourseTag from "./CourseTag";
import PropTypes from "prop-types";

type StudentCardProps = {
    student: Student;
    onFavorite?: (id: string) => void;
    onRemove?: (id: string) => void;
};

export default function StudentCard({
    student,
    onFavorite,
    onRemove
}: StudentCardProps) {

    return (
        <div className="student-card">

            <img src={student.avatar} alt={student.name} />

            <h3>{student.name}</h3>

            <p>ID: {student.id}</p>
            <p>Major: {student.major}</p>
            <p>GPA: {student.gpa}</p>

            <div className="course-list">
                {student.courses.map((course, index) => (
                    <CourseTag
                        key={course}
                        courseName={course}
                        color={["#dbeafe", "#dcfce7", "#fef3c7"][index % 3]}
                    />
                ))}
            </div>

            <button
                className={student.favorite ? "favorite active" : "favorite"}
                onClick={() => onFavorite?.(student.id)}
            >
                {student.favorite ? "★ Favorite" : "☆ Add Favorite"}
            </button>

            <button
                className="remove-btn"
                onClick={() => onRemove?.(student.id)}
            >
                Remove Student
            </button>

        </div>
    );
}

StudentCard.propTypes = {
    student: PropTypes.shape({
        name: PropTypes.string.isRequired,
        id: PropTypes.string.isRequired,
        avatar: PropTypes.string.isRequired,
        gpa: PropTypes.number.isRequired,
        major: PropTypes.string.isRequired,
        courses: PropTypes.arrayOf(PropTypes.string).isRequired,
        favorite: PropTypes.bool
    }).isRequired,
    onFavorite: PropTypes.func,
    onRemove: PropTypes.func
};
