import logo from './logo.svg';
import './App.css';
import { useContext } from 'react';
import Home from './components/Home';
import { ThemeContext } from './context/ThemeContext';
import NavBar from './components/NavBar';

function App() {
  const{theme}=useContext(ThemeContext);
  return (
    <div className={theme}>
     <NavBar/>
     <Home/>
    </div>
  );
}
export default App;
