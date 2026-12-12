
import PropTypes from "prop-types";

type SortControlsProps = {
    onSort: (value: string) => void;
};

export default function SortControls({ onSort }: SortControlsProps) {
    return (
        <div className="sort-controls">

            <button onClick={() => onSort("default")}>
                Default
            </button>

            <button onClick={() => onSort("name")}>
                Name A-Z
            </button>

            <button onClick={() => onSort("gpa")}>
                GPA High-Low
            </button>

        </div>
    );
}

SortControls.propTypes = {
    onSort: PropTypes.func.isRequired
};
