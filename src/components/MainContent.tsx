"use client";

import {
    Search,
    Filter,
    ArrowUpDown,
    ListFilter,
    Plus,
    FileText,
    MoreHorizontal,
    FileBox,
    LayoutGrid,
    Trello,
    List,
    Lock
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbPage,
    BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import {
    Pagination,
    PaginationContent,
    PaginationEllipsis,
    PaginationItem,
    PaginationLink,
    PaginationNext,
} from "@/components/ui/pagination";

export function MainContent() {
    const orders = [
        {
            id: 1,
            name: "Comprehensive System Architecture Do...",
            icon: "file",
            iconColor: "text-green-600 bg-green-100",
            status: "Review",
            statusColor: "bg-green-100 text-green-700",
            category: "Design",
        },
        {
            id: 2,
            name: "Enterprise-Level Infrastructure Impleme...",
            icon: "box",
            iconColor: "text-orange-600 bg-orange-100",
            status: "In Progress",
            statusColor: "bg-blue-50 text-blue-600",
            category: "Marketing",
        },
        {
            id: 3,
            name: "Cross-Platform Integration Specifications",
            icon: "file",
            iconColor: "text-green-600 bg-green-100",
            status: "Rejected",
            statusColor: "bg-red-50 text-red-600",
            category: "Development",
        },
        {
            id: 4,
            name: "Mobile App Development Best Practices",
            icon: "box",
            iconColor: "text-gray-600 bg-gray-100",
            status: "Review",
            statusColor: "bg-green-100 text-green-700",
            category: "Research",
        },
        {
            id: 5,
            name: "Cloud Computing Security Measures",
            icon: "bolt",
            iconColor: "text-blue-600 bg-blue-100",
            status: "To Do",
            statusColor: "bg-gray-100 text-gray-600",
            category: "Product",
        },
        {
            id: 6,
            name: "User Interface Design Principles",
            icon: "box",
            iconColor: "text-orange-600 bg-orange-100",
            status: "Review",
            statusColor: "bg-green-100 text-green-700",
            category: "Analytics",
        },
        {
            id: 7,
            name: "Agile Project Management Techniques",
            icon: "bolt",
            iconColor: "text-blue-600 bg-blue-100",
            status: "In Progress",
            statusColor: "bg-blue-50 text-blue-600",
            category: "User Experie...",
        },
    ];

    return (
        <main className="flex-1 bg-white h-screen overflow-y-auto flex flex-col pt-6 px-8">
            <Breadcrumb className="mb-8">
                <BreadcrumbList className="text-gray-400 text-sm">
                    <BreadcrumbItem>
                        <BreadcrumbLink href="/" className="hover:text-gray-900 flex items-center gap-1.5">
                            <span className="opacity-50 text-lg  mt-[-2px]"><Lock size={16} /></span>
                        </BreadcrumbLink>
                    </BreadcrumbItem>
                    <BreadcrumbSeparator />
                    <BreadcrumbItem>
                        <BreadcrumbLink href="/" className="hover:text-gray-900">Workspace</BreadcrumbLink>
                    </BreadcrumbItem>
                    <BreadcrumbSeparator />
                    <BreadcrumbItem>
                        <BreadcrumbLink href="/" className="hover:text-gray-900">
                            <MoreHorizontal className="w-4 h-4" />
                        </BreadcrumbLink>
                    </BreadcrumbItem>
                    <BreadcrumbSeparator />
                    <BreadcrumbItem>
                        <BreadcrumbLink href="/" className="hover:text-gray-900">Orders</BreadcrumbLink>
                    </BreadcrumbItem>
                    <BreadcrumbSeparator />
                    <BreadcrumbItem>
                        <BreadcrumbPage className="font-medium text-gray-900">Table</BreadcrumbPage>
                    </BreadcrumbItem>
                </BreadcrumbList>
            </Breadcrumb>

            <div className="flex-1 flex flex-col">
                <h1 className="text-3xl font-semibold mb-6 text-gray-900">Orders</h1>

                <Tabs defaultValue="table" className="flex-1 flex flex-col w-full mb-6">
                    <TabsList className="bg-transparent border-b border-gray-200 rounded-none h-auto p-0 w-full justify-start space-x-6">
                        <TabsTrigger
                            value="table"
                            className="rounded-none border-b-2 border-transparent data-[state=active]:border-b-black data-[state=active]:text-black text-gray-500 pb-3 pt-2 px-1 shadow-none font-medium flex gap-2 items-center"
                        >
                            <List className="w-4 h-4" /> Table
                        </TabsTrigger>
                        <TabsTrigger
                            value="cards"
                            className="rounded-none border-b-2 border-transparent data-[state=active]:border-b-black data-[state=active]:text-black text-gray-500 pb-3 pt-2 px-1 shadow-none font-medium flex gap-2 items-center"
                        >
                            <LayoutGrid className="w-4 h-4" /> Cards
                        </TabsTrigger>
                        <TabsTrigger
                            value="kanban"
                            className="rounded-none border-b-2 border-transparent data-[state=active]:border-b-black data-[state=active]:text-black text-gray-500 pb-3 pt-2 px-1 shadow-none font-medium flex gap-2 items-center"
                        >
                            <Trello className="w-4 h-4" /> Kanban
                        </TabsTrigger>
                        <TabsTrigger
                            value="list"
                            className="rounded-none border-b-2 border-transparent data-[state=active]:border-b-black data-[state=active]:text-black text-gray-500 pb-3 pt-2 px-1 shadow-none font-medium flex gap-2 items-center"
                        >
                            <FileBox className="w-4 h-4" /> List
                        </TabsTrigger>
                        <button className="text-gray-400 hover:text-gray-900 pb-3 pt-2 px-1">
                            <Plus className="w-4 h-4" />
                        </button>
                    </TabsList>

                    <div className="flex items-center gap-3 mb-6 mt-6">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                            <Input
                                placeholder="Search"
                                className="pl-9 w-[220px] rounded-full border-gray-200 shadow-sm h-10 text-sm bg-white focus-visible:ring-1 focus-visible:ring-gray-300"
                            />
                        </div>
                        <Button variant="outline" className="rounded-full border-gray-200 shadow-sm text-gray-600 font-medium h-10 px-4">
                            <Filter className="w-4 h-4 mr-2" /> Filter
                        </Button>
                        <Button variant="outline" className="rounded-full border-gray-200 shadow-sm text-gray-600 font-medium h-10 px-4">
                            <ArrowUpDown className="w-4 h-4 mr-2" /> Sorting
                        </Button>
                        <Button variant="outline" className="rounded-full border-gray-200 shadow-sm text-gray-600 font-medium h-10 px-4">
                            <ListFilter className="w-4 h-4 mr-2" /> Type
                        </Button>
                        <Button variant="outline" className="rounded-full w-10 h-10 p-0 border-gray-200 shadow-sm text-gray-400">
                            <Plus className="w-4 h-4" />
                        </Button>
                    </div>

                    <TabsContent value="table" className="mt-0 flex-1 flex flex-col">
                        <div className="border border-gray-100 rounded-xl flex-1 shadow-[0_2px_10px_-2px_rgba(0,0,0,0.02)] overflow-hidden">
                            <Table>
                                <TableHeader className="bg-gray-50/50">
                                    <TableRow className="border-gray-100 hover:bg-transparent">
                                        <TableHead className="w-12 text-center pl-4"><Checkbox className="border-gray-300 rounded-[4px]" /></TableHead>
                                        <TableHead className="font-medium text-gray-900 h-11">
                                            Name <span className="text-gray-400 ml-1">↓</span>
                                        </TableHead>
                                        <TableHead className="w-32 font-medium text-gray-500 text-sm h-11">Status</TableHead>
                                        <TableHead className="w-40 font-medium text-gray-500 text-sm h-11 pr-4">Category</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {orders.map((order) => (
                                        <TableRow key={order.id} className="border-gray-100 hover:bg-gray-50/50">
                                            <TableCell className="pl-4">
                                                <Checkbox className="border-gray-300 rounded-[4px]" />
                                            </TableCell>
                                            <TableCell className="font-medium text-gray-900">
                                                <div className="flex items-center gap-3">
                                                    <div className={`w-6 h-6 rounded flex items-center justify-center ${order.iconColor}`}>
                                                        {order.icon === 'file' ? <FileText className="w-3 h-3" /> : order.icon === 'box' ? <FileBox className="w-3 h-3" /> : order.icon === 'bolt' ? <div className="text-[10px] font-bold">⚡</div> : <FileBox className="w-3 h-3" />}
                                                    </div>
                                                    {order.name}
                                                </div>
                                            </TableCell>
                                            <TableCell>
                                                <Badge variant="secondary" className={`border-none ${order.statusColor} hover:${order.statusColor} font-medium px-2.5 py-0.5 rounded-full`}>
                                                    {order.status}
                                                </Badge>
                                            </TableCell>
                                            <TableCell className="text-gray-500 text-sm pr-4">
                                                {order.category}
                                            </TableCell>
                                        </TableRow>
                                    ))}

                                </TableBody>
                            </Table>
                        </div>

                        <div className="py-4 flex justify-start items-cente w-fullr">
                            <Pagination className="justify-start m-0 w-full">
                                <PaginationContent className="gap-1 border border-gray-200 rounded-lg p-1 shadow-sm">
                                    <PaginationItem>
                                        <PaginationLink href="#" isActive className="w-8 h-8 rounded-md bg-gray-100 text-gray-900 border-none font-medium hover:bg-gray-200">1</PaginationLink>
                                    </PaginationItem>
                                    <PaginationItem>
                                        <PaginationLink href="#" className="w-8 h-8 rounded-md text-gray-600 bg-transparent border-none hover:bg-gray-50 font-medium">2</PaginationLink>
                                    </PaginationItem>
                                    <PaginationItem>
                                        <PaginationLink href="#" className="w-8 h-8 rounded-md text-gray-600 bg-transparent border-none hover:bg-gray-50 font-medium">3</PaginationLink>
                                    </PaginationItem>
                                    <PaginationItem>
                                        <PaginationLink href="#" className="w-8 h-8 rounded-md text-gray-600 bg-transparent border-none hover:bg-gray-50 font-medium">4</PaginationLink>
                                    </PaginationItem>
                                    <PaginationItem>
                                        <PaginationLink href="#" className="w-8 h-8 rounded-md text-gray-600 bg-transparent border-none hover:bg-gray-50 font-medium">5</PaginationLink>
                                    </PaginationItem>
                                    <PaginationItem>
                                        <PaginationLink href="#" className="w-8 h-8 rounded-md text-gray-600 bg-transparent border-none hover:bg-gray-50 font-medium">6</PaginationLink>
                                    </PaginationItem>
                                    <PaginationItem>
                                        <PaginationEllipsis className="w-8 h-8 text-gray-400" />
                                    </PaginationItem>
                                    <PaginationItem>
                                        <PaginationLink href="#" className="w-8 h-8 rounded-md text-gray-600 bg-transparent border-none hover:bg-gray-50 font-medium">24</PaginationLink>
                                    </PaginationItem>
                                    <PaginationItem>
                                        <PaginationNext href="#" className="h-8 rounded-md text-gray-600 bg-transparent border-none hover:bg-gray-50 pl-2 pr-3 font-medium" />
                                    </PaginationItem>
                                </PaginationContent>
                            </Pagination>
                        </div>
                    </TabsContent>

                    <TabsContent value="cards" className="mt-0 flex-1">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                            {orders.map((order) => (
                                <div key={`card-${order.id}`} className="bg-white border border-gray-100 p-5 rounded-xl shadow-[0_2px_10px_-2px_rgba(0,0,0,0.02)] flex flex-col gap-4">
                                    <div className="flex items-start justify-between">
                                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${order.iconColor}`}>
                                            {order.icon === 'file' ? <FileText className="w-5 h-5" /> : order.icon === 'box' ? <FileBox className="w-5 h-5" /> : order.icon === 'bolt' ? <div className="text-xl font-bold">⚡</div> : <FileBox className="w-5 h-5" />}
                                        </div>
                                        <MoreHorizontal className="w-5 h-5 text-gray-400" />
                                    </div>
                                    <div>
                                        <h3 className="font-medium text-gray-900 leading-tight mb-2 line-clamp-2" title={order.name}>{order.name}</h3>
                                        <p className="text-sm text-gray-500">{order.category}</p>
                                    </div>
                                    <div className="pt-2 border-t border-gray-100 flex items-center justify-between mt-auto">
                                        <Badge variant="secondary" className={`border-none ${order.statusColor} hover:${order.statusColor} font-medium px-2.5 py-0.5 rounded-full`}>
                                            {order.status}
                                        </Badge>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </TabsContent>

                    <TabsContent value="kanban" className="mt-0 flex-1">
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 h-full items-start">
                            {['To Do', 'In Progress', 'Review', 'Rejected'].map((status) => {
                                const columnOrders = orders.filter(o => o.status === status);
                                return (
                                    <div key={`kanban-${status}`} className="flex flex-col gap-4 bg-gray-50/50 p-4 rounded-xl min-h-[500px]">
                                        <div className="flex items-center justify-between mb-2">
                                            <h3 className="font-semibold text-gray-900 text-sm">{status} <span className="text-gray-400 font-normal ml-2">{columnOrders.length}</span></h3>
                                            <Button variant="ghost" size="icon" className="w-6 h-6 text-gray-400"><Plus className="w-4 h-4" /></Button>
                                        </div>
                                        <div className="flex flex-col gap-3">
                                            {columnOrders.map(order => (
                                                <div key={`kanban-item-${order.id}`} className="bg-white p-4 border border-gray-100 rounded-xl shadow-sm cursor-pointer hover:border-gray-200">
                                                    <div className="flex justify-between items-start mb-3 gap-2">
                                                        <Badge variant="secondary" className={`border-none ${order.statusColor} hover:${order.statusColor} font-medium px-2.5 py-0.5 rounded-full text-[10px] truncate max-w-[80%]`}>
                                                            {order.category}
                                                        </Badge>
                                                        <MoreHorizontal className="w-4 h-4 text-gray-400 shrink-0" />
                                                    </div>
                                                    <h4 className="font-medium text-gray-900 text-sm leading-snug mb-3 line-clamp-3 break-words" title={order.name}>{order.name}</h4>
                                                    <div className="flex items-center gap-2">
                                                        <div className={`w-5 h-5 rounded flex items-center justify-center shrink-0 ${order.iconColor}`}>
                                                            {order.icon === 'file' ? <FileText className="w-3 h-3" /> : order.icon === 'box' ? <FileBox className="w-3 h-3" /> : order.icon === 'bolt' ? <div className="text-[10px] font-bold">⚡</div> : <FileBox className="w-3 h-3" />}
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )
                            })}
                        </div>
                    </TabsContent>

                    <TabsContent value="list" className="mt-0 flex-1">
                        <div className="flex flex-col bg-white border border-gray-100 rounded-xl shadow-[0_2px_10px_-2px_rgba(0,0,0,0.02)]">
                            {orders.map((order, index) => (
                                <div key={`list-${order.id}`} className={`flex items-center justify-between p-4 hover:bg-gray-50/50 ${index !== orders.length - 1 ? 'border-b border-gray-100' : ''}`}>
                                    <div className="flex items-center gap-4 flex-1">
                                        <Checkbox className="border-gray-300 rounded-[4px]" />
                                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${order.iconColor}`}>
                                            {order.icon === 'file' ? <FileText className="w-4 h-4" /> : order.icon === 'box' ? <FileBox className="w-4 h-4" /> : order.icon === 'bolt' ? <div className="text-sm font-bold">⚡</div> : <FileBox className="w-4 h-4" />}
                                        </div>
                                        <div>
                                            <h4 className="font-medium text-gray-900 text-sm">{order.name}</h4>
                                            <p className="text-xs text-gray-500">{order.category}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-6">
                                        <Badge variant="secondary" className={`border-none ${order.statusColor} hover:${order.statusColor} font-medium px-2.5 py-0.5 rounded-full w-24 justify-center`}>
                                            {order.status}
                                        </Badge>
                                        <MoreHorizontal className="w-5 h-5 text-gray-400 cursor-pointer hover:text-gray-900" />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </TabsContent>
                </Tabs>
            </div>
        </main>
    );
}
