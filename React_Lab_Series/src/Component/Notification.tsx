
import { useEffect } from "react";
import PropTypes from "prop-types";

type NotificationProps = {
    message: string;
    onClose: () => void;
};

export default function Notification({ message, onClose }: NotificationProps) {

    useEffect(() => {
        if (!message) return;

        const timer = setTimeout(() => {
            onClose();
        }, 3000);

        return () => clearTimeout(timer);

    }, [message, onClose]);

    if (!message) return null;

    return (
        <div className="notification">
            {message}
        </div>
    );
}

Notification.propTypes = {
    message: PropTypes.string.isRequired,
    onClose: PropTypes.func.isRequired
};
