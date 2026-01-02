"use client";

import { useState } from "react";
import Link from "next/link";
import { EntityOption } from "@/services/data-service";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface BrowseClientProps {
    entities: EntityOption[];
}

export function BrowseClient({ entities }: BrowseClientProps) {
    const [search, setSearch] = useState("");

    const filtered = entities.filter(e =>
        e.name.toLowerCase().includes(search.toLowerCase()) ||
        e.label.toLowerCase().includes(search.toLowerCase())
    );

    const leaders = filtered.filter(e => e.type === 'leader');
    const countries = filtered.filter(e => e.type === 'country');

    return (
        <div className="container mx-auto py-12 min-h-screen">
            <div className="mb-8">
                <h1 className="text-4xl font-black tracking-tight mb-4">Browse Reports</h1>
                <p className="text-muted-foreground text-lg mb-6">Explore report cards for world leaders and nations.</p>

                <div className="relative max-w-xl">
                    <span className="absolute left-3 top-3 text-muted-foreground material-symbols-outlined">search</span>
                    <Input
                        className="pl-10 h-12 text-lg"
                        placeholder="Search for a leader or country..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>
            </div>

            <Tabs defaultValue="all" className="w-full">
                <TabsList className="mb-8">
                    <TabsTrigger value="all">All ({filtered.length})</TabsTrigger>
                    <TabsTrigger value="leaders">Leaders ({leaders.length})</TabsTrigger>
                    <TabsTrigger value="countries">Countries ({countries.length})</TabsTrigger>
                </TabsList>

                <TabsContent value="all" className="space-y-8">
                    {leaders.length > 0 && (
                        <section>
                            <h2 className="text-xl font-bold mb-4 opacity-80">Leaders</h2>
                            <Grid items={leaders} />
                        </section>
                    )}
                    {countries.length > 0 && (
                        <section>
                            <h2 className="text-xl font-bold mb-4 opacity-80">Countries</h2>
                            <Grid items={countries} />
                        </section>
                    )}
                </TabsContent>

                <TabsContent value="leaders">
                    <Grid items={leaders} />
                </TabsContent>

                <TabsContent value="countries">
                    <Grid items={countries} />
                </TabsContent>
            </Tabs>
        </div>
    );
}

function Grid({ items }: { items: EntityOption[] }) {
    if (items.length === 0) return <div className="text-muted-foreground italic">No results found.</div>;

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {items.map(item => (
                <Link key={item.id} href={item.type === 'leader' ? `/leader/${item.id}` : `/country/${item.id}`}>
                    <Card className="hover:shadow-md transition-all cursor-pointer h-full border-2 hover:border-primary/20">
                        <CardContent className="p-6 flex flex-col items-center text-center gap-4">
                            <div className="w-24 h-24 rounded-full overflow-hidden bg-muted relative border-4 border-background shadow-sm">
                                {item.imageUrl ? (
                                    <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center text-3xl font-bold opacity-20">
                                        {item.name[0]}
                                    </div>
                                )}
                            </div>
                            <div>
                                <h3 className="font-bold text-lg leading-tight mb-1">{item.name}</h3>
                                <div className="text-xs uppercase tracking-wider font-semibold text-muted-foreground flex items-center justify-center gap-1">
                                    {item.type === 'leader' ? <span className="material-symbols-outlined text-sm">person</span> : <span className="material-symbols-outlined text-sm">flag</span>}
                                    {item.type}
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </Link>
            ))}
        </div>
    );
}
