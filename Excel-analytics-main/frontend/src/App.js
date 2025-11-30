import React, { useState, useEffect } from 'react';
import UploadForm from './components/UploadForm';
import ChartView from './components/ChartView';
import Auth from './components/Auth';
import API from './api/api';

function App() {
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [dataset, setDataset] = useState(null);

  useEffect(()=> {
    API.defaults.headers.common['Authorization'] = token ? `Bearer ${token}` : '';
    localStorage.setItem('token', token || '');
  }, [token]);

  return (
    <div>
      {!token ? <Auth onLogin={(t)=>setToken(t)} /> : (
        <>
          <UploadForm onUploaded={(ds)=>setDataset(ds)} />
          {dataset && <ChartView dataset={dataset} />}
        </>
      )}
      {token && <button onClick={()=>{ setToken(null); localStorage.removeItem('token'); }}>Logout</button>}
    </div>
  );
}
export default App;