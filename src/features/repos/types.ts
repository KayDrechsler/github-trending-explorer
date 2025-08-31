export type Repo = {
    id: number;
    full_name: string;
    html_url: string;
    description: string | null;
    stargazers_count: number;
    language: string | null;
    owner: { login: string };
};

export type SearchResponse = {
    total_count: number;
    items: Repo[];
};
