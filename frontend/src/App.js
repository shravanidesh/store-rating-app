import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Login from './components/Login';
import Register from './components/Register';
import Stores from './components/Stores';
import Dashboard from './components/Dashboard';
import MyStores from './components/MyStores';
import ProtectedRoute from './components/ProtectedRoute';

const Home = () => (
  <div style={{textAlign: 'center', padding: '3rem'}}>
    <h1>Welcome to Store Rating System</h1>
    <p>Rate and discover the best stores in your area!</p>
  </div>
);

function App() {
  return (
    <AuthProvider>
      <Router>
        <div>
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route 
              path="/stores" 
              element={
                <ProtectedRoute>
                  <Stores />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/admin" 
              element={
                <ProtectedRoute roles={['System Administrator']}>
                  <Dashboard />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/my-stores" 
              element={
                <ProtectedRoute roles={['Store Owner']}>
                  <MyStores />
                </ProtectedRoute>
              } 
            />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
