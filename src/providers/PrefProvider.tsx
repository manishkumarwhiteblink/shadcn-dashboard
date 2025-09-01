// components/providers/preference-provider.tsx
"use client"

import * as React from "react"
import { ThemeProvider as NextThemeProvider, useTheme } from "next-themes"

type ThemePreset =
    | "default"
    | "underground"
    | "rose-garden"
    | "lake-view"
    | "sunset-glow"
    | "forest-whisper"
    | "ocean-breeze"
    | "lavender-dream"

type Scale = "default" | "xs" | "lg"
type Radius = "default" | "sm" | "md" | "lg" | "xl"
type ColorMode = "light" | "dark"
type SidebarMode = "default" | "icon"

type Prefs = {
    preset: ThemePreset
    scale: Scale
    radius: Radius
    colorMode: ColorMode
    sidebarMode: SidebarMode
}

type Ctx = Prefs & {
    setPreset: (v: ThemePreset) => void
    setScale: (v: Scale) => void
    setRadius: (v: Radius) => void
    setColorMode: (v: ColorMode) => void
    setSidebarMode: (v: SidebarMode) => void
    reset: () => void
}

const DEFAULTS: Prefs = {
    preset: "default",
    scale: "default",
    radius: "default",
    colorMode: "light",
    sidebarMode: "default",
}

const PreferenceContext = React.createContext<Ctx | null>(null)

function applyAttributes(p: Prefs) {
    const el = document.documentElement
    // Theme preset
    p.preset === "default"
        ? el.removeAttribute("data-theme-preset")
        : el.setAttribute("data-theme-preset", p.preset)

    // Scale (UI xs -> CSS sm)
    if (p.scale === "default") el.removeAttribute("data-theme-scale")
    else el.setAttribute("data-theme-scale", p.scale === "xs" ? "sm" : "lg")

    // Radius
    p.radius === "default"
        ? el.removeAttribute("data-theme-radius")
        : el.setAttribute("data-theme-radius", p.radius)

    // Sidebar
    p.sidebarMode === "default"
        ? el.removeAttribute("data-sidebar-mode")
        : el.setAttribute("data-sidebar-mode", "icon")
}

function PreferenceCoreProvider({ children }: { children: React.ReactNode }) {
    const { theme, setTheme } = useTheme()
    const [prefs, setPrefs] = React.useState<Prefs>(DEFAULTS)

    React.useEffect(() => {
        try {
            const raw = localStorage.getItem("app:prefs")
            const parsed = raw ? ({ ...DEFAULTS, ...JSON.parse(raw) } as Prefs) : DEFAULTS
            setPrefs(parsed)
            applyAttributes(parsed)
            setTheme(parsed.colorMode)
        } catch {}
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    React.useEffect(() => {
        if (!theme) return
        setPrefs((prev) => {
            if (prev.colorMode === theme) return prev
            const next = { ...prev, colorMode: theme as ColorMode }
            try { localStorage.setItem("app:prefs", JSON.stringify(next)) } catch {}
            return next
        })
    }, [theme])

    const update = React.useCallback((partial: Partial<Prefs>) => {
        setPrefs((prev) => {
            const next = { ...prev, ...partial }
            try { localStorage.setItem("app:prefs", JSON.stringify(next)) } catch {}
            applyAttributes(next)
            if (partial.colorMode) setTheme(partial.colorMode)
            return next
        })
    }, [setTheme])

    const reset = React.useCallback(() => {
        try { localStorage.setItem("app:prefs", JSON.stringify(DEFAULTS)) } catch {}
        applyAttributes(DEFAULTS)
        setTheme(DEFAULTS.colorMode)
        setPrefs(DEFAULTS)
    }, [setTheme])

    const value: Ctx = {
        ...prefs,
        setPreset: (v) => update({ preset: v }),
        setScale: (v) => update({ scale: v }),
        setRadius: (v) => update({ radius: v }),
        setColorMode: (v) => update({ colorMode: v }),
        setSidebarMode: (v) => update({ sidebarMode: v }),
        reset,
    }

    return <PreferenceContext.Provider value={value}>{children}</PreferenceContext.Provider>
}

export function PreferenceProvider({ children }: { children: React.ReactNode }) {
    return (
        <NextThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
            <PreferenceCoreProvider>{children}</PreferenceCoreProvider>
        </NextThemeProvider>
    )
}

export function usePreferences() {
    const ctx = React.useContext(PreferenceContext)
    if (!ctx) throw new Error("usePreferences must be used within <PreferenceProvider>")
    return ctx
}
