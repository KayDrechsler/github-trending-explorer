import { RepoCard } from "@components/RepoCard";
import type { Repo } from "./types";
import styles from "./RepoList.module.scss";

type RepoListProps = {
    items: Repo[];
    emptyText?: string;
    listId?: string;
};

export const RepoList = ({
    items,
    emptyText = "No repositories found.",
    listId,
}: RepoListProps) => {
    return (
        <ul id={listId} className={styles.list}>
            {items.length > 0 ? (
                items.map((repo) => (
                    <li key={repo.id}>
                        <RepoCard repo={repo} />
                    </li>
                ))
            ) : (
                <li className={styles.empty}>{emptyText}</li>
            )}
        </ul>
    );
};
