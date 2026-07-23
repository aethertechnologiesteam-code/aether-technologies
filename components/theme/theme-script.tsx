const THEME_SCRIPT = `(function(){try{var key="aether-theme";var stored=localStorage.getItem(key);var preferDark=window.matchMedia("(prefers-color-scheme: dark)").matches;var isDark=stored==="dark"||(stored!=="light"&&preferDark);var root=document.documentElement;root.classList.toggle("dark",isDark);root.style.colorScheme=isDark?"dark":"light";var meta=document.querySelector('meta[name="theme-color"]');if(!meta){meta=document.createElement("meta");meta.setAttribute("name","theme-color");document.head.appendChild(meta);}meta.setAttribute("content",isDark?"#14171b":"#fafaf8");}catch(e){}})();`;

export function ThemeScript() {
  return (
    <script
      id="aether-theme-script"
      dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }}
    />
  );
}
