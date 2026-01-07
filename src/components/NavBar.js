import React, { useContext } from 'react'
import { AuthContext } from '../context/AuthContext'

const NavBar = () => {
    const {user,login,logout} = useContext(AuthContext);

  return (
    <div>
        {user?(
            <>
            <span> Welcom {user}</span>
            <button onClick={logout}>Logout</button>
            </>
        ): (
            <button onClick={() => login("Priya")}>Login</button>
        )}
    </div>
  )
}
export default NavBar
