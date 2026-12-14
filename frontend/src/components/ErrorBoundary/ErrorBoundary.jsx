import { Component } from 'react';
import ServerErrorPage from '../../pages/errors/ServerErrorPage.jsx';

/**
 * Global error boundary. Must be a class component — React only lets
 * class components implement getDerivedStateFromError / componentDidCatch.
 * Wraps the whole app in main.jsx so any render-time crash falls back to
 * the same 500 page used for backend/API failures, instead of a blank screen.
 */
class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    // eslint-disable-next-line no-console
    console.error('Unhandled UI error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return <ServerErrorPage />;
    }
    return this.props.children;
  }
}

export default ErrorBoundary;
