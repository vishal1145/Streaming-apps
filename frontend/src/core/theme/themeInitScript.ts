import { THEME_STORAGE_KEY } from "./themeStorage";

export const themeInitScript = `(function(){var theme="dark";try{if(localStorage.getItem(${JSON.stringify(THEME_STORAGE_KEY)})==="light")theme="light"}catch(error){}document.documentElement.classList.add(theme)})()`;
