
import PropTypes from "prop-types";

type StatBadgeProps = {
    label: string;
    value: string | number;
};

export default function StatBadge({ label, value }: StatBadgeProps) {
    return (
        <div className="stat-badge">
            <p>{label}</p>
            <h2>{value}</h2>
        </div>
    );
}

StatBadge.propTypes = {
    label: PropTypes.string.isRequired,
    value: PropTypes.oneOfType([
        PropTypes.string,
        PropTypes.number
    ]).isRequired
};
