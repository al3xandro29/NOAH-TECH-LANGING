import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [dark, setDark] = useState(false);

  // CARGAR TEMA GUARDADO
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark") {
      setDark(true);
      document.documentElement.classList.add("dark");
    }
  }, []);

  // ACTUALIZAR TEMA
  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [dark]);

  return (
    <button
      onClick={() => setDark(!dark)}
      className="
        fixed
        bottom-6
        right-6
        w-14
        h-14
        rounded-full
        bg-white/90
        dark:bg-slate-900/90
        backdrop-blur-xl
        border
        border-slate-200
        dark:border-slate-700
        shadow-2xl
        flex
        items-center
        justify-center
        transition-all
        duration-300
        hover:scale-110
        hover:rotate-12
        z-50
      "
    >
      {dark ? (
        <Sun className="text-yellow-400" size={22} />
      ) : (
        <Moon className="text-slate-700" size={22} />
      )}
    </button>
  );
}

/*import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [dark]);

  return (
    <button
      onClick={() => setDark(!dark)}
      className="
        fixed bottom-6 right-6
        w-14 h-14
        rounded-full
        bg-white dark:bg-slate-900
        border border-slate-200 dark:border-slate-700
        shadow-lg
        flex items-center justify-center
        transition-all duration-300
        hover:scale-110
        z-50
      "
    >
      {dark ? (
        <Sun className="text-yellow-400" />
      ) : (
        <Moon className="text-slate-700" />
      )}
    </button>
  );
}*/