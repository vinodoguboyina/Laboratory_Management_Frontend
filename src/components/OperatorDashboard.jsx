
// import React, { useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';

// const OperatorDashboard = () => {
//   const navigate = useNavigate();
  
//   // Authentication check
//   useEffect(() => {
//     // Check if user is logged in
//     const user = localStorage.getItem('user');
//     if (!user) {
//       // If not logged in, redirect to login page
//       navigate('/login');
//       return;
//     }

//     // Parse user data
//     try {
//       const userData = JSON.parse(user);
      
//       // Redirect based on employee status
//       switch (userData.employee_status) {
//         case 'supervisor':
//           navigate('/supervisor-dashboard');
//           break;
//         case 'operator_metallurgical':
//           navigate('/metallurgical-dashboard');
//           break;
//         case 'operator_chemical_foundry':
//           navigate('/chemical-foundry-dashboard');
//           break;
//         case 'operator_rubber':
//           navigate('/rubber-dashboard');
//           break;
//         case 'operator_mechanical':
//           navigate('/mechanical-dashboard');
//           break;
//         case 'operator_radiology':
//           navigate('/radiology-dashboard');
//           break;
//         case 'operator_chemical_aluminium':
//           navigate('/chemical-aluminium-dashboard');
//           break;
//         case 'operator_chemical_steel':
//           navigate('/chemical-steel-dashboard');
//           break;
//         default:
//           // If no matching role, stay on operator dashboard
//           break;
//       }
//     } catch (error) {
//       console.error('Error parsing user data:', error);
//       navigate('/login');
//     }
//   }, [navigate]);
  
//   // Handle logout
//   const handleLogout = () => {
//     localStorage.removeItem('user');
//     navigate('/login');
//   };

//   return (
//     <div className="min-h-screen bg-gray-100">
//       {/* Custom CSS for styling */}
//       <style>
//         {`
//           /* Navbar styling */
//           .navbar {
//             background: linear-gradient(to right, #1e40af, #3b82f6, #1e40af);
//             box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
//             height: 60px;
//             position: fixed;
//             top: 0;
//             left: 0;
//             right: 0;
//             z-index: 50;
//           }

//           .navbar-container {
//             max-width: 1280px;
//             margin: 0 auto;
//             padding: 0 1rem;
//             height: 100%;
//           }

//           .navbar-content {
//             display: flex;
//             justify-content: space-between;
//             align-items: center;
//             height: 100%;
//           }

//           .logo-container {
//             display: flex;
//             align-items: center;
//             padding-left: 20px;
//           }

//           .logo-image {
//             height: 30px;
//             width: auto;
//           }

//           .logout-container {
//             padding-right: 20px;
//           }

//           .logout-button {
//             background-color: white;
//             color: #1e40af;
//             font-weight: bold;
//             padding: 0.35rem 0.75rem;
//             border-radius: 0.5rem;
//             box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
//             transition: all 0.3s ease;
//             display: flex;
//             align-items: center;
//             font-size: 0.875rem;
//           }

//           .logout-button:hover {
//             background-color: #f3f4f6;
//             transform: scale(1.05);
//           }

//           .logout-icon {
//             height: 1rem;
//             width: 1rem;
//             margin-right: 0.5rem;
//           }

//           /* Main content styling */
//           .main-container {
//             max-width: 1280px;
//             margin: 0 auto;
//             padding: 80px 1rem 2rem;
//           }

//           .welcome-container {
//             text-align: center;
//             margin-bottom: 2.5rem;
//           }

//           .welcome-text {
//             font-size: 1.875rem;
//             font-weight: bold;
//             margin-bottom: 0.5rem;
//             background: linear-gradient(to right, #2563eb, #7c3aed);
//             -webkit-background-clip: text;
//             -webkit-text-fill-color: transparent;
//             background-clip: text;
//             color: transparent;
//           }

//           .welcome-underline {
//             height: 0.25rem;
//             width: 12rem;
//             margin: 0 auto;
//             border-radius: 9999px;
//             background: linear-gradient(to right, #2563eb, #7c3aed);
//           }

//           .dashboard-container {
//             background: white;
//             border-radius: 1rem;
//             box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
//             padding: 2rem;
//             margin-bottom: 2rem;
//             background-image: linear-gradient(135deg, rgba(219, 234, 254, 0.3) 0%, rgba(191, 219, 254, 0.3) 100%);
//             border: 1px solid rgba(147, 197, 253, 0.3);
//           }

//           .coming-soon {
//             text-align: center;
//             padding: 3rem 0;
//           }

//           .coming-soon-text {
//             font-size: 1.5rem;
//             color: #4b5563;
//             margin-bottom: 1rem;
//           }

//           .coming-soon-icon {
//             width: 4rem;
//             height: 4rem;
//             margin: 0 auto 1.5rem;
//             color: #3b82f6;
//           }
//         `}
//       </style>

//       {/* Navbar */}
//       <nav className="navbar">
//         <div className="navbar-container">
//           <div className="navbar-content">
//             <div className="logo-container">
//               <img 
//                 src="/assets/images/logo.png" 
//                 alt="CMTI Logo" 
//                 className="logo-image"
//               />
//             </div>

