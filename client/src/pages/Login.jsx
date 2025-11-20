import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { loginSchema } from '../utils/validators.js';
import FormInput from '../components/FormInput.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import useDocumentTitle from '../hooks/useDocumentTitle.js';

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();
  useDocumentTitle('Login');
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm({
    resolver: yupResolver(loginSchema),
    defaultValues: {
      email: '',
      password: ''
    }
  });

  const onSubmit = async (values) => {
    await login(values);
    const redirectTo = location.state?.from?.pathname || '/marketplace';
    navigate(redirectTo);
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-5">
          <div className="card border-0 shadow-sm">
            <div className="card-body p-4">
              <h3 className="mb-3 text-center">Welcome back</h3>
              <form noValidate onSubmit={handleSubmit(onSubmit)}>
                <FormInput label="Email" error={errors.email?.message}>
                  <input type="email" className="form-control" {...register('email')} />
                </FormInput>
                <FormInput label="Password" error={errors.password?.message}>
                  <input type="password" className="form-control" {...register('password')} />
                </FormInput>
                <button className="btn btn-primary w-100 mb-3" disabled={isSubmitting} type="submit">
                  {isSubmitting ? 'Signing in...' : 'Login'}
                </button>
              </form>
              <p className="text-center text-muted mb-0">
                New to Book Bazaar? <Link to="/register">Create account</Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;

