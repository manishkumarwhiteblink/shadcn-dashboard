"use client"

import * as React from "react"
import { useTheme } from "next-themes"
import { useRouter } from "next/navigation"

// shadcn/ui
import { Separator } from "@/components/ui/separator"
import { SidebarTrigger } from "@/components/ui/sidebar"
import {
    CommandDialog,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList,
    CommandSeparator,
} from "@/components/ui/command"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
    Tooltip,
    TooltipTrigger,
    TooltipContent,
    TooltipProvider,
} from "@/components/ui/tooltip"

// icons
import {
    Bell,
    Laptop,
    LogOut,
    Search,
    Settings,
    User,
} from "lucide-react"
import {usePreferences} from "@/providers/PrefProvider";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
    DropdownMenuSub,
    DropdownMenuSubTrigger,
    DropdownMenuSubContent,
} from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"

// icons
import {
    Settings as SettingsIcon,
    Palette,
    Type as TypeIcon,
    ToggleLeft,
    Sun,
    Moon,
    PanelsTopLeft,
    Minus,
    Plus,
    Square,
    Circle,
} from "lucide-react"

type FontSizeKey = "sm" | "base" | "lg" | "xl"

const FONT_SIZES: Record<FontSizeKey, string> = {
    sm: "13.5px",
    base: "15px",
    lg: "16.5px",
    xl: "18px",
}

/**
 * Utility: keep a CSS variable in sync with chosen font size.
 * Add this to your global CSS (e.g. globals.css):
 *
 * :root { --app-font-size: 15px; }
 * html, body { font-size: var(--app-font-size); }
 */
function useFontSize() {
    const [fontSize, setFontSize] = React.useState<FontSizeKey>("base")

    React.useEffect(() => {
        const stored = localStorage.getItem("app:fontSize") as FontSizeKey | null
        if (stored && FONT_SIZES[stored]) {
            document.documentElement.style.setProperty("--app-font-size", FONT_SIZES[stored])
            setFontSize(stored)
        } else {
            document.documentElement.style.setProperty("--app-font-size", FONT_SIZES.base)
        }
    }, [])

    const update = React.useCallback((key: FontSizeKey) => {
        setFontSize(key)
        document.documentElement.style.setProperty("--app-font-size", FONT_SIZES[key])
        localStorage.setItem("app:fontSize", key)
    }, [])

    return { fontSize, setFontSize: update }
}

