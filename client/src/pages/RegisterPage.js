import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { registerUser } from '../slices/authSlice';
import { useNavigate, Link } from 'react-router-dom';

export default function RegisterPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { status, error } = useSelector((s) => s.auth);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  async function onSubmit(e) {
    e.preventDefault();
    const res = await dispatch(registerUser({ name, email, password }));
    if (res.type.endsWith('fulfilled')) {
      navigate('/');
    }
  }

  return (
    <div className="max-w-md mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Register</h1>
      <form onSubmit={onSubmit} className="space-y-3">
        <input className="w-full border p-2 rounded" placeholder="Name" value={name} onChange={(e)=>setName(e.target.value)} />
        <input className="w-full border p-2 rounded" placeholder="Email" type="email" value={email} onChange={(e)=>setEmail(e.target.value)} />
        <input className="w-full border p-2 rounded" placeholder="Password" type="password" value={password} onChange={(e)=>setPassword(e.target.value)} />
        <button disabled={status==='loading'} className="w-full bg-blue-600 text-white p-2 rounded">
          {status==='loading' ? 'Creating account...' : 'Register'}
        </button>
        {error && <div className="text-red-600 text-sm">{error}</div>}
      </form>
      <div className="mt-3 text-sm">Already have an account? <Link to="/login" className="text-blue-600">Login</Link></div>
    </div>
  );
}
