
import { HREF_NAV_LIST } from "@/common"

export default function Footer() {
    return (
        <footer className="w-full border-t border-gray-300 bg-inherit text-sm text-gray-600">
            <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 py-6 md:flex-row">

                {/* Copyright */}
                <p className="text-center">
                    © {new Date().getFullYear()} Your Name.
                    All rights reserved.
                </p>

                {/* Social Media */}
                <div className="flex items-center gap-5">
                    {HREF_NAV_LIST.map((item) => (
                        <a
                            key={item.href}
                            href={item.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="transition-colors hover:text-black"
                        >
                            {item.name}
                        </a>
                    ))}
                </div>

            </div>
        </footer >
    );
}