//             <div className="logout-container">
//               <button className="logout-button" onClick={handleLogout}>
//                 <svg className="logout-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
//                 <path fillRule="evenodd" d="M3 3a1 1 0 00-1 1v12a1 1 0 001 1h12a1 1 0 001-1V4a1 1 0 00-1-1H3zm5 4a1 1 0 011-1h2a1 1 0 110 2H9a1 1 0 01-1-1zm0 4a1 1 0 011-1h2a1 1 0 110 2H9a1 1 0 01-1-1z" clipRule="evenodd" />
//                 </svg>
//                 Logout
//               </button>
//             </div>
//           </div>
//         </div>
//       </nav>

//       {/* Main Content */}
//       <div className="main-container">
//         <div className="welcome-container">
//           <h1 className="welcome-text">
//             Welcome To Operator Dashboard
//           </h1>
//           <div className="welcome-underline"></div>
//         </div>

//         <div className="dashboard-container">
//           <div className="coming-soon">
//             <svg className="coming-soon-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
//             </svg>
//             <p className="coming-soon-text">Operator Dashboard is under development</p>
//             <p>Please check back later for updates or contact your supervisor for assistance.</p>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default OperatorDashboard;




























import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const OperatorDashboard = () => {
  const navigate = useNavigate();
  
  // Authentication check
  useEffect(() => {
    // Check if user is logged in
    const user = localStorage.getItem('user');
    if (!user) {
      // If not logged in, redirect to login page
      navigate('/login');
      return;
    }

    // Parse user data
    try {
      const userData = JSON.parse(user);
      
      // Redirect based on employee status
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
        case 'operator_rubber_testing':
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
          // If no matching role, stay on operator dashboard
          break;
      }
    } catch (error) {
      console.error('Error parsing user data:', error);
      navigate('/login');
    }
  }, [navigate]);
  
  // Handle logout
  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Custom CSS for styling */}
      <style>
        {`
          /* Navbar styling */
          .navbar {
            background: linear-gradient(to right, #1e40af, #3b82f6, #1e40af);
            box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
            height: 60px;
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            z-index: 50;
          }

          .navbar-container {
            max-width: 1280px;
            margin: 0 auto;
            padding: 0 1rem;
            height: 100%;
          }

          .navbar-content {
            display: flex;
            justify-content: space-between;
            align-items: center;
            height: 100%;
          }

          .logo-container {
            display: flex;
            align-items: center;
            padding-left: 20px;
          }

          .logo-image {
            height: 30px;
            width: auto;
          }

          .logout-container {
            padding-right: 20px;
          }

          .logout-button {
            background-color: white;
            color: #1e40af;
            font-weight: bold;
            padding: 0.35rem 0.75rem;
            border-radius: 0.5rem;
            box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
            transition: all 0.3s ease;
            display: flex;
            align-items: center;
            font-size: 0.875rem;
          }

          .logout-button:hover {
            background-color: #f3f4f6;
            transform: scale(1.05);
          }

          .logout-icon {
            height: 1rem;
            width: 1rem;
            margin-right: 0.5rem;
          }

          /* Main content styling */
          .main-container {
            max-width: 1280px;
            margin: 0 auto;
            padding: 80px 1rem 2rem;
          }

          .welcome-container {
            text-align: center;
            margin-bottom: 2.5rem;
          }

          .welcome-text {
            font-size: 1.875rem;
            font-weight: bold;
            margin-bottom: 0.5rem;
            background: linear-gradient(to right, #2563eb, #7c3aed);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
            color: transparent;
          }

          .welcome-underline {
            height: 0.25rem;
            width: 12rem;
            margin: 0 auto;
            border-radius: 9999px;
            background: linear-gradient(to right, #2563eb, #7c3aed);
          }

          .dashboard-container {
            background: white;
            border-radius: 1rem;
            box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
            padding: 2rem;
            margin-bottom: 2rem;
            background-image: linear-gradient(135deg, rgba(219, 234, 254, 0.3) 0%, rgba(191, 219, 254, 0.3) 100%);
            border: 1px solid rgba(147, 197, 253, 0.3);
          }

          .coming-soon {
            text-align: center;
            padding: 3rem 0;
          }

          .coming-soon-text {
            font-size: 1.5rem;
            color: #4b5563;
            margin-bottom: 1rem;
          }

          .coming-soon-icon {
            width: 4rem;
            height: 4rem;
            margin: 0 auto 1.5rem;
            color: #3b82f6;
          }
        `}
      </style>

      {/* Navbar */}
      <nav className="navbar">
        <div className="navbar-container">
          <div className="navbar-content">
            <div className="logo-container">
              <img 
                src="/assets/images/logo.png" 
                alt="CMTI Logo" 
                className="logo-image"
              />
            </div>

            <div className="logout-container">
              <button className="logout-button" onClick={handleLogout}>
                <svg className="logout-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M3 3a1 1 0 00-1 1v12a1 1 0 001 1h12a1 1 0 001-1V4a1 1 0 00-1-1H3zm5 4a1 1 0 011-1h2a1 1 0 110 2H9a1 1 0 01-1-1zm0 4a1 1 0 011-1h2a1 1 0 110 2H9a1 1 0 01-1-1z" clipRule="evenodd" />
                </svg>
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="main-container">
        <div className="welcome-container">
          <h1 className="welcome-text">
            Welcome To Operator Dashboard
          </h1>
          <div className="welcome-underline"></div>
        </div>

        <div className="dashboard-container">
          <div className="coming-soon">
            <svg className="coming-soon-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
            </svg>
            <p className="coming-soon-text">Operator Dashboard is under development</p>
            <p>Please check back later for updates or contact your supervisor for assistance.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OperatorDashboard;