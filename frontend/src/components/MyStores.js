import { useState, useEffect } from 'react';
import { storeAPI, ratingAPI } from '../services/api';

const MyStores = () => {
  const [stores, setStores] = useState([]);
  const [selectedStore, setSelectedStore] = useState(null);
  const [storeRatings, setStoreRatings] = useState([]);

  useEffect(() => {
    loadMyStores();
  }, []);

  const loadMyStores = async () => {
    try {
      const res = await storeAPI.getMyStores();
      setStores(res.data);
    } catch (err) {
      console.error('Error loading stores:', err);
    }
  };

  const viewStoreRatings = async (storeId) => {
    try {
      const res = await ratingAPI.getStoreRatings(storeId);
      setStoreRatings(res.data);
      setSelectedStore(storeId);
    } catch (err) {
      console.error('Error loading ratings:', err);
    }
  };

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

  return (
    <div style={containerStyle}>
      <h2>My Stores</h2>
      
      {stores.length === 0 ? (
        <p>No stores assigned to you yet. Contact administrator.</p>
      ) : (
        stores.map(store => (
          <div key={store.id} style={storeCardStyle}>
            <h3>{store.name}</h3>
            <p><strong>Address:</strong> {store.address}</p>
            <p><strong>Email:</strong> {store.email}</p>
            <p><strong>Average Rating:</strong> {store.average_rating ? `${store.average_rating}/5` : 'No ratings'}</p>
            <p><strong>Total Ratings:</strong> {store.total_ratings}</p>
            
            <button 
              onClick={() => viewStoreRatings(store.id)}
              style={{
                padding: '0.5rem 1rem',
                backgroundColor: '#2563eb',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer'
              }}
            >
              View Ratings
            </button>

            {selectedStore === store.id && (
              <div style={{marginTop: '1rem', border: '1px solid #ccc', padding: '1rem', borderRadius: '4px'}}>
                <h4>Customer Ratings:</h4>
                {storeRatings.length === 0 ? (
                  <p>No ratings yet.</p>
                ) : (
                  storeRatings.map((rating, index) => (
                    <div key={index} style={{padding: '0.5rem 0', borderBottom: '1px solid #eee'}}>
                      <strong>{rating.user_name}</strong> rated: {rating.rating}/5
                      <span style={{color: '#666', fontSize: '0.9em', marginLeft: '1rem'}}>
                        {new Date(rating.created_at).toLocaleDateString()}
                      </span>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        ))
      )}
    </div>
  );
};

export default MyStores;