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
                <div>
                    <h2>Opps, ha ocurrido un error</h2>
                    <p>Intentalo nuevamente</p>
                    {this.state.error && <p style={{ color: 'red' }}>{this.state.error.message}</p>}
                    <button onClick={this.handleRetry} aria-label='Reintentar'>Reintentar</button>
                </div>
            );
        }

        return this.props.children;
    }
}

export default ErrorBoundary;