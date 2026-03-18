import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './Components/Login/Login';
import Chat from './Components/Chat/Chat';
import { useStateValue } from './Components/ContextApi/StateProvider';
import './App.css';
import Sidebar from './Components/Sidebar/Sidebar';

const App = () => {
  const [{ user }] = useStateValue();

  return (
    <div className='app'>
      
        {!user ? (
          <Login />
        ) : (
          <div className='app-body'>
            <Router>
              <Sidebar />
              <Routes>
                <Route path='/' element={<Chat />} />
                <Route path='/rooms/:roomid' element={<Chat />} />
              </Routes>
            </Router>
          </div>
        )}
    </div>
  );
};

export default App;