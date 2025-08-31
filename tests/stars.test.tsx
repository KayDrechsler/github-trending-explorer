import {
    describe,
    it,
    expect,
    beforeEach,
    afterEach,
    vi,
    type MockInstance,
} from "vitest";
import { screen, within, cleanup } from "@testing-library/react";
import { withProviders } from "./test-utils";
import { Starred } from "../src/pages/Starred";

const mockedStars = JSON.stringify([
    {
        id: 1,
        full_name: "owner/name",
        html_url: "https://github.com/owner/name",
        description: "desc",
        stargazers_count: 123,
        language: "TypeScript",
        owner: { login: "owner" },
    },
]);

let getItemSpy: MockInstance;

beforeEach(() => {
    getItemSpy = vi
        .spyOn(Storage.prototype, "getItem")
        .mockImplementation((...args) => {
            const key = String(args[0]);
            return key.toLowerCase().includes("star") ? mockedStars : null;
        });

    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {});
    vi.spyOn(Storage.prototype, "removeItem").mockImplementation(() => {});
});

afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
});

describe("starring", () => {
    it("Starred page renders items from localStorage", async () => {
        withProviders(<Starred />);

        // Scope queries to the Starred section
        const heading = await screen.findByRole("heading", {
            name: /starred github repositories/i,
        });
        const starredSection = heading.closest("section")!;
        const scoped = within(starredSection);

        const link = await scoped.findByRole("link", { name: "owner/name" });
        expect(link).toBeInTheDocument();

        expect(scoped.getByText(/Showing 1–1 of 1/)).toBeInTheDocument();

        // Sanity: ensure the app actually queried storage
        expect(getItemSpy).toHaveBeenCalled();
    });
});
