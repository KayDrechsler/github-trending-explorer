import {
    describe,
    it,
    expect,
    vi,
    beforeEach,
    afterEach,
    type Mock,
} from "vitest";
import { screen, within, cleanup } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderHome, ok } from "./test-utils";
import { PER_PAGE } from "../src/config/constants";

// Build a page payload
function pageData(ids: number[], total: number) {
    return {
        total_count: total,
        items: ids.map((id) => ({
            id,
            full_name: `owner/repo-${id}`,
            html_url: `https://github.com/owner/repo-${id}`,
            description: `desc ${id}`,
            stargazers_count: 100 + id,
            language: "TypeScript",
            owner: { login: "owner" },
        })),
    };
}

// Range of ids for a given page (1-based), PER_PAGE items
function idsForPage(page: number, perPage = PER_PAGE) {
    const start = (page - 1) * perPage + 1;
    return Array.from({ length: perPage }, (_, i) => start + i);
}

// “Showing X–Y of Z” matcher (en dash)
function summaryRegex(start: number, end: number, total: number) {
    return new RegExp(`Showing ${start}–${end} of ${total}`);
}

beforeEach(() => {
    vi.useRealTimers();
    vi.setSystemTime(new Date("2025-08-30T10:00:00Z"));
    (global.fetch as unknown as Mock) = vi.fn();
});

afterEach(() => {
    vi.resetAllMocks();
    cleanup(); // IMPORTANT: wipe the DOM between tests so navs don’t stack
});

describe("Home integration", () => {
    it("renders results and the summary label", async () => {
        const total = 64;
        (fetch as unknown as Mock).mockResolvedValueOnce(
            ok(pageData(idsForPage(1), total)),
        );

        renderHome("/?lang=all&page=1");

        expect(await screen.findByText("owner/repo-1")).toBeInTheDocument();

        const start = 1;
        const end = Math.min(PER_PAGE, total);
        expect(
            screen.getByText(summaryRegex(start, end, total)),
        ).toBeInTheDocument();
    });

    it("paginates forward and updates the summary", async () => {
        const user = userEvent.setup();
        const total = 64;

        (fetch as unknown as Mock)
            .mockResolvedValueOnce(ok(pageData(idsForPage(1), total))) // page 1
            .mockResolvedValueOnce(ok(pageData(idsForPage(2), total))); // page 2

        renderHome("/?lang=all&page=1");

        // Use aria-label (“Go to page 2 of …”)
        const next = await screen.findByRole("button", {
            name: /go to page 2/i,
        });
        await user.click(next);

        expect(
            await screen.findByText(`owner/repo-${PER_PAGE + 1}`),
        ).toBeInTheDocument();

        const start = (2 - 1) * PER_PAGE + 1;
        const end = Math.min(2 * PER_PAGE, total);
        expect(
            screen.getByText(summaryRegex(start, end, total)),
        ).toBeInTheDocument();
    });

    it("language filter refetches and resets page to 1", async () => {
        const user = userEvent.setup();

        (fetch as unknown as Mock)
            .mockResolvedValueOnce(ok(pageData(idsForPage(1), 10))) // initial
            .mockResolvedValueOnce(
                ok(
                    pageData(
                        [
                            101,
                            ...Array.from(
                                { length: PER_PAGE - 1 },
                                (_, i) => 102 + i,
                            ),
                        ],
                        10,
                    ),
                ),
            ); // after filter

        renderHome("/?lang=all&page=3");

        // The combobox is rendered immediately—getBy… is fine, but findBy… also works
        const langSelect = await screen.findByLabelText(/filter by language/i);
        await user.selectOptions(langSelect, "TypeScript");

        expect(await screen.findByText("owner/repo-101")).toBeInTheDocument();

        const start = 1;
        const end = Math.min(PER_PAGE, 10);
        expect(
            screen.getByText(summaryRegex(start, end, 10)),
        ).toBeInTheDocument();
    });

    it("pagination 'Next' controls the results list via aria-controls", async () => {
        (fetch as unknown as Mock).mockResolvedValueOnce(
            ok(pageData(idsForPage(1), 40)),
        );
        renderHome("/?lang=all&page=1");

        // Only one Pagination exists now because we cleanup() between tests
        const paginationNav = await screen.findByRole("navigation", {
            name: /pagination/i,
        });
        const next = within(paginationNav).getByRole("button", {
            name: /go to page 2/i,
        });

        expect(next).toHaveAttribute("aria-controls", "results-list");
    });
});
