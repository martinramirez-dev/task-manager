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
          <Suspense fallback={<div style={{ color: 'green' }}>Cargando Tareas...</div>}>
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
