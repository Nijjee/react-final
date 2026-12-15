import { Component } from "react";

export default class ErrorBoundary extends Component {
  state = { error: null };
  static getDerivedStateFromError(error) { return { error }; }
  render() {
    if (this.state.error) {
      return (
        <div style={{ padding: 40, fontFamily: "sans-serif" }}>
          <h1>Что-то пошло не так</h1>
          <p>{String(this.state.error)}</p>
          <button onClick={() => location.reload()}>Перезагрузить</button>
        </div>
      );
    }
    return this.props.children;
  }
}