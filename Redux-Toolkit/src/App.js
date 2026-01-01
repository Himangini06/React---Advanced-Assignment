import logo from './logo.svg';
import './App.css';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import DIsplayusers from './DIsplayusers';
import Addusers from './Addusers'
import Editusers from './Editusers'
import '../node_modules/bootstrap/dist/css/bootstrap.css'
import Counter from './Counter';


function App() {
  return (
    <div className="App">
      <BrowserRouter>
      <Routes>
        <Route path='/' element={<DIsplayusers/>}></Route>
        <Route path='/add' element={<Addusers/>}></Route>
        <Route path='/edit/:id' element={<Editusers/>}></Route>
        
        </Routes></BrowserRouter>
       <Counter/>
    </div>
  );
}

export default App;
