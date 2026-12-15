/** Same values as --bg in globals.css; the browser UI color follows the active theme. */
export const themeColors = { dark: "#0a0a0b", light: "#fafafa" } as const;

/** Runs before first paint so the light theme never flashes dark. */
export const themeScript = `try{if(localStorage.getItem('theme')==='light'){document.documentElement.dataset.theme='light';var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute('content','${themeColors.light}')}}catch(e){}`;
