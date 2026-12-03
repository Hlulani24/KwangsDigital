import React from "react";
import ConfigError from "./ConfigError.jsx";

// Catches any crash while drawing a page so visitors never see a blank screen.
export default class ErrorBoundary extends React.Component {
  state = { error: null };
  static getDerivedStateFromError(error) {
    return { error };
  }
  componentDidCatch(error) {
    console.error(error);
  }
  render() {
    if (this.state.error) {
      return <ConfigError message="Something went wrong while loading this page. Please refresh. If it keeps happening, contact the site owner." detail={String(this.state.error?.message || this.state.error)} />;
    }
    return this.props.children;
  }
}
