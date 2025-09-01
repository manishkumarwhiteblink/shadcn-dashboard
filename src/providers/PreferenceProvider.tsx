"use client";

import * as React from "react";

type ThemePreset =
    | "default"
    | "underground"
    | "rose-garden"
    | "lake-view"
    | "sunset-glow"
    | "forest-whisper"
    | "ocean-breeze"
    | "lavender-dream";

type Scale = "default" | "xs" | "lg";
type Radius = "default" | "sm" | "md" | "lg" | "xl";
type ColorMode = "light" | "dark";
type SidebarMode = "default" | "icon";

export type Preferences = {
    themePreset: ThemePreset;
    scale: Scale;
    radius: Radius;
    colorMode: ColorMode;
    sidebarMode: SidebarMode;
};

type Ctx = {
    prefs: Preferences;
    set: <K extends keyof Preferences>(key: K, value: Preferences[K]) => void;
    reset: () => void;
};

const DEFAULT_PREFS: Preferences = {
    themePreset: "default",
    scale: "default",
    radius: "default",
    colorMode: "light",
    sidebarMode: "default",
};

const LS_KEY = "app-preferences-v1";

function applyToDOM(p: Preferences) {
    // We set attributes on <html> so your [data-theme-*] selectors work.
    const root = document.documentElement;

    // Theme preset
    if (p.themePreset === "default") {
        root.removeAttribute("data-theme-preset");
    } else {
        root.setAttribute("data-theme-preset", p.themePreset);
    }

    // Scale (your CSS uses sm / lg; map xs -> sm)
    if (p.scale === "default") {
        root.removeAttribute("data-theme-scale");
    } else {
        root.setAttribute("data-theme-scale", p.scale === "xs" ? "sm" : "lg");
    }

    // Radius
    if (p.radius === "default") {
        root.removeAttribute("data-theme-radius");
    } else {
        // your CSS expects none|sm|md|lg|xl; map "default" to removing, and keep others
        root.setAttribute("data-theme-radius", p.radius === "default" ? "none" : p.radius);
    }

    // Color mode toggles the .dark class (since your CSS uses :is(.dark *))
    if (p.colorMode === "dark") root.classList.add("dark");
    else root.classList.remove("dark");

    // Sidebar mode (attribute hook for your layout CSS)
    if (p.sidebarMode === "default") {
        root.removeAttribute("data-sidebar-mode");
    } else {
        root.setAttribute("data-sidebar-mode", p.sidebarMode);
    }
}

const PreferencesContext = React.createContext<Ctx | null>(null);

export function PreferencesProvider({ children }: { children: React.ReactNode }) {
    const [prefs, setPrefs] = React.useState<Preferences>(() => {
        if (typeof window === "undefined") return DEFAULT_PREFS;
        try {
            const raw = localStorage.getItem(LS_KEY);
            return raw ? { ...DEFAULT_PREFS, ...(JSON.parse(raw) as Preferences) } : DEFAULT_PREFS;
        } catch {
            return DEFAULT_PREFS;
        }
    });

    // Apply once on mount and whenever prefs change
    React.useEffect(() => {
        applyToDOM(prefs);
        try {
            localStorage.setItem(LS_KEY, JSON.stringify(prefs));
        } catch {}
    }, [prefs]);

    const set = React.useCallback(<K extends keyof Preferences>(key: K, value: Preferences[K]) => {
        setPrefs((prev) => ({ ...prev, [key]: value }));
    }, []);

    const reset = React.useCallback(() => setPrefs(DEFAULT_PREFS), []);

    return (
        <PreferencesContext.Provider value={{ prefs, set, reset }}>
            {children}
        </PreferencesContext.Provider>
    );
}

export function usePreferences() {
    const ctx = React.useContext(PreferencesContext);
    if (!ctx) throw new Error("usePreferences must be used within PreferencesProvider");
    return ctx;
}
