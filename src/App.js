import React from 'react'
import { BrowserRouter as Router ,Routes, Route } from 'react-router-dom'
import Signup from './Signup'
import Login from './Login'

function App() {
  return (
    <div>


      <Router>
        <Routes>
          <Route path = "/" element = {<Signup/>}></Route>
          <Route path = "/l" element = {<Login/>}></Route>
        </Routes>
      </Router>
     




    </div>
  );
}

export default App;
