import { Component } from 'react';

// The graph is decoration. If Canvas 2D is unavailable or its chunk fails to load,
// render nothing instead of letting the error unmount the whole page.
export default class GraphBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error) {
    console.warn('Canvas graph disabled:', error && error.message);
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}
