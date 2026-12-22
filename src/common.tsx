
/** ---------------------- GLOBAL VARIABLES ---------------------- **/

export var APP_MAIN_TITLE: string = "Jacob Robert Pratt";

// export var APP_ROOT_HREF: string = "/";
export var APP_ROOT_HREF: string = "https://www.jacobrobertpratt.com/";
if (process.env.NODE_ENV === 'development') {
    APP_ROOT_HREF = "http://localhost:3000/";

}
// export var APP_ROOT_HREF: string = "http://localhost:3000/";
export var APP_PROJ_ID: string = "main_proj_card_list";


/** ---------------------- PATH ---------------------- **/

// Used for client side routing
import path from 'path';
export const PATH_ROOT_APP = path.join(process.cwd(), "app");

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