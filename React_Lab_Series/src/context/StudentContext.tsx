
import {
    createContext,
    useContext,
    useEffect,
    useState,
    type ReactNode
} from "react";

import type { Student } from "../types/student";
import { initialStudents } from "../data/students";

type StudentContextType = {
    students: Student[];
    setStudents: React.Dispatch<React.SetStateAction<Student[]>>;
    loading: boolean;
    query: string;
    setQuery: (value: string) => void;
    sortType: string;
    setSortType: (value: string) => void;
    addStudent: (student: Student) => void;
    removeStudent: (id: string) => void;
    toggleFavorite: (id: string) => void;
};

const StudentContext = createContext<StudentContextType | undefined>(
    undefined
);

export function StudentProvider({ children }: { children: ReactNode }) {

    const [students, setStudents] = useState<Student[]>([]);
    const [loading, setLoading] = useState(true);
    const [initialized, setInitialized] = useState(false);

    const [query, setQuery] = useState("");
    const [sortType, setSortType] = useState("default");

    // Load data or restore saved data
    useEffect(() => {

        const saved = localStorage.getItem("students");

        if (saved) {
            try {
                const parsed = JSON.parse(saved);

                if (!Array.isArray(parsed)) {
                    throw new Error("Invalid student data");
                }

                setStudents(parsed);
                setLoading(false);
                setInitialized(true);
                return;

            } catch {
                localStorage.removeItem("students");
            }
        }

        const timer = setTimeout(() => {
            setStudents(initialStudents);
            setLoading(false);
            setInitialized(true);
        }, 1500);

        return () => clearTimeout(timer);

    }, []);

    // Save data after initialization
    useEffect(() => {

        if (initialized) {
            localStorage.setItem(
                "students",
                JSON.stringify(students)
            );
        }

    }, [students, initialized]);

    function addStudent(student: Student) {
        setStudents(prev => [...prev, student]);
    }

    function removeStudent(id: string) {
        setStudents(prev => prev.filter(s => s.id !== id));
    }

    function toggleFavorite(id: string) {
        setStudents(prev =>
            prev.map(s =>
                s.id === id
                    ? { ...s, favorite: !s.favorite }
                    : s
            )
        );
    }

    return (
        <StudentContext.Provider
            value={{
                students,
                setStudents,
                loading,
                query,
                setQuery,
                sortType,
                setSortType,
                addStudent,
                removeStudent,
                toggleFavorite
            }}
        >
            {children}
        </StudentContext.Provider>
    );
}

export function useStudents() {
    const context = useContext(StudentContext);

    if (!context) {
        throw new Error("useStudents must be used inside StudentProvider");
    }

    return context;
}