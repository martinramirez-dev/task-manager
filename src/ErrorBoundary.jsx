import React from 'react';

class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false, error: null };
    }

    static getDerivedStateFromError(error) {
        return { hasError: true, error };
    }

    componentDidCatch(error, errorInfo) {
        console.error('ErrorBoundary capturo un error', error, errorInfo);
    }

    handleRetry = () => {
        this.setState({ hasError: false, error: null });
    }

    render() {
        if(this.state.hasError) {
            return (
                <div className='min-h-screen bg-gradient-to-r from-white to-red-200 py-24 flex flex-col justify-center items-center'>
                    <h1 className='text-3xl sm:text-5xl font-bold text-center font-mono text-gray-800'>Opps, ha ocurrido un error</h1>
                    <p className='text-xl font-semibold text-gray-600'>Intentalo nuevamente</p>
                    {this.state.error && <p className='text-3xl sm:text-5xl font-bold text-center font-mono text-red-400'>{this.state.error.message}</p>}
                    <button 
                        onClick={this.handleRetry} 
                        aria-label='Reintentar' 
                        className='px-4 py-2 mt-2 rounded-lg bg-green-400 text-white hover:bg-green-500 transition duration-200 cursor-pointer'>
                            Reintentar
                    </button>
                </div>
            );
        }

        return this.props.children;
    }
}

export default ErrorBoundary;