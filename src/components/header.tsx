"use client";

// import { HomeIcon } from "./icons/home";
// import { GitHubIcon } from "./icons/github";
// import { LinkedInIcon } from "./icons/linkedin";
// import { FolderIcon } from "./icons/folder";

import { APP_MAIN_TITLE, HREF_HOME, HREF_NAV_LIST } from "@/common";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

export default function Header() {

    const headerRef = useRef<HTMLElement>(null);
    const menuRef = useRef<HTMLElement>(null);
    const menuButtonRef = useRef<HTMLButtonElement>(null);

    const [offset, setOffset] = useState(0);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        let previousScrollY = Math.max(0, window.scrollY);

        const handleScroll = () => {
            const currentScrollY = Math.max(0, window.scrollY);
            const scrollDelta = currentScrollY - previousScrollY;
            const headerHeight = headerRef.current?.offsetHeight ?? 0;

            if (currentScrollY === 0) {
                setOffset(0);
            } else {
                setOffset((previousOffset) =>
                    Math.min(
                        0,
                        Math.max(
                            -headerHeight,
                            previousOffset - scrollDelta
                        )
                    )
                );
            }

            // Close the mobile menu when scrolling down.
            if (scrollDelta > 0) {
                setMenuOpen(false);
            }

            previousScrollY = currentScrollY;
        };

        window.addEventListener("scroll", handleScroll, {
            passive: true,
        });

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    useEffect(() => {
        if (!menuOpen) {
            return;
        }

        const handleOutsideClick = (event: MouseEvent) => {
            const target = event.target;

            if (!(target instanceof Node)) {
                return;
            }

            const clickedInsideMenu = menuRef.current?.contains(target);
            const clickedInsideButton = menuButtonRef.current?.contains(target);

            if (!clickedInsideMenu && !clickedInsideButton) {
                setMenuOpen(false);
            }
        };

        document.addEventListener("click", handleOutsideClick);

        return () => {
            document.removeEventListener("click", handleOutsideClick);
        };
    }, [menuOpen]);

    return (
        <header
            ref={headerRef}
            style={{ top: offset }}
            className="sticky z-50 w-full border-b border-gray-300 bg-inherit text-sm text-gray-600"
            onKeyDown={(event) => {
                if (event.key === "Escape") {
                    setMenuOpen(false);
                }
            }}
        >
            <div className="relative mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-6 bg-inherit">

                {/* Website Title */}
                <Link
                    href={HREF_HOME}
                    className="text-lg font-semibold text-gray-800"
                    onClick={() => setMenuOpen(false)}
                >
                    {APP_MAIN_TITLE}
                </Link>

                {/* Mobile Menu Button */}
                <button
                    ref={menuButtonRef}
                    type="button"
                    onClick={() => setMenuOpen((previous) => !previous)}
                    aria-label={menuOpen ? "Close menu" : "Open menu"}
                    aria-expanded={menuOpen}
                    aria-controls="mobile-navigation"
                    className="relative flex h-8 w-8 flex-col items-center justify-center md:hidden"
                >
                    <span
                        className={`
                            absolute h-0.5 w-6 bg-gray-600
                            transition-transform duration-200
                            ${menuOpen ? "rotate-45" : "-translate-y-1.5"}
                        `}
                    />

                    <span
                        className={`
                            absolute h-0.5 w-6 bg-gray-600
                            transition-opacity duration-200
                            ${menuOpen ? "opacity-0" : "opacity-100"}
                        `}
                    />

                    <span
                        className={`
                            absolute h-0.5 w-6 bg-gray-600
                            transition-transform duration-200
                            ${menuOpen ? "-rotate-45" : "translate-y-1.5"}
                        `}
                    />
                </button>

                {/* Desktop Navigation */}
                <nav
                    className="hidden items-center gap-5 md:flex"
                    aria-label="Main navigation"
                >
                    {HREF_NAV_LIST.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className="transition-colors hover:text-black"
                        >
                            {item.name}
                        </Link>
                    ))}
                </nav>

                {/* Mobile Navigation - Dropdown */}
                <nav
                    ref={menuRef}
                    id="mobile-navigation"
                    aria-label="Mobile navigation"
                    aria-hidden={!menuOpen}
                    className={`
                        absolute right-6 top-full w-48
                        grid rounded-b-md border border-gray-300
                        bg-inherit shadow-md
                        transition-[grid-template-rows,opacity,visibility]
                        duration-300 ease-in-out
                        motion-reduce:transition-none
                        md:hidden
                        ${menuOpen
                            ? "visible grid-rows-[1fr] opacity-100"
                            : "invisible grid-rows-[0fr] opacity-0 pointer-events-none"
                        }
                    `}
                >
                    <div className="min-h-0 overflow-hidden">
                        <div className="flex flex-col">
                            {HREF_NAV_LIST.map((item) => (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    tabIndex={menuOpen ? 0 : -1}
                                    onClick={() => setMenuOpen(false)}
                                    className="px-5 py-3 transition-colors hover:bg-gray-100 hover:text-black"
                                >
                                    {item.name}
                                </Link>
                            ))}
                        </div>
                    </div>
                </nav>

            </div>
        </header>
    );
}