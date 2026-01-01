"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

export function Header() {
    const pathname = usePathname()

    const isActive = (path: string) => pathname === path

    return (
        <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-md border-b border-border">
            <div className="flex items-center p-4 justify-between container mx-auto">
                <div className="flex items-center gap-6">
                    <Link href="/" className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-primary" style={{ fontSize: "28px" }}>public</span>
                        <h2 className="text-lg font-bold leading-tight tracking-tight">#CivicReportCard</h2>
                    </Link>

                    {/* Desktop Nav */}
                    <nav className="hidden md:flex items-center gap-6">
                        {[
                            { href: "/", label: "Home" },
                            { href: "/compare", label: "Compare" },
                            { href: "/methodology", label: "Methodology" },
                            { href: "/settings", label: "Settings" },
                        ].map((route) => (
                            <Link
                                key={route.href}
                                href={route.href}
                                className={`text-sm font-medium transition-colors hover:text-primary ${isActive(route.href) ? "text-foreground" : "text-muted-foreground"
                                    }`}
                            >
                                {route.label}
                            </Link>
                        ))}
                    </nav>
                </div>

                <div className="flex items-center justify-end gap-4">
                    <span className="material-symbols-outlined text-muted-foreground cursor-pointer" style={{ fontSize: "24px" }}>notifications</span>
                    <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-primary to-blue-400 p-[2px]">
                        <img
                            alt="User Profile"
                            className="rounded-full w-full h-full object-cover border-2 border-background"
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCgDVGOGXcFiGkAuGepPgV7ge4EXV0OJkDcafiW9QNsj54ViirL0O1qOWd4DGnxeNeJ77IDey38y27cyCzvPuNWYjVLkQwqgRLVjg7z5gRYPIF5_d9NOr3b480UCI2_19LkVcsi3ZVw6HN-I77DOehYg0QJ4TqG3UK-pnv8T1WQoko8jFpOAHhn9NxwEnO-iuVnP4IiIiXB2BDHhBAkTBRCRpk56dds2DgeZpQNiR61E7p_GsLHwX1DvbNl1wrJnjtoljHcmwkpFJ_L"
                        />
                    </div>
                </div>
            </div>
        </header>
    )
}
