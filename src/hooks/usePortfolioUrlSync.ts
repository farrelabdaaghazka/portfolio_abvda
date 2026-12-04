import { useCallback, useEffect, useState } from "react";
import { isValidViewPreset } from "../data/portfolioData";
import type { ViewPresetId } from "../types/portfolio";

interface UrlSyncState {
    activeView: ViewPresetId;
    selectedProjectSlug: string | null;
}

function readStateFromLocation(): UrlSyncState {
    if (typeof window === "undefined") {
        return { activeView: "default", selectedProjectSlug: null };
    }
    const params = new URLSearchParams(window.location.search);
    const rawView = params.get("view");
    const activeView: ViewPresetId = isValidViewPreset(rawView)
        ? rawView
        : "default";
    const rawProject = params.get("project");
    const selectedProjectSlug =
        rawProject && rawProject.trim().length > 0 ? rawProject.trim() : null;

    return { activeView, selectedProjectSlug };
}

function writeStateToLocation(
    nextView: ViewPresetId,
    nextProjectSlug: string | null,
    replace = false,
) {
    if (typeof window === "undefined") return;
    const url = new URL(window.location.href);

    if (nextView === "default" && !nextProjectSlug && !url.searchParams.has("view")) {
        url.searchParams.delete("view");
        url.searchParams.delete("project");
    } else {
        url.searchParams.set("view", nextView);
        if (nextProjectSlug) {
            url.searchParams.set("project", nextProjectSlug);
        } else {
            url.searchParams.delete("project");
        }
    }

    const nextRelative = `${url.pathname}${url.search}${url.hash}`;
    const currentRelative = `${window.location.pathname}${window.location.search}${window.location.hash}`;
    if (nextRelative === currentRelative) return;

    if (replace) {
        window.history.replaceState(null, "", nextRelative);
    } else {
        window.history.pushState(null, "", nextRelative);
    }
}

export function usePortfolioUrlSync() {
    const [state, setState] = useState<UrlSyncState>(() =>
        readStateFromLocation(),
    );

    useEffect(() => {
        const handlePopState = () => {
            setState(readStateFromLocation());
        };
        window.addEventListener("popstate", handlePopState);
        return () => window.removeEventListener("popstate", handlePopState);
    }, []);

    const setActiveView = useCallback((nextView: ViewPresetId) => {
        setState((prev) => {
            writeStateToLocation(nextView, prev.selectedProjectSlug, false);
            return { ...prev, activeView: nextView };
        });
    }, []);

    const setSelectedProjectSlug = useCallback((nextSlug: string | null) => {
        setState((prev) => {
            writeStateToLocation(prev.activeView, nextSlug, false);
            return { ...prev, selectedProjectSlug: nextSlug };
        });
    }, []);

    return {
        activeView: state.activeView,
        selectedProjectSlug: state.selectedProjectSlug,
        setActiveView,
        setSelectedProjectSlug,
    };
}