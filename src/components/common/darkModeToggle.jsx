import useDarkMode from "../../hooks/useDarkMode"

const DarkModeToggle = () => {
    
    const [darkMode, setDarkMode] = useDarkMode();

    return (
        <button className="border px-3 py-1 rounded" onClick={() => {
            setDarkMode(!darkMode)
        }}>
            {darkMode ? 'Light' : 'dark'}
        </button>
    );
};

export default DarkModeToggle;