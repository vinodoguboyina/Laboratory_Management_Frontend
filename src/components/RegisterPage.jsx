import React, { useState, useEffect,  } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios'; // Make sure to install axios: npm install axios

const RegisterPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  // Determine if we're on the login or register page based on URL
  const isLoginPage = location.pathname === '/login';
  const isRegisterPage = location.pathname === '/registerdetails';
  
  // State for login form
  const [loginData, setLoginData] = useState({
    emailid: '',
    password: ''
  });
  
  // State for register form
  const [registerData, setRegisterData] = useState({
    name: '',
    emailid: '',
    password: '',
    confirmPassword: '',
    employee_status: ''
  });
  
  // State for form validation
  const [errors, setErrors] = useState({});
  
  // State for loading and success messages
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState({ text: '', type: '' });
  
  // API base URL
  const API_BASE_URL = 'http://172.18.100.89:16000';
  
  // Lab options for employee status - ENSURE CONSISTENCY HERE
  const employeeStatusOptions = [
    { value: '', label: 'Select Employee Status' },
    { value: 'supervisor', label: 'Supervisor' },
    { value: 'operator_metallurgical', label: 'Operator - Metallurgical Lab' },
    { value: 'operator_chemical_foundry', label: 'Operator - Chemical Foundry' },
    { value: 'operator_rubber', label: 'Operator - Rubber Lab' },
    { value: 'operator_mechanical', label: 'Operator - Mechanical Lab' },
    { value: 'operator_radiology', label: 'Operator - Radiology Lab' },
    { value: 'operator_chemical_aluminium', label: 'Operator - Chemical Aluminium Lab' },
    { value: 'operator_chemical_steel', label: 'Operator - Chemical Steel Lab' }
  ];
  
  // Function to handle redirection based on role
  const redirectBasedOnRole = (userData) => {
    switch (userData.employee_status) {
      case 'supervisor':
        navigate('/supervisor-dashboard');
        break;
      case 'operator_metallurgical':
        navigate('/metallurgical-dashboard');
        break;
      case 'operator_chemical_foundry':
        navigate('/chemical-foundry-dashboard');
        break;
      case 'operator_rubber':
        navigate('/rubber-dashboard');
        break;
      case 'operator_mechanical':
        navigate('/mechanical-dashboard');
        break;
      case 'operator_radiology':
        navigate('/radiology-dashboard');
        break;
      case 'operator_chemical_aluminium':
        navigate('/chemical-aluminium-dashboard');
        break;
      case 'operator_chemical_steel':
        navigate('/chemical-steel-dashboard');
        break;
      default:
        navigate('/operator-dashboard');
    }
  };

  // Check authentication on component mount
  useEffect(() => {
    const user = localStorage.getItem('user');
    if (user && !isLoginPage && !isRegisterPage) {
      try {
        const userData = JSON.parse(user);
        redirectBasedOnRole(userData);
      } catch (error) {
        console.error('Error parsing user data:', error);
        localStorage.removeItem('user');
        navigate('/login');
      }
    }
     // eslint-disable-next-line
  }, [navigate, isLoginPage, isRegisterPage]);

  // Handle successful login
  const handleLoginSuccess = (userData) => {
    localStorage.setItem('user', JSON.stringify(userData));
    setMessage({
      text: 'Login successful! Redirecting...',
      type: 'success'
    });
    
    // Redirect after a short delay
    setTimeout(() => {
      redirectBasedOnRole(userData);
    }, 1500);
  };

  // Handle login form input changes
  const handleLoginChange = (e) => {
    const { name, value } = e.target;
    setLoginData({
      ...loginData,
      [name]: value
    });
    
    // Clear error for this field when user types
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: ''
      });
    }
  };
  
  // Handle register form input changes
  const handleRegisterChange = (e) => {
    const { name, value } = e.target;
    setRegisterData({
      ...registerData,
      [name]: value
    });
    
    // Clear error for this field when user types
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: ''
      });
    }
  };
  
  // Validate login form
  const validateLoginForm = () => {
    const newErrors = {};
    
    // Validate email
    if (!loginData.emailid.trim()) {
      newErrors.emailid = 'Email is required';
    }
    
    // Validate password
    if (!loginData.password) {
      newErrors.password = 'Password is required';
    }
    
    return newErrors;
  };
  
  // Validate register form
  const validateRegisterForm = () => {
    const newErrors = {};
    
    // Validate name
    if (!registerData.name.trim()) {
      newErrors.name = 'Name is required';
    }
    
    // Validate email
    if (!registerData.emailid.trim()) {
      newErrors.emailid = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(registerData.emailid)) {
      newErrors.emailid = 'Email is invalid';
    }
    
    // Validate password
    if (!registerData.password) {
      newErrors.password = 'Password is required';
    } else if (registerData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    
    // Validate confirm password
    if (!registerData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (registerData.password !== registerData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }
    
    // Validate employee status
    if (!registerData.employee_status) {
      newErrors.employee_status = 'Employee status is required';
    }
    
    return newErrors;
  };
  
  // Handle login form submission
  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    console.log("Login form submitted");
    
    // Validate form
    const formErrors = validateLoginForm();
    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors);
      return;
    }
    
    setIsLoading(true);
    setMessage({ text: '', type: '' });
    
    try {
      console.log("Sending login request to:", `${API_BASE_URL}/login`);
      console.log("With data:", loginData);
      
      const response = await axios.post(`${API_BASE_URL}/register/login`, {
        emailid: loginData.emailid,
        password: loginData.password
      });
      
      const userData = response.data;
      if (!userData.employee_status) {
        throw new Error('Invalid response: missing employee status');
      }
      
      handleLoginSuccess(userData);
      
    } catch (error) {
      console.error('Login error:', error);
      setMessage({ 
        text: error.response?.data?.detail || 'Login failed. Please check your credentials.',
        type: 'error' 
      });
    } finally {
      setIsLoading(false);
    }
  };
  
  // Handle register form submission
  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    console.log("Register form submitted");
    console.log("Register data:", registerData);
    
    // Validate form
    const formErrors = validateRegisterForm();
    console.log("Form validation errors:", formErrors);
    
    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors);
      console.log("Validation failed, not submitting form");
      return;
    }
    
    setIsLoading(true);
    setMessage({ text: '', type: '' });
    
    try {
      console.log("Sending registration request to:", `${API_BASE_URL}/register/register`);
      
      // Prepare data for registration - make sure it matches your API expectations
      const registrationData = {
        name: registerData.name,
        emailid: registerData.emailid,
        password: registerData.password,
        employee_status: registerData.employee_status
      };
      
      console.log("With data:", registrationData);
      
      // Connect to your FastAPI backend using the /register/register endpoint
      const response = await axios.post(`${API_BASE_URL}/register/register`, registrationData);
      
      console.log("Registration response:", response.data);
      
      // Show success message
      setMessage({
        text: 'Registration successful! Redirecting to login page...',
        type: 'success'
      });
      
      // Clear the registration form
      setRegisterData({
        name: '',
        emailid: '',
        password: '',
        confirmPassword: '',
        employee_status: ''
      });
      
      // Redirect to login page after a short delay
      setTimeout(() => {
        // Don't store user data in localStorage after registration
        // Instead, redirect to login page so user can log in with their credentials
        navigate('/login');
      }, 1500);
      
    } catch (error) {
      console.error('Registration error:', error);
      console.log("Error response data:", error.response?.data);
      console.log("Error status:", error.response?.status);
      
      // More detailed error message
      let errorMessage = 'Registration failed. Please try again.';
      
      if (error.response) {
        // The request was made and the server responded with a status code
        // that falls out of the range of 2xx
        if (typeof error.response.data?.detail === 'object') {
          // If detail is an object, convert it to a string
          errorMessage = 'Registration failed. Server returned an error.';
        } else {
          errorMessage = error.response.data?.detail || 
                         `Server error: ${error.response.status}`;
        }
      } else if (error.request) {
        // The request was made but no response was received
        errorMessage = 'No response from server. Please check your connection.';
      } else {
        // Something happened in setting up the request that triggered an Error
        errorMessage = error.message;
      }
      
      setMessage({ 
        text: errorMessage, 
        type: 'error' 
      });
    } finally {
      setIsLoading(false);
    }
  };
  
  // Helper function to safely render message content
  const renderMessageText = (text) => {
    if (typeof text === 'object') {
      return 'An error occurred. Please try again.';
    }
    return text;
  };
  
  return (
    <div className="auth-page-container">
      <style>
        {`
          .auth-page-container {
            min-height: 100vh;
            position: relative;
            display: flex;
            flex-direction: column;
            justify-content: center;
            padding: 3rem 1.5rem;
            background-color: #f3f4f6;
          }
          
          .auth-page-container::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background-image: url('/assets/images/industrial_laboratory.jpg');
            background-size: cover;
            background-position: center;
            background-repeat: no-repeat;
            opacity: 0.85;
            filter: blur(8px); /* Added blur effect */
            z-index: 0;
          }
          
          .auth-content {
            position: relative;
            z-index: 1;
          }
          
          .form-container {
            background: rgba(255, 255, 255, 0.85);
            border-radius: 1rem;
            box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
            padding: 2rem;
            margin: 0 auto;
            max-width: 28rem;
            width: 100%;
            background-image: linear-gradient(135deg, rgba(219, 234, 254, 0.4) 0%, rgba(191, 219, 254, 0.4) 100%);
            border: 1px solid rgba(147, 197, 253, 0.4);
            backdrop-filter: blur(4px);
          }
          
          .form-header {
            text-align: center;
            margin-bottom: 2rem;
          }
          
          .form-title {
            font-size: 1.875rem;
            font-weight: bold;
            margin-bottom: 0.5rem;
            background: linear-gradient(to right, #2563eb, #7c3aed);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
            color: transparent;
          }
          
          .form-subtitle {
            font-size: 1rem;
            color: #4b5563;
            font-weight: 500;
          }
          
          .form-group {
            margin-bottom: 1.5rem;
          }
          
          .form-label {
            display: block;
            font-size: 0.875rem;
            font-weight: 500;
            color: #374151;
            margin-bottom: 0.5rem;
          }
          
          .input-container {
            position: relative;
            display: flex;
            align-items: center;
          }
          
          .input-icon {
            position: absolute;
            left: 0.75rem;
            color: #6b7280;
            width: 1.25rem;
            height: 1.25rem;
            display: flex;
            align-items: center;
            justify-content: center;
          }
          
          .form-input {
            width: 100%;
            padding: 0.75rem;
            padding-left: 2.5rem;
            border: 1px solid #d1d5db;
            border-radius: 0.5rem;
            background-color: rgba(255, 255, 255, 0.8);
            font-size: 1rem;
            transition: border-color 0.15s ease-in-out, box-shadow 0.15s ease-in-out;
          }
          
          .form-input:focus {
            outline: none;
            border-color: #3b82f6;
            box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.3);
            background-color: white;
          }
          
          .form-input.error {
            border-color: #ef4444;
          }
          
          .error-message {
            color: #ef4444;
            font-size: 0.75rem;
            margin-top: 0.25rem;
          }
          
          .submit-button {
            width: 100%;
            padding: 0.75rem 1.5rem;
            background-color: #3b82f6;
            color: white;
            font-weight: 500;
            border-radius: 0.5rem;
            transition: all 0.3s ease;
            font-size: 1rem;
            border: none;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 0.5rem;
          }
          
          .submit-button:hover {
            background-color: #2563eb;
            transform: scale(1.02);
          }
          
          .submit-button:disabled {
            background-color: #93c5fd;
            cursor: not-allowed;
            transform: none;
          }
          
          .button-icon {
            width: 1.25rem;
            height: 1.25rem;
          }
          
          .toggle-form-container {
            text-align: center;
            margin-top: 1.5rem;
            font-size: 0.875rem;
            color: #6b7280;
          }
          
          .toggle-form-link {
            color: #3b82f6;
            font-weight: 500;
            text-decoration: none;
            transition: color 0.15s ease-in-out;
            cursor: pointer;
          }
          
          .toggle-form-link:hover {
            color: #2563eb;
            text-decoration: underline;
          }
          
          .logo-container {
            display: flex;
            justify-content: center;
            margin-bottom: 2rem;
            position: relative;
            z-index: 1;
          }
          
          .logo-image {
            height: 5.5rem;
            width: auto;
            filter: drop-shadow(0 4px 6px rgba(0, 0, 0, 0.1));
          }
          
          .message {
            text-align: center;
            padding: 0.75rem;
            margin-bottom: 1rem;
            border-radius: 0.5rem;
            font-size: 0.875rem;
          }
          
          .message.error {
            background-color: rgba(254, 226, 226, 0.9);
            color: #b91c1c;
            border: 1px solid rgba(254, 202, 202, 0.8);
          }
          
          .message.success {
            background-color: rgba(220, 252, 231, 0.9);
            color: #166534;
            border: 1px solid rgba(187, 247, 208, 0.8);
          }
        `}
      </style>
      
      <div className="auth-content">
        {/* <div className="logo-container">
          <img 
            src="/assets/images/logo.png" 
            alt="CMTI Logo" 
            className="logo-image"
          />
        </div> */}
        
        <div className="form-container">
          {message.text && (
            <div className={`message ${message.type}`}>
              {renderMessageText(message.text)}
            </div>
          )}
          
          {isLoginPage ? (
            <>
              <div className="form-header">
                <h2 className="form-title">Welcome Back</h2>
                <p className="form-subtitle">Log in to access the Lab Management System</p>
              </div>
              
              <form onSubmit={handleLoginSubmit}>
                <div className="form-group">
                  <label htmlFor="login-email" className="form-label">Email Address</label>
                  <div className="input-container">
                    <div className="input-icon">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                      </svg>
                    </div>
                    <input
                      type="email"
                      id="login-email"
                      name="emailid"
                      value={loginData.emailid}
                      onChange={handleLoginChange}
                      className={`form-input ${errors.emailid ? 'error' : ''}`}
                      placeholder="Enter your email address"
                      disabled={isLoading}
                    />
                  </div>
                  {errors.emailid && <p className="error-message">{typeof errors.emailid === 'string' ? errors.emailid : 'Email is invalid'}</p>}
                </div>
                
                <div className="form-group">
                  <label htmlFor="login-password" className="form-label">Password</label>
                  <div className="input-container">
                    <div className="input-icon">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
                      </svg>
                    </div>
                    <input
                      type="password"
                      id="login-password"
                      name="password"
                      value={loginData.password}
                      onChange={handleLoginChange}
                      className={`form-input ${errors.password ? 'error' : ''}`}
                      placeholder="Enter your password"
                      disabled={isLoading}
                    />
                  </div>
                  {errors.password && <p className="error-message">{typeof errors.password === 'string' ? errors.password : 'Password is invalid'}</p>}
                </div>
                
                <button 
                  type="submit" 
                  className="submit-button"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <>
                      <svg className="button-icon animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Logging in...
                    </>
                  ) : (
                    <>
                      <svg className="button-icon" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15m3 0l3-3m0 0l-3-3m3 3H9" />
                      </svg>
                      Log In
                    </>
                  )}
                </button>
              </form>
              
              <div className="toggle-form-container">
                Don't have an account?{' '}
                <span 
                  className="toggle-form-link" 
                  onClick={() => navigate('/registerdetails')}
                >
                  Register
                </span>
              </div>
            </>
          ) : isRegisterPage ? (
            <>
              <div className="form-header">
                <h2 className="form-title">Create an Account</h2>
                <p className="form-subtitle">Register to access the Lab Management System</p>
              </div>
              
              <form onSubmit={handleRegisterSubmit}>
                <div className="form-group">
                  <label htmlFor="register-name" className="form-label">Full Name</label>
                  <div className="input-container">
                    <div className="input-icon">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                      </svg>
                    </div>
                    <input
                      type="text"
                      id="register-name"
                      name="name"
                      value={registerData.name}
                      onChange={handleRegisterChange}
                      className={`form-input ${errors.name ? 'error' : ''}`}
                      placeholder="Enter your full name"
                      disabled={isLoading}
                    />
                  </div>
                  {errors.name && <p className="error-message">{typeof errors.name === 'string' ? errors.name : 'Name is required'}</p>}
                </div>
                
                <div className="form-group">
                  <label htmlFor="register-email" className="form-label">Email Address</label>
                  <div className="input-container">
                    <div className="input-icon">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                      </svg>
                    </div>
                    <input
                      type="email"
                      id="register-email"
                      name="emailid"
                      value={registerData.emailid}
                      onChange={handleRegisterChange}
                      className={`form-input ${errors.emailid ? 'error' : ''}`}
                      placeholder="Enter your email address"
                      disabled={isLoading}
                    />
                  </div>
                  {errors.emailid && <p className="error-message">{typeof errors.emailid === 'string' ? errors.emailid : 'Email is invalid'}</p>}
                </div>
                
                <div className="form-group">
                  <label htmlFor="register-password" className="form-label">Password</label>
                  <div className="input-container">
                    <div className="input-icon">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
                      </svg>
                    </div>
                    <input
                      type="password"
                      id="register-password"
                      name="password"
                      value={registerData.password}
                      onChange={handleRegisterChange}
                      className={`form-input ${errors.password ? 'error' : ''}`}
                      placeholder="Create a password"
                      disabled={isLoading}
                    />
                  </div>
                  {errors.password && <p className="error-message">{typeof errors.password === 'string' ? errors.password : 'Password is invalid'}</p>}
                </div>
                
                <div className="form-group">
                  <label htmlFor="register-confirm-password" className="form-label">Confirm Password</label>
                  <div className="input-container">
                    <div className="input-icon">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                      </svg>
                    </div>
                    <input
                      type="password"
                      id="register-confirm-password"
                      name="confirmPassword"
                      value={registerData.confirmPassword}
                      onChange={handleRegisterChange}
                      className={`form-input ${errors.confirmPassword ? 'error' : ''}`}
                      placeholder="Confirm your password"
                      disabled={isLoading}
                    />
                  </div>
                  {errors.confirmPassword && <p className="error-message">{typeof errors.confirmPassword === 'string' ? errors.confirmPassword : 'Passwords do not match'}</p>}
                </div>
                
                <div className="form-group">
                  <label htmlFor="register-employee-status" className="form-label">Employee Status</label>
                  <div className="input-container">
                    <div className="input-icon">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 00.75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 00-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0112 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 01-.673-.38m0 0A2.18 2.18 0 013 12.489V8.706c0-1.081.768-2.015 1.837-2.175a48.111 48.111 0 013.413-.387m7.5 0V5.25A2.25 2.25 0 0013.5 3h-3a2.25 2.25 0 00-2.25 2.25v.894m7.5 0a48.667 48.667 0 00-7.5 0M12 12.75h.008v.008H12v-.008z" />
                      </svg>
                    </div>
                    <select
                      id="register-employee-status"
                      name="employee_status"
                      value={registerData.employee_status}
                      onChange={handleRegisterChange}
                      className={`form-input ${errors.employee_status ? 'error' : ''}`}
                      disabled={isLoading}
                    >
                      {employeeStatusOptions.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  {errors.employee_status && <p className="error-message">{typeof errors.employee_status === 'string' ? errors.employee_status : 'Employee status is required'}</p>}
                </div>
                
                <button 
                  type="submit" 
                  className="submit-button"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <>
                      <svg className="button-icon animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Registering...
                    </>
                  ) : (
                    <>
                      <svg className="button-icon" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 7.5v3m0 0v3m0-3h3m-3 0h-3m-2.25-4.125a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zM4 19.235v-.11a6.375 6.375 0 0112.75 0v.109A12.318 12.318 0 0110.374 21c-2.331 0-4.512-.645-6.374-1.766z" />
                      </svg>
                      Register
                    </>
                  )}
                </button>
              </form>
              
              <div className="toggle-form-container">
                Already have an account?{' '}
                <span 
                  className="toggle-form-link" 
                  onClick={() => navigate('/login')}
                >
                  Log in
                </span>
              </div>
            </>
          ) : (
            // Fallback content or redirect
            <div className="form-header">
              <h2 className="form-title">Page Not Found</h2>
              <p className="form-subtitle">
                <span 
                  className="toggle-form-link" 
                  onClick={() => navigate('/login')}
                >
                  Go to Login
                </span>
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;









