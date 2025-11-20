const LoadingState = ({ message = 'Loading...' }) => (
  <div className="d-flex align-items-center justify-content-center py-5">
    <div className="spinner-border text-primary me-3" role="status" />
    <span className="fw-semibold">{message}</span>
  </div>
);

export default LoadingState;

