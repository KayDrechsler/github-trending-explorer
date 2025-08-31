import { PER_PAGE } from "@config/constants";
import type { SearchResponse } from "./types";

export type TrendingParams = {
    language?: string | null;
    page?: number;
    perPage?: number;
};

const lastWeekISODate = () => {
    const d = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
    return d.toISOString().slice(0, 10); // YYYY-MM-DD
};

export const fetchTrendingRepos = async ({
    language = null,
    page = 1,
    perPage = PER_PAGE,
}: TrendingParams): Promise<SearchResponse> => {
    const created = `created:>=${lastWeekISODate()}`;
    const langPart =
        language && language !== "all" ? ` language:${language}` : "";
    const q = `${created}${langPart}`.trim();

    const url = new URL("https://api.github.com/search/repositories");
    url.searchParams.set("q", q);
    url.searchParams.set("sort", "stars");
    url.searchParams.set("order", "desc");
    url.searchParams.set("per_page", String(perPage));
    url.searchParams.set("page", String(page));

    const res = await fetch(url.toString(), {
        headers: { Accept: "application/vnd.github+json" },
    });

    if (!res.ok) {
        let message = `Request failed with ${res.status}`;

        try {
            const body = await res.json();
            if (body?.message) message += `: ${body.message}`;
        } catch {
            // ignore JSON parse errors, keep the plain status message
        }

        throw new Error(message);
    }

    return res.json() as Promise<SearchResponse>;
};
