import logo from './logo.svg';
import './App.css';
import '../node_modules/bootstrap/dist/css/bootstrap.min.css';
import Auth from './Auth';
import Addproduct from './Addproduct';

function App() {
  return (
    <div className="App">
      <Auth/>
      <Addproduct/>
    </div>
  );
}

export default App;
