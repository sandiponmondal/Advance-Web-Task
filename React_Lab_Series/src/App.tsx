
import { useEffect, useMemo, useState } from "react";

import DashboardHeader from "./Component/DashboardHeader.tsx";
import StudentCard from "./Component/StudentCard.tsx";
import SearchBar from "./Component/SearchBar.tsx";
import SortControls from "./Component/SortControls.tsx";
import StatBadge from "./Component/StatBadge.tsx";
import AddStudentForm from "./Component/AddStudentForm.tsx";
import Notification from "./Component/Notification.tsx";

import { useStudents } from "./context/StudentContext";
import { useTheme } from "./context/ThemeContext";

export default function App() {

    const {
        students,
        loading,
        query,
        setQuery,
        sortType,
        setSortType,
        toggleFavorite,
        removeStudent
    } = useStudents();

    const { darkMode, toggleTheme } = useTheme();

    const [message, setMessage] = useState("");

    const filteredStudents = useMemo(() => {

        let result = students.filter(student =>
            student.name.toLowerCase().includes(query.toLowerCase()) ||
            student.major.toLowerCase().includes(query.toLowerCase())
        );

        if (sortType === "name") {
            result = [...result].sort((a, b) =>
                a.name.localeCompare(b.name)
            );
        }

        else if (sortType === "gpa") {
            result = [...result].sort((a, b) =>
                b.gpa - a.gpa
            );
        }

        return result;

    }, [students, query, sortType]);

    useEffect(() => {
        document.title = `Dashboard — ${filteredStudents.length} Students`;
    }, [filteredStudents.length]);

    const favoriteCount = students.filter(
        student => student.favorite
    ).length;

    return (
        <div id="home">

            <DashboardHeader
                totalStudents={students.length}
                totalFavorites={favoriteCount}
                darkMode={darkMode}
                onThemeToggle={toggleTheme}
            />

            <main className="dashboard-container">

                <section className="statistics" id="statistics">

                    <StatBadge
                        label="Total Students"
                        value={students.length}
                    />

                    <StatBadge
                        label="Average GPA"
                        value={
                            students.length > 0
                                ? (
                                    students.reduce(
                                        (total, s) => total + s.gpa,
                                        0
                                    ) / students.length
                                ).toFixed(2)
                                : "0.00"
                        }
                    />

                    <StatBadge
                        label="Total Favorites"
                        value={favoriteCount}
                    />

                </section>

                <section className="student-section" id="students">

                    <h2>Student Management</h2>

                    <div className="toolbar">

                        <SearchBar
                            query={query}
                            onSearch={setQuery}
                        />

                        <SortControls
                            onSort={setSortType}
                        />

                    </div>

                    {loading ? (

                        <div className="loading">
                            <div className="spinner"></div>
                            <p>Loading students...</p>
                        </div>

                    ) : (

                        <div className="student-grid">

                            {filteredStudents.length > 0 ? (

                                filteredStudents.map(student => (
                                    <StudentCard
                                        key={student.id}
                                        student={student}
                                        onFavorite={toggleFavorite}
                                        onRemove={removeStudent}
                                    />
                                ))

                            ) : (

                                <p>No students found.</p>

                            )}

                        </div>

                    )}

                </section>

                <section className="add-student-section">

                    <AddStudentForm
                        onSuccess={() => setMessage("Student added successfully!")}
                    />

                    <Notification
                        message={message}
                        onClose={() => setMessage("")}
                    />

                </section>

            </main>

        </div>
    );
}
