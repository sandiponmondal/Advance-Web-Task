
import StatBadge from "./StatBadge";
import PropTypes from "prop-types";

type DashboardHeaderProps = {
    totalStudents: number;
    totalFavorites: number;
    darkMode?: boolean;
    onThemeToggle?: () => void;
};

export default function DashboardHeader({
    totalStudents,
    totalFavorites,
    darkMode = false,
    onThemeToggle
}: DashboardHeaderProps) {

    return (
        <header className="dashboard-header">

            <div>
                <h1>Student Dashboard</h1>
                <p>Manage your students and academic information</p>
            </div>

            <nav>
                <a href="#home">Home</a>
                <a href="#students">Students</a>
                <a href="#statistics">Statistics</a>

                <button onClick={onThemeToggle}>
                    {darkMode ? "Light Mode" : "Dark Mode"}
                </button>
            </nav>

            <div className="header-stats">
                <StatBadge
                    label="Total Students"
                    value={totalStudents}
                />

                <StatBadge
                    label="Favorites"
                    value={totalFavorites}
                />
            </div>

        </header>
    );
}

DashboardHeader.propTypes = {
    totalStudents: PropTypes.number.isRequired,
    totalFavorites: PropTypes.number.isRequired,
    darkMode: PropTypes.bool,
    onThemeToggle: PropTypes.func
};
