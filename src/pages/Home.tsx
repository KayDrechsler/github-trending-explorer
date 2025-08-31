import { useSearchParams } from "react-router-dom";

import { Pagination } from "@components/Pagination";

import { MetaNavigation } from "@components/MetaNavigation";
import { RepoList } from "@features/repos/RepoList";
import { useTrendingRepos } from "@features/repos/hooks";
import styles from "./Home.module.scss";
import { PER_PAGE } from "@config/constants";

export const Home = () => {
    const [params, setParams] = useSearchParams();
    const lang = params.get("lang") ?? "all";
    const page = Number(params.get("page") ?? "1");

    const perPage = PER_PAGE;

    const setLang = (l: string) => {
        params.set("lang", l);
        params.set("page", "1");
        setParams(params, { replace: true });
    };

    const setPage = (p: number) => {
        params.set("page", String(p));
        setParams(params, { replace: true });
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const { data, isLoading, error } = useTrendingRepos({
        language: lang,
        page,
        perPage,
    });

    const total = data?.total_count ?? 0;
    const hasNext = page * perPage < total;
    const resultsListId = "results-list";

    if (isLoading) return <strong role="status">Loading...</strong>;
    if (error) return <strong role="alert">Error: {error.message}</strong>;

    const items = data?.items ?? [];

    const start = (page - 1) * perPage + 1;
    const end = Math.min(page * perPage, total);

    return (
        <section className={styles.home} aria-labelledby="trending-heading">
            <h2 id="trending-heading" className="sr-only">
                Trending GitHub Repositories of the Last Week
            </h2>

            <MetaNavigation
                total={total}
                start={start}
                end={end}
                langValue={lang}
                langOnChange={setLang}
            />

            <RepoList items={items} listId={resultsListId} />

            <Pagination
                page={page}
                onPage={setPage}
                hasNext={hasNext}
                perPage={perPage}
                total={total}
                controlsId={resultsListId}
            />
        </section>
    );
};
