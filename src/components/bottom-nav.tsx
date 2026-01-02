"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

export function BottomNav() {
    const pathname = usePathname()

    const isActive = (path: string) => pathname === path

    return (
        <nav className="fixed bottom-0 w-full z-40 bg-background/80 backdrop-blur-lg border-t border-border pb-safe md:hidden">
            <div className="flex justify-between items-center px-6 h-16 max-w-md mx-auto">
                <Link
                    href="/"
                    className={`flex flex-col items-center justify-center w-12 gap-1 ${isActive('/') ? 'text-primary' : 'text-muted-foreground hover:text-primary transition-colors'}`}
                >
                    <span className={`material-symbols-outlined ${isActive('/') ? 'fill-current' : ''}`}>home</span>
                    <span className="text-[10px] font-medium">Home</span>
                </Link>
                <Link
                    href="/browse"
                    className={`flex flex-col items-center justify-center w-12 gap-1 ${isActive('/browse') ? 'text-primary' : 'text-muted-foreground hover:text-primary transition-colors'}`}
                >
                    <span className="material-symbols-outlined">search</span>
                    <span className="text-[10px] font-medium">Browse</span>
                </Link>
                <Link
                    href="/compare"
                    className={`flex flex-col items-center justify-center w-12 gap-1 ${isActive('/compare') ? 'text-primary' : 'text-muted-foreground hover:text-primary transition-colors'}`}
                >
                    <span className="material-symbols-outlined">compare_arrows</span>
                    <span className="text-[10px] font-medium">Compare</span>
                </Link>
                <Link
                    href="/settings"
                    className={`flex flex-col items-center justify-center w-12 gap-1 ${isActive('/settings') ? 'text-primary' : 'text-muted-foreground hover:text-primary transition-colors'}`}
                >
                    <span className="material-symbols-outlined">settings</span>
                    <span className="text-[10px] font-medium">Settings</span>
                </Link>
            </div>
        </nav>
    )
}
