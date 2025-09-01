"use client";

import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { Separator } from "@/components/ui/separator";
import { usePreferences } from "@/providers/PreferenceProvider";
import { Settings2 } from "lucide-react";

export function SettingsMenu() {
    const { prefs, set, reset } = usePreferences();

    return (
        <Popover>
            <PopoverTrigger asChild>
                <Button variant="ghost" size="icon" aria-label="Open preferences">
                    <Settings2 className="h-5 w-5" />
                </Button>
            </PopoverTrigger>

            <PopoverContent className="w-[360px] p-4" align="end">
                {/* Theme preset */}
                <div className="space-y-2">
                    <Label className="text-sm">Theme preset:</Label>
                    <Select
                        value={prefs.themePreset}
                        onValueChange={(v) => set("themePreset", v as any)}
                    >
                        <SelectTrigger>
                            <SelectValue placeholder="Default" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="default">Default</SelectItem>
                            <SelectItem value="underground">Underground</SelectItem>
                            <SelectItem value="rose-garden">Rose Garden</SelectItem>
                            <SelectItem value="lake-view">Lake View</SelectItem>
                            <SelectItem value="sunset-glow">Sunset Glow</SelectItem>
                            <SelectItem value="forest-whisper">Forest Whisper</SelectItem>
                            <SelectItem value="ocean-breeze">Ocean Breeze</SelectItem>
                            <SelectItem value="lavender-dream">Lavender Dream</SelectItem>
                        </SelectContent>
                    </Select>
                </div>

                <Separator className="my-3" />

                {/* Scale */}
                <div className="space-y-2">
                    <Label className="text-sm">Scale:</Label>
                    <ToggleGroup
                        type="single"
                        value={prefs.scale}
                        onValueChange={(v) => v && set("scale", v as any)}
                        className="grid grid-cols-3 gap-2"
                    >
                        <ToggleGroupItem value="default">Default</ToggleGroupItem>
                        <ToggleGroupItem value="xs">XS</ToggleGroupItem>
                        <ToggleGroupItem value="lg">LG</ToggleGroupItem>
                    </ToggleGroup>
                </div>

                <Separator className="my-3" />

                {/* Radius */}
                <div className="space-y-2">
                    <Label className="text-sm">Radius:</Label>
                    <ToggleGroup
                        type="single"
                        value={prefs.radius}
                        onValueChange={(v) => v && set("radius", v as any)}
                        className="grid grid-cols-5 gap-2"
                    >
                        <ToggleGroupItem value="default">Default</ToggleGroupItem>
                        <ToggleGroupItem value="sm">SM</ToggleGroupItem>
                        <ToggleGroupItem value="md">MD</ToggleGroupItem>
                        <ToggleGroupItem value="lg">LG</ToggleGroupItem>
                        <ToggleGroupItem value="xl">XL</ToggleGroupItem>
                    </ToggleGroup>
                </div>

                <Separator className="my-3" />

                {/* Color mode */}
                <div className="space-y-2">
                    <Label className="text-sm">Color mode:</Label>
                    <ToggleGroup
                        type="single"
                        value={prefs.colorMode}
                        onValueChange={(v) => v && set("colorMode", v as any)}
                        className="grid grid-cols-2 gap-2"
                    >
                        <ToggleGroupItem value="light">Light</ToggleGroupItem>
                        <ToggleGroupItem value="dark">Dark</ToggleGroupItem>
                    </ToggleGroup>
                </div>

                <Separator className="my-3" />

                {/* Sidebar mode */}
                <div className="space-y-2">
                    <Label className="text-sm">Sidebar mode:</Label>
                    <ToggleGroup
                        type="single"
                        value={prefs.sidebarMode}
                        onValueChange={(v) => v && set("sidebarMode", v as any)}
                        className="grid grid-cols-2 gap-2"
                    >
                        <ToggleGroupItem value="default">Default</ToggleGroupItem>
                        <ToggleGroupItem value="icon">Icon</ToggleGroupItem>
                    </ToggleGroup>
                </div>

                <Button onClick={reset} className="mt-4 w-full" variant="destructive">
                    Reset to Default
                </Button>
            </PopoverContent>
        </Popover>
    );
}
