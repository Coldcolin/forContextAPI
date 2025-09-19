import { createContext } from 'react';
import { useState } from 'react';

const StateContext = createContext(null);


const StateProvider=({ children}) => {
    const [activeState, setActiveState] = useState("Website Essentials")


    return(
        <StateContext.Provider value={{activeState, setActiveState}}>
            {children}
        </StateContext.Provider>
    )
};

export { StateContext, StateProvider };