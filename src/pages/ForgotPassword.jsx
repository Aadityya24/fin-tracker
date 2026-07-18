import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { IoMailOutline, IoArrowBackOutline } from 'react-icons/io5';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import Alert from '../components/ui/Alert';

const ForgotPassword = () => {
  const { forgotPassword } = useAuth();
  
  // State variables
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccessMessage('');

    if (!email) {
      setError('Email address is required.');
      return;
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }

    setIsLoading(true);
    const result = await forgotPassword(email);
    setIsLoading(false);

    if (result.success) {
      setSuccessMessage(result.message);
      setEmail('');
    } else {
      setError(result.error);
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center md:text-left mb-2">
        <h2 className="text-2xl font-bold text-secondary-900">Reset Password</h2>
        <p className="text-xs text-secondary-400 mt-1">Enter your email and we'll send a password recovery link</p>
      </div>

      {/* Success Alert */}
      {successMessage && (
        <Alert 
          variant="success" 
          message={successMessage} 
          onClose={() => setSuccessMessage('')}
        />
      )}

      {/* Error Alert */}
      {error && (
        <Alert 
          variant="danger" 
          message={error} 
          onClose={() => setError('')}
        />
      )}

      {/* Reset Form */}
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
          disabled={isLoading}
        />

        <Button
          type="submit"
          variant="primary"
          className="w-full mt-2"
          isLoading={isLoading}
        >
          Send Reset Link
        </Button>
      </form>

      {/* Back to login redirect */}
      <div className="text-center pt-2 border-t border-secondary-100">
        <Link 
          to="/login" 
          className="inline-flex items-center gap-1.5 text-xs text-primary font-bold hover:underline"
        >
          <IoArrowBackOutline className="w-4 h-4" />
          <span>Back to Sign In</span>
        </Link>
      </div>
    </div>
  );
};

export default ForgotPassword;
