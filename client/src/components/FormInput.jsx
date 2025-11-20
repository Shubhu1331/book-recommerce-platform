const FormInput = ({ label, error, children }) => (
  <div className="mb-3">
    <label className="form-label fw-semibold">{label}</label>
    {children}
    {error && <p className="text-danger small mb-0">{error}</p>}
  </div>
);

export default FormInput;

