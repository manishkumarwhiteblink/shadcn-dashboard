"use client"

import * as React from "react"
import { useTheme } from "next-themes"
import { useRouter } from "next/navigation"

// shadcn/ui
import { Button } from "@/components/ui/button"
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
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuRadioGroup,
    DropdownMenuRadioItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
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
    Moon,
    Search,
    Settings,
    Sun,
    User,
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

    return (
        <TooltipProvider>
            <header className="flex h-(--header-height) shrink-0 items-center gap-2 border-b transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-(--header-height)">
                <div className="flex w-full items-center gap-1 px-4 lg:gap-2 lg:px-6">
                    <SidebarTrigger className="-ml-1" />
                    <Separator
                        orientation="vertical"
                        className="mx-2 data-[orientation=vertical]:h-4"
                    />

                    {/* Left side: quick actions */}
                    <div className="flex items-center gap-2">
                        {/* Spotlight / Command Palette trigger */}
                        <Tooltip>
                            <TooltipTrigger asChild>
                                <Button
                                    variant="outline"
                                    size="sm"
                                    className="gap-2"
                                    onClick={() => setSearchOpen(true)}
                                >
                                    <Search className="h-4 w-4" />
                                    <span className="hidden md:inline">Search</span>
                                    <kbd className="pointer-events-none ml-2 hidden rounded border bg-muted px-1.5 text-[10px] font-medium text-muted-foreground md:inline">
                                        ⌘K
                                    </kbd>
                                </Button>
                            </TooltipTrigger>
                            <TooltipContent>Open command palette</TooltipContent>
                        </Tooltip>

                        {/* Theme quick toggle (cycles) */}
                        <Tooltip>
                            <TooltipTrigger asChild>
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
                            </TooltipTrigger>
                            <TooltipContent>Theme: {theme ?? "system"}</TooltipContent>
                        </Tooltip>
                    </div>

                    <div className="ml-auto flex items-center gap-1">
                        {/* Notifications */}
                        <DropdownMenu>
                            <Tooltip>
                                <DropdownMenuTrigger asChild>
                                    <TooltipTrigger asChild>
                                        <Button variant="ghost" size="icon" aria-label="Notifications">
                                            <Bell className="h-5 w-5" />
                                        </Button>
                                    </TooltipTrigger>
                                </DropdownMenuTrigger>
                                <TooltipContent>Notifications</TooltipContent>
                            </Tooltip>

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

                        {/* Settings */}
                        <DropdownMenu>
                            <Tooltip>
                                <DropdownMenuTrigger asChild>
                                    <TooltipTrigger asChild>
                                        <Button variant="ghost" size="icon" aria-label="Settings">
                                            <Settings className="h-5 w-5" />
                                        </Button>
                                    </TooltipTrigger>
                                </DropdownMenuTrigger>
                                <TooltipContent>Settings</TooltipContent>
                            </Tooltip>

                            <DropdownMenuContent align="end" className="w-64">
                                <DropdownMenuLabel>Appearance</DropdownMenuLabel>
                                <DropdownMenuSeparator />
                                <div className="px-2 py-1.5">
                                    <div className="mb-1 text-xs font-medium text-muted-foreground">
                                        Theme
                                    </div>
                                    <DropdownMenuRadioGroup
                                        value={theme ?? "system"}
                                        onValueChange={(v) =>
                                            setTheme(v as "light" | "dark" | "system")
                                        }
                                    >
                                        <DropdownMenuRadioItem value="light">
                                            <Sun className="mr-2 h-4 w-4" />
                                            Light
                                        </DropdownMenuRadioItem>
                                        <DropdownMenuRadioItem value="dark">
                                            <Moon className="mr-2 h-4 w-4" />
                                            Dark
                                        </DropdownMenuRadioItem>
                                        <DropdownMenuRadioItem value="system">
                                            <Laptop className="mr-2 h-4 w-4" />
                                            System
                                        </DropdownMenuRadioItem>
                                    </DropdownMenuRadioGroup>
                                </div>

                                <DropdownMenuSeparator />
                                <div className="px-2 py-1.5">
                                    <div className="mb-1 text-xs font-medium text-muted-foreground">
                                        Font size
                                    </div>
                                    <DropdownMenuRadioGroup
                                        value={fontSize}
                                        onValueChange={(v) => setFontSize(v as FontSizeKey)}
                                    >
                                        <DropdownMenuRadioItem value="sm">Small</DropdownMenuRadioItem>
                                        <DropdownMenuRadioItem value="base">Default</DropdownMenuRadioItem>
                                        <DropdownMenuRadioItem value="lg">Large</DropdownMenuRadioItem>
                                        <DropdownMenuRadioItem value="xl">XL</DropdownMenuRadioItem>
                                    </DropdownMenuRadioGroup>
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
                                    <span className="hidden text-sm md:inline">You</span>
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
        </TooltipProvider>
    )
}
