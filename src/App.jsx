import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Provider } from 'react-redux';
import { lazy, Suspense } from 'react';

import store from './store';
import ErrorBoundary from './ErrorBoundary';
import Navbar from './Navbar';
import Login from './Login';
import ProtectedRoute from './ProtectedRoute';
import Register from './Register';

function App() {
  const DashBoard = lazy(() => import('./DashBoard'));
  const Completed = lazy(() => import('./Completed'));

  return ( 
    <BrowserRouter>
      <Provider store={store}>
        <ErrorBoundary>
          <Suspense fallback={<main className='min-h-screen bg-gradient-to-r from-white to-blue-200 py-24 flex flex-col justify-center items-center'>
              <h1 className='text-3xl sm:text-5 xl font-bold text-center font-mono text-green-400 text-shadow-lg'>
                Cargando Tareas...
              </h1>
          </main>}>
        <Navbar />
            <Routes>
              <Route path='/login' element={<Login />} />
              <Route path='/register' element={<Register />} />
              <Route path='/' element={<ProtectedRoute><DashBoard /></ProtectedRoute>} />
              <Route path='/completed' element={<ProtectedRoute><Completed /></ProtectedRoute>} />
            </Routes>
          </Suspense>
        </ErrorBoundary>
      </Provider>
    </BrowserRouter>
  );
}

export default App;
