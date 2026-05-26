import { Component, type ErrorInfo, type PropsWithChildren } from "react";

interface State {
  err: Error | null;
}

export class ErrorBoundary extends Component<PropsWithChildren, State> {
  state: State = { err: null };

  static getDerivedStateFromError(err: Error): State {
    return { err };
  }

  componentDidCatch(err: Error, info: ErrorInfo): void {
    console.error("ErrorBoundary caught:", err, info);
  }

  reset = () => {
    this.setState({ err: null });
    window.location.reload();
  };

  render() {
    if (this.state.err) {
      return (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "#FFF7E6",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 24,
            padding: 24,
          }}
        >
          <div style={{ fontSize: 100 }}>🐛</div>
          <div style={{ fontSize: 32, color: "#5C3D1E", textAlign: "center" }}>
            앗! 잠깐 문제가 생겼어요
          </div>
          <button
            onClick={this.reset}
            style={{
              minWidth: 200,
              minHeight: 80,
              fontSize: 24,
              fontWeight: 600,
              background: "#FFB74D",
              color: "#FFF",
              border: "3px solid #5C3D1E",
              borderRadius: 16,
              cursor: "pointer",
              boxShadow: "0 4px 0 #5C3D1E",
            }}
          >
            다시 시작 ↻
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
