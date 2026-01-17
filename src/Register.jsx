import { useDispatch, useSelector } from "react-redux";
import { useState, useEffect } from 'react';
import { addUser } from "./usersSlice";
import { Link } from "react-router-dom";

function Register() {
    const [user, setUser] = useState('')
    const [email, setEmail] = useState('');
    const [pass, setPass] = useState('');
    const [message, setMessage] = useState(null);
    
    const users = useSelector(state => state.userList.users);
    const dispatch = useDispatch();

    const handleRegister = (e) => {
        e.preventDefault();

        if(!user.trim() || !email.trim() || !pass.trim()) {
            setMessage('Llena todos los campos');
            return;
        }
        
        const exitingUser = users.find(u => u.email === email);
        if(exitingUser) {
            setMessage('Usuario ya registrado');
            return;
        }

        dispatch(addUser({ user, email, password: pass }));
    }

    useEffect(() => {
        localStorage.setItem('users', JSON.stringify(users));
    }, [users])

    return (
        <main className="min-h-screen bg-gradient-to-r from-white to-blue-200 flex justify-center items-center">
            <div className="min-w-75 bg-white px-6 py-10 mt-14 rounded-sm shadow-xl">
                <h1 className="text-gray-600 font-bold mb-6 text-xl">Register</h1>

                <form onSubmit={handleRegister} className="flex flex-col">
                    <label htmlFor='user' className="text-gray-600 font-semibold text-sm">
                        Username:
                    </label>
                    <input 
                        type="text" 
                        id='user' 
                        value={user} 
                        onChange={(e) => setUser(e.target.value)} 
                        className="w-full py-1 px-2 border-1 border-gray-300 rounded-sm mb-6 focus:outline-gray-500"    
                    />
                    
                    <label htmlFor='email' className="text-gray-600 font-semibold text-sm">
                        Email:
                    </label>
                    <input 
                        type="email" 
                        id='email' 
                        value={email} 
                        onChange={(e) => setEmail(e.target.value)} 
                        className="w-full py-1 px-2 border-1 border-gray-300 rounded-sm mb-6 focus:outline-gray-500"    
                    />
                    
                    <label htmlFor='pass' className="text-gray-600 font-semibold text-sm">
                        Password:
                    </label>
                    <input 
                        type="password" 
                        id='pass' 
                        value={pass} 
                        onChange={(e) => setPass(e.target.value)} 
                        className="w-full py-1 px-2 border-1 border-gray-300 rounded-sm focus:outline-gray-500"    
                    />
                    {message && <h1 className='text-red-500 font-semibold text-sm'>{message}</h1>}
                    
                    <button 
                        type="submit"
                        className="w-full py-1 border-1 border-blue-300 rounded-sm text-blue-300 hover:bg-blue-300 hover:text-gray-100 cursor-pointer transition duration-300 mt-6"
                    >
                        Register
                    </button>
                    <Link
                        to='/login'
                        className='text-blue-300 mt-1 text-center hover:text-blue-400 hover:underline'
                    >
                        Ya estas registrado?
                    </Link>
                </form>
            </div>
        </main>
    );
}

export default Register;