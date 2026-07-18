import React, { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { IoPersonOutline, IoMailOutline, IoLockClosedOutline, IoCheckmarkCircleOutline } from 'react-icons/io5';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import Alert from '../components/ui/Alert';
import Card from '../components/ui/Card';

const Profile = () => {
  const { user, updateProfile, changePassword } = useAuth();

  // Profile fields state
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // Info banners
  const [profileSuccess, setProfileSuccess] = useState('');
  const [profileError, setProfileError] = useState('');
  const [passwordSuccess, setPasswordSuccess] = useState('');
  const [passwordError, setPasswordError] = useState('');
  
  const [isProfileLoading, setIsProfileLoading] = useState(false);
  const [isPasswordLoading, setIsPasswordLoading] = useState(false);

  // Submit Profile Updates
  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    setProfileSuccess('');
    setProfileError('');
    setIsProfileLoading(true);

    if (!name.trim() || !email.trim()) {
      setProfileError('Full name and email are required.');
      setIsProfileLoading(false);
      return;
    }

    const result = await updateProfile(name, email);
    if (result.success) {
      setProfileSuccess('Profile details updated successfully.');
    } else {
      setProfileError(result.error);
    }
    setIsProfileLoading(false);
  };

  // Submit Password Change
  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    setPasswordSuccess('');
    setPasswordError('');
    setIsPasswordLoading(true);

    if (!currentPassword || !newPassword || !confirmPassword) {
      setPasswordError('All password fields are required.');
      setIsPasswordLoading(false);
      return;
    }

    if (newPassword.length < 6) {
      setPasswordError('New password must be at least 6 characters.');
      setIsPasswordLoading(false);
      return;
    }

    if (newPassword !== confirmPassword) {
      setPasswordError('Passwords do not match.');
      setIsPasswordLoading(false);
      return;
    }

    const result = await changePassword(currentPassword, newPassword);
    if (result.success) {
      setPasswordSuccess('Password updated successfully.');
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
    } else {
      setPasswordError(result.error);
    }
    setIsPasswordLoading(false);
  };


  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* Title */}
      <div>
        <h2 className="text-2xl font-black text-secondary-900 tracking-tight">My Profile</h2>
        <p className="text-xs text-secondary-500 mt-1">Manage your user registration metadata and credentials</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Profile Card */}
        <Card className="p-6 space-y-6">
          <div>
            <h3 className="text-base font-bold text-secondary-900">Personal Information</h3>
            <p className="text-xs text-secondary-400 mt-0.5">Edit your name and contact details</p>
          </div>

          {profileSuccess && <Alert variant="success" message={profileSuccess} />}
          {profileError && <Alert variant="danger" message={profileError} />}

          <form onSubmit={handleProfileSubmit} className="space-y-4">
            <Input
              label="Full Name"
              id="name"
              type="text"
              required
              icon={<IoPersonOutline />}
              value={name}
              onChange={(e) => setName(e.target.value)}
              disabled={isProfileLoading}
            />

            <Input
              label="Email Address"
              id="email"
              type="email"
              required
              icon={<IoMailOutline />}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={isProfileLoading}
            />

            <Button type="submit" variant="primary" isLoading={isProfileLoading}>
              Save Profile Changes
            </Button>
          </form>
        </Card>

        {/* Password Reset Card */}
        <Card className="p-6 space-y-6">
          <div>
            <h3 className="text-base font-bold text-secondary-900">Change Password</h3>
            <p className="text-xs text-secondary-400 mt-0.5">Ensure your account is using a secure password</p>
          </div>

          {passwordSuccess && <Alert variant="success" message={passwordSuccess} />}
          {passwordError && <Alert variant="danger" message={passwordError} />}

          <form onSubmit={handlePasswordSubmit} className="space-y-4">
            <Input
              label="Current Password"
              id="currentPassword"
              type="password"
              placeholder="••••••••"
              required
              icon={<IoLockClosedOutline />}
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              disabled={isPasswordLoading}
            />

            <Input
              label="New Password"
              id="newPassword"
              type="password"
              placeholder="Min. 6 characters"
              required
              icon={<IoLockClosedOutline />}
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              disabled={isPasswordLoading}
            />

            <Input
              label="Confirm New Password"
              id="confirmPassword"
              type="password"
              placeholder="Repeat new password"
              required
              icon={<IoLockClosedOutline />}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              disabled={isPasswordLoading}
            />

            <Button type="submit" variant="primary" isLoading={isPasswordLoading}>
              Change Password
            </Button>
          </form>
        </Card>

      </div>
    </div>
  );
};

export default Profile;
