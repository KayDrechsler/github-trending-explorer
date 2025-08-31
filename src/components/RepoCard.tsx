import type { Repo } from "@features/repos/types";
import { StarButton } from "@components/StarButton";
import { useStars } from "@hooks/useStars";
import styles from "./RepoCard.module.scss";

export const RepoCard = ({ repo }: { repo: Repo }) => {
    const { isStarred, toggle } = useStars();
    const pressed = isStarred(repo.id);

    return (
        <article
            className={styles.card}
            aria-labelledby={`headline-${repo.id}`}
        >
            <h2 id={`headline-${repo.id}`} className={styles.headline}>
                <a
                    href={repo.html_url}
                    target="_blank"
                    rel="noreferrer"
                    className={styles.ellipsis}
                    title={repo.full_name}
                >
                    {repo.full_name}
                </a>
            </h2>
            {repo.description && <p>{repo.description}</p>}
            <dl className={styles.infometa}>
                <dt className="sr-only">Further Information:</dt>
                <dd className={styles.stargazer}>
                    <span className={styles.star}>★</span>{" "}
                    {repo.stargazers_count.toLocaleString()}
                </dd>
                {repo.language && (
                    <dd className={styles["infometa-language"]}>
                        <>
                            <span className={styles["infometa-label"]}>
                                Language:
                            </span>{" "}
                            <strong
                                className={styles.ellipsis}
                                title={repo.language}
                            >
                                {repo.language}
                            </strong>
                        </>
                    </dd>
                )}
                {repo.owner.login && (
                    <dd className={styles["infometa-owner"]}>
                        <span className={styles["infometa-label"]}>Owner:</span>{" "}
                        <strong
                            className={styles.ellipsis}
                            title={repo.owner.login}
                        >
                            {repo.owner.login}
                        </strong>
                    </dd>
                )}
            </dl>
            <aside>
                <StarButton pressed={pressed} onToggle={() => toggle(repo)} />
            </aside>
        </article>
    );
};
