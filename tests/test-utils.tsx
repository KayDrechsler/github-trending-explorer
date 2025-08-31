import { render } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import React from "react";
import { Home } from "../src/pages/Home";
import { Starred } from "../src/pages/Starred";

export function createQueryClient() {
    return new QueryClient({
        defaultOptions: { queries: { retry: false, staleTime: 0, gcTime: 0 } },
    });
}

export function withProviders(
    ui: React.ReactElement,
    initialEntries: string[] = ["/"],
) {
    const qc = createQueryClient();
    return render(
        <QueryClientProvider client={qc}>
            <MemoryRouter initialEntries={initialEntries}>{ui}</MemoryRouter>
        </QueryClientProvider>,
    );
}

export function renderHome(initialUrl = "/?lang=all&page=1") {
    const qc = createQueryClient();
    return render(
        <QueryClientProvider client={qc}>
            <MemoryRouter initialEntries={[initialUrl]}>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/starred" element={<Starred />} />
                </Routes>
            </MemoryRouter>
        </QueryClientProvider>,
    );
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function ok(data: any): Response {
    return {
        ok: true,
        json: async () => data,
    } as unknown as Response;
}
