'use client'
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Plus, Download, Send } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { Calendar as CalendarIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import { addDays, format } from 'date-fns';

const Dashboard = () => {
    const [chatMessage, setChatMessage] = useState('');
    const [selectedProblem, setSelectedProblem] = useState('');
    const [date, setDate] = useState<DateRange | undefined>({
        from: new Date(2025, 7, 4), // August 4, 2025
        to: addDays(new Date(2025, 7, 4), 27), // August 31, 2025
    });

    // Sample data for charts
    const subscriptionData = [
        { name: 'Week 1', value: 240 },
        { name: 'Week 2', value: 300 },
        { name: 'Week 3', value: 200 },
        { name: 'Week 4', value: 278 },
        { name: 'Week 5', value: 189 },
        { name: 'Week 6', value: 239 },
        { name: 'Week 7', value: 278 },
        { name: 'Week 8', value: 189 },
    ];

    const revenueData = [
        { name: 'Day 1', value: 12000 },
        { name: 'Day 2', value: 13500 },
        { name: 'Day 3', value: 14200 },
        { name: 'Day 4', value: 15800 },
        { name: 'Day 5', value: 14500 },
        { name: 'Day 6', value: 16200 },
        { name: 'Day 7', value: 15231 },
    ];

    const exerciseData = [
        { name: 'Week 1', current: 45, baseline: 40, target: 50 },
        { name: 'Week 2', current: 38, baseline: 42, target: 52 },
        { name: 'Week 3', current: 52, baseline: 44, target: 54 },
        { name: 'Week 4', current: 48, baseline: 46, target: 56 },
        { name: 'Week 5', current: 65, baseline: 48, target: 58 },
        { name: 'Week 6', current: 42, baseline: 50, target: 60 },
        { name: 'Week 7', current: 55, baseline: 52, target: 62 },
    ];

    const teamMembers = [
        { name: 'Toby Bethome', email: 'contact@bundui.io', role: 'Viewer', avatar: 'TB' },
        { name: 'Jackson Lee', email: 'pre@example.com', role: 'Developer', avatar: 'JL' },
        { name: 'Hally Gray', email: 'hally@site.com', role: 'Viewer', avatar: 'HG' },
    ];

    return (
        <div className="min-h-screen bg-gray-50 p-4">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="flex items-center justify-between mb-4">
                    <h1 className="text-xl font-bold tracking-tight lg:text-2xl">Dashboard</h1>
                    <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                            <Popover>
                                <PopoverTrigger asChild>
                                    <Button
                                        id="date"
                                        variant={'outline'}
                                        className={cn(
                                            'justify-start text-left font-normal',
                                            !date && 'text-muted-foreground'
                                        )}
                                    >
                                        <CalendarIcon className="mr-2 h-4 w-4" />
                                        {date?.from ? (
                                            date.to ? (
                                                <>
                                                    {format(date.from, 'dd MMM yyyy')} -{' '}
                                                    {format(date.to, 'dd MMM yyyy')}
                                                </>
                                            ) : (
                                                format(date.from, 'dd MMM yyyy')
                                            )
                                        ) : (
                                            <span>Pick a date</span>
                                        )}
                                    </Button>
                                </PopoverTrigger>
                                <PopoverContent className="w-auto p-0" align="start">
                                    <Calendar
                                        initialFocus
                                        mode="range"
                                        defaultMonth={date?.from}
                                        selected={date}
                                        onSelect={setDate}
                                        numberOfMonths={2}
                                    />
                                </PopoverContent>
                            </Popover>
                        </div>
                        <Button variant="outline" className="flex items-center bg-primary text-white gap-2">
                            <Download className="w-4 h-4" />
                            Download
                        </Button>
                    </div>
                </div>

                {/* Main Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
                    {/* Team Members */}
                    <Card>
                        <CardHeader className="pb-2">
                            <CardTitle>Team Members</CardTitle>
                            <CardDescription>Invite your team members to collaborate.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-2 py-2">
                            {teamMembers.map((member, index) => (
                                <div key={index} className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <Avatar className="w-6 h-6">
                                            <AvatarFallback className="text-xs">{member.avatar}</AvatarFallback>
                                        </Avatar>
                                        <div>
                                            <p className="text-sm font-medium">{member.name}</p>
                                            <p className="text-xs text-gray-500">{member.email}</p>
                                        </div>
                                    </div>
                                    <Select defaultValue={member.role.toLowerCase()}>
                                        <SelectTrigger className="w-20 h-6">
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="viewer">Viewer</SelectItem>
                                            <SelectItem value="developer">Developer</SelectItem>
                                            <SelectItem value="admin">Admin</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            ))}
                        </CardContent>
                    </Card>

                    {/* Subscriptions */}
                    <Card>
                        <CardHeader className="pb-2">
                            <CardTitle>Subscriptions</CardTitle>
                            <div className="flex items-baseline gap-2">
                                <span className="text-xl font-bold">+4850</span>
                                <span className="text-xs text-green-600">+180.1% from last month</span>
                            </div>
                        </CardHeader>
                        <CardContent className="py-2">
                            <ResponsiveContainer width="100%" height={110}>
                                <BarChart data={subscriptionData}>
                                    <Bar dataKey="value" fill="var(--primary)" radius={[4, 4, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </CardContent>
                    </Card>

                    {/* Total Revenue */}
                    <Card>
                        <CardHeader className="pb-2">
                            <CardTitle>Total Revenue</CardTitle>
                            <div className="flex items-baseline gap-2">
                                <span className="text-xl font-bold">$15,231.89</span>
                                <span className="text-xs text-green-600">+20.1% from last month</span>
                            </div>
                        </CardHeader>
                        <CardContent className="py-2">
                            <ResponsiveContainer width="100%" height={110}>
                                <LineChart data={revenueData}>
                                    <Line
                                        type="monotone"
                                        dataKey="value"
                                        stroke="var(--primary)"
                                        strokeWidth={2}
                                        dot={{ fill: 'var(--primary)', strokeWidth: 2, r: 3 }}
                                    />
                                </LineChart>
                            </ResponsiveContainer>
                        </CardContent>
                    </Card>
                </div>

                {/* Bottom Section */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Chat Interface */}
                    <Card>
                        <CardHeader>
                            <div className="pt-1">
                                <div className="flex items-center gap-3">
                                    <Avatar className="w-8 h-8">
                                        <AvatarFallback>SD</AvatarFallback>
                                    </Avatar>
                                    <div>
                                        <p className="text-sm font-medium">Sofia Davis</p>
                                        <p className="text-xs text-gray-500">m@example.com</p>
                                    </div>
                                    <Button size="sm" variant="ghost" className="ml-auto">
                                        <Plus className="w-4 h-4" />
                                    </Button>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent className="p-6">
                            <div className="space-y-4">
                                <p className="flex w-max max-w-[75%] flex-col gap-2 rounded-lg px-3 py-2 text-sm bg-muted">Hi, how can I help you today?</p>

                                <div className="flex w-max max-w-[75%] flex-col gap-2 rounded-lg px-3 py-2 text-sm bg-primary text-primary-foreground ml-auto">
                                    Hey, I'm having trouble with my account.
                                </div>

                                <p className="flex w-max max-w-[75%] flex-col gap-2 rounded-lg px-3 py-2 text-sm bg-muted">What seems to be the problem?</p>

                                <div className="flex w-max max-w-[75%] flex-col gap-2 rounded-lg px-3 py-2 text-sm bg-primary text-primary-foreground ml-auto">
                                    I can't log in.
                                </div>

                                <div className="pt-4">
                                    <div className="flex items-center gap-2">
                                        <Input
                                            placeholder="Type your message..."
                                            value={chatMessage}
                                            onChange={(e) => setChatMessage(e.target.value)}
                                            className="flex-1"
                                        />
                                        <Button size="sm" onClick={() => setChatMessage('')} className="px-3">
                                            <Send className="w-4 h-4" />
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Exercise Minutes */}
                    <Card className="lg:col-span-2">
                        <CardHeader className="flex flex-row items-center justify-between">
                            <div>
                                <CardTitle>Exercise Minutes</CardTitle>
                                <CardDescription>Your exercise minutes are ahead of where you normally are.</CardDescription>
                            </div>
                            <Button variant="outline" size="sm">
                                Export
                            </Button>
                        </CardHeader>
                        <CardContent>
                            <ResponsiveContainer width="100%" height={250}>
                                <LineChart data={exerciseData}>
                                    <XAxis dataKey="name" axisLine={false} tickLine={false} />
                                    <YAxis axisLine={false} tickLine={false} />
                                    <Line
                                        type="monotone"
                                        dataKey="current"
                                        stroke="var(--primary)"
                                        strokeWidth={2}
                                        dot={{ fill: 'var(--primary)', strokeWidth: 2, r: 4 }}
                                    />
                                    <Line
                                        type="monotone"
                                        dataKey="baseline"
                                        stroke="var(--secondary)"
                                        strokeWidth={1}
                                        strokeDasharray="5 5"
                                        dot={{ fill: 'var(--secondary)', strokeWidth: 1, r: 3 }}
                                    />
                                    <Line
                                        type="monotone"
                                        dataKey="target"
                                        stroke="var(--secondary)"
                                        strokeWidth={1}
                                        dot={{ fill: 'var(--secondary)', strokeWidth: 1, r: 3 }}
                                    />
                                </LineChart>
                            </ResponsiveContainer>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;