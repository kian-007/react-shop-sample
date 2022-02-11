import React,{useState, createContext} from 'react';

export const ThemeContext = createContext();
const ThemeContextProvider = (props) =>{
    const theme = {
        green: {
            color: "rgb(51, 255, 170)",
        },
        blue: {
            color: "rgb(119, 175, 255)",
        }
    }
    const [activeTheme, setActiveTheme] = useState('blue')
    return(
        <ThemeContext.Provider value={{...props, theme: theme[activeTheme], activeTheme, setActiveTheme}}>
            {props.children}
        </ThemeContext.Provider>
    )
}

export default ThemeContextProvider;