import styles from "./PageSummary.module.scss";

type PageSummaryProps = {
    total: number;
    start: number;
    end: number;
};

export const PageSummary = ({ total, start, end }: PageSummaryProps) => {
    return (
        <p
            className={styles.summary}
            role="status"
            aria-live="polite"
            aria-atomic="true"
        >
            {total === 0
                ? "No repositories found."
                : `Showing ${start}–${end} of ${total.toLocaleString()} repositories`}
        </p>
    );
};
