// "use client"

import Link from "next/link";

import type { SVGProps } from "react";
import { HREF_HOME } from "@/common";


export function HomeLink(props: SVGProps<SVGSVGElement>) {
	let className = "font-bold";
	if (("className" in props) && (typeof props.className === 'string')) {
		className += " " + props.className;
	}
	return (
		<Link
			href={HREF_HOME}
			className={className}>
			HOME
		</Link>
	);
}

