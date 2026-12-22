// "use client"

import Link from "next/link";

import type { SVGProps } from "react";
import { HREF_HOME } from "@/common";

export function ProjectTextLink(props: SVGProps<SVGSVGElement>) {

	const urlstr: string = "" + HREF_HOME + "#start_of_project_cards";

	let className = "font-bold";
	if (("className" in props) && (typeof props.className === 'string')) {
		className += " " + props.className;
	}
	return (
		<Link
			href={urlstr}
			className={className} >
			PROJECTS
		</Link >
	);
}

