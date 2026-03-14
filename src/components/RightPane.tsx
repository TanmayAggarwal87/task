"use client";

import { ChartBarStacked, Clock, CommandIcon, Eye, Folder, FolderOpen, ListOrdered, Tag, User, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function RightPane() {
    return (
        <aside className="w-[400px] border-l border-gray-200 bg-white h-screen flex flex-col pt-6 shrink-0 relative">
            <div className="absolute top-4 right-4">
                <Button variant="ghost" size="icon" className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-500">
                    <X className="w-4 h-4" />
                </Button>
            </div>

            <div className="px-6 flex-1 overflow-y-auto pb-24">
                <div className="mb-6 mt-2">
                    <div className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center mb-4 text-gray-500">
                        <Eye className="w-4 h-4" />
                    </div>
                    <h2 className="text-xl font-semibold mb-1 text-gray-900">Gathering User Insights</h2>
                    <p className="text-sm text-gray-500">Updated 10 hours ago</p>
                </div>

                <Tabs defaultValue="order" className="w-full mb-8">
                    <TabsList className="w-full bg-transparent border-b border-gray-200 rounded-none h-auto p-0 justify-start space-x-6">
                        <TabsTrigger
                            value="order"
                            className="rounded-none border-b-2 border-transparent data-[state=active]:border-b-black data-[state=active]:text-black text-gray-500 pb-3 pt-2 px-0 shadow-none font-medium"
                        >
                            <div className="flex items-center gap-2">
                                <span className="opacity-50 text-xs"><ListOrdered /></span> Order
                            </div>
                        </TabsTrigger>
                        <TabsTrigger
                            value="files"
                            className="rounded-none border-b-2 border-transparent data-[state=active]:border-b-black data-[state=active]:text-black text-gray-500 pb-3 pt-2 px-0 shadow-none font-medium"
                        >
                            <div className="flex items-center gap-2">
                                <span className="opacity-50 text-xs"><Folder /></span> Files
                            </div>
                        </TabsTrigger>
                        <TabsTrigger
                            value="activity"
                            className="rounded-none border-b-2 border-transparent data-[state=active]:border-black data-[state=active]:text-black text-gray-500 pb-3 pt-2 px-0 shadow-none font-medium"
                        >
                            <div className="flex items-center gap-2">
                                <span className="opacity-50 text-xs"><Clock /></span> Activity
                            </div>
                        </TabsTrigger>
                    </TabsList>
                </Tabs>

                <div className="space-y-6">
                    <h3 className="font-semibold text-gray-900">About</h3>

                    <div className="space-y-4">
                        <div className="grid grid-cols-3 items-center">
                            <span className="text-sm text-gray-500 flex items-center gap-2">
                                <span className="opacity-50"><CommandIcon /></span> Status
                            </span>
                            <div className="col-span-2">
                                <Badge variant="secondary" className="bg-green-100 text-green-700 hover:bg-green-100 border-none font-medium rounded-full px-3 py-0.5">
                                    Active
                                </Badge>
                            </div>
                        </div>

                        <div className="grid grid-cols-3 items-center">
                            <span className="text-sm text-gray-500 flex items-center gap-2">
                                <span className="opacity-50"><User /></span> Author
                            </span>
                            <div className="col-span-2 flex items-center gap-2">
                                <Avatar className="w-6 h-6">
                                    <AvatarImage src="https://i.pravatar.cc/150?u=leslie" />
                                    <AvatarFallback>LA</AvatarFallback>
                                </Avatar>
                                <span className="text-sm font-medium text-gray-900">Leslie Alexander</span>
                            </div>
                        </div>

                        <div className="grid grid-cols-3 items-center">
                            <span className="text-sm text-gray-500 flex items-center gap-2">
                                <span className="opacity-50"><ChartBarStacked /></span> Progress
                            </span>
                            <div className="col-span-2 flex items-center gap-3">
                                <Progress value={75} className="h-1 bg-gray-100" />
                                <span className="text-sm font-medium text-gray-900">75%</span>
                            </div>
                        </div>

                        <div className="grid grid-cols-3 items-center">
                            <span className="text-sm text-gray-500 flex items-center gap-2">
                                <span className="opacity-50"><FolderOpen /></span> Category
                            </span>
                            <div className="col-span-2">
                                <Select defaultValue="development">
                                    <SelectTrigger className="h-9 border-gray-200 rounded-lg shadow-sm">
                                        <SelectValue placeholder="Select category" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="development">Development</SelectItem>
                                        <SelectItem value="design">Design</SelectItem>
                                        <SelectItem value="marketing">Marketing</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>

                        <div className="grid grid-cols-3 items-center">
                            <span className="text-sm text-gray-500 flex items-center gap-2">
                                <span className="opacity-50"><Tag /></span> Tags
                            </span>
                            <div className="col-span-2 flex gap-2">
                                <div className="flex items-center flex-1 justify-between h-9 px-3 py-2 border border-gray-200 rounded-lg shadow-sm">
                                    <div className="flex gap-2">
                                        <Badge variant="secondary" className="bg-green-50 text-green-700 hover:bg-green-50 border-none rounded">
                                            Development
                                        </Badge>
                                        <Badge variant="secondary" className="bg-orange-50 text-orange-700 hover:bg-orange-50 border-none rounded">
                                            +3
                                        </Badge>
                                    </div>
                                    <span className="opacity-50 text-xs text-gray-500">▼</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mt-8 space-y-3">
                    <h3 className="font-semibold text-gray-900">Description</h3>
                    <textarea
                        placeholder="Add a description..."
                        className="w-full text-sm text-gray-500 placeholder:text-gray-400 bg-transparent resize-none outline-none min-h-[100px]"
                    />
                </div>
            </div>

            <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200 bg-white flex justify-end gap-3 left-0">
                <Button variant="ghost" className="text-gray-500 hover:text-gray-900 font-medium h-10 px-4">
                    Cancel
                </Button>
                <Button className="bg-black hover:bg-gray-800 text-white font-medium h-10 px-5 rounded-lg shadow-sm">
                    Save changes
                </Button>
            </div>
        </aside>
    );
}
