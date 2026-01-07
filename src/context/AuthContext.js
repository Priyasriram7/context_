
import { createContext, useState }from "react";
//create a context onj for authentication
//This will stor and share login data globally

export const AuthContext = createContext();

const AuthProvider=({children}) => {

    // create a state to stor the login info
    const[user,setuser]= useState(null);

    //Func to login
    const login=(name)=>{
        setuser(name);
    }

    //Func to logout
    const logout=() =>{
        setuser(null);
    }

    return(

        <AuthContext.Provider value={{user,login,logout}}>
            {/* All wrapped components can access */}

            {children} 
            
        </AuthContext.Provider>
    )
}
export default AuthProvider