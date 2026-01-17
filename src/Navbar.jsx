import { Link } from 'react-router-dom'
import { useNavigate } from 'react-router-dom';

function Navbar() {
    const navigate = useNavigate();

    const token = JSON.parse(localStorage.getItem('token'));
    const handleLogout = () => {
        localStorage.removeItem('token');
        navigate('/login');
    }

    return (
        <div className='fixed bg-gradient-to-r from-blue-500 to-blue-400 top-0 right-0 left-0 px-4 py-4 shadow-sm'>
            <nav className='flex justify-center sm:justify-between items-center gap-4'>
                <div className='hidden sm:block'>
                    <Link className='text-white text-shadow-lg font-bold text-xl cursor-pointer'>TM</Link>
                </div>
                <div className='flex gap-2 sm:gap-4'>
                    <Link to='/' className='text-white cursor-pointer hover:underline'>DashBoard</Link>
                    <Link to='/completed' className='text-white cursor-pointer hover:underline'>Completed</Link>
                    {token ? (
                        <button onClick={handleLogout} className='text-white cursor-pointer hover:underline'>Logout</button>
                    ) : (
                        <Link to='/login' className='text-white cursor-pointer hover:underline'>Login</Link>
                    )}
                    <Link to='/register' className='text-white cursor-pointer hover:underline'>Register</Link>
                </div>
            </nav>
        </div>
    );
}

export default Navbar;