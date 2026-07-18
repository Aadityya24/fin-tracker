import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { IoMailOutline, IoLockClosedOutline } from 'react-icons/io5';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import Alert from '../components/ui/Alert';

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  
  // State variables
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [generalError, setGeneralError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Form Validation
  const validateForm = () => {
    const tempErrors = {};
    if (!email) {
      tempErrors.email = 'Email address is required.';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      tempErrors.email = 'Please enter a valid email address.';
    }
    
    if (!password) {
      tempErrors.password = 'Password is required.';
    } else if (password.length < 6) {
      tempErrors.password = 'Password must be at least 6 characters.';
    }
    
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  // Submit Handler
  const handleSubmit = async (e) => {
    e.preventDefault();
    setGeneralError('');
    
    if (!validateForm()) return;
    
    setIsLoading(true);
    const result = await login(email, password);
    setIsLoading(false);
    
    if (result.success) {
      navigate('/dashboard');
    } else {
      setGeneralError(result.error);
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center md:text-left mb-2">
        <h2 className="text-2xl font-bold text-secondary-900">Welcome Back</h2>
        <p className="text-xs text-secondary-400 mt-1">Sign in to your Fin Tracker account</p>
      </div>

      {/* General Error Banner */}
      {generalError && (
        <Alert 
          variant="danger" 
          message={generalError} 
          onClose={() => setGeneralError('')}
        />
      )}

      {/* Login Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Email Address"
          id="email"
          type="email"
          placeholder="e.g. alex@example.com"
          required
          icon={<IoMailOutline className="w-5 h-5" />}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={errors.email}
          disabled={isLoading}
        />

        <div className="space-y-1">
          <div className="flex justify-between items-center">
            <label className="text-sm font-semibold text-secondary-700">Password</label>
            <Link 
              to="/forgot-password" 
              className="text-xs text-primary font-bold hover:underline"
            >
              Forgot password?
            </Link>
          </div>
          <Input
            id="password"
            type="password"
            placeholder="••••••••"
            required
            icon={<IoLockClosedOutline className="w-5 h-5" />}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            error={errors.password}
            disabled={isLoading}
          />
        </div>

        <Button
          type="submit"
          variant="primary"
          className="w-full mt-2"
          isLoading={isLoading}
        >
          Sign In
        </Button>
      </form>

      {/* Register redirect */}
      <div className="text-center text-xs text-secondary-500 pt-2 border-t border-secondary-100">
        Don't have an account?{' '}
        <Link 
          to="/register" 
          className="text-primary font-bold hover:underline"
        >
          Create one now
        </Link>
      </div>
    </div>
  );
};

export default Login;
