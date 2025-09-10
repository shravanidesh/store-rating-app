import { useState, useEffect } from 'react';
import { storeAPI, ratingAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

const Stores = () => {
  const [stores, setStores] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStore, setSelectedStore] = useState(null);
  const [rating, setRating] = useState(1);
  const { user } = useAuth();

  useEffect(() => {
    loadStores();
  }, []);

  const loadStores = async () => {
    try {
      const res = await storeAPI.getAll();
      setStores(res.data);
    } catch (err) {
      console.error('Error loading stores:', err);
    }
  };

  const submitRating = async (storeId) => {
    try {
      await ratingAPI.submit({ store_id: storeId, rating });
      alert('Rating submitted successfully!');
      loadStores(); // Refresh to show updated ratings
      setSelectedStore(null);
    } catch (err) {
      alert('Error submitting rating');
    }
  };

  const filteredStores = stores.filter(store =>
    store.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    store.address.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const containerStyle = {
    maxWidth: '800px',
    margin: '2rem auto',
    padding: '0 1rem'
  };

  const storeCardStyle = {
    border: '1px solid #ddd',
    borderRadius: '8px',
    padding: '1rem',
    marginBottom: '1rem',
    backgroundColor: '#f9f9f9'
  };

  const searchStyle = {
    width: '100%',
    padding: '0.75rem',
    border: '1px solid #ddd',
    borderRadius: '4px',
    marginBottom: '1rem'
  };

  return (
    <div style={containerStyle}>
      <h2>Store Listings</h2>
      
      <input
        style={searchStyle}
        type="text"
        placeholder="Search stores by name or address..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      {filteredStores.map(store => (
        <div key={store.id} style={storeCardStyle}>
          <h3>{store.name}</h3>
          <p><strong>Address:</strong> {store.address}</p>
          <p><strong>Email:</strong> {store.email}</p>
          <p><strong>Average Rating:</strong> {store.average_rating ? `${store.average_rating}/5` : 'No ratings yet'}</p>
          <p><strong>Total Ratings:</strong> {store.total_ratings}</p>
          
          {user && user.role === 'Normal User' && (
            <div style={{marginTop: '1rem'}}>
              <button 
                onClick={() => setSelectedStore(store.id)}
                style={{
                  padding: '0.5rem 1rem',
                  backgroundColor: '#2563eb',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer'
                }}
              >
                Rate Store
              </button>
              
              {selectedStore === store.id && (
                <div style={{marginTop: '1rem'}}>
                  <label>Your Rating: </label>
                  <select 
                    value={rating} 
                    onChange={(e) => setRating(parseInt(e.target.value))}
                    style={{margin: '0 0.5rem'}}
                  >
                    {[1,2,3,4,5].map(num => (
                      <option key={num} value={num}>{num}</option>
                    ))}
                  </select>
                  <button 
                    onClick={() => submitRating(store.id)}
                    style={{
                      padding: '0.25rem 0.5rem',
                      backgroundColor: '#10b981',
                      color: 'white',
                      border: 'none',
                      borderRadius: '4px',
                      cursor: 'pointer',
                      marginLeft: '0.5rem'
                    }}
                  >
                    Submit
                  </button>
                  <button 
                    onClick={() => setSelectedStore(null)}
                    style={{
                      padding: '0.25rem 0.5rem',
                      backgroundColor: '#ef4444',
                      color: 'white',
                      border: 'none',
                      borderRadius: '4px',
                      cursor: 'pointer',
                      marginLeft: '0.5rem'
                    }}
                  >
                    Cancel
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default Stores;