
/** ---------------------- GLOBAL VARIABLES ---------------------- **/

export var APP_MAIN_TITLE: string = "Jacob Robert Pratt";


/** ---------------------- HREFS ---------------------- **/

export var HREF_HOME: string = "https://www.jacobrobertpratt.com/";
if (process.env.NODE_ENV === 'development') {
    HREF_HOME = "http://localhost:3000/";
}

export var HREF_PROJECTS: string = "main_proj_card_list";

// Used for client side routing
import path from 'path';
export const PATH_ROOT_APP = path.join(process.cwd(), "app");

export var HREF_LINKEDIN: string = "https://www.linkedin.com/in/jacobrobertpratt/";
export var HREF_GITHUB: string = "https://github.com/jacobrobertpratt/";

export const HREF_NAV_LIST = [
    { name: "Home", href: HREF_HOME }
];

/** ---------------------- STYLES ---------------------- **/

// export const HeaderTitleStyle = {
//     classname: "text-4xl font-bold"
// }

// const head_classname: string = "sticky top-0 z-50 w-full bg-green-500";
// const nav_classname: string = "container mx-auto flex items-center justify-center";
// const link_classname: string = "hover:text-blue-500 text-white font-bold text-lg";

// const footer_classname: string = "container mx-auto px-4 flex flex-col md:flex-row justify-between items-center";
// const nav_classname: string = "flex space-x-6 text-sm";
// const link_classname: string = "hover:text-gray-400 p-2";