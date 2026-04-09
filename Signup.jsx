import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../styles/auth.css';

export default function Signup() {
  const navigate = useNavigate();
  const { signup, validatePassword } = useAuth();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [passwordRequirements, setPasswordRequirements] = useState({
    hasLength: false,
    hasCapital: false,
    hasSpecial: false,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (name === 'password') {
      const validation = validatePassword(value);
      setPasswordRequirements(validation);
    }

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});
    setIsLoading(true);

    try {
      await signup(
        formData.name,
        formData.email,
        formData.password,
        formData.confirmPassword
      );
      navigate('/');
    } catch (error) {
      if (error.message.includes('Name')) {
        setErrors({ name: error.message });
      } else if (error.message.includes('Email')) {
        setErrors({ email: error.message });
      } else if (error.message.includes('Password')) {
        setErrors({ password: error.message });
      } else if (error.message.includes('match')) {
        setErrors({ confirmPassword: error.message });
      } else {
        setErrors({ form: error.message });
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <h1>Create Account</h1>
          <p>Join CampusCoders Network Asset Discovery</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Full Name</label>
            <input
              type="text"
              id="name"
              name="name"
              placeholder="Your full name"
              value={formData.name}
              onChange={handleChange}
              required
              className={errors.name ? 'error' : ''}
            />
            {errors.name && <div className="error-message">{errors.name}</div>}
          </div>

          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="you@example.com"
              value={formData.email}
              onChange={handleChange}
              required
              className={errors.email ? 'error' : ''}
            />
            {errors.email && <div className="error-message">{errors.email}</div>}
          </div>

          <div className="form-group password-field">
            <label htmlFor="password">Password</label>
            <input
              type={showPassword ? 'text' : 'password'}
              id="password"
              name="password"
              placeholder="Create a strong password"
              value={formData.password}
              onChange={handleChange}
              required
              className={errors.password ? 'error' : ''}
            />
            <span
              className="toggle-password"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? '👁' : '👁‍🗨'}
            </span>
            {errors.password && <div className="error-message">{errors.password}</div>}

            <div className="password-requirements">
              <div
                className={`requirement ${
                  passwordRequirements.hasLength ? 'met' : 'unmet'
                }`}
              >
                <span className="req-icon">{passwordRequirements.hasLength ? '✓' : '✗'}</span>
                <span>At least 6 characters</span>
              </div>
              <div
                className={`requirement ${
                  passwordRequirements.hasCapital ? 'met' : 'unmet'
                }`}
              >
                <span className="req-icon">{passwordRequirements.hasCapital ? '✓' : '✗'}</span>
                <span>First letter must be capital (A-Z)</span>
              </div>
              <div
                className={`requirement ${
                  passwordRequirements.hasSpecial ? 'met' : 'unmet'
                }`}
              >
                <span className="req-icon">{passwordRequirements.hasSpecial ? '✓' : '✗'}</span>
                <span>At least one special character (!@#$%^&*)</span>
              </div>
            </div>
          </div>

          <div className="form-group password-field">
            <label htmlFor="confirmPassword">Confirm Password</label>
            <input
              type={showConfirm ? 'text' : 'password'}
              id="confirmPassword"
              name="confirmPassword"
              placeholder="Re-enter your password"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
              className={errors.confirmPassword ? 'error' : ''}
            />
            <span
              className="toggle-password"
              onClick={() => setShowConfirm(!showConfirm)}
            >
              {showConfirm ? '👁' : '👁‍🗨'}
            </span>
            {errors.confirmPassword && (
              <div className="error-message">{errors.confirmPassword}</div>
            )}
          </div>

          <button
            type="submit"
            className="btn btn-primary"
            disabled={isLoading || !passwordRequirements.hasLength || 
                      !passwordRequirements.hasCapital || 
                      !passwordRequirements.hasSpecial}
          >
            {isLoading ? 'Creating Account...' : 'Create Account'}
          </button>
        </form>

        <div className="toggle-form">
          Already have an account? <a href="/login">Sign in</a>
        </div>
      </div>
    </div>
  );
}
