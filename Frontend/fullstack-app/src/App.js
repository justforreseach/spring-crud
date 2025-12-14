import './App.css';
import NavBar from './Layout/NavBar';
import Home from './Pages/Home';
import AddUser from './Pages/AddUser';
import {BrowserRouter as Router, Route, Routes} from 'react-router-dom';
import EditUser from './Users/EditUser';
import ViewUser from './Users/ViewUser';
// import 'bootstrap/dist/css/bootstrap.min.css';
// import 'bootstrap/dist/js/bootstrap.bundle.min.js';

function App() {
  return (
    <div className="App">
      <Router>
        <NavBar/>
        <Routes>
          <Route exact path='/' element={<Home/>}/>
          <Route exact path='/adduser' element={<AddUser/>}/>
          <Route exact path='/edituser/:id' element={<EditUser/>}/>
          <Route exact path='/viewuser/:id' element={<ViewUser/>}/>
        </Routes>
      </Router>
    </div>
  );
}

export default App;
