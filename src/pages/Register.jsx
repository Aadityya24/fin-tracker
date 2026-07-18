import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { IoPersonOutline, IoMailOutline, IoLockClosedOutline } from 'react-icons/io5';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import Alert from '../components/ui/Alert';

const Register = () => {
  const { register } = useAuth();
  const navigate = useNavigate();

  // State variables
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [generalError, setGeneralError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Form Validation
  const validateForm = () => {
    const tempErrors = {};
    if (!name.trim()) {
      tempErrors.name = 'Full name is required.';
    }
    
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
    
    if (password !== confirmPassword) {
      tempErrors.confirmPassword = 'Passwords do not match.';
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
    const result = await register(name, email, password);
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
        <h2 className="text-2xl font-bold text-secondary-900">Create Account</h2>
        <p className="text-xs text-secondary-400 mt-1">Get started with your free account today</p>
      </div>

      {/* General Error Alert */}
      {generalError && (
        <Alert 
          variant="danger" 
          message={generalError} 
          onClose={() => setGeneralError('')}
        />
      )}

      {/* Register Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Full Name"
          id="name"
          type="text"
          placeholder="e.g. Alex Johnson"
          required
          icon={<IoPersonOutline className="w-5 h-5" />}
          value={name}
          onChange={(e) => setName(e.target.value)}
          error={errors.name}
          disabled={isLoading}
        />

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

        <Input
          label="Password"
          id="password"
          type="password"
          placeholder="Min. 6 characters"
          required
          icon={<IoLockClosedOutline className="w-5 h-5" />}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={errors.password}
          disabled={isLoading}
        />

        <Input
          label="Confirm Password"
          id="confirmPassword"
          type="password"
          placeholder="Repeat password"
          required
          icon={<IoLockClosedOutline className="w-5 h-5" />}
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          error={errors.confirmPassword}
          disabled={isLoading}
        />

        <Button
          type="submit"
          variant="primary"
          className="w-full mt-2"
          isLoading={isLoading}
        >
          Create Account
        </Button>
      </form>

      {/* Login redirect */}
      <div className="text-center text-xs text-secondary-500 pt-2 border-t border-secondary-100">
        Already have an account?{' '}
        <Link 
          to="/login" 
          className="text-primary font-bold hover:underline"
        >
          Sign In
        </Link>
      </div>
    </div>
  );
};

export default Register;
