import logo from './logo.svg';
import './App.css';
import AuthContext from './components/Auth/AuthContext';
import { useContext } from 'react';
import { themecont } from './components/common/Context/Themecontext';

function App() {
  const {theme} = useContext(themecont)

  return (
    <div className={`app ${theme}`}>
    <AuthContext/>
    </div>
  );
}

export default App;
