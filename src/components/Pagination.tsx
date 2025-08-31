import styles from "./Pagination.module.scss";

type PaginationProps = {
    page: number;
    onPage: (p: number) => void;
    hasNext: boolean;
    perPage: number;
    total: number;
    controlsId?: string;
};

export const Pagination = ({
    page,
    onPage,
    hasNext,
    perPage,
    total,
    controlsId,
}: PaginationProps) => {
    const totalPages = Math.max(1, Math.ceil(total / perPage));

    const prevDisabled = page <= 1;
    const nextDisabled = !hasNext;

    const prevLabel = `Go to page ${Math.max(1, page - 1)} of ${totalPages}`;
    const nextLabel = `Go to page ${Math.min(totalPages, page + 1)} of ${totalPages}`;

    return (
        <nav aria-label="Pagination" className={styles.pagination}>
            <ul className={styles.list}>
                <li>
                    <button
                        type="button"
                        onClick={() => onPage(page - 1)}
                        disabled={prevDisabled}
                        aria-label={prevLabel}
                        aria-controls={controlsId}
                        className={styles.button}
                    >
                        Previous
                    </button>
                </li>
                <li>
                    <em>
                        Page {page} of {totalPages}
                    </em>
                </li>
                <li>
                    <button
                        type="button"
                        onClick={() => onPage(page + 1)}
                        disabled={nextDisabled}
                        aria-label={nextLabel}
                        aria-controls={controlsId}
                        className={styles.button}
                    >
                        Next
                    </button>
                </li>
            </ul>
        </nav>
    );
};
