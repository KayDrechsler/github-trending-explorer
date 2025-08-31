/*
 * # `useStars` hook (sync across tabs + same-tab updates)
 */

import { useCallback, useMemo, useSyncExternalStore } from "react";
import type { Repo } from "@features/repos/types";

type StarMap = Record<string, Repo>;

const KEY = "starredRepos/v1";

const getSnapshot = (): string => {
    return localStorage.getItem(KEY) ?? "{}";
};

const subscribe = (cb: () => void) => {
    const onStorage = (e: StorageEvent) => {
        /** - Only react to our key; also handle browsers that fire null on same-origin writes */
        if (!e.key || e.key === KEY) cb();
    };

    /** - Same tab event */
    const onLocal = () => cb();

    window.addEventListener("storage", onStorage);
    window.addEventListener("stars-changed", onLocal);

    return () => {
        window.removeEventListener("storage", onStorage);
        window.removeEventListener("stars-changed", onLocal);
    };
};

const write = (map: StarMap) => {
    localStorage.setItem(KEY, JSON.stringify(map));
    /** - Storage event doesn’t fire in the same tab → trigger a manual event. */
    window.dispatchEvent(new Event("stars-changed"));
};

export const useStars = () => {
    const json = useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
    const snapshot: StarMap = useMemo(
        () => JSON.parse(json) as StarMap,
        [json],
    );

    const isStarred = useCallback(
        (id: number) => Boolean(snapshot[id]),
        [snapshot],
    );

    const toggle = useCallback(
        (repo: Repo) => {
            const copy: StarMap = { ...snapshot };
            const key = String(repo.id);
            if (copy[key]) delete copy[key];
            else {
                copy[key] = {
                    id: repo.id,
                    full_name: repo.full_name,
                    html_url: repo.html_url,
                    description: repo.description,
                    stargazers_count: repo.stargazers_count,
                    language: repo.language,
                    owner: { login: repo.owner.login },
                };
            }
            write(copy);
        },
        [snapshot],
    );

    const list: Repo[] = useMemo(() => Object.values(snapshot), [snapshot]);

    return { isStarred, toggle, list };
};
