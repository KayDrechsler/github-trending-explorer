import { useMemo, useState } from "react";
import { useStars } from "@hooks/useStars";
import { RepoList } from "@features/repos/RepoList";
import { MetaNavigation } from "@components/MetaNavigation";
import { Pagination } from "@components/Pagination";
import { PER_PAGE } from "@config/constants";
import styles from "./Starred.module.scss";

export const Starred = () => {
    const { list } = useStars();
    const [lang, setLang] = useState<string>("all");
    const [page, setPage] = useState<number>(1);
    const perPage = PER_PAGE;
    const listId = "starred-list";

    /*
     * ## Filter by language (client-side)
     */
    const filtered = useMemo(() => {
        if (lang === "all") return list;
        return list.filter((r) => r.language === lang);
    }, [list, lang]);

    /*
     * ## Pagination (client-side)
     */
    const total = filtered.length;
    const start = total === 0 ? 0 : (page - 1) * perPage + 1;
    const end = Math.min(page * perPage, total);
    const hasNext = page * perPage < total;
    const pageItems = useMemo(() => {
        const startIndex = (page - 1) * perPage;
        return filtered.slice(startIndex, startIndex + perPage);
    }, [filtered, page, perPage]);

    /*
     * ## Handlers
     */
    const handlePage = (p: number) => {
        setPage(Math.max(1, p));
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return (
        <section className={styles.starred} aria-labelledby="starred-heading">
            <h2 id="starred-heading" className="sr-only">
                Starred GitHub Repositories
            </h2>

            <MetaNavigation
                total={total}
                start={start}
                end={end}
                langValue={lang}
                langOnChange={setLang}
            />

            <RepoList
                items={pageItems}
                emptyText="No repositories found."
                listId={listId}
            />

            {total > 0 && (
                <Pagination
                    page={page}
                    onPage={handlePage}
                    hasNext={hasNext}
                    perPage={perPage}
                    total={total}
                    controlsId={listId}
                />
            )}
        </section>
    );
};