export function SiteHeader() {
    const [searchOpen, setSearchOpen] = React.useState(false)
    const [notifOpen, setNotifOpen] = React.useState(false) // if you later swap to a Dialog/Sheet
    const router = useRouter()
    const { theme, setTheme } = useTheme()
    const { fontSize, setFontSize } = useFontSize()

    // ⌘K / Ctrl K opens the command palette
    React.useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
                e.preventDefault()
                setSearchOpen((v) => !v)
            }
        }
        window.addEventListener("keydown", onKey)
        return () => window.removeEventListener("keydown", onKey)
    }, [])

    const notifications = React.useMemo(
        () => [
            {
                id: "n1",
                title: "Build complete",
                desc: "Production deploy #482 finished successfully.",
                time: "2m ago",
            },
            {
                id: "n2",
                title: "New comment",
                desc: "Jamie left a comment on Issue #1024.",
                time: "12m ago",
            },
            {
                id: "n3",
                title: "Server warning",
                desc: "CPU usage spiked above 90% for 3 min.",
                time: "1h ago",
            },
        ],
        []
    )
    const {
        preset, setPreset,
        scale, setScale,
        radius, setRadius,
        colorMode, setColorMode,
        sidebarMode, setSidebarMode,
        reset
    } = usePreferences()
    return (
            <header className="bg-background/40 sticky top-0 z-50 flex h-(--header-height) shrink-0 items-center gap-2 border-b backdrop-blur-md transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-(--header-height) md:rounded-tl-xl md:rounded-tr-xl">
                <div className="flex w-full items-center gap-1 px-4 pr-2 lg:gap-2 lg:px-6 lg:pr-2">
                    <SidebarTrigger className="-ml-1" />
                    <Separator
                        orientation="vertical"
                        className="mx-2 data-[orientation=vertical]:h-4"
                    />

                    {/* Left side: quick actions */}
                    <div className="flex items-center ">
                        {/* Spotlight / Command Palette trigger */}
                                <div
                                    onClick={() => setSearchOpen(true)}
                                    className="flex items-center w-96 h-9 px-2 pr-1 border rounded-md bg-white cursor-pointer hover:border-gray-300 focus-within:ring-2 focus-within:ring-blue-500 transition-all"
                                >
                                    <Search className="h-4 w-4 text-gray-500" />

                                    <span className="ml-3 text-gray-500 text-sm hidden sm:inline">Search...</span>

                                    <kbd className="ml-auto text-sm font-medium bg-zinc-200 border rounded px-1 py-0.5">
                                        ⌘k
                                    </kbd>
                                </div>

                    </div>

                    <div className="ml-auto flex items-center gap-1">
                        {/* Notifications */}
                        <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                        <Button variant="ghost" size="icon" aria-label="Notifications">
                                            <Bell className="h-5 w-5" />
                                        </Button>
                                </DropdownMenuTrigger>

                            <DropdownMenuContent align="end" className="w-80 p-0">
                                <DropdownMenuLabel className="px-4 py-2">
                                    Notifications
                                </DropdownMenuLabel>
                                <DropdownMenuSeparator />
                                <ScrollArea className="h-72">
                                    <div className="p-2">
                                        {notifications.map((n) => (
                                            <button
                                                key={n.id}
                                                className="w-full rounded-md p-3 text-left hover:bg-accent"
                                                onClick={() => {
                                                    // example click through
                                                    setNotifOpen(false)
                                                    router.push("/activity")
                                                }}
                                            >
                                                <div className="flex items-center justify-between text-sm">
                                                    <span className="font-medium">{n.title}</span>
                                                    <span className="text-xs text-muted-foreground">
                            {n.time}
                          </span>
                                                </div>
                                                <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
                                                    {n.desc}
                                                </p>
                                            </button>
                                        ))}
                                    </div>
                                </ScrollArea>
                                <DropdownMenuSeparator />
                                <div className="p-2">
                                    <Button
                                        variant="ghost"
                                        className="w-full"
                                        onClick={() => router.push("/notifications")}
                                    >
                                        View all
                                    </Button>
                                </div>
                            </DropdownMenuContent>
                        </DropdownMenu>

                        {/* Theme quick toggle (cycles) */}
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    aria-label="Toggle theme"
                                    onClick={() =>
                                        setTheme(
                                            theme === "light" ? "dark" : theme === "dark" ? "system" : "light"
                                        )
                                    }
                                >
                                    <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
                                    <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
                                </Button>

                        {/* Settings */}
                        <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                        <Button variant="ghost" size="icon" aria-label="Settings">
                                            <SettingsIcon className="h-5 w-5" />
                                        </Button>
                                </DropdownMenuTrigger>

                            <DropdownMenuContent
                                align="end"
                                className="w-80"
                                // keep focus behavior tidy when we block auto-close
                                onCloseAutoFocus={(e) => e.preventDefault()}
                            >
                                <DropdownMenuLabel className="flex items-center gap-2">
                                    <SettingsIcon className="h-4 w-4" /> Preferences
                                </DropdownMenuLabel>

                                <DropdownMenuSeparator />

                                {/* THEME PRESET — as Submenu (dropdown) */}
                                <DropdownMenuSub>
                                    <DropdownMenuSubTrigger className="flex items-center gap-2">
                                        <Palette className="h-4 w-4" />
                                        Theme Preset
                                        <span className="ml-auto text-xs text-muted-foreground capitalize">
          {/* show current */}
                                            {preset.replace("-", " ")}
        </span>
                                    </DropdownMenuSubTrigger>
                                    <DropdownMenuSubContent
                                        // keep-open on select by preventing default
                                        onCloseAutoFocus={(e) => e.preventDefault()}
                                    >
                                        {[
                                            "default",
                                            "underground",
                                            "rose-garden",
                                            "lake-view",
                                            "sunset-glow",
                                            "forest-whisper",
                                            "ocean-breeze",
                                            "lavender-dream",
                                        ].map((key) => (
                                            <DropdownMenuItem
                                                key={key}
                                                onSelect={(e) => {
                                                    e.preventDefault() // DON'T close main menu
                                                    setPreset(key as any)
                                                }}
                                            >
                                                <Palette className="mr-2 h-4 w-4" />
                                                <span className="capitalize">{key.replace("-", " ")}</span>
                                                {preset === key && <span className="ml-auto text-xs">✓</span>}
                                            </DropdownMenuItem>
                                        ))}
                                    </DropdownMenuSubContent>
                                </DropdownMenuSub>

                                {/* SCALE — horizontal pills */}
                                <div className="px-2 py-2">
                                    <div className="mb-1 flex items-center gap-2 text-xs font-medium text-muted-foreground">
                                        <TypeIcon className="h-4 w-4" /> Scale
                                    </div>
                                    <div className="flex flex-wrap items-center gap-2">
                                        <Pill pressed={scale === "default"} onPress={() => setScale("default")}>Default</Pill>
                                        <Pill pressed={scale === "xs"} onPress={() => setScale("xs")}>
                                            <Minus className="h-3 w-3" /> XS
                                        </Pill>
                                        <Pill pressed={scale === "lg"} onPress={() => setScale("lg")}>
                                            <Plus className="h-3 w-3" /> LG
                                        </Pill>
                                    </div>
                                </div>

                                <DropdownMenuSeparator />

                                {/* RADIUS — horizontal pills */}
                                <div className="px-2 py-2">
                                    <div className="mb-1 flex items-center gap-2 text-xs font-medium text-muted-foreground">
                                        <Square className="h-4 w-4" /> Radius
                                    </div>
                                    <div className="flex flex-wrap items-center gap-2">
                                        <Pill pressed={radius === "default"} onPress={() => setRadius("default")}>Default</Pill>
                                        <Pill pressed={radius === "sm"} onPress={() => setRadius("sm")}>SM</Pill>
                                        <Pill pressed={radius === "md"} onPress={() => setRadius("md")}>MD</Pill>
                                        <Pill pressed={radius === "lg"} onPress={() => setRadius("lg")}>LG</Pill>
                                        <Pill pressed={radius === "xl"} onPress={() => setRadius("xl")}>XL</Pill>
                                    </div>
                                </div>

                                <DropdownMenuSeparator />

                                {/* COLOR MODE — horizontal pills */}
                                <div className="px-2 py-2">
                                    <div className="mb-1 flex items-center gap-2 text-xs font-medium text-muted-foreground">
                                        <ToggleLeft className="h-4 w-4" /> Color Mode
                                    </div>
                                    <div className="flex flex-wrap items-center gap-2">
                                        <Pill pressed={colorMode === "light"} onPress={() => setColorMode("light")}>
                                            <Sun className="h-3 w-3" /> Light
                                        </Pill>
                                        <Pill pressed={colorMode === "dark"} onPress={() => setColorMode("dark")}>
                                            <Moon className="h-3 w-3" /> Dark
                                        </Pill>
                                    </div>
                                </div>

                                <DropdownMenuSeparator />

                                {/* SIDEBAR MODE — horizontal pills */}
                                <div className="px-2 py-2">
                                    <div className="mb-1 flex items-center gap-2 text-xs font-medium text-muted-foreground">
                                        <PanelsTopLeft className="h-4 w-4" /> Sidebar Mode
                                    </div>
                                    <div className="flex flex-wrap items-center gap-2">
                                        <Pill pressed={sidebarMode === "default"} onPress={() => setSidebarMode("default")}>
                                            Default
                                        </Pill>
                                        <Pill pressed={sidebarMode === "icon"} onPress={() => setSidebarMode("icon")}>
                                            <Circle className="h-3 w-3" /> Icon
                                        </Pill>
                                    </div>
                                </div>

                                <DropdownMenuSeparator />

                                {/* RESET (always red) */}
                                <div className="p-2">
                                    <Button
                                        variant="destructive"
                                        className="w-full"
                                        onClick={(e) => {
                                            e.preventDefault()
                                            e.stopPropagation()
                                            reset()
                                        }}
                                    >
                                        Reset to defaults
                                    </Button>
                                </div>
                            </DropdownMenuContent>
                        </DropdownMenu>

                        {/* Profile */}
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="ghost" className="h-9 gap-2 px-2">
                                    <Avatar className="h-6 w-6">
                                        <AvatarImage src="/avatars/me.png" alt="You" />
                                        <AvatarFallback>YU</AvatarFallback>
                                    </Avatar>
                                    {/*<span className="hidden text-sm md:inline">You</span>*/}
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="w-56">
                                <DropdownMenuLabel className="font-normal">
                                    <div className="flex flex-col space-y-1">
                                        <p className="text-sm font-medium leading-none">Your Name</p>
                                        <p className="text-xs leading-none text-muted-foreground">
                                            you@example.com
                                        </p>
                                    </div>
                                </DropdownMenuLabel>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem onClick={() => router.push("/profile")}>
                                    <User className="mr-2 h-4 w-4" />
                                    Profile
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={() => router.push("/settings")}>
                                    <Settings className="mr-2 h-4 w-4" />
                                    Account settings
                                </DropdownMenuItem>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem
                                    onClick={() => {
                                        // hook up your auth signOut here
                                        router.push("/login")
                                    }}
                                >
                                    <LogOut className="mr-2 h-4 w-4" />
                                    Log out
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                </div>

                {/* Command / Spotlight */}
                <CommandDialog open={searchOpen} onOpenChange={setSearchOpen}>
                    <CommandInput placeholder="Search… (files, pages, commands)" />
                    <CommandList>
                        <CommandEmpty>No results found.</CommandEmpty>

                        <CommandGroup heading="Navigation">
                            <CommandItem onSelect={() => router.push("/dashboard")}>
                                <span>Go to Dashboard</span>
                            </CommandItem>
                            <CommandItem onSelect={() => router.push("/projects")}>
                                <span>Open Projects</span>
                            </CommandItem>
                            <CommandItem onSelect={() => router.push("/settings")}>
                                <span>Open Settings</span>
                            </CommandItem>
                        </CommandGroup>

                        <CommandSeparator />

                        <CommandGroup heading="Theme">
                            <CommandItem onSelect={() => setTheme("light")}>
                                <Sun className="mr-2 h-4 w-4" />
                                Light
                            </CommandItem>
                            <CommandItem onSelect={() => setTheme("dark")}>
                                <Moon className="mr-2 h-4 w-4" />
                                Dark
                            </CommandItem>
                            <CommandItem onSelect={() => setTheme("system")}>
                                <Laptop className="mr-2 h-4 w-4" />
                                System
                            </CommandItem>
                        </CommandGroup>

                        <CommandGroup heading="Font size">
                            <CommandItem onSelect={() => setFontSize("sm")}>Small</CommandItem>
                            <CommandItem onSelect={() => setFontSize("base")}>Default</CommandItem>
                            <CommandItem onSelect={() => setFontSize("lg")}>Large</CommandItem>
                            <CommandItem onSelect={() => setFontSize("xl")}>XL</CommandItem>
                        </CommandGroup>
                    </CommandList>
                </CommandDialog>
            </header>
    )
}



function Pill({
                  pressed,
                  onPress,
                  children,
                  ariaLabel,
              }: {
    pressed: boolean
    onPress: () => void
    children: React.ReactNode
    ariaLabel?: string
}) {
    // Button-like pill that DOES NOT close the dropdown
    return (
        <button
            aria-label={ariaLabel}
            onClick={(e) => {
                e.preventDefault()
                e.stopPropagation()
                onPress()
            }}
            className={[
                "inline-flex items-center gap-1 rounded-md border px-2 py-1 text-xs",
                "transition-colors",
                pressed ? "bg-primary text-primary-foreground border-primary" : "bg-background hover:bg-accent",
            ].join(" ")}
        >
            {children}
        </button>
    )
}