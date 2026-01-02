"use client"

import { useRouter } from "next/navigation"
import { useState } from "react"

export function SearchBar({ className }: { className?: string }) {
    const router = useRouter()
    const [query, setQuery] = useState("")

    const handleSearch = () => {
        if (query.trim()) {
            router.push(`/browse?q=${encodeURIComponent(query)}`)
        } else {
            router.push('/browse')
        }
    }

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === "Enter") {
            handleSearch()
        }
    }

    return (
        <div className={`relative flex flex-col w-full group ${className}`}>
            <div className="flex w-full items-center rounded-2xl h-12 bg-card shadow-sm border border-border focus-within:border-primary/50 focus-within:ring-2 focus-within:ring-primary/20 transition-all overflow-hidden cursor-text" onClick={() => document.getElementById('search-input')?.focus()}>
                <div className="text-muted-foreground flex items-center justify-center pl-4 cursor-pointer" onClick={handleSearch}>
                    <span className="material-symbols-outlined">search</span>
                </div>
                <input
                    id="search-input"
                    className="flex w-full min-w-0 flex-1 resize-none bg-transparent border-none focus:outline-0 focus:ring-0 h-full placeholder:text-muted-foreground px-3 text-base font-normal text-foreground"
                    placeholder="Search leaders, countries..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onKeyDown={handleKeyDown}
                />
                <div className="pr-4 text-muted-foreground cursor-pointer hover:text-primary transition-colors" onClick={handleSearch}>
                    <span className="material-symbols-outlined" style={{ fontSize: "20px" }}>arrow_forward</span>
                </div>
            </div>
        </div>
    )
}
