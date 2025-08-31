type StarButtonProps = { pressed: boolean; onToggle: () => void };

export const StarButton = ({ pressed, onToggle }: StarButtonProps) => {
    return (
        <button
            type="button"
            className="star"
            aria-pressed={pressed}
            onClick={onToggle}
            title={pressed ? "Unstar" : "Star"}
        >
            {pressed ? "★ Starred" : "☆ Star"}
        </button>
    );
};
