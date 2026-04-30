import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from 'react-router-dom';
import FeedbackForm from './components/FeedbackForm';
import FeedbackList from './components/FeedbackList';
import AdminLogin from './components/AdminLogin';

function NavBar({ isAdmin, setIsAdmin }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    setIsAdmin(false);
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="logo">EduFeedback</div>
      <div className="nav-links">
        <Link to="/" className="nav-btn">Submit Feedback</Link>
        {isAdmin ? (
          <>
            <Link to="/admin" className="nav-btn">Dashboard</Link>
            <button onClick={handleLogout} className="nav-btn">Logout</button>
          </>
        ) : (
          <Link to="/login" className="nav-btn">Admin Login</Link>
        )}
      </div>
    </nav>
  );
}

function App() {
  const [isAdmin, setIsAdmin] = useState(false);

  return (
    <Router>
      <div className="app-container">
        <NavBar isAdmin={isAdmin} setIsAdmin={setIsAdmin} />
        <main>
          <Routes>
            <Route path="/" element={<FeedbackForm />} />
            <Route path="/login" element={<AdminLogin setIsAdmin={setIsAdmin} />} />
            <Route 
              path="/admin" 
              element={isAdmin ? <FeedbackList /> : <AdminLogin setIsAdmin={setIsAdmin} />} 
            />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
