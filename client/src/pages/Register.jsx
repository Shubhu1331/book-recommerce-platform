import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { Link, useNavigate } from 'react-router-dom';
import { registerSchema } from '../utils/validators.js';
import FormInput from '../components/FormInput.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import useDocumentTitle from '../hooks/useDocumentTitle.js';

const Register = () => {
  const navigate = useNavigate();
  useDocumentTitle('Register');
  const { register: registerUser } = useAuth();
  const [error, setError] = useState('');
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm({
    resolver: yupResolver(registerSchema),
    defaultValues: {
      name: '',
      email: '',
      password: '',
      location: ''
    }
  });

  const onSubmit = async (values) => {
    setError('');
    try {
      await registerUser(values);
      // User is now automatically logged in via AuthContext
      // Navigate to marketplace after successful registration
      navigate('/marketplace', { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Registration failed. Please try again.');
    }
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card border-0 shadow-sm">
            <div className="card-body p-4">
              <h3 className="mb-3 text-center">Create your account</h3>
              {error && <div className="alert alert-danger">{error}</div>}
              <form noValidate onSubmit={handleSubmit(onSubmit)}>
                <FormInput label="Full name" error={errors.name?.message}>
                  <input className="form-control" {...register('name')} />
                </FormInput>
                <FormInput label="Email" error={errors.email?.message}>
                  <input type="email" className="form-control" {...register('email')} />
                </FormInput>
                <FormInput label="Password" error={errors.password?.message}>
                  <input type="password" className="form-control" {...register('password')} />
                </FormInput>
                <FormInput label="City / Campus" error={errors.location?.message}>
                  <input className="form-control" {...register('location')} />
                </FormInput>
                <button className="btn btn-primary w-100 mb-3" disabled={isSubmitting} type="submit">
                  {isSubmitting ? 'Creating...' : 'Sign Up'}
                </button>
              </form>
              <p className="text-center text-muted mb-0">
                Already have an account? <Link to="/login">Login</Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;

