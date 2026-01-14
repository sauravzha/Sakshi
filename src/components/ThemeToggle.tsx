import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const ThemeToggle = () => {
    const [isDark, setIsDark] = useState(false);

    useEffect(() => {
        // Check local storage or system preference
        const savedTheme = localStorage.getItem("theme");
        const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

        if (savedTheme === "dark" || (!savedTheme && systemPrefersDark)) {
            setIsDark(true);
            document.documentElement.classList.add("dark");
        } else {
            setIsDark(false);
            document.documentElement.classList.remove("dark");
        }
    }, []);

    const toggleTheme = () => {
        if (isDark) {
            document.documentElement.classList.remove("dark");
            localStorage.setItem("theme", "light");
            setIsDark(false);
        } else {
            document.documentElement.classList.add("dark");
            localStorage.setItem("theme", "dark");
            setIsDark(true);
        }
    };

    return (
        <motion.button
            onClick={toggleTheme}
            className="fixed top-6 right-6 z-50 w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 shadow-lg flex items-center justify-center text-foreground hover:bg-white/20 transition-colors"
            whileHover={{ scale: 1.1, rotate: 15 }}
            whileTap={{ scale: 0.9 }}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            aria-label="Toggle theme"
        >
            <div className="relative w-6 h-6">
                <motion.div
                    initial={false}
                    animate={{ scale: isDark ? 1 : 0, rotate: isDark ? 0 : 90, opacity: isDark ? 1 : 0 }}
                    className="absolute inset-0"
                >
                    <Moon className="w-6 h-6 text-indigo-300 fill-indigo-300/20" />
                </motion.div>
                <motion.div
                    initial={false}
                    animate={{ scale: isDark ? 0 : 1, rotate: isDark ? -90 : 0, opacity: isDark ? 0 : 1 }}
                    className="absolute inset-0"
                >
                    <Sun className="w-6 h-6 text-amber-500 fill-amber-500/20" />
                </motion.div>
            </div>
        </motion.button>
    );
};

export default ThemeToggle;
