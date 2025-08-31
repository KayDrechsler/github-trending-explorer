import { useQuery } from "@tanstack/react-query";
import { fetchTrendingRepos, type TrendingParams } from "./api";
import { PER_PAGE } from "@config/constants";
import type { SearchResponse } from "./types";

export const useTrendingRepos = (params: TrendingParams) => {
    return useQuery<SearchResponse, Error>({
        queryKey: [
            "trending",
            params.language ?? "all",
            params.page ?? 1,
            params.perPage ?? PER_PAGE,
        ],
        queryFn: () => fetchTrendingRepos(params),
        placeholderData: (prev) => prev,
    });
};
