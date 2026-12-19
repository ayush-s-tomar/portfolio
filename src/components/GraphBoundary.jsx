import { Component } from 'react';

// The 3D graph is decoration. If WebGL is unavailable or its chunk fails to load,
// render nothing instead of letting the error unmount the whole page.
export default class GraphBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error) {
    console.warn('3D graph disabled:', error && error.message);
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}