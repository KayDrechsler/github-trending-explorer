import { describe, it, expect, vi, beforeEach } from "vitest";
import { fetchTrendingRepos } from "../src/features/repos/api";
import { ok } from "./test-utils";

describe("fetchTrendingRepos", () => {
    beforeEach(() => {
        vi.useRealTimers();

        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        global.fetch = vi.fn() as any;
    });

    it("builds correct URL with date window, language and pagination", async () => {
        vi.setSystemTime(new Date("2025-08-30T10:00:00Z"));

        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        (fetch as any).mockResolvedValueOnce(
            ok({ total_count: 123, items: [] }),
        );

        await fetchTrendingRepos({
            language: "TypeScript",
            page: 2,
            perPage: 30,
        });

        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const called = (fetch as any).mock.calls[0][0] as string;
        const url = new URL(called);

        expect(url.hostname).toBe("api.github.com");
        expect(url.pathname).toBe("/search/repositories");
        expect(url.searchParams.get("sort")).toBe("stars");
        expect(url.searchParams.get("order")).toBe("desc");
        expect(url.searchParams.get("page")).toBe("2");
        expect(url.searchParams.get("per_page")).toBe("30");

        const q = url.searchParams.get("q")!;
        expect(q).toMatch(/created:>=2025-08-23/); // 7 days before 2025-08-30
        expect(q).toMatch(/language:TypeScript/); // not URL-encoded
    });

    it("throws a helpful error message on non-ok responses", async () => {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        (fetch as any).mockResolvedValueOnce({
            ok: false,
            status: 403,
            json: async () => ({ message: "API rate limit exceeded" }),
        });

        await expect(fetchTrendingRepos({})).rejects.toThrow(
            /403.*rate limit/i,
        );
    });
});
