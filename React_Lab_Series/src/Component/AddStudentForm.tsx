
import { useState } from "react";
import { useStudents } from "../context/StudentContext";
import PropTypes from "prop-types";

type AddStudentFormProps = {
    onSuccess: () => void;
};

export default function AddStudentForm({ onSuccess }: AddStudentFormProps) {

    const { students, addStudent } = useStudents();

    const [name, setName] = useState("");
    const [id, setId] = useState("");
    const [major, setMajor] = useState("");
    const [gpa, setGpa] = useState("");
    const [courses, setCourses] = useState("");

    const [errors, setErrors] = useState<Record<string, string>>({});

    function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        const newErrors: Record<string, string> = {};

        if (!name.trim()) {
            newErrors.name = "Name is required";
        }

        if (!/^\d+$/.test(id)) {
            newErrors.id = "ID must contain only numbers";
        } else if (students.some(s => s.id === id)) {
            newErrors.id = "This ID already exists";
        }

        if (!major.trim()) {
            newErrors.major = "Major is required";
        }

        const gpaValue = Number(gpa);

        if (gpa.trim() === "" || !Number.isFinite(gpaValue) ||
            gpaValue < 0 || gpaValue > 4) {
            newErrors.gpa = "GPA must be between 0 and 4";
        }

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

addStudent({
    name: name.trim(),
    id,
    major: major.trim(),
    gpa: gpaValue,
    avatar: "image.png",
    courses: courses.split(",")
        .map(course => course.trim())
        .filter(Boolean),
    favorite: false
});

        setName("");
        setId("");
        setMajor("");
        setGpa("");
        setCourses("");
        setErrors({});

        onSuccess();
    }

    return (
        <form className="student-form" onSubmit={handleSubmit}>

            <h2>Add New Student</h2>

            <label>Full Name</label>
            <input
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="Enter full name"
            />
            {errors.name && <p className="error">{errors.name}</p>}

            <label>Student ID</label>
            <input
                value={id}
                onChange={e => setId(e.target.value)}
                placeholder="Enter numeric ID"
            />
            {errors.id && <p className="error">{errors.id}</p>}

            <label>Major</label>
            <input
                value={major}
                onChange={e => setMajor(e.target.value)}
                placeholder="Enter major"
            />
            {errors.major && <p className="error">{errors.major}</p>}

            <label>GPA</label>
            <input
                type="number"
                min="0"
                max="4"
                step="0.01"
                value={gpa}
                onChange={e => setGpa(e.target.value)}
                placeholder="0 - 4"
            />
            {errors.gpa && <p className="error">{errors.gpa}</p>}

            <label>Courses (comma separated)</label>
            <input
                value={courses}
                onChange={e => setCourses(e.target.value)}
                placeholder="React, Java, Database"
            />

            <button type="submit">Add Student</button>

        </form>
    );
}

AddStudentForm.propTypes = {
    onSuccess: PropTypes.func.isRequired
};
