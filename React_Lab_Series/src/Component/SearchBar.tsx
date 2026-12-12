
import PropTypes from "prop-types";

type SearchBarProps = {
    query: string;
    onSearch: (value: string) => void;
};

export default function SearchBar({ query, onSearch }: SearchBarProps) {
    return (
        <input
            type="text"
            className="search-input"
            placeholder="Search by name or major..."
            value={query}
            onChange={(e) => onSearch(e.target.value)}
        />
    );
}

SearchBar.propTypes = {
    query: PropTypes.string.isRequired,
    onSearch: PropTypes.func.isRequired
};
