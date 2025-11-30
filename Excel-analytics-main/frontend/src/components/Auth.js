import React, { useState } from 'react';
import API from '../api/api';

export default function Auth({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [mode, setMode] = useState('login');

  const submit = async () => {
    try{
      if(mode === 'login'){
        const { data } = await API.post('/auth/login', { email, password });
        onLogin(data.token);
      } else {
        await API.post('/auth/register', { name, email, password });
        setMode('login');
      }
    }catch(e){ alert(e.response?.data?.message || e.message); }
  };
  return (
    <div>
      {mode==='register' && <input placeholder="Name" value={name} onChange={e=>setName(e.target.value)} />}
      <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
      <input placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
      <button onClick={submit}>{mode==='login' ? 'Login' : 'Register'}</button>
      <button onClick={()=>setMode(mode==='login' ? 'register' : 'login')}>Switch</button>
    </div>
  );
}