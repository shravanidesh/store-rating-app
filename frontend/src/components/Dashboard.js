import { useState, useEffect } from 'react';
import { dashboardAPI, userAPI, storeAPI } from '../services/api';

const Dashboard = () => {
  const [stats, setStats] = useState({});
  const [users, setUsers] = useState([]);
  const [stores, setStores] = useState([]);
  const [newStore, setNewStore] = useState({ name: '', email: '', address: '', owner_id: '' });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [statsRes, usersRes, storesRes] = await Promise.all([
        dashboardAPI.getStats(),
        userAPI.getAll(),
        storeAPI.getAll()
      ]);
      setStats(statsRes.data);
      setUsers(usersRes.data);
      setStores(storesRes.data);
    } catch (err) {
      console.error('Error loading dashboard data:', err);
    }
  };

  const createStore = async (e) => {
    e.preventDefault();
    try {
      await storeAPI.create(newStore);
      alert('Store created successfully!');
      setNewStore({ name: '', email: '', address: '', owner_id: '' });
      loadData();
    } catch (err) {
      alert('Error creating store');
    }
  };

  const containerStyle = {
    maxWidth: '1000px',
    margin: '2rem auto',
    padding: '0 1rem'
  };

  const cardStyle = {
    border: '1px solid #ddd',
    borderRadius: '8px',
    padding: '1.5rem',
    marginBottom: '1rem',
    backgroundColor: '#f9f9f9'
  };

  const statsStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '1rem',
    marginBottom: '2rem'
  };

  const inputStyle = {
    width: '100%',
    padding: '0.5rem',
    border: '1px solid #ddd',
    borderRadius: '4px',
    marginBottom: '1rem'
  };

  return (
    <div style={containerStyle}>
      <h2>Admin Dashboard</h2>
      
      {/* Stats Cards */}
      <div style={statsStyle}>
        <div style={{...cardStyle, textAlign: 'center'}}>
          <h3>{stats.totalUsers}</h3>
          <p>Total Users</p>
        </div>
        <div style={{...cardStyle, textAlign: 'center'}}>
          <h3>{stats.totalStores}</h3>
          <p>Total Stores</p>
        </div>
        <div style={{...cardStyle, textAlign: 'center'}}>
          <h3>{stats.totalRatings}</h3>
          <p>Total Ratings</p>
        </div>
      </div>

      {/* Create Store Form */}
      <div style={cardStyle}>
        <h3>Add New Store</h3>
        <form onSubmit={createStore}>
          <input
            style={inputStyle}
            type="text"
            placeholder="Store Name"
            value={newStore.name}
            onChange={(e) => setNewStore({...newStore, name: e.target.value})}
            required
          />
          <input
            style={inputStyle}
            type="email"
            placeholder="Store Email"
            value={newStore.email}
            onChange={(e) => setNewStore({...newStore, email: e.target.value})}
            required
          />
          <input
            style={inputStyle}
            type="text"
            placeholder="Store Address"
            value={newStore.address}
            onChange={(e) => setNewStore({...newStore, address: e.target.value})}
            required
          />
          <select
            style={inputStyle}
            value={newStore.owner_id}
            onChange={(e) => setNewStore({...newStore, owner_id: e.target.value})}
          >
            <option value="">Select Store Owner (Optional)</option>
            {users.filter(u => u.role === 'Store Owner').map(user => (
              <option key={user.id} value={user.id}>{user.name} - {user.email}</option>
            ))}
          </select>
          <button type="submit" style={{
            padding: '0.75rem 1.5rem',
            backgroundColor: '#2563eb',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}>
            Create Store
          </button>
        </form>
      </div>

      {/* Users List */}
      <div style={cardStyle}>
        <h3>All Users</h3>
        <div style={{overflowX: 'auto'}}>
          <table style={{width: '100%', borderCollapse: 'collapse'}}>
            <thead>
              <tr style={{borderBottom: '2px solid #ddd'}}>
                <th style={{padding: '0.5rem', textAlign: 'left'}}>Name</th>
                <th style={{padding: '0.5rem', textAlign: 'left'}}>Email</th>
                <th style={{padding: '0.5rem', textAlign: 'left'}}>Role</th>
                <th style={{padding: '0.5rem', textAlign: 'left'}}>Address</th>
              </tr>
            </thead>
            <tbody>
              {users.map(user => (
                <tr key={user.id} style={{borderBottom: '1px solid #eee'}}>
                  <td style={{padding: '0.5rem'}}>{user.name}</td>
                  <td style={{padding: '0.5rem'}}>{user.email}</td>
                  <td style={{padding: '0.5rem'}}>{user.role}</td>
                  <td style={{padding: '0.5rem'}}>{user.address}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;