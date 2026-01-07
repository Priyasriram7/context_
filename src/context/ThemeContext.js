import { createContext, useState } from "react";

export const ThemeContext = createContext();

const ThemeProvider =({children})=>{
    const[theme ,setTheme] = useState("light");

    //Func to change the theme
    //If current theme is light change to dark
    const toggleTheme = ()=>{
        setTheme(theme === "light"? "dark" : "light");

    }
    
    return(
        <ThemeContext.Provider value={{theme,toggleTheme}}>
            {children}
        </ThemeContext.Provider>
        
    )
}

export default ThemeProvider