import { Link, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';

function Login() {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState(null);

    const users = useSelector(state => state.userList.users);
    const handleLogin = (e) => {
        e.preventDefault();

        if(!email) {
            setMessage('Ingresa tu email');
            return;
        }
        
        const existingUser = users.find(u => u.email === email);
        if(!existingUser) {
            setMessage('Usuario no registrado');
            return;
        }
        
        localStorage.setItem('token', JSON.stringify(email));
        navigate('/');
    }

    useEffect(() => {
        const token = JSON.parse(localStorage.getItem('token'));
        if(!token) return;
        navigate('/');
    }, []);

    return (
        <div className='min-h-screen bg-gradient-to-r from-white to-blue-200 flex justify-center items-center'>
            <div className='min-w-70 bg-white px-6 py-10 mt-10 rounded-sm shadow-xl'>
                <h1 className='text-gray-600 font-bold mb-6 text-xl'>Login</h1>

                <form onSubmit={handleLogin} className='flex flex-col'>
                    <label htmlFor="email" className='text-gray-600 font-semibold text-sm'>Email</label>
                    <input
                        type='email' 
                        id='email'
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        aria-label='Ingresa tu email'
                        className='w-full py-1 px-2 border-1 border-gray-300 rounded-sm focus:outline-gray-500'
                    />
                    {message && <h1 className='text-red-500 font-semibold text-sm'>{message}</h1>}

                    <button 
                        type='submit' 
                        className='w-full py-1 border-1 border-blue-300 rounded-sm text-blue-300 hover:bg-blue-300 hover:text-gray-100 cursor-pointer transition duration-300 mt-6'
                    >
                        Login
                    </button>
                    <Link 
                        to='/register'
                        className='text-blue-300 mt-1 text-center hover:text-blue-400 hover:underline'
                    >
                        No estas registrado?
                    </Link>
                </form>
            </div>
        </div>
    );
}

export default Login;