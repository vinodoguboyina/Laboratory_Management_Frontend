


// import React, { useEffect, useState } from 'react';
// import { useNavigate } from 'react-router-dom';

// const SupervisorDashboard = () => {
//   // Add navigation hook
//   const navigate = useNavigate();
  
//   // State for theme toggle
//   const [darkMode, setDarkMode] = useState(false);
  
//   // State for current time
//   const [currentTime, setCurrentTime] = useState(new Date());
  
//   // Authentication check
//   useEffect(() => {
//     // Check if user is logged in
//     const user = localStorage.getItem('user');
//     if (!user) {
//       navigate('/login');
//     } else {
//       const userData = JSON.parse(user);
//       if (userData.employee_status !== 'supervisor') {
//         navigate('/operator-dashboard');
//       }
//     }
    
//     // Check for saved theme preference
//     const savedTheme = localStorage.getItem('theme');
//     if (savedTheme === 'dark') {
//       setDarkMode(true);
//       document.body.classList.add('dark-theme');
//     }
    
//     // Update time every minute
//     const timeInterval = setInterval(() => {
//       setCurrentTime(new Date());
//     }, 60000);
    
//     return () => {
//       clearInterval(timeInterval);
//     };
//   }, [navigate]);
  
//   // Toggle dark mode
//   const toggleDarkMode = () => {
//     setDarkMode(prev => {
//       const newMode = !prev;
//       if (newMode) {
//         document.body.classList.add('dark-theme');
//         localStorage.setItem('theme', 'dark');
//       } else {
//         document.body.classList.remove('dark-theme');
//         localStorage.setItem('theme', 'light');
//       }
//       return newMode;
//     });
//   };
  
//   // Handle logout
//   const handleLogout = () => {
//     localStorage.removeItem('user');
//     navigate('/login');
//   };
  
//   // Handle View Details button click
//   const handleViewDetails = (lab) => {
//     navigate(`/lab/${lab.id}/${encodeURIComponent(lab.name)}`);
//   };

//   // Lab data with correct public folder paths and colors
//   const labData = [
//     {
//       id: 1,
//       name: "Metallurgical Lab",
//       image: "/assets/images/metallurgical.jpg",
//       color: "#38bdf8" // Sky blue
//     },
//     {
//       id: 2,
//       name: "Chemical Foundry",
//       image: "/assets/images/chemicalfoundry.jpg",
//       color: "#22c55e" // Green
//     },
//     {
//       id: 3,
//       name: "Rubber Testing Lab",
//       image: "/assets/images/rubbertesting.webp",
//       color: "#f97316" // Orange
//     },
//     {
//       id: 4,
//       name: "Mechanical Lab",
//       image: "/assets/images/mechanical.jpg",
//       color: "#ec4899" // Pink
//     },
//     {
//       id: 5,
//       name: "Radiology Lab",
//       image: "/assets/images/radiology.jpeg",
//       color: "#a855f7" // Purple
//     },
//     {
//       id: 6,
//       name: "Chemical Aluminium Lab",
//       image: "/assets/images/chemicalalluminium.jpg",
//       color: "#eab308" // Yellow
//     },
//     {
//       id: 7,
//       name: "Chemical Steel Lab",
//       image: "/assets/images/chemicalsteel.jpg",
//       color: "#ef4444" // Red
//     }
//   ];

//   return (
//     <div className={`min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-gray-100'}`}>
//       {/* Custom CSS for styling */}
//       <style>
//         {`
//           body.dark-theme {
//             background-color: #111827;
//             color: #f3f4f6;
//           }
          
//           /* Card hover effects */
//           .card-hover {
//             transition: all 0.3s ease;
//             border: none;
//           }

//           .card-hover:hover {
//             transform: translateY(-15px);
//             box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.2);
//           }
          
//           /* Dark mode styles */
//           .dark-card {
//             background-color: #1f2937;
//             color: #f3f4f6;
//           }
          
//           .dark-text {
//             color: #f3f4f6;
//           }
          
//           .dark-container {
//             background-color: #111827;
//             border: 1px solid #374151;
//           }

//           /* Navbar styling */
//           .navbar {
//             background: ${darkMode ? '#111827' : '#1e293b'};
//             box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
//             height: 64px;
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
//             height: 32px;
//             width: auto;
//           }
          
//           .controls-container {
//             display: flex;
//             align-items: center;
//             gap: 1rem;
//           }

//           .logout-button {
//             background-color: #0ea5e9; /* Sky blue */
//             color: white;
//             font-weight: bold;
//             padding: 0.5rem 1rem;
//             border-radius: 0.375rem;
//             box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
//             transition: all 0.3s ease;
//             display: flex;
//             align-items: center;
//             font-size: 0.875rem;
//           }

//           .logout-button:hover {
//             background-color: #0284c7;
//             transform: scale(1.05);
//           }

//           .logout-icon {
//             height: 1rem;
//             width: 1rem;
//             margin-right: 0.5rem;
//           }
          
//           /* Theme toggle */
//           .theme-toggle {
//             width: 48px;
//             height: 24px;
//             border-radius: 12px;
//             background-color: ${darkMode ? '#4f46e5' : '#cbd5e1'};
//             position: relative;
//             cursor: pointer;
//             transition: all 0.3s ease;
//           }
          
//           .toggle-thumb {
//             position: absolute;
//             top: 2px;
//             left: ${darkMode ? '26px' : '2px'};
//             width: 20px;
//             height: 20px;
//             border-radius: 50%;
//             background-color: white;
//             transition: all 0.3s ease;
//           }

//           /* Main content styling */
//           .main-container {
//             max-width: 1280px;
//             margin: 0 auto;
//             padding: 84px 1rem 2rem; /* Added top padding to account for fixed navbar */
//           }

//           .welcome-container {
//             text-align: center;
//             margin-bottom: 2.5rem;
//             position: relative;
//           }

//           .welcome-text {
//             font-size: 1.875rem;
//             font-weight: bold;
//             margin-bottom: 0.5rem;
//             color: ${darkMode ? '#f3f4f6' : '#1e293b'};
//             text-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
//           }

//           .welcome-underline {
//             height: 0.25rem;
//             width: 4rem;
//             margin: 0 auto;
//             border-radius: 9999px;
//             background: #0ea5e9; /* Sky blue */
//           }

//           /* Dashboard layout container */
//           .dashboard-container {
//             background: ${darkMode ? '#1f2937' : '#fff'};
//             border-radius: 0.75rem;
//             box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
//             padding: 2rem;
//             margin-bottom: 2rem;
//             border: ${darkMode ? '1px solid #374151' : 'none'};
//           }

//           /* Card grid styling */
//           .card-grid {
//             display: grid;
//             grid-template-columns: repeat(1, 1fr);
//             gap: 1.5rem;
//           }

//           @media (min-width: 640px) {
//             .card-grid {
//               grid-template-columns: repeat(2, 1fr);
//             }
//           }

//           @media (min-width: 768px) {
//             .card-grid {
//               grid-template-columns: repeat(3, 1fr);
//             }
//           }

//           @media (min-width: 1024px) {
//             .card-grid {
//               grid-template-columns: repeat(4, 1fr);
//             }
//           }

//           .card {
//             background-color: ${darkMode ? '#1f2937' : 'white'};
//             overflow: hidden;
//             border-radius: 0.5rem;
//             box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
//             height: 100%;
//             display: flex;
//             flex-direction: column;
//             position: relative;
//             ${darkMode ? 'border: 1px solid #374151;' : ''}
//           }

//           .card-image-container {
//             height: 12rem;
//             overflow: hidden;
//             position: relative;
//           }

//           .card-image-container::after {
//             content: '';
//             position: absolute;
//             top: 0;
//             left: 0;
//             right: 0;
//             bottom: 0;
//             background: linear-gradient(to bottom, rgba(0,0,0,0) 50%, rgba(0,0,0,0.7) 100%);
//           }

//           .card-image {
//             width: 100%;
//             height: 100%;
//             object-fit: cover;
//             transition: transform 0.5s;
//           }

//           .card-image:hover {
//             transform: scale(1.1);
//           }

//           .card-content {
//             padding: 1.25rem;
//             background: ${darkMode ? '#1f2937' : 'white'};
//             flex-grow: 1;
//             display: flex;
//             flex-direction: column;
//             position: relative;
//           }

//           .card-title {
//             font-size: 1.125rem;
//             font-weight: 600;
//             color: ${darkMode ? '#f3f4f6' : '#1e293b'};
//             margin-bottom: 1rem;
//             text-align: center;
//           }

//           .view-button {
//             color: white;
//             font-size: 0.875rem;
//             font-weight: 500;
//             padding: 0.5rem 1rem;
//             border-radius: 0.375rem;
//             width: 100%;
//             transition: all 0.3s ease;
//             margin-top: auto;
//             display: flex;
//             justify-content: center;
//             align-items: center;
//             gap: 0.5rem;
//             position: relative;
//             overflow: hidden;
//             z-index: 1;
//           }

//           .view-button::before {
//             content: '';
//             position: absolute;
//             top: 0;
//             left: 0;
//             width: 100%;
//             height: 100%;
//             background: linear-gradient(90deg, rgba(14, 165, 233, 1) 0%, rgba(56, 189, 248, 1) 100%);
//             z-index: -1;
//             transition: all 0.3s ease;
//           }

//           .view-button:hover::before {
//             opacity: 0.9;
//             transform: scale(1.05);
//           }

//           .view-icon {
//             width: 1rem;
//             height: 1rem;
//           }

//           /* Data and time styling */
//           .time-display {
//             font-size: 0.875rem;
//             color: ${darkMode ? '#9ca3af' : '#64748b'};
//             text-align: right;
//             margin-bottom: 1rem;
//           }
//         `}
//       </style>

//       {/* Navbar with CMTI logo */}
//       <nav className="navbar">
//         <div className="navbar-container">
//           <div className="navbar-content">
//             <div className="logo-container">
//               {/* CMTI Logo */}
//               <img 
//                 src="/assets/images/cmtis.png" 
//                 alt="CMTI Logo" 
//                 className="logo-image"
//               />
//             </div>

//             {/* Controls container with theme toggle and logout */}
//             <div className="controls-container">
//               {/* Theme toggle */}
//               <div className="theme-toggle" onClick={toggleDarkMode}>
//                 <div className="toggle-thumb"></div>
//               </div>
              
//               {/* Logout Button */}
//               <button className="logout-button" onClick={handleLogout}>
//                 <svg className="logout-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//                   <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
//                   <polyline points="16 17 21 12 16 7" />
//                   <line x1="21" y1="12" x2="9" y2="12" />
//                 </svg>
//                 Logout
//               </button>
//             </div>
//           </div>
//         </div>
//       </nav>

//       {/* Main Content */}
//       <div className="main-container">
//         {/* Centered Welcome Message */}
//         <div className="welcome-container">
//           <h1 className="welcome-text">
//             Supervisor Dashboard
//           </h1>
//           <div className="welcome-underline"></div>
//           <div className="time-display">
//             {currentTime.toLocaleString('en-US', { 
//               weekday: 'long', 
//               year: 'numeric', 
//               month: 'long', 
//               day: 'numeric',
//               hour: '2-digit',
//               minute: '2-digit'
//             })}
//           </div>
//         </div>

//         {/* Dashboard Container */}
//         <div className="dashboard-container">
//           {/* Lab Cards Grid */}
//           <div className="card-grid">
//             {/* Display all lab cards */}
//             {labData.map((lab) => (
//               <div
//                 key={lab.id}
//                 className="card card-hover"
//               >
//                 <div className="card-image-container">
//                   <img
//                     src={lab.image}
//                     alt={lab.name}
//                     className="card-image"
//                   />
//                 </div>
//                 <div className="card-content">
//                   <h3 className="card-title">{lab.name}</h3>
                  
//                   <button 
//                     className="view-button"
//                     onClick={() => handleViewDetails(lab)}
//                     style={{ backgroundColor: lab.color }}
//                   >
//                     <svg className="view-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
//                     </svg>
//                     View Details
//                   </button>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default SupervisorDashboard;






















// import React, { useEffect, useState } from 'react';
// import { useNavigate } from 'react-router-dom';

// const SupervisorDashboard = () => {
//   // Add navigation hook
//   const navigate = useNavigate();
  
//   // State for theme toggle
//   const [darkMode, setDarkMode] = useState(false);
  
//   // State for current time
//   const [currentTime, setCurrentTime] = useState(new Date());
  
//   // State for sidebar collapse
//   const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  
//   // Authentication check
//   useEffect(() => {
//     // Check if user is logged in
//     const user = localStorage.getItem('user');
//     if (!user) {
//       navigate('/login');
//     } else {
//       const userData = JSON.parse(user);
//       if (userData.employee_status !== 'supervisor') {
//         navigate('/operator-dashboard');
//       }
//     }
    
//     // Check for saved theme preference
//     const savedTheme = localStorage.getItem('theme');
//     if (savedTheme === 'dark') {
//       setDarkMode(true);
//       document.body.classList.add('dark-theme');
//     }
    
//     // Check for saved sidebar preference
//     const savedSidebarState = localStorage.getItem('sidebar');
//     if (savedSidebarState === 'collapsed') {
//       setSidebarCollapsed(true);
//     }
    
//     // Update time every minute
//     const timeInterval = setInterval(() => {
//       setCurrentTime(new Date());
//     }, 60000);
    
//     return () => {
//       clearInterval(timeInterval);
//     };
//   }, [navigate]);
  
//   // Toggle dark mode
//   const toggleDarkMode = () => {
//     setDarkMode(prev => {
//       const newMode = !prev;
//       if (newMode) {
//         document.body.classList.add('dark-theme');
//         localStorage.setItem('theme', 'dark');
//       } else {
//         document.body.classList.remove('dark-theme');
//         localStorage.setItem('theme', 'light');
//       }
//       return newMode;
//     });
//   };
  
//   // Toggle sidebar
//   const toggleSidebar = () => {
//     setSidebarCollapsed(prev => {
//       const newState = !prev;
//       localStorage.setItem('sidebar', newState ? 'collapsed' : 'expanded');
//       return newState;
//     });
//   };
  
//   // Handle logout
//   const handleLogout = () => {
//     localStorage.removeItem('user');
//     navigate('/login');
//   };
  
//   // Handle View Details button click
//   const handleViewDetails = (lab) => {
//     navigate(`/lab/${lab.id}/${encodeURIComponent(lab.name)}`);
//   };

//   // Lab data with more professional color scheme
//   const labData = [
//     {
//       id: 1,
//       name: "Metallurgical Lab",
//       image: "/assets/images/metallurgical.jpg",
//     },
//     {
//       id: 2,
//       name: "Chemical Foundry",
//       image: "/assets/images/chemicalfoundry.jpg",
//     },
//     {
//       id: 3,
//       name: "Rubber Testing Lab",
//       image: "/assets/images/rubbertesting.webp",
//     },
//     {
//       id: 4,
//       name: "Mechanical Lab",
//       image: "/assets/images/mechanical.jpg",
//     },
//     {
//       id: 5,
//       name: "Radiology Lab",
//       image: "/assets/images/radiology.jpeg",
//     },
//     {
//       id: 6,
//       name: "Chemical Aluminium Lab",
//       image: "/assets/images/chemicalalluminium.jpg",
//     },
//     {
//       id: 7,
//       name: "Chemical Steel Lab",
//       image: "/assets/images/chemicalsteel.jpg",
//     }
//   ];

//   // Sidebar menu items
//   const menuItems = [
//     {
//       name: "Dashboard",
//       icon: (
//         <svg xmlns="http://www.w3.org/2000/svg" className="menu-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//           <rect x="3" y="3" width="7" height="7"></rect>
//           <rect x="14" y="3" width="7" height="7"></rect>
//           <rect x="14" y="14" width="7" height="7"></rect>
//           <rect x="3" y="14" width="7" height="7"></rect>
//         </svg>
//       ),
//       active: true,
//       path: '/supervisor-dashboard'
//     },
//     {
//       name: "Reports",
//       icon: (
//         <svg xmlns="http://www.w3.org/2000/svg" className="menu-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//           <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
//           <polyline points="14 2 14 8 20 8"></polyline>
//           <line x1="16" y1="13" x2="8" y2="13"></line>
//           <line x1="16" y1="17" x2="8" y2="17"></line>
//           <polyline points="10 9 9 9 8 9"></polyline>
//         </svg>
//       ),
//       active: false,
//       path: '/reports'
//     },
//     {
//       name: "Employees",
//       icon: (
//         <svg xmlns="http://www.w3.org/2000/svg" className="menu-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//           <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
//           <circle cx="9" cy="7" r="4"></circle>
//           <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
//           <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
//         </svg>
//       ),
//       active: false,
//       path: '/employees'
//     },
//     {
//       name: "Schedule",
//       icon: (
//         <svg xmlns="http://www.w3.org/2000/svg" className="menu-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//           <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
//           <line x1="16" y1="2" x2="16" y2="6"></line>
//           <line x1="8" y1="2" x2="8" y2="6"></line>
//           <line x1="3" y1="10" x2="21" y2="10"></line>
//         </svg>
//       ),
//       active: false,
//       path: '/schedule'
//     },
//     {
//       name: "Analytics",
//       icon: (
//         <svg xmlns="http://www.w3.org/2000/svg" className="menu-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//           <line x1="18" y1="20" x2="18" y2="10"></line>
//           <line x1="12" y1="20" x2="12" y2="4"></line>
//           <line x1="6" y1="20" x2="6" y2="14"></line>
//         </svg>
//       ),
//       active: false,
//       path: '/analytics'
//     },
//     {
//       name: "Settings",
//       icon: (
//         <svg xmlns="http://www.w3.org/2000/svg" className="menu-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//           <circle cx="12" cy="12" r="3"></circle>
//           <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
//         </svg>
//       ),
//       active: false,
//       path: '/settings'
//     }
//   ];

//   return (
//     <div className={`app-container ${darkMode ? 'dark-mode' : ''}`}>
//       {/* Custom CSS for styling */}
//       <style>
//         {`
//           /* Base Styles */
//           body {
//             margin: 0;
//             padding: 0;
//             font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
//             background-color: ${darkMode ? '#111827' : '#f3f4f6'};
//             color: ${darkMode ? '#f3f4f6' : '#1f2937'};
//             transition: background-color 0.3s, color 0.3s;
//           }
          
//           .app-container {
//             display: flex;
//             min-height: 100vh;
//           }
          
//           /* Sidebar Styling */
//           .sidebar {
//             background-color: ${darkMode ? '#1f2937' : '#ffffff'};
//             border-right: 1px solid ${darkMode ? '#374151' : '#e5e7eb'};
//             height: 100vh;
//             position: fixed;
//             left: 0;
//             top: 0;
//             width: ${sidebarCollapsed ? '72px' : '240px'};
//             overflow-y: auto;
//             transition: width 0.3s ease;
//             z-index: 40;
//             display: flex;
//             flex-direction: column;
//           }
          
//           .sidebar-header {
//             display: flex;
//             align-items: center;
//             padding: 1rem;
//             border-bottom: 1px solid ${darkMode ? '#374151' : '#e5e7eb'};
//             height: 64px;
//           }
          
//           .logo-container {
//             display: flex;
//             align-items: center;
//             justify-content: ${sidebarCollapsed ? 'center' : 'flex-start'};
//             width: 100%;
//           }
          
//           .logo-image {
//             height: 32px;
//             width: auto;
//           }
          
//           .logo-text {
//             margin-left: 0.75rem;
//             font-weight: 600;
//             font-size: 1.125rem;
//             color: ${darkMode ? '#f3f4f6' : '#1f2937'};
//             display: ${sidebarCollapsed ? 'none' : 'block'};
//             white-space: nowrap;
//           }
          
//           /* Sidebar Menu */
//           .sidebar-menu {
//             display: flex;
//             flex-direction: column;
//             padding: 1rem 0;
//             flex-grow: 1;
//           }
          
//           .menu-item {
//             display: flex;
//             align-items: center;
//             padding: ${sidebarCollapsed ? '0.75rem 0' : '0.75rem 1rem'};
//             justify-content: ${sidebarCollapsed ? 'center' : 'flex-start'};
//             color: ${darkMode ? '#9ca3af' : '#6b7280'};
//             transition: background-color 0.2s, color 0.2s;
//             text-decoration: none;
//             position: relative;
//             margin: 0.25rem 0.5rem;
//             border-radius: 0.375rem;
//           }
          
//           .menu-item.active {
//             background-color: ${darkMode ? '#374151' : '#f3f4f6'};
//             color: ${darkMode ? '#f3f4f6' : '#1f2937'};
//             font-weight: 500;
//           }
          
//           .menu-item:hover {
//             background-color: ${darkMode ? '#374151' : '#f3f4f6'};
//             color: ${darkMode ? '#f3f4f6' : '#1f2937'};
//           }
          
//           .menu-icon {
//             width: 1.25rem;
//             height: 1.25rem;
//             flex-shrink: 0;
//           }
          
//           .menu-text {
//             margin-left: 0.75rem;
//             white-space: nowrap;
//             display: ${sidebarCollapsed ? 'none' : 'block'};
//           }
          
//           /* Sidebar Footer */
//           .sidebar-footer {
//             padding: 1rem;
//             border-top: 1px solid ${darkMode ? '#374151' : '#e5e7eb'};
//             display: flex;
//             align-items: center;
//             justify-content: center;
//           }
          
//           .sidebar-collapse-btn {
//             background: none;
//             border: none;
//             cursor: pointer;
//             display: flex;
//             align-items: center;
//             justify-content: center;
//             color: ${darkMode ? '#9ca3af' : '#6b7280'};
//             padding: 0.5rem;
//             border-radius: 0.375rem;
//             transition: background-color 0.2s;
//           }
          
//           .sidebar-collapse-btn:hover {
//             background-color: ${darkMode ? '#374151' : '#f3f4f6'};
//             color: ${darkMode ? '#f3f4f6' : '#1f2937'};
//           }
          
//           /* Main Content Area */
//           .main-content {
//             flex: 1;
//             margin-left: ${sidebarCollapsed ? '72px' : '240px'};
//             transition: margin-left 0.3s ease;
//             min-height: 100vh;
//             display: flex;
//             flex-direction: column;
//             overflow-x: hidden;
//           }
          
//           /* Topbar */
//           .topbar {
//             background-color: ${darkMode ? '#1f2937' : '#ffffff'};
//             border-bottom: 1px solid ${darkMode ? '#374151' : '#e5e7eb'};
//             height: 64px;
//             display: flex;
//             align-items: center;
//             justify-content: space-between;
//             padding: 0 1.5rem;
//             position: sticky;
//             top: 0;
//             z-index: 30;
//           }
          
//           .page-title {
//             font-size: 1.125rem;
//             font-weight: 600;
//             color: ${darkMode ? '#f3f4f6' : '#1f2937'};
//           }
          
//           .topbar-controls {
//             display: flex;
//             align-items: center;
//             gap: 1rem;
//           }
          
//           /* Theme Toggle */
//           .theme-toggle {
//             width: 40px;
//             height: 20px;
//             border-radius: 10px;
//             background-color: ${darkMode ? '#4b5563' : '#d1d5db'};
//             position: relative;
//             cursor: pointer;
//             transition: background-color 0.3s;
//           }
          
//           .toggle-thumb {
//             position: absolute;
//             top: 2px;
//             left: ${darkMode ? '22px' : '2px'};
//             width: 16px;
//             height: 16px;
//             border-radius: 50%;
//             background-color: ${darkMode ? '#f3f4f6' : '#ffffff'};
//             transition: left 0.3s;
//             box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
//           }
          
//           /* Logout Button */
//           .logout-button {
//             background-color: ${darkMode ? '#374151' : '#f3f4f6'};
//             color: ${darkMode ? '#f3f4f6' : '#1f2937'};
//             font-size: 0.875rem;
//             font-weight: 500;
//             padding: 0.5rem 0.75rem;
//             border-radius: 0.375rem;
//             display: flex;
//             align-items: center;
//             gap: 0.5rem;
//             border: none;
//             cursor: pointer;
//             transition: background-color 0.2s;
//           }
          
//           .logout-button:hover {
//             background-color: ${darkMode ? '#4b5563' : '#e5e7eb'};
//           }
          
//           .logout-icon {
//             width: 1rem;
//             height: 1rem;
//           }
          
//           /* Dashboard Content */
//           .dashboard-content {
//             padding: 1.5rem;
//             flex-grow: 1;
//           }
          
//           .time-display {
//             font-size: 0.875rem;
//             color: ${darkMode ? '#9ca3af' : '#6b7280'};
//             margin-bottom: 1.5rem;
//           }
          
//           /* Lab Cards Grid */
//           .card-grid {
//             display: grid;
//             grid-template-columns: repeat(1, 1fr);
//             gap: 1rem;
//           }
          
//           @media (min-width: 640px) {
//             .card-grid {
//               grid-template-columns: repeat(2, 1fr);
//             }
//           }
          
//           @media (min-width: 768px) {
//             .card-grid {
//               grid-template-columns: repeat(3, 1fr);
//             }
//           }
          
//           @media (min-width: 1024px) {
//             .card-grid {
//               grid-template-columns: repeat(3, 1fr);
//             }
//           }
          
//           @media (min-width: 1280px) {
//             .card-grid {
//               grid-template-columns: repeat(4, 1fr);
//             }
//           }
          
//           /* Card Styling */
//           .card {
//             background-color: ${darkMode ? '#1f2937' : '#ffffff'};
//             border-radius: 0.5rem;
//             overflow: hidden;
//             box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
//             transition: transform 0.2s, box-shadow 0.2s;
//             border: 1px solid ${darkMode ? '#374151' : '#e5e7eb'};
//           }
          
//           .card:hover {
//             transform: translateY(-4px);
//             box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
//           }
          
//           .card-image-container {
//             height: 160px;
//             overflow: hidden;
//             position: relative;
//           }
          
//           .card-image {
//             width: 100%;
//             height: 100%;
//             object-fit: cover;
//           }
          
//           .card-image-overlay {
//             position: absolute;
//             top: 0;
//             left: 0;
//             right: 0;
//             bottom: 0;
//             background: linear-gradient(to bottom, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.6) 100%);
//           }
          
//           .card-content {
//             padding: 1rem;
//           }
          
//           .card-title {
//             font-size: 1rem;
//             font-weight: 600;
//             color: ${darkMode ? '#f3f4f6' : '#1f2937'};
//             margin-bottom: 1rem;
//             text-align: center;
//           }
          
//           .view-button {
//             background-color: ${darkMode ? '#374151' : '#f3f4f6'};
//             color: ${darkMode ? '#f3f4f6' : '#1f2937'};
//             width: 100%;
//             padding: 0.5rem;
//             border-radius: 0.375rem;
//             font-size: 0.875rem;
//             font-weight: 500;
//             display: flex;
//             align-items: center;
//             justify-content: center;
//             gap: 0.5rem;
//             border: none;
//             cursor: pointer;
//             transition: background-color 0.2s;
//           }
          
//           .view-button:hover {
//             background-color: ${darkMode ? '#4b5563' : '#e5e7eb'};
//           }
          
//           .view-icon {
//             width: 1rem;
//             height: 1rem;
//           }
//         `}
//       </style>
      
//       {/* Sidebar */}
//       <div className="sidebar">
//         {/* Sidebar Header with Logo */}
//         <div className="sidebar-header">
//           <div className="logo-container">
//             <img src="/assets/images/cmtis.png" alt="CMTI Logo" className="logo-image" />
//             <span className="logo-text">CMTI</span>
//           </div>
//         </div>
        
//         {/* Sidebar Menu */}
//         <div className="sidebar-menu">
//           {menuItems.map((item, index) => (
//             <a 
//               key={index} 
//               href={item.path} 
//               className={`menu-item ${item.active ? 'active' : ''}`}
//               onClick={(e) => {
//                 if (item.path === '/supervisor-dashboard') {
//                   e.preventDefault(); // Prevent navigation for current page
//                 }
//               }}
//             >
//               {item.icon}
//               <span className="menu-text">{item.name}</span>
//             </a>
//           ))}
//         </div>
        
//         {/* Sidebar Footer with Collapse Button */}
//         <div className="sidebar-footer">
//           <button className="sidebar-collapse-btn" onClick={toggleSidebar}>
//             <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//               {sidebarCollapsed ? (
//                 <>
//                   <polyline points="15 18 9 12 15 6"></polyline>
//                 </>
//               ) : (
//                 <>
//                   <polyline points="9 18 15 12 9 6"></polyline>
//                 </>
//               )}
//             </svg>
//           </button>
//         </div>
//       </div>
      
//       {/* Main Content */}
//       <div className="main-content">
//         {/* Top Navigation Bar */}
//         <div className="topbar">
//           <div className="page-title">
//             Supervisor Dashboard
//           </div>
          
//           <div className="topbar-controls">
//             {/* Theme Toggle */}
//             <div className="theme-toggle" onClick={toggleDarkMode}>
//               <div className="toggle-thumb"></div>
//             </div>
            
//             {/* Logout Button */}
//             <button className="logout-button" onClick={handleLogout}>
//               <svg className="logout-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//                 <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
//                 <polyline points="16 17 21 12 16 7" />
//                 <line x1="21" y1="12" x2="9" y2="12" />
//               </svg>
//               Logout
//             </button>
//           </div>
//         </div>
        
//         {/* Dashboard Content */}
//         <div className="dashboard-content">
//           {/* Time Display */}
//           <div className="time-display">
//             {currentTime.toLocaleString('en-US', { 
//               weekday: 'long', 
//               year: 'numeric', 
//               month: 'long', 
//               day: 'numeric',
//               hour: '2-digit',
//               minute: '2-digit'
//             })}
//           </div>
          
//           {/* Lab Cards Grid */}
//           <div className="card-grid">
//             {labData.map((lab) => (
//               <div key={lab.id} className="card">
//                 <div className="card-image-container">
//                   <img src={lab.image} alt={lab.name} className="card-image" />
//                   <div className="card-image-overlay"></div>
//                 </div>
//                 <div className="card-content">
//                   <h3 className="card-title">{lab.name}</h3>
//                   <button 
//                     className="view-button"
//                     onClick={() => handleViewDetails(lab)}
//                   >
//                     <svg className="view-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
//                     </svg>
//                     View Details
//                   </button>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default SupervisorDashboard;


























// import React, { useEffect, useState } from 'react';
// import { useNavigate } from 'react-router-dom';

// const SupervisorDashboard = () => {
//   // Add navigation hook
//   const navigate = useNavigate();
  
//   // State for theme toggle
//   const [darkMode, setDarkMode] = useState(false);
  
//   // State for current time
//   const [currentTime, setCurrentTime] = useState(new Date());
  
//   // State for sidebar collapse
//   const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  
//   // State for employee modal
//   const [showEmployeeModal, setShowEmployeeModal] = useState(false);
  
//   // State for selected lab (for modal)
//   const [selectedLab, setSelectedLab] = useState(null);
  
//   // Authentication check
//   useEffect(() => {
//     // Check if user is logged in
//     const user = localStorage.getItem('user');
//     if (!user) {
//       navigate('/login');
//     } else {
//       const userData = JSON.parse(user);
//       if (userData.employee_status !== 'supervisor') {
//         navigate('/operator-dashboard');
//       }
//     }
    
//     // Check for saved theme preference
//     const savedTheme = localStorage.getItem('theme');
//     if (savedTheme === 'dark') {
//       setDarkMode(true);
//       document.body.classList.add('dark-theme');
//     }
    
//     // Check for saved sidebar preference
//     const savedSidebarState = localStorage.getItem('sidebar');
//     if (savedSidebarState === 'collapsed') {
//       setSidebarCollapsed(true);
//     }
    
//     // Update time every minute
//     const timeInterval = setInterval(() => {
//       setCurrentTime(new Date());
//     }, 60000);
    
//     return () => {
//       clearInterval(timeInterval);
//     };
//   }, [navigate]);
  
//   // Toggle dark mode
//   const toggleDarkMode = () => {
//     setDarkMode(prev => {
//       const newMode = !prev;
//       if (newMode) {
//         document.body.classList.add('dark-theme');
//         localStorage.setItem('theme', 'dark');
//       } else {
//         document.body.classList.remove('dark-theme');
//         localStorage.setItem('theme', 'light');
//       }
//       return newMode;
//     });
//   };
  
//   // Toggle sidebar
//   const toggleSidebar = () => {
//     setSidebarCollapsed(prev => {
//       const newState = !prev;
//       localStorage.setItem('sidebar', newState ? 'collapsed' : 'expanded');
//       return newState;
//     });
//   };
  
//   // Handle logout
//   const handleLogout = () => {
//     localStorage.removeItem('user');
//     navigate('/login');
//   };
  
//   // Handle View Details button click
//   const handleViewDetails = (lab) => {
//     navigate(`/lab/${lab.id}/${encodeURIComponent(lab.name)}`);
//   };
  
//   // Handle employee menu item click
//   const handleEmployeeClick = () => {
//     setShowEmployeeModal(true);
//   };
  
//   // Close employee modal
//   const closeEmployeeModal = () => {
//     setShowEmployeeModal(false);
//     setSelectedLab(null);
//   };
  
//   // Show employees for specific lab
//   const showLabEmployees = (lab) => {
//     setSelectedLab(lab);
//   };

//   // Lab data with more professional color scheme
//   const labData = [
//     {
//       id: 1,
//       name: "Metallurgical Lab",
//       image: "/assets/images/metallurgical.jpg",
//     },
//     {
//       id: 2,
//       name: "Chemical Foundry",
//       image: "/assets/images/chemicalfoundry.jpg",
//     },
//     {
//       id: 3,
//       name: "Rubber Testing Lab",
//       image: "/assets/images/rubbertesting.webp",
//     },
//     {
//       id: 4,
//       name: "Mechanical Lab",
//       image: "/assets/images/mechanical.jpg",
//     },
//     {
//       id: 5,
//       name: "Radiology Lab",
//       image: "/assets/images/radiology.jpeg",
//     },
//     {
//       id: 6,
//       name: "Chemical Aluminium Lab",
//       image: "/assets/images/chemicalalluminium.jpg",
//     },
//     {
//       id: 7,
//       name: "Chemical Steel Lab",
//       image: "/assets/images/chemicalsteel.jpg",
//     }
//   ];
  
//   // Sample employee data for each lab
//   const employeeData = {
//     1: [
//       { id: 101, name: "John Smith", position: "Lab Technician", email: "john.smith@cmti.com", phone: "555-1234", status: "Active" },
//       { id: 102, name: "Maria Garcia", position: "Senior Researcher", email: "maria.garcia@cmti.com", phone: "555-2345", status: "Active" },
//       { id: 103, name: "Robert Chen", position: "Lab Assistant", email: "robert.chen@cmti.com", phone: "555-3456", status: "On Leave" }
//     ],
//     2: [
//       { id: 201, name: "Sarah Johnson", position: "Chemical Engineer", email: "sarah.johnson@cmti.com", phone: "555-4567", status: "Active" },
//       { id: 202, name: "Michael Brown", position: "Lab Technician", email: "michael.brown@cmti.com", phone: "555-5678", status: "Active" }
//     ],
//     3: [
//       { id: 301, name: "David Lee", position: "Materials Scientist", email: "david.lee@cmti.com", phone: "555-6789", status: "Active" },
//       { id: 302, name: "Emily Wilson", position: "Test Engineer", email: "emily.wilson@cmti.com", phone: "555-7890", status: "Active" },
//       { id: 303, name: "Raj Patel", position: "Lab Assistant", email: "raj.patel@cmti.com", phone: "555-8901", status: "Inactive" }
//     ],
//     4: [
//       { id: 401, name: "Lisa Taylor", position: "Mechanical Engineer", email: "lisa.taylor@cmti.com", phone: "555-9012", status: "Active" },
//       { id: 402, name: "James Rodriguez", position: "CAD Specialist", email: "james.rodriguez@cmti.com", phone: "555-0123", status: "Active" }
//     ],
//     5: [
//       { id: 501, name: "Karen White", position: "Radiology Technician", email: "karen.white@cmti.com", phone: "555-1234", status: "Active" },
//       { id: 502, name: "Thomas Moore", position: "Safety Officer", email: "thomas.moore@cmti.com", phone: "555-2345", status: "Active" }
//     ],
//     6: [
//       { id: 601, name: "Angela Martin", position: "Process Engineer", email: "angela.martin@cmti.com", phone: "555-3456", status: "Active" },
//       { id: 602, name: "Kevin Hart", position: "Lab Technician", email: "kevin.hart@cmti.com", phone: "555-4567", status: "On Leave" }
//     ],
//     7: [
//       { id: 701, name: "Paul Scott", position: "Metallurgist", email: "paul.scott@cmti.com", phone: "555-5678", status: "Active" },
//       { id: 702, name: "Linda King", position: "Quality Assurance", email: "linda.king@cmti.com", phone: "555-6789", status: "Active" },
//       { id: 703, name: "Trevor Phillips", position: "Lab Assistant", email: "trevor.phillips@cmti.com", phone: "555-7890", status: "Active" }
//     ]
//   };

//   // Sidebar menu items
//   const menuItems = [
//     {
//       name: "Dashboard",
//       icon: (
//         <svg xmlns="http://www.w3.org/2000/svg" className="menu-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//           <rect x="3" y="3" width="7" height="7"></rect>
//           <rect x="14" y="3" width="7" height="7"></rect>
//           <rect x="14" y="14" width="7" height="7"></rect>
//           <rect x="3" y="14" width="7" height="7"></rect>
//         </svg>
//       ),
//       active: true,
//       path: '/supervisor-dashboard'
//     },
//     {
//       name: "Reports",
//       icon: (
//         <svg xmlns="http://www.w3.org/2000/svg" className="menu-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//           <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
//           <polyline points="14 2 14 8 20 8"></polyline>
//           <line x1="16" y1="13" x2="8" y2="13"></line>
//           <line x1="16" y1="17" x2="8" y2="17"></line>
//           <polyline points="10 9 9 9 8 9"></polyline>
//         </svg>
//       ),
//       active: false,
//       path: '/reports'
//     },
//     {
//       name: "Employees",
//       icon: (
//         <svg xmlns="http://www.w3.org/2000/svg" className="menu-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//           <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
//           <circle cx="9" cy="7" r="4"></circle>
//           <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
//           <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
//         </svg>
//       ),
//       active: false,
//       action: handleEmployeeClick
//     },
//   ];

//   return (
//     <div className={`app-container ${darkMode ? 'dark-mode' : ''}`}>
//       {/* Custom CSS for styling */}
//       <style>
//         {`
//           /* Base Styles */
//           body {
//             margin: 0;
//             padding: 0;
//             font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
//             background-color: ${darkMode ? '#111827' : '#f3f4f6'};
//             color: ${darkMode ? '#f3f4f6' : '#1f2937'};
//             transition: background-color 0.3s, color 0.3s;
//           }
          
//           .app-container {
//             display: flex;
//             min-height: 100vh;
//           }
          
//           /* Sidebar Styling */
//           .sidebar {
//             background-color: ${darkMode ? '#1f2937' : '#ffffff'};
//             border-right: 1px solid ${darkMode ? '#374151' : '#e5e7eb'};
//             height: 100vh;
//             position: fixed;
//             left: 0;
//             top: 0;
//             width: ${sidebarCollapsed ? '72px' : '240px'};
//             overflow-y: auto;
//             transition: width 0.3s ease;
//             z-index: 40;
//             display: flex;
//             flex-direction: column;
//           }
          
//           .sidebar-header {
//             display: flex;
//             align-items: center;
//             padding: 1rem;
//             border-bottom: 1px solid ${darkMode ? '#374151' : '#e5e7eb'};
//             height: 64px;
//           }
          
//           .logo-container {
//             display: flex;
//             align-items: center;
//             justify-content: ${sidebarCollapsed ? 'center' : 'flex-start'};
//             width: 100%;
//           }
          
//           .logo-image {
//             height: 32px;
//             width: auto;
//           }
          
//           .logo-text {
//             margin-left: 0.75rem;
//             font-weight: 600;
//             font-size: 1.125rem;
//             color: ${darkMode ? '#f3f4f6' : '#1f2937'};
//             display: ${sidebarCollapsed ? 'none' : 'block'};
//             white-space: nowrap;
//           }
          
//           /* Sidebar Menu */
//           .sidebar-menu {
//             display: flex;
//             flex-direction: column;
//             padding: 1rem 0;
//             flex-grow: 1;
//           }
          
//           .menu-item {
//             display: flex;
//             align-items: center;
//             padding: ${sidebarCollapsed ? '0.75rem 0' : '0.75rem 1rem'};
//             justify-content: ${sidebarCollapsed ? 'center' : 'flex-start'};
//             color: ${darkMode ? '#9ca3af' : '#6b7280'};
//             transition: background-color 0.2s, color 0.2s;
//             text-decoration: none;
//             position: relative;
//             margin: 0.25rem 0.5rem;
//             border-radius: 0.375rem;
//             cursor: pointer;
//           }
          
//           .menu-item.active {
//             background-color: ${darkMode ? '#374151' : '#f3f4f6'};
//             color: ${darkMode ? '#f3f4f6' : '#1f2937'};
//             font-weight: 500;
//           }
          
//           .menu-item:hover {
//             background-color: ${darkMode ? '#374151' : '#f3f4f6'};
//             color: ${darkMode ? '#f3f4f6' : '#1f2937'};
//           }
          
//           .menu-icon {
//             width: 1.25rem;
//             height: 1.25rem;
//             flex-shrink: 0;
//           }
          
//           .menu-text {
//             margin-left: 0.75rem;
//             white-space: nowrap;
//             display: ${sidebarCollapsed ? 'none' : 'block'};
//           }
          
//           /* Sidebar Footer */
//           .sidebar-footer {
//             padding: 1rem;
//             border-top: 1px solid ${darkMode ? '#374151' : '#e5e7eb'};
//             display: flex;
//             align-items: center;
//             justify-content: center;
//           }
          
//           .sidebar-collapse-btn {
//             background: none;
//             border: none;
//             cursor: pointer;
//             display: flex;
//             align-items: center;
//             justify-content: center;
//             color: ${darkMode ? '#9ca3af' : '#6b7280'};
//             padding: 0.5rem;
//             border-radius: 0.375rem;
//             transition: background-color 0.2s;
//           }
          
//           .sidebar-collapse-btn:hover {
//             background-color: ${darkMode ? '#374151' : '#f3f4f6'};
//             color: ${darkMode ? '#f3f4f6' : '#1f2937'};
//           }
          
//           /* Main Content Area */
//           .main-content {
//             flex: 1;
//             margin-left: ${sidebarCollapsed ? '72px' : '240px'};
//             transition: margin-left 0.3s ease;
//             min-height: 100vh;
//             display: flex;
//             flex-direction: column;
//             overflow-x: hidden;
//           }
          
//           /* Topbar */
//           .topbar {
//             background-color: ${darkMode ? '#1f2937' : '#ffffff'};
//             border-bottom: 1px solid ${darkMode ? '#374151' : '#e5e7eb'};
//             height: 64px;
//             display: flex;
//             align-items: center;
//             justify-content: space-between;
//             padding: 0 1.5rem;
//             position: sticky;
//             top: 0;
//             z-index: 30;
//           }
          
//           .page-title {
//             font-size: 1.125rem;
//             font-weight: 600;
//             color: ${darkMode ? '#f3f4f6' : '#1f2937'};
//           }
          
//           .topbar-controls {
//             display: flex;
//             align-items: center;
//             gap: 1rem;
//           }
          
//           /* Theme Toggle */
//           .theme-toggle {
//             width: 40px;
//             height: 20px;
//             border-radius: 10px;
//             background-color: ${darkMode ? '#4b5563' : '#d1d5db'};
//             position: relative;
//             cursor: pointer;
//             transition: background-color 0.3s;
//           }
          
//           .toggle-thumb {
//             position: absolute;
//             top: 2px;
//             left: ${darkMode ? '22px' : '2px'};
//             width: 16px;
//             height: 16px;
//             border-radius: 50%;
//             background-color: ${darkMode ? '#f3f4f6' : '#ffffff'};
//             transition: left 0.3s;
//             box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
//           }
          
//           /* Logout Button */
//           .logout-button {
//             background-color: ${darkMode ? '#374151' : '#f3f4f6'};
//             color: ${darkMode ? '#f3f4f6' : '#1f2937'};
//             font-size: 0.875rem;
//             font-weight: 500;
//             padding: 0.5rem 0.75rem;
//             border-radius: 0.375rem;
//             display: flex;
//             align-items: center;
//             gap: 0.5rem;
//             border: none;
//             cursor: pointer;
//             transition: background-color 0.2s;
//           }
          
//           .logout-button:hover {
//             background-color: ${darkMode ? '#4b5563' : '#e5e7eb'};
//           }
          
//           .logout-icon {
//             width: 1rem;
//             height: 1rem;
//           }
          
//           /* Dashboard Content */
//           .dashboard-content {
//             padding: 1.5rem;
//             flex-grow: 1;
//           }
          
//           .time-display {
//             font-size: 0.875rem;
//             color: ${darkMode ? '#9ca3af' : '#6b7280'};
//             margin-bottom: 1.5rem;
//           }
          
//           /* Lab Cards Grid */
//           .card-grid {
//             display: grid;
//             grid-template-columns: repeat(1, 1fr);
//             gap: 1rem;
//           }
          
//           @media (min-width: 640px) {
//             .card-grid {
//               grid-template-columns: repeat(2, 1fr);
//             }
//           }
          
//           @media (min-width: 768px) {
//             .card-grid {
//               grid-template-columns: repeat(3, 1fr);
//             }
//           }
          
//           @media (min-width: 1024px) {
//             .card-grid {
//               grid-template-columns: repeat(3, 1fr);
//             }
//           }
          
//           @media (min-width: 1280px) {
//             .card-grid {
//               grid-template-columns: repeat(4, 1fr);
//             }
//           }
          
//           /* Card Styling */
//           .card {
//             background-color: ${darkMode ? '#1f2937' : '#ffffff'};
//             border-radius: 0.5rem;
//             overflow: hidden;
//             box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
//             transition: transform 0.2s, box-shadow 0.2s;
//             border: 1px solid ${darkMode ? '#374151' : '#e5e7eb'};
//           }
          
//           .card:hover {
//             transform: translateY(-4px);
//             box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
//           }
          
//           .card-image-container {
//             height: 160px;
//             overflow: hidden;
//             position: relative;
//           }
          
//           .card-image {
//             width: 100%;
//             height: 100%;
//             object-fit: cover;
//           }
          
//           .card-image-overlay {
//             position: absolute;
//             top: 0;
//             left: 0;
//             right: 0;
//             bottom: 0;
//             background: linear-gradient(to bottom, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.6) 100%);
//           }
          
//           .card-content {
//             padding: 1rem;
//           }
          
//           .card-title {
//             font-size: 1rem;
//             font-weight: 600;
//             color: ${darkMode ? '#f3f4f6' : '#1f2937'};
//             margin-bottom: 1rem;
//             text-align: center;
//           }
          
//           .view-button {
//             background-color: ${darkMode ? '#374151' : '#f3f4f6'};
//             color: ${darkMode ? '#f3f4f6' : '#1f2937'};
//             width: 100%;
//             padding: 0.5rem;
//             border-radius: 0.375rem;
//             font-size: 0.875rem;
//             font-weight: 500;
//             display: flex;
//             align-items: center;
//             justify-content: center;
//             gap: 0.5rem;
//             border: none;
//             cursor: pointer;
//             transition: background-color 0.2s;
//           }
          
//           .view-button:hover {
//             background-color: ${darkMode ? '#4b5563' : '#e5e7eb'};
//           }
          
//           .view-icon {
//             width: 1rem;
//             height: 1rem;
//           }
          
//           /* Modal Styles */
//           .modal-overlay {
//             position: fixed;
//             top: 0;
//             left: 0;
//             right: 0;
//             bottom: 0;
//             background-color: rgba(0, 0, 0, 0.5);
//             z-index: 50;
//             display: ${showEmployeeModal ? 'flex' : 'none'};
//             justify-content: center;
//             align-items: center;
//             backdrop-filter: blur(4px);
//           }
          
//           .modal {
//             background-color: ${darkMode ? '#1f2937' : '#ffffff'};
//             border-radius: 0.5rem;
//             width: 90%;
//             max-width: 900px;
//             max-height: 80vh;
//             overflow-y: auto;
//             box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
//             border: 1px solid ${darkMode ? '#374151' : '#e5e7eb'};
//             display: flex;
//             flex-direction: column;
//           }
          
//           .modal-header {
//             padding: 1rem 1.5rem;
//             border-bottom: 1px solid ${darkMode ? '#374151' : '#e5e7eb'};
//             display: flex;
//             justify-content: space-between;
//             align-items: center;
//             position: sticky;
//             top: 0;
//             background-color: ${darkMode ? '#1f2937' : '#ffffff'};
//             z-index: 10;
//           }
          
//           .modal-title {
//             font-size: 1.25rem;
//             font-weight: 600;
//             color: ${darkMode ? '#f3f4f6' : '#1f2937'};
//           }
          
//           .modal-close {
//             background: none;
//             border: none;
//             color: ${darkMode ? '#9ca3af' : '#6b7280'};
//             cursor: pointer;
//             padding: 0.5rem;
//             display: flex;
//             align-items: center;
//             justify-content: center;
//             border-radius: 0.375rem;
//             transition: background-color 0.2s;
//           }
          
//           .modal-close:hover {
//             background-color: ${darkMode ? '#374151' : '#f3f4f6'};
//             color: ${darkMode ? '#f3f4f6' : '#1f2937'};
//           }
          
//           .modal-content {
//             padding: 1.5rem;
//             overflow-y: auto;
//           }
          
//           /* Lab Selector in Modal */
//           .lab-selector {
//             display: flex;
//             flex-wrap: wrap;
//             gap: 0.5rem;
//             margin-bottom: 1.5rem;
//           }
          
//           .lab-selector-item {
//             padding: 0.5rem 0.75rem;
//             border-radius: 0.375rem;
//             font-size: 0.875rem;
//             cursor: pointer;
//             background-color: ${darkMode ? '#374151' : '#f3f4f6'};
//             color: ${darkMode ? '#f3f4f6' : '#1f2937'};
//             transition: background-color 0.2s;
//             border: none;
//           }
          
//           .lab-selector-item.active {
//             background-color: ${darkMode ? '#2563eb' : '#3b82f6'};
//             color: white;
//           }
          
//           .lab-selector-item:hover {
//             background-color: ${darkMode ? selectedLab ? '#2563eb' : '#4b5563' : selectedLab ? '#3b82f6' : '#e5e7eb'};
//           }
          
//           /* Employee Table */
//           .employee-table-container {
//             width: 100%;
//             overflow-x: auto;
//           }
          
//           .employee-table {
//             width: 100%;
//             border-collapse: separate;
//             border-spacing: 0;
//           }
//           .employee-table th,
//           .employee-table td {
//             padding: 0.75rem 1rem;
//             text-align: left;
//             border-bottom: 1px solid ${darkMode ? '#374151' : '#e5e7eb'};
//           }
          
//           .employee-table th {
//             font-weight: 600;
//             color: ${darkMode ? '#9ca3af' : '#6b7280'};
//             background-color: ${darkMode ? '#1f2937' : '#f9fafb'};
//             position: sticky;
//             top: 0;
//           }
          
//           .employee-table td {
//             color: ${darkMode ? '#f3f4f6' : '#1f2937'};
//           }
          
//           .status-badge {
//             display: inline-flex;
//             padding: 0.25rem 0.5rem;
//             border-radius: 9999px;
//             font-size: 0.75rem;
//             font-weight: 500;
//           }
          
//           .status-active {
//             background-color: ${darkMode ? 'rgba(16, 185, 129, 0.2)' : 'rgba(16, 185, 129, 0.1)'};
//             color: ${darkMode ? '#34d399' : '#059669'};
//           }
          
//           .status-inactive {
//             background-color: ${darkMode ? 'rgba(239, 68, 68, 0.2)' : 'rgba(239, 68, 68, 0.1)'};
//             color: ${darkMode ? '#f87171' : '#dc2626'};
//           }
          
//           .status-leave {
//             background-color: ${darkMode ? 'rgba(245, 158, 11, 0.2)' : 'rgba(245, 158, 11, 0.1)'};
//             color: ${darkMode ? '#fbbf24' : '#d97706'};
//           }
          
//           .empty-state {
//             padding: 2rem;
//             text-align: center;
//             color: ${darkMode ? '#9ca3af' : '#6b7280'};
//           }
//         `}
//       </style>
      
//       {/* Sidebar */}
//       <div className="sidebar">
//         <div className="sidebar-header">
//           <div className="logo-container">
//             <img src="/assets/images/cmtis.png" alt="CMTI Logo" className="logo-image" />
//             {!sidebarCollapsed && <span className="logo-text">CMTI Labs</span>}
//           </div>
//         </div>
        
//         <div className="sidebar-menu">
//           {menuItems.map((item, index) => (
//             <div
//               key={index}
//               className={`menu-item ${item.active ? 'active' : ''}`}
//               onClick={() => item.action ? item.action() : navigate(item.path)}
//             >
//               {item.icon}
//               <span className="menu-text">{item.name}</span>
//             </div>
//           ))}
//         </div>
        
//         <div className="sidebar-footer">
//           <button className="sidebar-collapse-btn" onClick={toggleSidebar}>
//             {sidebarCollapsed ? (
//               <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//                 <polyline points="13 17 18 12 13 7"></polyline>
//                 <polyline points="6 17 11 12 6 7"></polyline>
//               </svg>
//             ) : (
//               <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//                 <polyline points="11 17 6 12 11 7"></polyline>
//                 <polyline points="18 17 13 12 18 7"></polyline>
//               </svg>
//             )}
//           </button>
//         </div>
//       </div>
      
//       {/* Main content */}
//       <div className="main-content">
//         <div className="topbar">
//           <h1 className="page-title">Supervisor Dashboard</h1>
          
//           <div className="topbar-controls">
//             <div className="time-display">
//               {currentTime.toLocaleString('en-US', {
//                 weekday: 'short',
//                 day: 'numeric',
//                 month: 'short',
//                 year: 'numeric',
//                 hour: '2-digit',
//                 minute: '2-digit'
//               })}
//             </div>
            
//             <div className="theme-toggle" onClick={toggleDarkMode}>
//               <div className="toggle-thumb"></div>
//             </div>
            
//             <button className="logout-button" onClick={handleLogout}>
//               <svg xmlns="http://www.w3.org/2000/svg" className="logout-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//                 <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
//                 <polyline points="16 17 21 12 16 7"></polyline>
//                 <line x1="21" y1="12" x2="9" y2="12"></line>
//               </svg>
//               <span>Logout</span>
//             </button>
//           </div>
//         </div>
        
//         <div className="dashboard-content">
//           <p className="time-display">Welcome back! Here's a list of all labs under your supervision.</p>
          
//           <div className="card-grid">
//             {labData.map((lab) => (
//               <div key={lab.id} className="card">
//                 <div className="card-image-container">
//                   <img src={lab.image} alt={lab.name} className="card-image" />
//                   <div className="card-image-overlay"></div>
//                 </div>
//                 <div className="card-content">
//                   <h3 className="card-title">{lab.name}</h3>
//                   <button className="view-button" onClick={() => handleViewDetails(lab)}>
//                     <svg xmlns="http://www.w3.org/2000/svg" className="view-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//                       <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
//                       <circle cx="12" cy="12" r="3"></circle>
//                     </svg>
//                     <span>View Details</span>
//                   </button>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
      
//       {/* Employee Modal */}
//       <div className="modal-overlay">
//         <div className="modal">
//           <div className="modal-header">
//             <h2 className="modal-title">
//               {selectedLab ? `Employees - ${labData.find(lab => lab.id === selectedLab)?.name}` : 'All Employees'}
//             </h2>
//             <button className="modal-close" onClick={closeEmployeeModal}>
//               <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//                 <line x1="18" y1="6" x2="6" y2="18"></line>
//                 <line x1="6" y1="6" x2="18" y2="18"></line>
//               </svg>
//             </button>
//           </div>
          
//           <div className="modal-content">
//             <div className="lab-selector">
//               <button 
//                 className={`lab-selector-item ${selectedLab === null ? 'active' : ''}`}
//                 onClick={() => setSelectedLab(null)}
//               >
//                 All Labs
//               </button>
//               {labData.map((lab) => (
//                 <button
//                   key={lab.id}
//                   className={`lab-selector-item ${selectedLab === lab.id ? 'active' : ''}`}
//                   onClick={() => showLabEmployees(lab.id)}
//                 >
//                   {lab.name}
//                 </button>
//               ))}
//             </div>
            
//             <div className="employee-table-container">
//               <table className="employee-table">
//                 <thead>
//                   <tr>
//                     <th>ID</th>
//                     <th>Name</th>
//                     <th>Position</th>
//                     <th>Email</th>
//                     <th>Phone</th>
//                     <th>Status</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {selectedLab === null ? (
//                     // Show all employees
//                     Object.values(employeeData).flat().map((employee) => (
//                       <tr key={employee.id}>
//                         <td>{employee.id}</td>
//                         <td>{employee.name}</td>
//                         <td>{employee.position}</td>
//                         <td>{employee.email}</td>
//                         <td>{employee.phone}</td>
//                         <td>
//                           <span className={`status-badge ${
//                             employee.status === 'Active' ? 'status-active' : 
//                             employee.status === 'Inactive' ? 'status-inactive' : 'status-leave'
//                           }`}>
//                             {employee.status}
//                           </span>
//                         </td>
//                       </tr>
//                     ))
//                   ) : (
//                     // Show employees for selected lab
//                     employeeData[selectedLab].map((employee) => (
//                       <tr key={employee.id}>
//                         <td>{employee.id}</td>
//                         <td>{employee.name}</td>
//                         <td>{employee.position}</td>
//                         <td>{employee.email}</td>
//                         <td>{employee.phone}</td>
//                         <td>
//                           <span className={`status-badge ${
//                             employee.status === 'Active' ? 'status-active' : 
//                             employee.status === 'Inactive' ? 'status-inactive' : 'status-leave'
//                           }`}>
//                             {employee.status}
//                           </span>
//                         </td>
//                       </tr>
//                     ))
//                   )}
                  
//                   {selectedLab !== null && employeeData[selectedLab].length === 0 && (
//                     <tr>
//                       <td colSpan="6" className="empty-state">
//                         No employees found for this lab.
//                       </td>
//                     </tr>
//                   )}
//                 </tbody>
//               </table>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default SupervisorDashboard;























          
























// import React, { useEffect, useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import axios from 'axios';

// const SupervisorDashboard = () => {
//   // Add navigation hook
//   const navigate = useNavigate();
  
//   // State for theme toggle
//   const [darkMode, setDarkMode] = useState(false);
  
//   // State for current time
//   const [currentTime, setCurrentTime] = useState(new Date());
  
//   // State for sidebar collapse
//   const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  
//   // State for employee modal
//   const [showEmployeeModal, setShowEmployeeModal] = useState(false);
  
//   // State for selected lab (for modal)
//   const [selectedLab, setSelectedLab] = useState(null);
  
//   // Add new state for reports modal
//   const [showReportsModal, setShowReportsModal] = useState(false);
  
//   // Add new state for employee data
//   const [employees, setEmployees] = useState({});
//   const [employeeLoading, setEmployeeLoading] = useState(false);
//   const [employeeError, setEmployeeError] = useState(null);
//   const API_BASE_URL = 'http://localhost:16000';
  
//   // Authentication check
//   useEffect(() => {
//     // Check if user is logged in
//     const user = localStorage.getItem('user');
//     if (!user) {
//       navigate('/login');
//     } else {
//       const userData = JSON.parse(user);
//       if (userData.employee_status !== 'supervisor') {
//         navigate('/operator-dashboard');
//       }
//     }
    
//     // Check for saved theme preference
//     const savedTheme = localStorage.getItem('theme');
//     if (savedTheme === 'dark') {
//       setDarkMode(true);
//       document.body.classList.add('dark-theme');
//     }
    
//     // Check for saved sidebar preference
//     const savedSidebarState = localStorage.getItem('sidebar');
//     if (savedSidebarState === 'collapsed') {
//       setSidebarCollapsed(true);
//     }
    
//     // Update time every minute
//     const timeInterval = setInterval(() => {
//       setCurrentTime(new Date());
//     }, 60000);
    
//     // Add employee data fetch
//     fetchEmployees();
//     const employeeInterval = setInterval(fetchEmployees, 60000);
    
//     return () => {
//       clearInterval(timeInterval);
//       clearInterval(employeeInterval);
//     };
//   }, [navigate]);
  
//   // Toggle dark mode
//   const toggleDarkMode = () => {
//     setDarkMode(prev => {
//       const newMode = !prev;
//       if (newMode) {
//         document.body.classList.add('dark-theme');
//         localStorage.setItem('theme', 'dark');
//       } else {
//         document.body.classList.remove('dark-theme');
//         localStorage.setItem('theme', 'light');
//       }
//       return newMode;
//     });
//   };
  
//   // Toggle sidebar
//   const toggleSidebar = () => {
//     setSidebarCollapsed(prev => {
//       const newState = !prev;
//       localStorage.setItem('sidebar', newState ? 'collapsed' : 'expanded');
//       return newState;
//     });
//   };
  
//   // Handle logout
//   const handleLogout = () => {
//     localStorage.removeItem('user');
//     navigate('/login');
//   };
  
//   // Handle View Details button click
//   const handleViewDetails = (lab) => {
//     navigate(`/lab/${lab.id}/${encodeURIComponent(lab.name)}`);
//   };

//   // Handle viewing reports for different labs
//   const handleViewReport = (report, labType) => {
//     localStorage.setItem('fromSupervisorDashboard', 'true'); // Set the flag
//     localStorage.setItem('currentReport', JSON.stringify(report)); // Store report data
    
//     // Navigate based on lab type
//     switch (labType) {
//       case 'metallurgical':
//         navigate(`/metallurgical-report/${report.id}`);
//         break;
//       case 'chemical_foundry':
//       case 'chemical-foundry':
//         navigate(`/chemical-foundry-report/${report.id}`);
//         break;
//       case 'rubber':
//         navigate(`/rubber-report/${report.id}`);
//         break;
//       case 'mechanical':
//         navigate(`/mechanical-report/${report.id}`);
//         break;
//       case 'radiology':
//         navigate(`/radiology-report/${report.id}`);
//         break;
//       case 'chemical_aluminium':
//       case 'chemical-aluminium':
//         navigate(`/chemical-aluminium-report/${report.id}`);
//         break;
//       case 'chemical_steel':
//       case 'chemical-steel':
//         navigate(`/chemical-steel-report/${report.id}`);
//         break;
//       default:
//         console.error('Unknown lab type:', labType);
//     }
//   };

//   // Handle Reports button click
//   // eslint-disable-next-line
 
// // eslint-disable-next-line
// const navigateToReport = (reportId) => {
//   localStorage.setItem('fromSupervisorDashboard', 'true'); // Set the flag
//   navigate(`/mechanical-report/${reportId}`); // Navigate to the report
// };

//   // Handle employee menu item click
//   const handleEmployeeClick = () => {
//     setShowEmployeeModal(true);
//   };
  
//   // Close employee modal
//   const closeEmployeeModal = () => {
//     setShowEmployeeModal(false);
//     setSelectedLab(null);
//   };
  
//   // Show employees for specific lab
//   // eslint-disable-next-line
//   const showLabEmployees = (lab) => {
//     setSelectedLab(lab);
//   };
  
//   // Handle reports menu item click
//   const handleReportsClick = () => {
//     setShowReportsModal(true);
//   };
  
//   // Close reports modal
//   const closeReportsModal = () => {
//     setShowReportsModal(false);
//   };

//   // Lab data with more professional color scheme
//   const labData = [
//     {
//       id: 1,
//       name: "Metallurgical Lab",
//       image: "/assets/images/metallurgical.jpg",
//     },
//     {
//       id: 2,
//       name: "Chemical Foundry",
//       image: "/assets/images/chemicalfoundry.jpg",
//     },
//     {
//       id: 3,
//       name: "Rubber Testing Lab",
//       image: "/assets/images/rubbertesting.webp",
//     },
//     {
//       id: 4,
//       name: "Mechanical Lab",
//       image: "/assets/images/mechanical.jpg",
//     },
//     {
//       id: 5,
//       name: "Radiology Lab",
//       image: "/assets/images/radiology.jpeg",
//     },
//     {
//       id: 6,
//       name: "Chemical Aluminium Lab",
//       image: "/assets/images/chemicalalluminium.jpg",
//     },
//     {
//       id: 7,
//       name: "Chemical Steel Lab",
//       image: "/assets/images/chemicalsteel.jpg",
//     }
//   ];
  
//   // Function to fetch employees data
//   // ... existing code ...
// const fetchEmployees = async () => {
//   try {
//     setEmployeeLoading(true);
//     const response = await axios.get(`${API_BASE_URL}/employees`);
    
//     // Transform the data based on employee_status
//     const transformedData = {};
//     response.data.forEach(employee => {
//       let labNumber;
//       switch (employee.employee_status.toLowerCase()) {  // Convert to lowercase for case-insensitive comparison
//         case 'operator_metallurgical':
//           labNumber = 1;
//           break;
//         case 'operator_chemical_foundry':
//         case 'operator_chemicalfoundry':
//         case 'operator-chemical-foundry':
//           labNumber = 2;
//           break;
//         case 'operator_rubber':
//         case 'operator-rubber':
//         case 'rubber_operator':
//         case 'rubber-operator':
//           labNumber = 3;
//           break;
//         case 'operator_mechanical':
//         case 'operator-mechanical':
//           labNumber = 4;
//           break;
//         case 'operator_radiology':
//         case 'operator-radiology':
//           labNumber = 5;
//           break;
//         case 'operator_chemical_aluminium':
//         case 'operator_chemicalaluminium':
//         case 'operator-chemical-aluminium':
//           labNumber = 6;
//           break;
//         case 'operator_chemical_steel':
//         case 'operator_chemicalsteel':
//         case 'operator-chemical-steel':
//           labNumber = 7;
//           break;
//         default:
//           return; // Skip if not an operator
//       }

//       if (!transformedData[labNumber]) {
//         transformedData[labNumber] = [];
//       }

//       // Format the position title
//       const position = employee.employee_status
//         .split(/[_-]/)  // Split by either underscore or hyphen
//         .map(word => word.charAt(0).toUpperCase() + word.slice(1))
//         .join(' ');

//       transformedData[labNumber].push({
//         id: employee.id,
//         name: employee.name,
//         position: position,
//         email: employee.emailid,
//         status: employee.status || 'Inactive' // Default to 'Inactive' if status not set
//       });
//     });

//     setEmployees(transformedData);
//     setEmployeeError(null);
//   } catch (err) {
//     console.error('Error fetching employees:', err);
//     setEmployeeError('Failed to fetch employee data');
//   } finally {
//     setEmployeeLoading(false);
//   }
// };
// // ... existing code ...

//   // Get filtered employees based on selected lab
//   const getSelectedEmployees = () => {
//     if (!selectedLab) {
//       return Object.values(employees).flat();
//     }
//     return employees[selectedLab] || [];
//   };

//   // Get the selected employees
//   const selectedEmployees = getSelectedEmployees();

//   // Sidebar menu items
//   const menuItems = [
//     {
//       name: "Dashboard",
//       icon: (
//         <svg xmlns="http://www.w3.org/2000/svg" className="menu-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//           <rect x="3" y="3" width="7" height="7"></rect>
//           <rect x="14" y="3" width="7" height="7"></rect>
//           <rect x="14" y="14" width="7" height="7"></rect>
//           <rect x="3" y="14" width="7" height="7"></rect>
//         </svg>
//       ),
//       active: true,
//       path: '/supervisor-dashboard'
//     },
//     {
//       name: "Reports",
//       icon: (
//         <svg xmlns="http://www.w3.org/2000/svg" className="menu-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//           <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
//           <polyline points="14 2 14 8 20 8"></polyline>
//           <line x1="16" y1="13" x2="8" y2="13"></line>
//           <line x1="16" y1="17" x2="8" y2="17"></line>
//           <polyline points="10 9 9 9 8 9"></polyline>
//         </svg>
//       ),
//       active: false,
//       action: handleReportsClick // Change this from path to action
//     },
//     {
//       name: "Employees",
//       icon: (
//         <svg xmlns="http://www.w3.org/2000/svg" className="menu-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//           <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
//           <circle cx="9" cy="7" r="4"></circle>
//           <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
//           <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
//         </svg>
//       ),
//       active: false,
//       action: handleEmployeeClick
//     },
//   ];

//   // Function to load all reports from localStorage
//   const getAllReports = () => {
//     const allReports = [];
    
//     // Get Metallurgical Reports (Lab ID: 1)
//     const metallurgicalReports = JSON.parse(localStorage.getItem('metallurgicalReports') || '[]');
//     metallurgicalReports.forEach((report, index) => {
//       allReports.push({
//         ...report,
//         labName: 'Metallurgical Lab',
//         labId: 1,
//         id: report.id || `metal-${index}`,
//         fileName: report.title || `Metallurgical_Report_${index + 1}.pdf`,
//         labType: 'metallurgical'
//       });
//     });

//     // Get Chemical Foundry Reports (Lab ID: 2)
//     const chemicalReports = JSON.parse(localStorage.getItem('chemicalReports') || '[]');
//     chemicalReports.forEach((report, index) => {
//       allReports.push({
//         ...report,
//         labName: 'Chemical Foundry Lab',
//         labId: 2,
//         id: report.id || `foundry-${index}`,
//         fileName: report.title || `Chemical_Foundry_Report_${index + 1}.pdf`,
//         labType: 'chemical-foundry'
//       });
//     });

//     // Get Rubber Reports (Lab ID: 3)
//     const rubberReports = JSON.parse(localStorage.getItem('rubberReports') || '[]');
//     rubberReports.forEach((report, index) => {
//       allReports.push({
//         ...report,
//         labName: 'Rubber Lab',
//         labId: 3,
//         id: report.id || `rubber-${index}`,
//         fileName: report.title || `Rubber_Report_${index + 1}.pdf`,
//         labType: 'rubber'
//       });
//     });

//     // Get Mechanical Reports (Lab ID: 4)
//     const mechanicalReports = JSON.parse(localStorage.getItem('mechanicalReports') || '[]');
//     mechanicalReports.forEach((report, index) => {
//       allReports.push({
//         ...report,
//         labName: 'Mechanical Lab',
//         labId: 4,
//         id: report.id || `mech-${index}`,
//         fileName: report.title || `Mechanical_Report_${index + 1}.pdf`,
//         labType: 'mechanical'
//       });
//     });

//     // Get Radiology Reports (Lab ID: 5)
//     const radiologyReports = JSON.parse(localStorage.getItem('radiologyReports') || '[]');
//     radiologyReports.forEach((report, index) => {
//       allReports.push({
//         ...report,
//         labName: 'Radiology Lab',
//         labId: 5,
//         id: report.id || `rad-${index}`,
//         fileName: report.title || `Radiology_Report_${index + 1}.pdf`,
//         labType: 'radiology'
//       });
//     });

//     // Get Chemical Aluminium Reports (Lab ID: 6)
//     const chemicalAluminiumReports = JSON.parse(localStorage.getItem('chemicalAluminiumReports') || '[]');
//     chemicalAluminiumReports.forEach((report, index) => {
//       allReports.push({
//         ...report,
//         labName: 'Chemical Aluminium Lab',
//         labId: 6,
//         id: report.id || `chem-${index}`,
//         fileName: report.title || `Chemical_Aluminium_Report_${index + 1}.pdf`,
//         labType: 'chemical-aluminium'
//       });
//     });

//     // Get Chemical Steel Reports (Lab ID: 7)
//     const chemicalSteelReports = JSON.parse(localStorage.getItem('chemicalSteelReports') || '[]');
//     chemicalSteelReports.forEach((report, index) => {
//       allReports.push({
//         ...report,
//         labName: 'Chemical Steel Lab',
//         labId: 7,
//         id: report.id || `steel-${index}`,
//         fileName: report.title || `Chemical_Steel_Report_${index + 1}.pdf`,
//         labType: 'chemical-steel'
//       });
//     });

//     // Sort reports by date (newest first)
//     return allReports.sort((a, b) => {
//       const dateA = new Date(a.exactUploadTime?.timestamp || a.uploadDate || a.updateDate || 0);
//       const dateB = new Date(b.exactUploadTime?.timestamp || b.uploadDate || b.updateDate || 0);
//       return dateB - dateA;
//     });
//   };

//   // Add search state for reports modal
//   const [reportsSearchTerm, setReportsSearchTerm] = useState('');

//   // Filter reports based on search term
//   const getFilteredReports = () => {
//     const allReports = getAllReports();
//     if (!reportsSearchTerm) return allReports;
    
//     return allReports.filter(report => 
//       report.fileName.toLowerCase().includes(reportsSearchTerm.toLowerCase()) ||
//       report.labName.toLowerCase().includes(reportsSearchTerm.toLowerCase())
//     );
//   };

//   // Update the employee modal content
//   // eslint-disable-next-line
//   const renderEmployeeTable = () => {
//     if (employeeLoading) {
//       return (
//         <div className="text-center py-4">
//           <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900 mx-auto"></div>
//           <p className="mt-2">Loading employees...</p>
//         </div>
//       );
//     }

//     if (employeeError) {
//       return (
//         <div className="text-center text-red-500 py-4">{employeeError}</div>
//       );
//     }

//     return (
//       <div className="employee-table-container">
//         <table className="employee-table">
//           <thead>
//             <tr>
//               <th>Name</th>
//               <th>Position</th>
//               <th>Email</th>
//               <th>Status</th>
//             </tr>
//           </thead>
//           <tbody>
//             {selectedEmployees.map((employee) => (
//               <tr key={employee.id}>
//                 <td>{employee.name}</td>
//                 <td>{employee.position}</td>
//                 <td>{employee.email}</td>
//                 <td>
//                   <span className={`status-badge ${
//                     employee.status === 'Active' ? 'status-active' : 
//                     employee.status === 'Inactive' ? 'status-inactive' : 'status-leave'
//                   }`}>
//                     {employee.status}
//                   </span>
//                 </td>
//               </tr>
//             ))}
//             {selectedEmployees.length === 0 && (
//               <tr>
//                 <td colSpan="4" className="text-center py-4">
//                   No employees found for this lab
//                 </td>
//               </tr>
//             )}
//           </tbody>
//         </table>
//       </div>
//     );
//   };

//   return (
//     <div className={`app-container ${darkMode ? 'dark-mode' : ''}`}>
//       {/* Custom CSS for styling */}
//       <style>
//         {`
//           /* Modern UI Color Scheme */
//           :root {
//             --primary-light: #6366f1;
//             --primary-dark: #4f46e5;
//             --bg-light: #f8fafc;
//             --bg-dark: #0f172a;
//             --card-light: #ffffff;
//             --card-dark: #1e293b;
//             --text-light: #334155;
//             --text-dark: #e2e8f0;
//             --border-light: #e2e8f0;
//             --border-dark: #334155;
//             --hover-light: #f1f5f9;
//             --hover-dark: #2d3748;
//           }

//           /* Base Styles */
//           body {
//             margin: 0;
//             padding: 0;
//             font-family: 'Inter', sans-serif;
//             background-color: ${darkMode ? 'var(--bg-dark)' : 'var(--bg-light)'};
//             color: ${darkMode ? 'var(--text-dark)' : 'var(--text-light)'};
//             transition: background-color 0.3s, color 0.3s;
//           }
          
//           .app-container {
//             display: flex;
//             min-height: 100vh;
//           }
          
//           /* Sidebar Styling */
//           .sidebar {
//             background-color: ${darkMode ? 'var(--card-dark)' : 'var(--card-light)'};
//             border-right: 1px solid ${darkMode ? 'var(--border-dark)' : 'var(--border-light)'};
//             height: 100vh;
//             position: fixed;
//             left: 0;
//             top: 0;
//             width: ${sidebarCollapsed ? '72px' : '240px'};
//             overflow-y: auto;
//             transition: width 0.3s ease;
//             z-index: 40;
//             display: flex;
//             flex-direction: column;
//             box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
//           }
          
//           .sidebar-header {
//             display: flex;
//             align-items: center;
//             padding: 1rem;
//             border-bottom: 1px solid ${darkMode ? 'var(--border-dark)' : 'var(--border-light)'};
//             height: 64px;
//           }
          
//           .logo-container {
//             display: flex;
//             align-items: center;
//             justify-content: ${sidebarCollapsed ? 'center' : 'flex-start'};
//             width: 100%;
//           }
          
//           .logo-image {
//             height: 32px;
//             width: auto;
//           }
          
//           .logo-text {
//             margin-left: 0.75rem;
//             font-weight: 600;
//             font-size: 1.125rem;
//             color: ${darkMode ? 'var(--text-dark)' : 'var(--text-light)'};
//             display: ${sidebarCollapsed ? 'none' : 'block'};
//             white-space: nowrap;
//           }
          
//           /* Sidebar Menu */
//           .sidebar-menu {
//             display: flex;
//             flex-direction: column;
//             padding: 1rem 0;
//             flex-grow: 1;
//           }
          
//           .menu-item {
//             display: flex;
//             align-items: center;
//             padding: ${sidebarCollapsed ? '0.75rem 0' : '0.75rem 1rem'};
//             justify-content: ${sidebarCollapsed ? 'center' : 'flex-start'};
//             color: ${darkMode ? 'var(--text-light)' : 'var(--text-dark)'};
//             transition: background-color 0.2s, color 0.2s;
//             text-decoration: none;
//             position: relative;
//             margin: 0.25rem 0.5rem;
//             border-radius: 0.375rem;
//             cursor: pointer;
//             overflow: hidden;
//           }
          
//           .menu-item::before {
//             content: '';
//             position: absolute;
//             top: 0;
//             left: 0;
//             right: 0;
//             bottom: 0;
//             background: linear-gradient(135deg, var(--primary-light), var(--primary-dark));
//             opacity: 0;
//             transition: opacity 0.2s;
//             z-index: 0;
//           }
          
//           .menu-item:hover::before,
//           .menu-item.active::before {
//             opacity: 1;
//           }
          
//           .menu-item.active {
//             color: white;
//             font-weight: 500;
//           }
          
//           .menu-item:hover {
//             color: white;
//           }
          
//           .menu-icon {
//             width: 1.25rem;
//             height: 1.25rem;
//             flex-shrink: 0;
//             position: relative;
//             z-index: 1;
//           }
          
//           .menu-text {
//             margin-left: 0.75rem;
//             white-space: nowrap;
//             display: ${sidebarCollapsed ? 'none' : 'block'};
//             position: relative;
//             z-index: 1;
//           }
          
//           /* Sidebar Footer */
//           .sidebar-footer {
//             padding: 1rem;
//             border-top: 1px solid ${darkMode ? 'var(--border-dark)' : 'var(--border-light)'};
//             display: flex;
//             align-items: center;
//             justify-content: center;
//           }
          
//           .sidebar-collapse-btn {
//             background: none;
//             border: none;
//             cursor: pointer;
//             display: flex;
//             align-items: center;
//             justify-content: center;
//             color: ${darkMode ? 'var(--text-light)' : 'var(--text-dark)'};
//             padding: 0.5rem;
//             border-radius: 0.375rem;
//             transition: background-color 0.2s;
//           }
          
//           .sidebar-collapse-btn:hover {
//             background-color: ${darkMode ? 'var(--hover-dark)' : 'var(--hover-light)'};
//             color: white;
//           }
          
//           /* Main Content Area */
//           .main-content {
//             flex: 1;
//             margin-left: ${sidebarCollapsed ? '72px' : '240px'};
//             transition: margin-left 0.3s ease;
//             min-height: 100vh;
//             display: flex;
//             flex-direction: column;
//             overflow-x: hidden;
//           }
          
//           /* Topbar */
//           .topbar {
//             background-color: ${darkMode ? 'var(--card-dark)' : 'var(--card-light)'};
//             border-bottom: 1px solid ${darkMode ? 'var(--border-dark)' : 'var(--border-light)'};
//             height: 64px;
//             display: flex;
//             align-items: center;
//             justify-content: space-between;
//             padding: 0 1.5rem;
//             position: sticky;
//             top: 0;
//             z-index: 30;
//           }
          
//           .page-title {
//             font-size: 1.125rem;
//             font-weight: 600;
//             color: ${darkMode ? 'var(--text-dark)' : 'var(--text-light)'};
//           }
          
//           .topbar-controls {
//             display: flex;
//             align-items: center;
//             gap: 1rem;
//           }
          
//           /* Theme Toggle */
//           .theme-toggle {
//             background: ${darkMode ? 
//               'linear-gradient(135deg, #4f46e5, #6366f1)' : 
//               'linear-gradient(135deg, #e2e8f0, #cbd5e1)'};
//             border-radius: 20px;
//             padding: 2px;
//             width: 40px;
//             height: 20px;
//             position: relative;
//             cursor: pointer;
//             transition: background-color 0.3s;
//           }
          
//           .toggle-thumb {
//             background-color: white;
//             box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
//             border-radius: 50%;
//             width: 16px;
//             height: 16px;
//             position: absolute;
//             top: 2px;
//             left: ${darkMode ? '22px' : '2px'};
//             transition: left 0.3s;
//           }
          
//           /* Logout Button */
//           .logout-button {
//             background: linear-gradient(135deg, #ef4444, #dc2626);
//             color: white;
//             font-size: 0.875rem;
//             font-weight: 500;
//             padding: 0.5rem 0.75rem;
//             border-radius: 0.375rem;
//             display: flex;
//             align-items: center;
//             gap: 0.5rem;
//             border: none;
//             cursor: pointer;
//             transition: transform 0.2s;
//           }
          
//           .logout-button:hover {
//             transform: translateY(-1px);
//             background: linear-gradient(135deg, #dc2626, #b91c1c);
//           }
          
//           .logout-icon {
//             width: 1rem;
//             height: 1rem;
//           }
          
//           /* Dashboard Content */
//           .dashboard-content {
//             padding: 1.5rem;
//             flex-grow: 1;
//           }
          
//           .time-display {
//             font-size: 0.875rem;
//             color: ${darkMode ? 'var(--text-dark)' : 'var(--text-light)'};
//             text-align: right;
//             margin: 2rem 0;
//             padding: 0 1.5rem;
//             font-weight: 600;
//           }
          
//           /* Welcome text styling */
//           .welcome-text {
//             font-size: 1.1rem;
//             color: ${darkMode ? 'var(--text-dark)' : 'var(--text-light)'};
//             font-weight: 600;
//             margin-bottom: 2rem;
//             text-align: right;
//             padding: 0 1.5rem;
//           }
          
//           /* Modal Header Styling */
//           .modal-header {
//             padding: 1.5rem;
//             border-bottom: 1px solid ${darkMode ? 'var(--border-dark)' : 'var(--border-light)'};
//             display: flex;
//             justify-content: space-between;
//             align-items: center;
//           }
          
//           .modal-title {
//             font-size: 1.25rem;
//             font-weight: 600;
//             color: ${darkMode ? 'var(--text-dark)' : 'var(--text-light)'};
//             margin: 0;
//           }
          
//           .modal-close {
//             background: none;
//             border: none;
//             color: ${darkMode ? 'var(--text-dark)' : 'var(--text-light)'};
//             font-size: 1.5rem;
//             cursor: pointer;
//             padding: 0.5rem;
//             display: flex;
//             align-items: center;
//             justify-content: center;
//             border-radius: 0.375rem;
//             transition: background-color 0.2s;
//           }
          
//           .modal-close:hover {
//             background-color: ${darkMode ? 'var(--hover-dark)' : 'var(--hover-light)'};
//           }
          
//           .modal-content {
//             padding: 1.5rem;
//             display: flex;
//             gap: 2rem;
//           }
          
//           /* Employee Table Container */
//           .employee-table-wrapper {
//             flex: 1;
//             min-width: 0;
//           }
          
//           /* Lab Image Display */
//           .lab-image-display {
//             width: 300px;
//             flex-shrink: 0;
//             border-radius: 0.5rem;
//             overflow: hidden;
//             box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
//             height: fit-content;
//             position: sticky;
//             top: 1.5rem;
//           }
          
//           .lab-image-display img {
//             width: 100%;
//             height: 200px;
//             object-fit: cover;
//           }
          
//           .lab-image-info {
//             padding: 1rem;
//             background-color: ${darkMode ? 'var(--card-dark)' : 'var(--card-light)'};
//           }
          
//           .lab-image-info h3 {
//             margin: 0 0 0.5rem 0;
//             font-size: 1.1rem;
//             color: ${darkMode ? 'var(--text-dark)' : 'var(--text-light)'};
//           }
          
//           .lab-image-info p {
//             margin: 0;
//             font-size: 0.875rem;
//             color: ${darkMode ? 'var(--text-light)' : 'var(--text-dark)'};
//           }
          
//           /* Lab Cards Grid */
//           .card-grid {
//             display: grid;
//             grid-template-columns: repeat(1, 1fr);
//             gap: 1rem;
//           }
          
//           @media (min-width: 640px) {
//             .card-grid {
//               grid-template-columns: repeat(2, 1fr);
//             }
//           }
          
//           @media (min-width: 768px) {
//             .card-grid {
//               grid-template-columns: repeat(3, 1fr);
//             }
//           }
          
//           @media (min-width: 1024px) {
//             .card-grid {
//               grid-template-columns: repeat(3, 1fr);
//             }
//           }
          
//           @media (min-width: 1280px) {
//             .card-grid {
//               grid-template-columns: repeat(4, 1fr);
//             }
//           }
          
//           /* Card Styling */
//           .card {
//             background-color: ${darkMode ? 'var(--card-dark)' : 'var(--card-light)'};
//             border: none;
//             box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
//             transition: transform 0.2s, box-shadow 0.2s;
//             border-radius: 0.5rem;
//             overflow: hidden;
//             height: 100%;
//             display: flex;
//             flex-direction: column;
//             position: relative;
//           }
          
//           .card:hover {
//             transform: translateY(-4px);
//             box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
//           }
          
//           .card-image-container {
//             height: 160px;
//             overflow: hidden;
//             position: relative;
//           }
          
//           .card-image {
//             width: 100%;
//             height: 100%;
//             object-fit: cover;
//           }
          
//           .card-image-overlay {
//             position: absolute;
//             top: 0;
//             left: 0;
//             right: 0;
//             bottom: 0;
//             background: linear-gradient(to bottom, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.6) 100%);
//           }
          
//           .card-content {
//             padding: 1rem;
//             flex-grow: 1;
//             display: flex;
//             flex-direction: column;
//             position: relative;
//           }
          
//           .card-title {
//             font-size: 1rem;
//             font-weight: 600;
//             color: ${darkMode ? 'var(--text-dark)' : 'var(--text-light)'};
//             margin-bottom: 1rem;
//             text-align: center;
//           }
          
//           .view-button {
//             background-color: var(--primary-light);
//             color: white;
//             font-size: 0.875rem;
//             font-weight: 500;
//             padding: 0.5rem 1rem;
//             border-radius: 0.375rem;
//             width: 100%;
//             transition: background-color 0.2s, transform 0.2s;
//             margin-top: auto;
//             display: flex;
//             justify-content: center;
//             align-items: center;
//             gap: 0.5rem;
//             border: none;
//             cursor: pointer;
//             position: relative;
//             overflow: hidden;
//             z-index: 1;
//           }
          
//           .view-button::before {
//             content: '';
//             position: absolute;
//             top: 0;
//             left: 0;
//             width: 100%;
//             height: 100%;
//             background: linear-gradient(90deg, rgba(14, 165, 233, 1) 0%, rgba(56, 189, 248, 1) 100%);
//             z-index: -1;
//             transition: all 0.3s ease;
//           }
          
//           .view-button:hover::before {
//             opacity: 0.9;
//             transform: scale(1.05);
//           }
          
//           .view-icon {
//             width: 1rem;
//             height: 1rem;
//           }
          
//           /* Modal Styles */
//           .modal-overlay {
//             position: fixed;
//             top: 0;
//             left: 0;
//             right: 0;
//             bottom: 0;
//             background-color: rgba(0, 0, 0, 0.5);
//             z-index: 50;
//             display: ${showEmployeeModal ? 'flex' : 'none'};
//             justify-content: center;
//             align-items: center;
//           }
          
//           .employee-modal {
//             background-color: ${darkMode ? 'var(--card-dark)' : 'var(--card-light)'};
//             border: none;
//             box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
//             border-radius: 0.5rem;
//             width: 95%;
//             max-width: 1400px;
//             height: 90vh;
//             display: flex;
//             flex-direction: column;
//           }
          
//           .employee-header {
//             padding: 1.5rem;
//             border-bottom: 1px solid ${darkMode ? 'var(--border-dark)' : 'var(--border-light)'};
//             display: flex;
//             justify-content: space-between;
//             align-items: center;
//           }
          
//           .employee-content {
//             display: flex;
//             gap: 2rem;
//             padding: 1.5rem;
//             height: calc(90vh - 80px);
//             overflow: hidden;
//           }
          
//           .employee-table-container {
//             flex: 1;
//             overflow: auto;
//             border-radius: 0.5rem;
//             background-color: ${darkMode ? 'var(--card-dark)' : 'var(--card-light)'};
//           }
          
//           .employee-table {
//             width: 100%;
//             border-collapse: separate;
//             border-spacing: 0;
//           }
          
//           .employee-table th {
//             position: sticky;
//             top: 0;
//             background-color: ${darkMode ? 'var(--card-dark)' : 'var(--card-light)'};
//             padding: 1rem;
//             text-align: left;
//             font-weight: 600;
//             color: ${darkMode ? 'var(--text-dark)' : 'var(--text-light)'};
//             border-bottom: 2px solid ${darkMode ? 'var(--border-dark)' : 'var(--border-light)'};
//           }
          
//           .employee-table td {
//             padding: 1rem;
//             border-bottom: 1px solid ${darkMode ? 'var(--border-dark)' : 'var(--border-light)'};
//             color: ${darkMode ? 'var(--text-dark)' : 'var(--text-light)'};
//           }
          
//           .lab-selector {
//             display: flex;
//             gap: 0.5rem;
//             margin-bottom: 1rem;
//             flex-wrap: wrap;
//           }
          
//           .lab-selector-button {
//             padding: 0.5rem 1rem;
//             border: none;
//             border-radius: 0.375rem;
//             background-color: ${darkMode ? 'var(--hover-dark)' : 'var(--hover-light)'};
//             color: ${darkMode ? 'var(--text-dark)' : 'var(--text-light)'};
//             cursor: pointer;
//             transition: all 0.2s;
//             font-size: 0.875rem;
//           }
          
//           .lab-selector-button.active {
//             background: linear-gradient(135deg, var(--primary-light), var(--primary-dark));
//             color: white;
//           }
          
//           .lab-selector-button:hover {
//             background: linear-gradient(135deg, var(--primary-light), var(--primary-dark));
//             color: white;
//           }
          
//           .status-badge {
//             padding: 0.25rem 0.75rem;
//             border-radius: 9999px;
//             font-size: 0.75rem;
//             font-weight: 500;
//             color: white;
//             display: inline-block;
//           }
          
//           .status-active {
//             background: linear-gradient(135deg, #10b981, #059669);
//           }
          
//           .status-inactive {
//             background: linear-gradient(135deg, #ef4444, #dc2626);
//           }
          
//           .status-leave {
//             background: linear-gradient(135deg, #f59e0b, #d97706);
//           }
          
//           .lab-details {
//             width: 300px;
//             flex-shrink: 0;
//             display: flex;
//             flex-direction: column;
//             gap: 1rem;
//           }
          
//           .lab-image-container {
//             border-radius: 0.5rem;
//             overflow: hidden;
//             box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
//             background-color: ${darkMode ? 'var(--card-dark)' : 'var(--card-light)'};
//           }
          
//           .lab-image {
//             width: 100%;
//             height: 200px;
//             object-fit: cover;
//           }
          
//           .lab-info {
//             padding: 1rem;
//             background-color: ${darkMode ? 'var(--card-dark)' : 'var(--card-light)'};
//             border-radius: 0.5rem;
//           }
          
//           .lab-info h3 {
//             margin: 0 0 0.5rem 0;
//             font-size: 1.1rem;
//             color: ${darkMode ? 'var(--text-dark)' : 'var(--text-light)'};
//           }
          
//           .lab-info p {
//             margin: 0;
//             font-size: 0.875rem;
//             color: ${darkMode ? 'var(--text-light)' : 'var(--text-dark)'};
//           }

//           /* Reports Modal Specific Styles */
//           .reports-modal {
//             background-color: ${darkMode ? 'var(--card-dark)' : 'var(--card-light)'};
//             border: none;
//             box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
//             border-radius: 0.5rem;
//             width: 95%;
//             max-width: 1400px;
//             height: 90vh;
//             display: flex;
//             flex-direction: column;
//           }

//           .reports-header {
//             padding: 1.5rem;
//             border-bottom: 1px solid ${darkMode ? 'var(--border-dark)' : 'var(--border-light)'};
//             display: flex;
//             justify-content: space-between;
//             align-items: center;
//           }

//           .reports-content {
//             flex: 1;
//             display: flex;
//             flex-direction: column;
//             overflow: hidden;
//           }

//           .reports-search-container {
//             padding: 1rem 1.5rem;
//             border-bottom: 1px solid ${darkMode ? 'var(--border-dark)' : 'var(--border-light)'};
//             background-color: ${darkMode ? 'var(--card-dark)' : 'var(--card-light)'};
//           }

//           .reports-search-input {
//             width: 100%;
//             padding: 0.75rem 1rem;
//             border: 1px solid ${darkMode ? 'var(--border-dark)' : 'var(--border-light)'};
//             border-radius: 0.5rem;
//             background-color: ${darkMode ? 'var(--hover-dark)' : 'var(--bg-light)'};
//             color: ${darkMode ? 'var(--text-dark)' : 'var(--text-light)'};
//             font-size: 0.875rem;
//             transition: all 0.2s;
//           }

//           .reports-search-input:focus {
//             outline: none;
//             border-color: var(--primary-light);
//             box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.2);
//           }

//           .reports-table-container {
//             flex: 1;
//             overflow-y: auto;
//             padding: 0 1.5rem 1.5rem;
//           }

//           .reports-table {
//             width: 100%;
//             border-collapse: separate;
//             border-spacing: 0;
//           }

//           .reports-table th {
//             position: sticky;
//             top: 0;
//             background-color: ${darkMode ? 'var(--card-dark)' : 'var(--card-light)'};
//             padding: 1rem;
//             text-align: left;
//             font-weight: 600;
//             color: ${darkMode ? 'var(--text-dark)' : 'var(--text-light)'};
//             border-bottom: 2px solid ${darkMode ? 'var(--border-dark)' : 'var(--border-light)'};
//           }

//           .reports-table td {
//             padding: 1rem;
//             border-bottom: 1px solid ${darkMode ? 'var(--border-dark)' : 'var(--border-light)'};
//             color: ${darkMode ? 'var(--text-dark)' : 'var(--text-light)'};
//           }

//           .view-report-button {
//             background: linear-gradient(135deg, var(--primary-light), var(--primary-dark));
//             color: white;
//             padding: 0.5rem 1rem;
//             border-radius: 0.375rem;
//             border: none;
//             cursor: pointer;
//             font-size: 0.875rem;
//             display: flex;
//             align-items: center;
//             gap: 0.5rem;
//             transition: opacity 0.2s;
//           }

//           .view-report-button:hover {
//             opacity: 0.9;
//           }

//           .button-icon {
//             width: 1rem;
//             height: 1rem;
//           }
//         `}
//       </style>
      
//       {/* Sidebar */}
//       <div className="sidebar">
//         <div className="sidebar-header">
//           <div className="logo-container">
//             <img src="/assets/images/cmtis.png" alt="CMTI Logo" className="logo-image" />
//             {!sidebarCollapsed && <span className="logo-text">CMTI Labs</span>}
//           </div>
//         </div>
        
//         <div className="sidebar-menu">
//           {menuItems.map((item, index) => (
//             <div
//               key={index}
//               className={`menu-item ${item.active ? 'active' : ''}`}
//               onClick={() => item.action ? item.action() : navigate(item.path)}
//             >
//               {item.icon}
//               <span className="menu-text">{item.name}</span>
//             </div>
//           ))}
//         </div>
        
//         <div className="sidebar-footer">
//           <button className="sidebar-collapse-btn" onClick={toggleSidebar}>
//             {sidebarCollapsed ? (
//               <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//                 <polyline points="13 17 18 12 13 7"></polyline>
//                 <polyline points="6 17 11 12 6 7"></polyline>
//               </svg>
//             ) : (
//               <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//                 <polyline points="11 17 6 12 11 7"></polyline>
//                 <polyline points="18 17 13 12 18 7"></polyline>
//               </svg>
//             )}
//           </button>
//         </div>
//       </div>
      
//       {/* Main content */}
//       <div className="main-content">
//         <div className="topbar">
//           <h1 className="page-title">Supervisor Dashboard</h1>
          
//           <div className="topbar-controls">
//             <div className="time-display">
//               {currentTime.toLocaleString('en-US', {
//                 weekday: 'short',
//                 day: 'numeric',
//                 month: 'short',
//                 year: 'numeric',
//                 hour: '2-digit',
//                 minute: '2-digit'
//               })}
//             </div>
            
//             <div className="theme-toggle" onClick={toggleDarkMode}>
//               <div className="toggle-thumb"></div>
//             </div>
            
//             <button className="logout-button" onClick={handleLogout}>
//               <svg xmlns="http://www.w3.org/2000/svg" className="logout-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//                 <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
//                 <polyline points="16 17 21 12 16 7"></polyline>
//                 <line x1="21" y1="12" x2="9" y2="12"></line>
//               </svg>
//               <span>Logout</span>
//             </button>
//           </div>
//         </div>
        
//         <div className="dashboard-content">
//           <p className="welcome-text">Welcome back! Here's a list of all labs under your supervision.</p>
          
//           <div className="card-grid">
//             {labData.map((lab) => (
//               <div key={lab.id} className="card">
//                 <div className="card-image-container">
//                   <img src={lab.image} alt={lab.name} className="card-image" />
//                   <div className="card-image-overlay"></div>
//                 </div>
//                 <div className="card-content">
//                   <h3 className="card-title">{lab.name}</h3>
//                   <button className="view-button" onClick={() => handleViewDetails(lab)}>
//                     <svg xmlns="http://www.w3.org/2000/svg" className="view-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//                       <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
//                       <circle cx="12" cy="12" r="3"></circle>
//                     </svg>
//                     <span>View Details</span>
//                   </button>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
      
//       {/* Employee Modal */}
//       <div className="modal-overlay" style={{ display: showEmployeeModal ? 'flex' : 'none' }}>
//         <div className="employee-modal">
//           <div className="employee-header">
//             <h2 className="modal-title">Employee Management</h2>
//             <button className="modal-close" onClick={closeEmployeeModal}>×</button>
//           </div>

//           <div className="employee-content">
//             <div className="employee-table-container">
//               <div className="lab-selector">
//                 <button 
//                   className={`lab-selector-button ${!selectedLab ? 'active' : ''}`}
//                   onClick={() => setSelectedLab(null)}
//                 >
//                   All Labs
//                 </button>
//                 {labData.map((lab) => (
//                   <button
//                     key={lab.id}
//                     className={`lab-selector-button ${selectedLab === lab.id ? 'active' : ''}`}
//                     onClick={() => setSelectedLab(lab.id)}
//                   >
//                     {lab.name}
//                   </button>
//                 ))}
//               </div>

//               <table className="employee-table">
//                 <thead>
//                   <tr>
//                     <th>Name</th>
//                     <th>Position</th>
//                     <th>Email</th>
//                     <th>Status</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {selectedEmployees.map((employee) => (
//                     <tr key={employee.id}>
//                       <td>{employee.name}</td>
//                       <td>{employee.position}</td>
//                       <td>{employee.email}</td>
//                       <td>
//                         <span className={`status-badge ${
//                           employee.status === 'Active' ? 'status-active' : 
//                           employee.status === 'Inactive' ? 'status-inactive' : 'status-leave'
//                         }`}>
//                           {employee.status}
//                         </span>
//                       </td>
//                     </tr>
//                   ))}
//                   {selectedEmployees.length === 0 && (
//                     <tr>
//                       <td colSpan="4" className="text-center py-4">
//                         No employees found for this lab
//                       </td>
//                     </tr>
//                   )}
//                 </tbody>
//               </table>
//             </div>

//             {selectedLab && (
//               <div className="lab-details">
//                 <div className="lab-image-container">
//                   <img
//                     src={labData.find(lab => lab.id === selectedLab)?.image || '/assets/images/default-lab.jpg'}
//                     alt="Lab"
//                     className="lab-image"
//                   />
//                 </div>
//                 <div className="lab-info">
//                   <h3>{labData.find(lab => lab.id === selectedLab)?.name}</h3>
//                   <p>Lab ID: {selectedLab}</p>
//                 </div>
//               </div>
//             )}
//           </div>
//         </div>
//       </div>

//       {/* Reports Modal */}
//       <div className="modal-overlay" style={{ display: showReportsModal ? 'flex' : 'none' }}>
//         <div className="reports-modal">
//           <div className="reports-header">
//             <h2 className="modal-title">All Lab Reports</h2>
//             <button className="modal-close" onClick={closeReportsModal}>×</button>
//           </div>

//           <div className="reports-content">
//             <div className="reports-search-container">
//               <input
//                 type="text"
//                 placeholder="Search reports..."
//                 value={reportsSearchTerm}
//                 onChange={(e) => setReportsSearchTerm(e.target.value)}
//                 className="reports-search-input"
//               />
//             </div>

//             <div className="reports-table-container">
//               <table className="reports-table">
//                 <thead>
//                   <tr>
//                     <th>Lab Name</th>
//                     <th>Report Name</th>
//                     <th>Upload Date</th>
//                     <th>Upload Time</th>
//                     <th>Actions</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {getFilteredReports().map((report, index) => (
//                     <tr key={report.id || index}>
//                       <td>{report.labName}</td>
//                       <td>{report.fileName}</td>
//                       <td>
//                         {new Date(
//                           report.exactUploadTime?.timestamp || 
//                           report.uploadDate || 
//                           report.updateDate || 
//                           new Date()
//                         ).toLocaleDateString()}
//                       </td>
//                       <td>
//                         {new Date(
//                           report.exactUploadTime?.timestamp || 
//                           report.uploadDate || 
//                           report.updateDate || 
//                           new Date()
//                         ).toLocaleTimeString()}
//                       </td>
//                       <td>
//                         <button 
//                           className="view-report-button"
//                           onClick={() => handleViewReport(report, report.labType)}
//                         >
//                           <svg xmlns="http://www.w3.org/2000/svg" className="button-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//                             <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
//                             <circle cx="12" cy="12" r="3"></circle>
//                           </svg>
//                           View
//                         </button>
//                       </td>
//                     </tr>
//                   ))}
//                   {getFilteredReports().length === 0 && (
//                     <tr>
//                       <td colSpan="5" className="text-center py-4">
//                         No reports found
//                       </td>
//                     </tr>
//                   )}
//                 </tbody>
//               </table>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default SupervisorDashboard;          
          
          
                   


































// import React, { useEffect, useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import axios from 'axios';

// const SupervisorDashboard = () => {
//   // Add navigation hook
//   const navigate = useNavigate();
  
//   // State for theme toggle
//   const [darkMode, setDarkMode] = useState(false);
  
//   // State for current time
//   const [currentTime, setCurrentTime] = useState(new Date());
  
//   // State for sidebar collapse
//   const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  
//   // State for employee modal
//   const [showEmployeeModal, setShowEmployeeModal] = useState(false);
  
//   // State for selected lab (for modal)
//   const [selectedLab, setSelectedLab] = useState(null);
  
//   // Add new state for reports modal
//   const [showReportsModal, setShowReportsModal] = useState(false);
  
//   // Add new state for employee data
//   const [employees, setEmployees] = useState({});
//   const [employeeLoading, setEmployeeLoading] = useState(false);
//   const [employeeError, setEmployeeError] = useState(null);
//   const API_BASE_URL = 'http://172.18.100.175:16000';
  
//   // Authentication check
//   useEffect(() => {
//     // Check if user is logged in
//     const user = localStorage.getItem('user');
//     if (!user) {
//       navigate('/login');
//     } else {
//       const userData = JSON.parse(user);
//       if (userData.employee_status !== 'supervisor') {
//         navigate('/operator-dashboard');
//       }
//     }
    
//     // Check for saved theme preference
//     const savedTheme = localStorage.getItem('theme');
//     if (savedTheme === 'dark') {
//       setDarkMode(true);
//       document.body.classList.add('dark-theme');
//     }
    
//     // Check for saved sidebar preference
//     const savedSidebarState = localStorage.getItem('sidebar');
//     if (savedSidebarState === 'collapsed') {
//       setSidebarCollapsed(true);
//     }
    
//     // Update time every minute
//     const timeInterval = setInterval(() => {
//       setCurrentTime(new Date());
//     }, 60000);
    
//     // Add employee data fetch
//     fetchEmployees();
//     const employeeInterval = setInterval(fetchEmployees, 60000);
    
//     return () => {
//       clearInterval(timeInterval);
//       clearInterval(employeeInterval);
//     };
//   }, [navigate]);
  
//   // Toggle dark mode
//   const toggleDarkMode = () => {
//     setDarkMode(prev => {
//       const newMode = !prev;
//       if (newMode) {
//         document.body.classList.add('dark-theme');
//         localStorage.setItem('theme', 'dark');
//       } else {
//         document.body.classList.remove('dark-theme');
//         localStorage.setItem('theme', 'light');
//       }
//       return newMode;
//     });
//   };
  
//   // Toggle sidebar
//   const toggleSidebar = () => {
//     setSidebarCollapsed(prev => {
//       const newState = !prev;
//       localStorage.setItem('sidebar', newState ? 'collapsed' : 'expanded');
//       return newState;
//     });
//   };
  
//   // Handle logout
//   const handleLogout = () => {
//     localStorage.removeItem('user');
//     navigate('/login');
//   };
  
//   // Handle View Details button click
//   const handleViewDetails = (lab) => {
//     navigate(`/lab/${lab.id}/${encodeURIComponent(lab.name)}`);
//   };

//   // Handle viewing reports for different labs
//   const handleViewReport = (report, labType) => {
//     localStorage.setItem('fromSupervisorDashboard', 'true'); // Set the flag
//     localStorage.setItem('currentReport', JSON.stringify(report)); // Store report data
    
//     // Navigate based on lab type
//     switch (labType) {
//       case 'metallurgical':
//         navigate(`/metallurgical-report/${report.id}`);
//         break;
//       case 'chemical_foundry':
//       case 'chemical-foundry':
//         navigate(`/chemical-foundry-report/${report.id}`);
//         break;
//       case 'rubber':
//         navigate(`/rubber-report/${report.id}`);
//         break;
//       case 'mechanical':
//         navigate(`/mechanical-report/${report.id}`);
//         break;
//       case 'radiology':
//         navigate(`/radiology-report/${report.id}`);
//         break;
//       case 'chemical_aluminium':
//       case 'chemical-aluminium':
//         navigate(`/chemical-aluminium-report/${report.id}`);
//         break;
//       case 'chemical_steel':
//       case 'chemical-steel':
//         navigate(`/chemical-steel-report/${report.id}`);
//         break;
//       default:
//         console.error('Unknown lab type:', labType);
//     }
//   };

//   // Handle Reports button click
//   // eslint-disable-next-line
 
// // eslint-disable-next-line
// const navigateToReport = (reportId) => {
//   localStorage.setItem('fromSupervisorDashboard', 'true'); // Set the flag
//   navigate(`/mechanical-report/${reportId}`); // Navigate to the report
// };

//   // Handle employee menu item click
//   const handleEmployeeClick = () => {
//     setShowEmployeeModal(true);
//   };
  
//   // Close employee modal
//   const closeEmployeeModal = () => {
//     setShowEmployeeModal(false);
//     setSelectedLab(null);
//   };
  
//   // Show employees for specific lab
//   // eslint-disable-next-line
//   const showLabEmployees = (lab) => {
//     setSelectedLab(lab);
//   };
  
//   // Handle reports menu item click
//   const handleReportsClick = () => {
//     setShowReportsModal(true);
//   };
  
//   // Close reports modal
//   const closeReportsModal = () => {
//     setShowReportsModal(false);
//   };

//   // Lab data with more professional color scheme
//   const labData = [
//     {
//       id: 1,
//       name: "Metallurgical Lab",
//       image: "/assets/images/metallurgical.jpg",
//     },
//     {
//       id: 2,
//       name: "Chemical Foundry",
//       image: "/assets/images/chemicalfoundry.jpg",
//     },
//     {
//       id: 3,
//       name: "Rubber Testing Lab",
//       image: "/assets/images/rubbertesting.webp",
//     },
//     {
//       id: 4,
//       name: "Mechanical Lab",
//       image: "/assets/images/mechanical.jpg",
//     },
//     {
//       id: 5,
//       name: "Radiology Lab",
//       image: "/assets/images/radiology.jpeg",
//     },
//     {
//       id: 6,
//       name: "Chemical Aluminium Lab",
//       image: "/assets/images/chemicalalluminium.jpg",
//     },
//     {
//       id: 7,
//       name: "Chemical Steel Lab",
//       image: "/assets/images/chemicalsteel.jpg",
//     }
//   ];
  
//   // Function to fetch employees data
//   // ... existing code ...
// const fetchEmployees = async () => {
//   try {
//     setEmployeeLoading(true);
//     const response = await axios.get(`${API_BASE_URL}/employees`);
    
//     // Transform the data based on employee_status
//     const transformedData = {};
//     response.data.forEach(employee => {
//       let labNumber;
//       switch (employee.employee_status.toLowerCase()) {  // Convert to lowercase for case-insensitive comparison
//         case 'operator_metallurgical':
//           labNumber = 1;
//           break;
//         case 'operator_chemical_foundry':
//         case 'operator_chemicalfoundry':
//         case 'operator-chemical-foundry':
//           labNumber = 2;
//           break;
//         case 'operator_rubber':
//         case 'operator-rubber':
//         case 'rubber_operator':
//         case 'rubber-operator':
//           labNumber = 3;
//           break;
//         case 'operator_mechanical':
//         case 'operator-mechanical':
//           labNumber = 4;
//           break;
//         case 'operator_radiology':
//         case 'operator-radiology':
//           labNumber = 5;
//           break;
//         case 'operator_chemical_aluminium':
//         case 'operator_chemicalaluminium':
//         case 'operator-chemical-aluminium':
//           labNumber = 6;
//           break;
//         case 'operator_chemical_steel':
//         case 'operator_chemicalsteel':
//         case 'operator-chemical-steel':
//           labNumber = 7;
//           break;
//         default:
//           return; // Skip if not an operator
//       }

//       if (!transformedData[labNumber]) {
//         transformedData[labNumber] = [];
//       }

//       // Format the position title
//       const position = employee.employee_status
//         .split(/[_-]/)  // Split by either underscore or hyphen
//         .map(word => word.charAt(0).toUpperCase() + word.slice(1))
//         .join(' ');

//       transformedData[labNumber].push({
//         id: employee.id,
//         name: employee.name,
//         position: position,
//         email: employee.emailid,
//         status: employee.status || 'Inactive' // Default to 'Inactive' if status not set
//       });
//     });

//     setEmployees(transformedData);
//     setEmployeeError(null);
//   } catch (err) {
//     console.error('Error fetching employees:', err);
//     setEmployeeError('Failed to fetch employee data');
//   } finally {
//     setEmployeeLoading(false);
//   }
// };
// // ... existing code ...

//   // Get filtered employees based on selected lab
//   const getSelectedEmployees = () => {
//     if (!selectedLab) {
//       return Object.values(employees).flat();
//     }
//     return employees[selectedLab] || [];
//   };

//   // Get the selected employees
//   const selectedEmployees = getSelectedEmployees();

//   // Sidebar menu items
//   const menuItems = [
//     {
//       name: "Dashboard",
//       icon: (
//         <svg xmlns="http://www.w3.org/2000/svg" className="menu-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//           <rect x="3" y="3" width="7" height="7"></rect>
//           <rect x="14" y="3" width="7" height="7"></rect>
//           <rect x="14" y="14" width="7" height="7"></rect>
//           <rect x="3" y="14" width="7" height="7"></rect>
//         </svg>
//       ),
//       active: true,
//       path: '/supervisor-dashboard'
//     },
//     {
//       name: "Reports",
//       icon: (
//         <svg xmlns="http://www.w3.org/2000/svg" className="menu-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//           <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
//           <polyline points="14 2 14 8 20 8"></polyline>
//           <line x1="16" y1="13" x2="8" y2="13"></line>
//           <line x1="16" y1="17" x2="8" y2="17"></line>
//           <polyline points="10 9 9 9 8 9"></polyline>
//         </svg>
//       ),
//       active: false,
//       action: handleReportsClick // Change this from path to action
//     },
//     {
//       name: "Employees",
//       icon: (
//         <svg xmlns="http://www.w3.org/2000/svg" className="menu-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//           <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
//           <circle cx="9" cy="7" r="4"></circle>
//           <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
//           <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
//         </svg>
//       ),
//       active: false,
//       action: handleEmployeeClick
//     },
//   ];

//   // Function to load all reports from localStorage
//   const getAllReports = () => {
//     const allReports = [];
    
//     // Get Metallurgical Reports (Lab ID: 1)
//     const metallurgicalReports = JSON.parse(localStorage.getItem('metallurgicalReports') || '[]');
//     metallurgicalReports.forEach((report, index) => {
//       allReports.push({
//         ...report,
//         labName: 'Metallurgical Lab',
//         labId: 1,
//         id: report.id || `metal-${index}`,
//         fileName: report.title || `Metallurgical_Report_${index + 1}.pdf`,
//         labType: 'metallurgical',
//         operatorName: report.operatorName || 'Unknown' // Add operator name
//       });
//     });

//     // Get Chemical Foundry Reports (Lab ID: 2)
//     const chemicalReports = JSON.parse(localStorage.getItem('chemicalReports') || '[]');
//     chemicalReports.forEach((report, index) => {
//       allReports.push({
//         ...report,
//         labName: 'Chemical Foundry Lab',
//         labId: 2,
//         id: report.id || `foundry-${index}`,
//         fileName: report.title || `Chemical_Foundry_Report_${index + 1}.pdf`,
//         labType: 'chemical-foundry',
//         operatorName: report.operatorName || 'Unknown' // Add operator name
//       });
//     });

//     // Get Rubber Reports (Lab ID: 3)
//     const rubberReports = JSON.parse(localStorage.getItem('rubberReports') || '[]');
//     rubberReports.forEach((report, index) => {
//       allReports.push({
//         ...report,
//         labName: 'Rubber Lab',
//         labId: 3,
//         id: report.id || `rubber-${index}`,
//         fileName: report.fileName || report.title || `Rubber_Report_${index + 1}.pdf`, // Use fileName first
//         labType: 'rubber',
//         operatorName: report.operatorName || 'Unknown' // Add operator name
//       });
//     });

//     // Get Mechanical Reports (Lab ID: 4)
//     const mechanicalReports = JSON.parse(localStorage.getItem('mechanicalReports') || '[]');
//     mechanicalReports.forEach((report, index) => {
//       allReports.push({
//         ...report,
//         labName: 'Mechanical Lab',
//         labId: 4,
//         id: report.id || `mech-${index}`,
//         fileName: report.title || `Mechanical_Report_${index + 1}.pdf`,
//         labType: 'mechanical',
//         operatorName: report.operatorName || 'Unknown' // Add operator name
//       });
//     });

//     // Get Radiology Reports (Lab ID: 5)
//     const radiologyReports = JSON.parse(localStorage.getItem('radiologyReports') || '[]');
//     radiologyReports.forEach((report, index) => {
//       allReports.push({
//         ...report,
//         labName: 'Radiology Lab',
//         labId: 5,
//         id: report.id || `rad-${index}`,
//         fileName: report.title || `Radiology_Report_${index + 1}.pdf`,
//         labType: 'radiology',
//         operatorName: report.operatorName || 'Unknown' // Add operator name
//       });
//     });

//     // Get Chemical Aluminium Reports (Lab ID: 6)
//     const chemicalAluminiumReports = JSON.parse(localStorage.getItem('chemicalAluminiumReports') || '[]');
//     chemicalAluminiumReports.forEach((report, index) => {
//       allReports.push({
//         ...report,
//         labName: 'Chemical Aluminium Lab',
//         labId: 6,
//         id: report.id || `chem-${index}`,
//         fileName: report.title || `Chemical_Aluminium_Report_${index + 1}.pdf`,
//         labType: 'chemical-aluminium',
//         operatorName: report.operatorName || 'Unknown' // Add operator name
//       });
//     });

//     // Get Chemical Steel Reports (Lab ID: 7)
//     const chemicalSteelReports = JSON.parse(localStorage.getItem('chemicalSteelReports') || '[]');
//     chemicalSteelReports.forEach((report, index) => {
//       allReports.push({
//         ...report,
//         labName: 'Chemical Steel Lab',
//         labId: 7,
//         id: report.id || `steel-${index}`,
//         fileName: report.title || `Chemical_Steel_Report_${index + 1}.pdf`,
//         labType: 'chemical-steel',
//         operatorName: report.operatorName || 'Unknown' // Add operator name
//       });
//     });

//     // Sort reports by date (newest first)
//     return allReports.sort((a, b) => {
//       const dateA = new Date(a.exactUploadTime?.timestamp || a.uploadDate || a.updateDate || 0);
//       const dateB = new Date(b.exactUploadTime?.timestamp || b.uploadDate || b.updateDate || 0);
//       return dateB - dateA;
//     });
//   };

//   // Add search state for reports modal
//   const [reportsSearchTerm, setReportsSearchTerm] = useState('');

//   // Filter reports based on search term
//   const getFilteredReports = () => {
//     const allReports = getAllReports();
//     if (!reportsSearchTerm) return allReports;
    
//     return allReports.filter(report => 
//       report.fileName.toLowerCase().includes(reportsSearchTerm.toLowerCase()) ||
//       report.labName.toLowerCase().includes(reportsSearchTerm.toLowerCase())
//     );
//   };

//   // Update the employee modal content
//   // eslint-disable-next-line
//   const renderEmployeeTable = () => {
//     if (employeeLoading) {
//       return (
//         <div className="text-center py-4">
//           <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900 mx-auto"></div>
//           <p className="mt-2">Loading employees...</p>
//         </div>
//       );
//     }

//     if (employeeError) {
//       return (
//         <div className="text-center text-red-500 py-4">{employeeError}</div>
//       );
//     }

//     return (
//       <div className="employee-table-container">
//         <table className="employee-table">
//           <thead>
//             <tr>
//               <th>Name</th>
//               <th>Position</th>
//               <th>Email</th>
//               <th>Status</th>
//             </tr>
//           </thead>
//           <tbody>
//             {selectedEmployees.map((employee) => (
//               <tr key={employee.id}>
//                 <td>{employee.name}</td>
//                 <td>{employee.position}</td>
//                 <td>{employee.email}</td>
//                 <td>
//                   <span className={`status-badge ${
//                     employee.status === 'Active' ? 'status-active' : 
//                     employee.status === 'Inactive' ? 'status-inactive' : 'status-leave'
//                   }`}>
//                     {employee.status}
//                   </span>
//                 </td>
//               </tr>
//             ))}
//             {selectedEmployees.length === 0 && (
//               <tr>
//                 <td colSpan="4" className="text-center py-4">
//                   No employees found for this lab
//                 </td>
//               </tr>
//             )}
//           </tbody>
//         </table>
//       </div>
//     );
//   };

//   return (
//     <div className={`app-container ${darkMode ? 'dark-mode' : ''}`}>
//       {/* Custom CSS for styling */}
//       <style>
//         {`
//           /* Modern UI Color Scheme */
//           :root {
//             --primary-light: #6366f1;
//             --primary-dark: #4f46e5;
//             --bg-light: #f8fafc;
//             --bg-dark: #0f172a;
//             --card-light: #ffffff;
//             --card-dark: #1e293b;
//             --text-light: #334155;
//             --text-dark: #e2e8f0;
//             --border-light: #e2e8f0;
//             --border-dark: #334155;
//             --hover-light: #f1f5f9;
//             --hover-dark: #2d3748;
//           }

//           /* Base Styles */
//           body {
//             margin: 0;
//             padding: 0;
//             font-family: 'Inter', sans-serif;
//             background-color: ${darkMode ? 'var(--bg-dark)' : 'var(--bg-light)'};
//             color: ${darkMode ? 'var(--text-dark)' : 'var(--text-light)'};
//             transition: background-color 0.3s, color 0.3s;
//           }
          
//           .app-container {
//             display: flex;
//             min-height: 100vh;
//           }
          
//           /* Sidebar Styling */
//           .sidebar {
//             background-color: ${darkMode ? 'var(--card-dark)' : 'var(--card-light)'};
//             border-right: 1px solid ${darkMode ? 'var(--border-dark)' : 'var(--border-light)'};
//             height: 100vh;
//             position: fixed;
//             left: 0;
//             top: 0;
//             width: ${sidebarCollapsed ? '72px' : '240px'};
//             overflow-y: auto;
//             transition: width 0.3s ease;
//             z-index: 40;
//             display: flex;
//             flex-direction: column;
//             box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
//           }
          
//           .sidebar-header {
//             display: flex;
//             align-items: center;
//             padding: 1rem;
//             border-bottom: 1px solid ${darkMode ? 'var(--border-dark)' : 'var(--border-light)'};
//             height: 64px;
//           }
          
//           .logo-container {
//             display: flex;
//             align-items: center;
//             justify-content: ${sidebarCollapsed ? 'center' : 'flex-start'};
//             width: 100%;
//           }
          
//           .logo-image {
//             height: 32px;
//             width: auto;
//           }
          
//           .logo-text {
//             margin-left: 0.75rem;
//             font-weight: 600;
//             font-size: 1.125rem;
//             color: ${darkMode ? 'var(--text-dark)' : 'var(--text-light)'};
//             display: ${sidebarCollapsed ? 'none' : 'block'};
//             white-space: nowrap;
//           }
          
//           /* Sidebar Menu */
//           .sidebar-menu {
//             display: flex;
//             flex-direction: column;
//             padding: 1rem 0;
//             flex-grow: 1;
//           }
          
//           .menu-item {
//             display: flex;
//             align-items: center;
//             padding: ${sidebarCollapsed ? '0.75rem 0' : '0.75rem 1rem'};
//             justify-content: ${sidebarCollapsed ? 'center' : 'flex-start'};
//             color: ${darkMode ? 'var(--text-light)' : 'var(--text-dark)'};
//             transition: background-color 0.2s, color 0.2s;
//             text-decoration: none;
//             position: relative;
//             margin: 0.25rem 0.5rem;
//             border-radius: 0.375rem;
//             cursor: pointer;
//             overflow: hidden;
//           }
          
//           .menu-item::before {
//             content: '';
//             position: absolute;
//             top: 0;
//             left: 0;
//             right: 0;
//             bottom: 0;
//             background: linear-gradient(135deg, var(--primary-light), var(--primary-dark));
//             opacity: 0;
//             transition: opacity 0.2s;
//             z-index: 0;
//           }
          
//           .menu-item:hover::before,
//           .menu-item.active::before {
//             opacity: 1;
//           }
          
//           .menu-item.active {
//             color: white;
//             font-weight: 500;
//           }
          
//           .menu-item:hover {
//             color: white;
//           }
          
//           .menu-icon {
//             width: 1.25rem;
//             height: 1.25rem;
//             flex-shrink: 0;
//             position: relative;
//             z-index: 1;
//           }
          
//           .menu-text {
//             margin-left: 0.75rem;
//             white-space: nowrap;
//             display: ${sidebarCollapsed ? 'none' : 'block'};
//             position: relative;
//             z-index: 1;
//           }
          
//           /* Sidebar Footer */
//           .sidebar-footer {
//             padding: 1rem;
//             border-top: 1px solid ${darkMode ? 'var(--border-dark)' : 'var(--border-light)'};
//             display: flex;
//             align-items: center;
//             justify-content: center;
//           }
          
//           .sidebar-collapse-btn {
//             background: none;
//             border: none;
//             cursor: pointer;
//             display: flex;
//             align-items: center;
//             justify-content: center;
//             color: ${darkMode ? 'var(--text-light)' : 'var(--text-dark)'};
//             padding: 0.5rem;
//             border-radius: 0.375rem;
//             transition: background-color 0.2s;
//           }
          
//           .sidebar-collapse-btn:hover {
//             background-color: ${darkMode ? 'var(--hover-dark)' : 'var(--hover-light)'};
//             color: white;
//           }
          
//           /* Main Content Area */
//           .main-content {
//             flex: 1;
//             margin-left: ${sidebarCollapsed ? '72px' : '240px'};
//             transition: margin-left 0.3s ease;
//             min-height: 100vh;
//             display: flex;
//             flex-direction: column;
//             overflow-x: hidden;
//           }
          
//           /* Topbar */
//           .topbar {
//             background-color: ${darkMode ? 'var(--card-dark)' : 'var(--card-light)'};
//             border-bottom: 1px solid ${darkMode ? 'var(--border-dark)' : 'var(--border-light)'};
//             height: 64px;
//             display: flex;
//             align-items: center;
//             justify-content: space-between;
//             padding: 0 1.5rem;
//             position: sticky;
//             top: 0;
//             z-index: 30;
//           }
          
//           .page-title {
//             font-size: 1.125rem;
//             font-weight: 600;
//             color: ${darkMode ? 'var(--text-dark)' : 'var(--text-light)'};
//           }
          
//           .topbar-controls {
//             display: flex;
//             align-items: center;
//             gap: 1rem;
//           }
          
//           /* Theme Toggle */
//           .theme-toggle {
//             background: ${darkMode ? 
//               'linear-gradient(135deg, #4f46e5, #6366f1)' : 
//               'linear-gradient(135deg, #e2e8f0, #cbd5e1)'};
//             border-radius: 20px;
//             padding: 2px;
//             width: 40px;
//             height: 20px;
//             position: relative;
//             cursor: pointer;
//             transition: background-color 0.3s;
//           }
          
//           .toggle-thumb {
//             background-color: white;
//             box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
//             border-radius: 50%;
//             width: 16px;
//             height: 16px;
//             position: absolute;
//             top: 2px;
//             left: ${darkMode ? '22px' : '2px'};
//             transition: left 0.3s;
//           }
          
//           /* Logout Button */
//           .logout-button {
//             background: linear-gradient(135deg, #ef4444, #dc2626);
//             color: white;
//             font-size: 0.875rem;
//             font-weight: 500;
//             padding: 0.5rem 0.75rem;
//             border-radius: 0.375rem;
//             display: flex;
//             align-items: center;
//             gap: 0.5rem;
//             border: none;
//             cursor: pointer;
//             transition: transform 0.2s;
//           }
          
//           .logout-button:hover {
//             transform: translateY(-1px);
//             background: linear-gradient(135deg, #dc2626, #b91c1c);
//           }
          
//           .logout-icon {
//             width: 1rem;
//             height: 1rem;
//           }
          
//           /* Dashboard Content */
//           .dashboard-content {
//             padding: 1.5rem;
//             flex-grow: 1;
//           }
          
//           .time-display {
//             font-size: 0.875rem;
//             color: ${darkMode ? 'var(--text-dark)' : 'var(--text-light)'};
//             text-align: right;
//             margin: 2rem 0;
//             padding: 0 1.5rem;
//             font-weight: 600;
//           }
          
//           /* Welcome text styling */
//           .welcome-text {
//             font-size: 1.1rem;
//             color: ${darkMode ? 'var(--text-dark)' : 'var(--text-light)'};
//             font-weight: 600;
//             margin-bottom: 2rem;
//             text-align: right;
//             padding: 0 1.5rem;
//           }
          
//           /* Modal Header Styling */
//           .modal-header {
//             padding: 1.5rem;
//             border-bottom: 1px solid ${darkMode ? 'var(--border-dark)' : 'var(--border-light)'};
//             display: flex;
//             justify-content: space-between;
//             align-items: center;
//           }
          
//           .modal-title {
//             font-size: 1.25rem;
//             font-weight: 600;
//             color: ${darkMode ? 'var(--text-dark)' : 'var(--text-light)'};
//             margin: 0;
//           }
          
//           .modal-close {
//             background: none;
//             border: none;
//             color: ${darkMode ? 'var(--text-dark)' : 'var(--text-light)'};
//             font-size: 1.5rem;
//             cursor: pointer;
//             padding: 0.5rem;
//             display: flex;
//             align-items: center;
//             justify-content: center;
//             border-radius: 0.375rem;
//             transition: background-color 0.2s;
//           }
          
//           .modal-close:hover {
//             background-color: ${darkMode ? 'var(--hover-dark)' : 'var(--hover-light)'};
//           }
          
//           .modal-content {
//             padding: 1.5rem;
//             display: flex;
//             gap: 2rem;
//           }
          
//           /* Employee Table Container */
//           .employee-table-wrapper {
//             flex: 1;
//             min-width: 0;
//           }
          
//           /* Lab Image Display */
//           .lab-image-display {
//             width: 300px;
//             flex-shrink: 0;
//             border-radius: 0.5rem;
//             overflow: hidden;
//             box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
//             height: fit-content;
//             position: sticky;
//             top: 1.5rem;
//           }
          
//           .lab-image-display img {
//             width: 100%;
//             height: 200px;
//             object-fit: cover;
//           }
          
//           .lab-image-info {
//             padding: 1rem;
//             background-color: ${darkMode ? 'var(--card-dark)' : 'var(--card-light)'};
//           }
          
//           .lab-image-info h3 {
//             margin: 0 0 0.5rem 0;
//             font-size: 1.1rem;
//             color: ${darkMode ? 'var(--text-dark)' : 'var(--text-light)'};
//           }
          
//           .lab-image-info p {
//             margin: 0;
//             font-size: 0.875rem;
//             color: ${darkMode ? 'var(--text-light)' : 'var(--text-dark)'};
//           }
          
//           /* Lab Cards Grid */
//           .card-grid {
//             display: grid;
//             grid-template-columns: repeat(1, 1fr);
//             gap: 1rem;
//           }
          
//           @media (min-width: 640px) {
//             .card-grid {
//               grid-template-columns: repeat(2, 1fr);
//             }
//           }
          
//           @media (min-width: 768px) {
//             .card-grid {
//               grid-template-columns: repeat(3, 1fr);
//             }
//           }
          
//           @media (min-width: 1024px) {
//             .card-grid {
//               grid-template-columns: repeat(3, 1fr);
//             }
//           }
          
//           @media (min-width: 1280px) {
//             .card-grid {
//               grid-template-columns: repeat(4, 1fr);
//             }
//           }
          
//           /* Card Styling */
//           .card {
//             background-color: ${darkMode ? 'var(--card-dark)' : 'var(--card-light)'};
//             border: none;
//             box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
//             transition: transform 0.2s, box-shadow 0.2s;
//             border-radius: 0.5rem;
//             overflow: hidden;
//             height: 100%;
//             display: flex;
//             flex-direction: column;
//             position: relative;
//           }
          
//           .card:hover {
//             transform: translateY(-4px);
//             box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
//           }
          
//           .card-image-container {
//             height: 160px;
//             overflow: hidden;
//             position: relative;
//           }
          
//           .card-image {
//             width: 100%;
//             height: 100%;
//             object-fit: cover;
//           }
          
//           .card-image-overlay {
//             position: absolute;
//             top: 0;
//             left: 0;
//             right: 0;
//             bottom: 0;
//             background: linear-gradient(to bottom, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.6) 100%);
//           }
          
//           .card-content {
//             padding: 1rem;
//             flex-grow: 1;
//             display: flex;
//             flex-direction: column;
//             position: relative;
//           }
          
//           .card-title {
//             font-size: 1rem;
//             font-weight: 600;
//             color: ${darkMode ? 'var(--text-dark)' : 'var(--text-light)'};
//             margin-bottom: 1rem;
//             text-align: center;
//           }
          
//           .view-button {
//             background-color: var(--primary-light);
//             color: white;
//             font-size: 0.875rem;
//             font-weight: 500;
//             padding: 0.5rem 1rem;
//             border-radius: 0.375rem;
//             width: 100%;
//             transition: background-color 0.2s, transform 0.2s;
//             margin-top: auto;
//             display: flex;
//             justify-content: center;
//             align-items: center;
//             gap: 0.5rem;
//             border: none;
//             cursor: pointer;
//             position: relative;
//             overflow: hidden;
//             z-index: 1;
//           }
          
//           .view-button::before {
//             content: '';
//             position: absolute;
//             top: 0;
//             left: 0;
//             width: 100%;
//             height: 100%;
//             background: linear-gradient(90deg, rgba(14, 165, 233, 1) 0%, rgba(56, 189, 248, 1) 100%);
//             z-index: -1;
//             transition: all 0.3s ease;
//           }
          
//           .view-button:hover::before {
//             opacity: 0.9;
//             transform: scale(1.05);
//           }
          
//           .view-icon {
//             width: 1rem;
//             height: 1rem;
//           }
          
//           /* Modal Styles */
//           .modal-overlay {
//             position: fixed;
//             top: 0;
//             left: 0;
//             right: 0;
//             bottom: 0;
//             background-color: rgba(0, 0, 0, 0.5);
//             z-index: 50;
//             display: ${showEmployeeModal ? 'flex' : 'none'};
//             justify-content: center;
//             align-items: center;
//           }
          
//           .employee-modal {
//             background-color: ${darkMode ? 'var(--card-dark)' : 'var(--card-light)'};
//             border: none;
//             box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
//             border-radius: 0.5rem;
//             width: 95%;
//             max-width: 1400px;
//             height: 90vh;
//             display: flex;
//             flex-direction: column;
//           }
          
//           .employee-header {
//             padding: 1.5rem;
//             border-bottom: 1px solid ${darkMode ? 'var(--border-dark)' : 'var(--border-light)'};
//             display: flex;
//             justify-content: space-between;
//             align-items: center;
//           }
          
//           .employee-content {
//             display: flex;
//             gap: 2rem;
//             padding: 1.5rem;
//             height: calc(90vh - 80px);
//             overflow: hidden;
//           }
          
//           .employee-table-container {
//             flex: 1;
//             overflow: auto;
//             border-radius: 0.5rem;
//             background-color: ${darkMode ? 'var(--card-dark)' : 'var(--card-light)'};
//           }
          
//           .employee-table {
//             width: 100%;
//             border-collapse: separate;
//             border-spacing: 0;
//           }
          
//           .employee-table th {
//             position: sticky;
//             top: 0;
//             background-color: ${darkMode ? 'var(--card-dark)' : 'var(--card-light)'};
//             padding: 1rem;
//             text-align: left;
//             font-weight: 600;
//             color: ${darkMode ? 'var(--text-dark)' : 'var(--text-light)'};
//             border-bottom: 2px solid ${darkMode ? 'var(--border-dark)' : 'var(--border-light)'};
//           }
          
//           .employee-table td {
//             padding: 1rem;
//             border-bottom: 1px solid ${darkMode ? 'var(--border-dark)' : 'var(--border-light)'};
//             color: ${darkMode ? 'var(--text-dark)' : 'var(--text-light)'};
//           }
          
//           .lab-selector {
//             display: flex;
//             gap: 0.5rem;
//             margin-bottom: 1rem;
//             flex-wrap: wrap;
//           }
          
//           .lab-selector-button {
//             padding: 0.5rem 1rem;
//             border: none;
//             border-radius: 0.375rem;
//             background-color: ${darkMode ? 'var(--hover-dark)' : 'var(--hover-light)'};
//             color: ${darkMode ? 'var(--text-dark)' : 'var(--text-light)'};
//             cursor: pointer;
//             transition: all 0.2s;
//             font-size: 0.875rem;
//           }
          
//           .lab-selector-button.active {
//             background: linear-gradient(135deg, var(--primary-light), var(--primary-dark));
//             color: white;
//           }
          
//           .lab-selector-button:hover {
//             background: linear-gradient(135deg, var(--primary-light), var(--primary-dark));
//             color: white;
//           }
          
//           .status-badge {
//             padding: 0.25rem 0.75rem;
//             border-radius: 9999px;
//             font-size: 0.75rem;
//             font-weight: 500;
//             color: white;
//             display: inline-block;
//           }
          
//           .status-active {
//             background: linear-gradient(135deg, #10b981, #059669);
//           }
          
//           .status-inactive {
//             background: linear-gradient(135deg, #ef4444, #dc2626);
//           }
          
//           .status-leave {
//             background: linear-gradient(135deg, #f59e0b, #d97706);
//           }
          
//           .lab-details {
//             width: 300px;
//             flex-shrink: 0;
//             display: flex;
//             flex-direction: column;
//             gap: 1rem;
//           }
          
//           .lab-image-container {
//             border-radius: 0.5rem;
//             overflow: hidden;
//             box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
//             background-color: ${darkMode ? 'var(--card-dark)' : 'var(--card-light)'};
//           }
          
//           .lab-image {
//             width: 100%;
//             height: 200px;
//             object-fit: cover;
//           }
          
//           .lab-info {
//             padding: 1rem;
//             background-color: ${darkMode ? 'var(--card-dark)' : 'var(--card-light)'};
//             border-radius: 0.5rem;
//           }
          
//           .lab-info h3 {
//             margin: 0 0 0.5rem 0;
//             font-size: 1.1rem;
//             color: ${darkMode ? 'var(--text-dark)' : 'var(--text-light)'};
//           }
          
//           .lab-info p {
//             margin: 0;
//             font-size: 0.875rem;
//             color: ${darkMode ? 'var(--text-light)' : 'var(--text-dark)'};
//           }

//           /* Reports Modal Specific Styles */
//           .reports-modal {
//             background-color: ${darkMode ? 'var(--card-dark)' : 'var(--card-light)'};
//             border: none;
//             box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
//             border-radius: 0.5rem;
//             width: 95%;
//             max-width: 1400px;
//             height: 90vh;
//             display: flex;
//             flex-direction: column;
//           }

//           .reports-header {
//             padding: 1.5rem;
//             border-bottom: 1px solid ${darkMode ? 'var(--border-dark)' : 'var(--border-light)'};
//             display: flex;
//             justify-content: space-between;
//             align-items: center;
//           }

//           .reports-content {
//             flex: 1;
//             display: flex;
//             flex-direction: column;
//             overflow: hidden;
//           }

//           .reports-search-container {
//             padding: 1rem 1.5rem;
//             border-bottom: 1px solid ${darkMode ? 'var(--border-dark)' : 'var(--border-light)'};
//             background-color: ${darkMode ? 'var(--card-dark)' : 'var(--card-light)'};
//           }

//           .reports-search-input {
//             width: 100%;
//             padding: 0.75rem 1rem;
//             border: 1px solid ${darkMode ? 'var(--border-dark)' : 'var(--border-light)'};
//             border-radius: 0.5rem;
//             background-color: ${darkMode ? 'var(--hover-dark)' : 'var(--bg-light)'};
//             color: ${darkMode ? 'var(--text-dark)' : 'var(--text-light)'};
//             font-size: 0.875rem;
//             transition: all 0.2s;
//           }

//           .reports-search-input:focus {
//             outline: none;
//             border-color: var(--primary-light);
//             box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.2);
//           }

//           .reports-table-container {
//             flex: 1;
//             overflow-y: auto;
//             padding: 0 1.5rem 1.5rem;
//           }

//           .reports-table {
//             width: 100%;
//             border-collapse: separate;
//             border-spacing: 0;
//           }

//           .reports-table th {
//             position: sticky;
//             top: 0;
//             background-color: ${darkMode ? 'var(--card-dark)' : 'var(--card-light)'};
//             padding: 1rem;
//             text-align: left;
//             font-weight: 600;
//             color: ${darkMode ? 'var(--text-dark)' : 'var(--text-light)'};
//             border-bottom: 2px solid ${darkMode ? 'var(--border-dark)' : 'var(--border-light)'};
//           }

//           .reports-table td {
//             padding: 1rem;
//             border-bottom: 1px solid ${darkMode ? 'var(--border-dark)' : 'var(--border-light)'};
//             color: ${darkMode ? 'var(--text-dark)' : 'var(--text-light)'};
//           }

//           .view-report-button {
//             background: linear-gradient(135deg, var(--primary-light), var(--primary-dark));
//             color: white;
//             padding: 0.5rem 1rem;
//             border-radius: 0.375rem;
//             border: none;
//             cursor: pointer;
//             font-size: 0.875rem;
//             display: flex;
//             align-items: center;
//             gap: 0.5rem;
//             transition: opacity 0.2s;
//           }

//           .view-report-button:hover {
//             opacity: 0.9;
//           }

//           .button-icon {
//             width: 1rem;
//             height: 1rem;
//           }
//         `}
//       </style>
      
//       {/* Sidebar */}
//       <div className="sidebar">
//         <div className="sidebar-header">
//           <div className="logo-container">
//             <img src="/assets/images/cmtis.png" alt="CMTI Logo" className="logo-image" />
//             {!sidebarCollapsed && <span className="logo-text">CMTI Labs</span>}
//           </div>
//         </div>
        
//         <div className="sidebar-menu">
//           {menuItems.map((item, index) => (
//             <div
//               key={index}
//               className={`menu-item ${item.active ? 'active' : ''}`}
//               onClick={() => item.action ? item.action() : navigate(item.path)}
//             >
//               {item.icon}
//               <span className="menu-text">{item.name}</span>
//             </div>
//           ))}
//         </div>
        
//         <div className="sidebar-footer">
//           <button className="sidebar-collapse-btn" onClick={toggleSidebar}>
//             {sidebarCollapsed ? (
//               <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//                 <polyline points="13 17 18 12 13 7"></polyline>
//                 <polyline points="6 17 11 12 6 7"></polyline>
//               </svg>
//             ) : (
//               <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//                 <polyline points="11 17 6 12 11 7"></polyline>
//                 <polyline points="18 17 13 12 18 7"></polyline>
//               </svg>
//             )}
//           </button>
//         </div>
//       </div>
      
//       {/* Main content */}
//       <div className="main-content">
//         <div className="topbar">
//           <h1 className="page-title">Supervisor Dashboard</h1>
          
//           <div className="topbar-controls">
//             <div className="time-display">
//               {currentTime.toLocaleString('en-US', {
//                 weekday: 'short',
//                 day: 'numeric',
//                 month: 'short',
//                 year: 'numeric',
//                 hour: '2-digit',
//                 minute: '2-digit'
//               })}
//             </div>
            
//             <div className="theme-toggle" onClick={toggleDarkMode}>
//               <div className="toggle-thumb"></div>
//             </div>
            
//             <button className="logout-button" onClick={handleLogout}>
//               <svg xmlns="http://www.w3.org/2000/svg" className="logout-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//                 <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
//                 <polyline points="16 17 21 12 16 7"></polyline>
//                 <line x1="21" y1="12" x2="9" y2="12"></line>
//               </svg>
//               <span>Logout</span>
//             </button>
//           </div>
//         </div>
        
//         <div className="dashboard-content">
//           <p className="welcome-text">Welcome back! Here's a list of all labs under your supervision.</p>
          
//           <div className="card-grid">
//             {labData.map((lab) => (
//               <div key={lab.id} className="card">
//                 <div className="card-image-container">
//                   <img src={lab.image} alt={lab.name} className="card-image" />
//                   <div className="card-image-overlay"></div>
//                 </div>
//                 <div className="card-content">
//                   <h3 className="card-title">{lab.name}</h3>
//                   <button className="view-button" onClick={() => handleViewDetails(lab)}>
//                     <svg xmlns="http://www.w3.org/2000/svg" className="view-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//                       <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
//                       <circle cx="12" cy="12" r="3"></circle>
//                     </svg>
//                     <span>View Details</span>
//                   </button>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
      
//       {/* Employee Modal */}
//       <div className="modal-overlay" style={{ display: showEmployeeModal ? 'flex' : 'none' }}>
//         <div className="employee-modal">
//           <div className="employee-header">
//             <h2 className="modal-title">Employee Management</h2>
//             <button className="modal-close" onClick={closeEmployeeModal}>×</button>
//           </div>

//           <div className="employee-content">
//             <div className="employee-table-container">
//               <div className="lab-selector">
//                 <button 
//                   className={`lab-selector-button ${!selectedLab ? 'active' : ''}`}
//                   onClick={() => setSelectedLab(null)}
//                 >
//                   All Labs
//                 </button>
//                 {labData.map((lab) => (
//                   <button
//                     key={lab.id}
//                     className={`lab-selector-button ${selectedLab === lab.id ? 'active' : ''}`}
//                     onClick={() => setSelectedLab(lab.id)}
//                   >
//                     {lab.name}
//                   </button>
//                 ))}
//               </div>

//               <table className="employee-table">
//                 <thead>
//                   <tr>
//                     <th>Name</th>
//                     <th>Position</th>
//                     <th>Email</th>
//                     <th>Status</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {selectedEmployees.map((employee) => (
//                     <tr key={employee.id}>
//                       <td>{employee.name}</td>
//                       <td>{employee.position}</td>
//                       <td>{employee.email}</td>
//                       <td>
//                         <span className={`status-badge ${
//                           employee.status === 'Active' ? 'status-active' : 
//                           employee.status === 'Inactive' ? 'status-inactive' : 'status-leave'
//                         }`}>
//                           {employee.status}
//                         </span>
//                       </td>
//                     </tr>
//                   ))}
//                   {selectedEmployees.length === 0 && (
//                     <tr>
//                       <td colSpan="4" className="text-center py-4">
//                         No employees found for this lab
//                       </td>
//                     </tr>
//                   )}
//                 </tbody>
//               </table>
//             </div>

//             {selectedLab && (
//               <div className="lab-details">
//                 <div className="lab-image-container">
//                   <img
//                     src={labData.find(lab => lab.id === selectedLab)?.image || '/assets/images/default-lab.jpg'}
//                     alt="Lab"
//                     className="lab-image"
//                   />
//                 </div>
//                 <div className="lab-info">
//                   <h3>{labData.find(lab => lab.id === selectedLab)?.name}</h3>
//                   <p>Lab ID: {selectedLab}</p>
//                 </div>
//               </div>
//             )}
//           </div>
//         </div>
//       </div>

//       {/* Reports Modal */}
//       <div className="modal-overlay" style={{ display: showReportsModal ? 'flex' : 'none' }}>
//         <div className="reports-modal">
//           <div className="reports-header">
//             <h2 className="modal-title">All Lab Reports</h2>
//             <button className="modal-close" onClick={closeReportsModal}>×</button>
//           </div>

//           <div className="reports-content">
//             <div className="reports-search-container">
//               <input
//                 type="text"
//                 placeholder="Search reports..."
//                 value={reportsSearchTerm}
//                 onChange={(e) => setReportsSearchTerm(e.target.value)}
//                 className="reports-search-input"
//               />
//             </div>

//             <div className="reports-table-container">
//               <table className="reports-table">
//                 <thead>
//                   <tr>
//                     <th>Lab Name</th>
//                     <th>Report Name</th>
//                     <th>Upload Date</th>
//                     <th>Upload Time</th>
//                     <th>Actions</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {getFilteredReports().map((report, index) => (
//                     <tr key={report.id || index}>
//                       <td>{report.labName}</td>
//                       <td>{report.fileName}</td>
//                       <td>
//                         {new Date(
//                           report.exactUploadTime?.timestamp || 
//                           report.uploadDate || 
//                           report.updateDate || 
//                           new Date()
//                         ).toLocaleDateString()}
//                       </td>
//                       <td>
//                         {new Date(
//                           report.exactUploadTime?.timestamp || 
//                           report.uploadDate || 
//                           report.updateDate || 
//                           new Date()
//                         ).toLocaleTimeString()}
//                       </td>
//                       <td>
//                         <button 
//                           className="view-report-button"
//                           onClick={() => handleViewReport(report, report.labType)}
//                         >
//                           <svg xmlns="http://www.w3.org/2000/svg" className="button-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//                             <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
//                             <circle cx="12" cy="12" r="3"></circle>
//                           </svg>
//                           View
//                         </button>
//                       </td>
//                     </tr>
//                   ))}
//                   {getFilteredReports().length === 0 && (
//                     <tr>
//                       <td colSpan="5" className="text-center py-4">
//                         No reports found
//                       </td>
//                     </tr>
//                   )}
//                 </tbody>
//               </table>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default SupervisorDashboard;          
          
          






















import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const SupervisorDashboard = () => {
  // Add navigation hook
  const navigate = useNavigate();
  
  // State for theme toggle
  const [darkMode, setDarkMode] = useState(false);
  
  // State for current time
  const [currentTime, setCurrentTime] = useState(new Date());
  
  // State for sidebar collapse
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  
  // State for employee modal
  const [showEmployeeModal, setShowEmployeeModal] = useState(false);
  
  // State for selected lab (for modal)
  const [selectedLab, setSelectedLab] = useState(null);
  
  // Add new state for reports modal
  const [showReportsModal, setShowReportsModal] = useState(false);
  
  // Add new state for employee data
  const [employees, setEmployees] = useState({});
  const [employeeLoading, setEmployeeLoading] = useState(false);
  const [employeeError, setEmployeeError] = useState(null);
  const API_BASE_URL = 'http://172.18.100.89:16000';
  
  // Authentication check
  useEffect(() => {
    // Check if user is logged in
    const user = localStorage.getItem('user');
    if (!user) {
      navigate('/login');
    } else {
      const userData = JSON.parse(user);
      if (userData.employee_status !== 'supervisor') {
        navigate('/operator-dashboard');
      }
    }
    
    // Check for saved theme preference
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      setDarkMode(true);
      document.body.classList.add('dark-theme');
    }
    
    // Check for saved sidebar preference
    const savedSidebarState = localStorage.getItem('sidebar');
    if (savedSidebarState === 'collapsed') {
      setSidebarCollapsed(true);
    }
    
    // Update time every minute
    const timeInterval = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000);
    
    // Add employee data fetch
    fetchEmployees();
    const employeeInterval = setInterval(fetchEmployees, 60000);
    
    return () => {
      clearInterval(timeInterval);
      clearInterval(employeeInterval);
    };
  }, [navigate]);
  
  // Toggle dark mode
  const toggleDarkMode = () => {
    setDarkMode(prev => {
      const newMode = !prev;
      if (newMode) {
        document.body.classList.add('dark-theme');
        localStorage.setItem('theme', 'dark');
      } else {
        document.body.classList.remove('dark-theme');
        localStorage.setItem('theme', 'light');
      }
      return newMode;
    });
  };
  
  // Toggle sidebar
  const toggleSidebar = () => {
    setSidebarCollapsed(prev => {
      const newState = !prev;
      localStorage.setItem('sidebar', newState ? 'collapsed' : 'expanded');
      return newState;
    });
  };
  
  // Handle logout
  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/login');
  };
  
  // Handle View Details button click
  const handleViewDetails = (lab) => {
    navigate(`/lab/${lab.id}/${encodeURIComponent(lab.name)}`);
  };

  // Handle viewing reports for different labs
  const handleViewReport = (report, labType) => {
    localStorage.setItem('fromSupervisorDashboard', 'true'); // Set the flag
    localStorage.setItem('currentReport', JSON.stringify(report)); // Store report data
    
    // Navigate based on lab type
    switch (labType) {
      case 'metallurgical':
        navigate(`/metallurgical-report/${report.id}`);
        break;
      case 'chemical_foundry':
      case 'chemical-foundry':
        navigate(`/chemical-foundry-report/${report.id}`);
        break;
      case 'rubber':
        navigate(`/rubber-report/${report.id}`);
        break;
      case 'mechanical':
        navigate(`/mechanical-report/${report.id}`);
        break;
      case 'radiology':
        navigate(`/radiology-report/${report.id}`);
        break;
      case 'chemical_aluminium':
      case 'chemical-aluminium':
        navigate(`/chemical-aluminium-report/${report.id}`);
        break;
      case 'chemical_steel':
      case 'chemical-steel':
        navigate(`/chemical-steel-report/${report.id}`);
        break;
      default:
        console.error('Unknown lab type:', labType);
    }
  };

  // Handle Reports button click
  // eslint-disable-next-line
 
// eslint-disable-next-line
const navigateToReport = (reportId) => {
  localStorage.setItem('fromSupervisorDashboard', 'true'); // Set the flag
  navigate(`/mechanical-report/${reportId}`); // Navigate to the report
};

  // Handle employee menu item click
  const handleEmployeeClick = () => {
    setShowEmployeeModal(true);
  };
  
  // Close employee modal
  const closeEmployeeModal = () => {
    setShowEmployeeModal(false);
    setSelectedLab(null);
  };
  
  // Show employees for specific lab
  // eslint-disable-next-line
  const showLabEmployees = (lab) => {
    setSelectedLab(lab);
  };
  
  // Handle reports menu item click
  const handleReportsClick = () => {
    setShowReportsModal(true);
  };
  
  // Close reports modal
  const closeReportsModal = () => {
    setShowReportsModal(false);
  };

  // Lab data with more professional color scheme
  const labData = [
    {
      id: 1,
      name: "Metallurgical Lab",
      image: "/assets/images/metallurgical.jpg",
    },
    {
      id: 2,
      name: "Chemical Foundry",
      image: "/assets/images/chemicalfoundry.jpg",
    },
    {
      id: 3,
      name: "Rubber Testing Lab",
      image: "/assets/images/rubbertesting.webp",
    },
    {
      id: 4,
      name: "Mechanical Lab",
      image: "/assets/images/mechanical.jpg",
    },
    {
      id: 5,
      name: "Radiology Lab",
      image: "/assets/images/radiology.jpeg",
    },
    {
      id: 6,
      name: "Chemical Aluminium Lab",
      image: "/assets/images/chemicalalluminium.jpg",
    },
    {
      id: 7,
      name: "Chemical Steel Lab",
      image: "/assets/images/chemicalsteel.jpg",
    }
  ];
  
  // Function to fetch employees data
  // ... existing code ...
const fetchEmployees = async () => {
  try {
    setEmployeeLoading(true);
    const response = await axios.get(`${API_BASE_URL}/register/employees`);
    
    // Transform the data based on employee_status
    const transformedData = {};
    response.data.forEach(employee => {
      let labNumber;
      switch (employee.employee_status.toLowerCase()) {  // Convert to lowercase for case-insensitive comparison
        case 'operator_metallurgical':
          labNumber = 1;
          break;
        case 'operator_chemical_foundry':
        case 'operator_chemicalfoundry':
        case 'operator-chemical-foundry':
          labNumber = 2;
          break;
        case 'operator_rubber':
        case 'operator-rubber':
        case 'rubber_operator':
        case 'rubber-operator':
          labNumber = 3;
          break;
        case 'operator_mechanical':
        case 'operator-mechanical':
          labNumber = 4;
          break;
        case 'operator_radiology':
        case 'operator-radiology':
          labNumber = 5;
          break;
        case 'operator_chemical_aluminium':
        case 'operator_chemicalaluminium':
        case 'operator-chemical-aluminium':
          labNumber = 6;
          break;
        case 'operator_chemical_steel':
        case 'operator_chemicalsteel':
        case 'operator-chemical-steel':
          labNumber = 7;
          break;
        default:
          return; // Skip if not an operator
      }

      if (!transformedData[labNumber]) {
        transformedData[labNumber] = [];
      }

      // Format the position title
      const position = employee.employee_status
        .split(/[_-]/)  // Split by either underscore or hyphen
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');

      transformedData[labNumber].push({
        id: employee.id,
        name: employee.name,
        position: position,
        email: employee.emailid,
        status: employee.status || 'Inactive' // Default to 'Inactive' if status not set
      });
    });

    setEmployees(transformedData);
    setEmployeeError(null);
  } catch (err) {
    console.error('Error fetching employees:', err);
    setEmployeeError('Failed to fetch employee data');
  } finally {
    setEmployeeLoading(false);
  }
};
// ... existing code ...

  // Get filtered employees based on selected lab
  const getSelectedEmployees = () => {
    if (!selectedLab) {
      return Object.values(employees).flat();
    }
    return employees[selectedLab] || [];
  };

  // Get the selected employees
  const selectedEmployees = getSelectedEmployees();

  // Sidebar menu items
  const menuItems = [
    {
      name: "Dashboard",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="menu-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="7" height="7"></rect>
          <rect x="14" y="3" width="7" height="7"></rect>
          <rect x="14" y="14" width="7" height="7"></rect>
          <rect x="3" y="14" width="7" height="7"></rect>
        </svg>
      ),
      active: true,
      path: '/supervisor-dashboard'
    },
    {
      name: "Reports",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="menu-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
          <polyline points="14 2 14 8 20 8"></polyline>
          <line x1="16" y1="13" x2="8" y2="13"></line>
          <line x1="16" y1="17" x2="8" y2="17"></line>
          <polyline points="10 9 9 9 8 9"></polyline>
        </svg>
      ),
      active: false,
      action: handleReportsClick // Change this from path to action
    },
    {
      name: "Employees",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="menu-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
          <circle cx="9" cy="7" r="4"></circle>
          <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
          <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
        </svg>
      ),
      active: false,
      action: handleEmployeeClick
    },
  ];

  // Function to load all reports from localStorage
  const getAllReports = () => {
    const allReports = [];
    
    // Get Metallurgical Reports (Lab ID: 1)
    const metallurgicalReports = JSON.parse(localStorage.getItem('metallurgicalReports') || '[]');
    metallurgicalReports.forEach((report, index) => {
      allReports.push({
        ...report,
        labName: 'Metallurgical Lab',
        labId: 1,
        id: report.id || `metal-${index}`,
        fileName: report.title || `Metallurgical_Report_${index + 1}.pdf`,
        labType: 'metallurgical',
        operatorName: report.operatorName || 'Unknown' // Add operator name
      });
    });

    // Get Chemical Foundry Reports (Lab ID: 2)
    const chemicalReports = JSON.parse(localStorage.getItem('chemicalReports') || '[]');
    chemicalReports.forEach((report, index) => {
      allReports.push({
        ...report,
        labName: 'Chemical Foundry Lab',
        labId: 2,
        id: report.id || `foundry-${index}`,
        fileName: report.title || `Chemical_Foundry_Report_${index + 1}.pdf`,
        labType: 'chemical-foundry',
        operatorName: report.operatorName || 'Unknown' // Add operator name
      });
    });

    // Get Rubber Reports (Lab ID: 3)
    const rubberReports = JSON.parse(localStorage.getItem('rubberReports') || '[]');
    rubberReports.forEach((report, index) => {
      allReports.push({
        ...report,
        labName: 'Rubber Lab',
        labId: 3,
        id: report.id || `rubber-${index}`,
        fileName: report.fileName || report.title || `Rubber_Report_${index + 1}.pdf`, // Use fileName first
        labType: 'rubber',
        operatorName: report.operatorName || 'Unknown' // Add operator name
      });
    });

    // Get Mechanical Reports (Lab ID: 4)
    const mechanicalReports = JSON.parse(localStorage.getItem('mechanicalReports') || '[]');
    mechanicalReports.forEach((report, index) => {
      allReports.push({
        ...report,
        labName: 'Mechanical Lab',
        labId: 4,
        id: report.id || `mech-${index}`,
        fileName: report.title || `Mechanical_Report_${index + 1}.pdf`,
        labType: 'mechanical',
        operatorName: report.operatorName || 'Unknown' // Add operator name
      });
    });

    // Get Radiology Reports (Lab ID: 5)
    const radiologyReports = JSON.parse(localStorage.getItem('radiologyReports') || '[]');
    radiologyReports.forEach((report, index) => {
      allReports.push({
        ...report,
        labName: 'Radiology Lab',
        labId: 5,
        id: report.id || `rad-${index}`,
        fileName: report.title || `Radiology_Report_${index + 1}.pdf`,
        labType: 'radiology',
        operatorName: report.operatorName || 'Unknown' // Add operator name
      });
    });

    // Get Chemical Aluminium Reports (Lab ID: 6)
    const chemicalAluminiumReports = JSON.parse(localStorage.getItem('chemicalAluminiumReports') || '[]');
    chemicalAluminiumReports.forEach((report, index) => {
      allReports.push({
        ...report,
        labName: 'Chemical Aluminium Lab',
        labId: 6,
        id: report.id || `chem-${index}`,
        fileName: report.title || `Chemical_Aluminium_Report_${index + 1}.pdf`,
        labType: 'chemical-aluminium',
        operatorName: report.operatorName || 'Unknown' // Add operator name
      });
    });

    // Get Chemical Steel Reports (Lab ID: 7)
    const chemicalSteelReports = JSON.parse(localStorage.getItem('chemicalSteelReports') || '[]');
    chemicalSteelReports.forEach((report, index) => {
      allReports.push({
        ...report,
        labName: 'Chemical Steel Lab',
        labId: 7,
        id: report.id || `steel-${index}`,
        fileName: report.title || `Chemical_Steel_Report_${index + 1}.pdf`,
        labType: 'chemical-steel',
        operatorName: report.operatorName || 'Unknown' // Add operator name
      });
    });

    // Sort reports by date (newest first)
    return allReports.sort((a, b) => {
      const dateA = new Date(a.exactUploadTime?.timestamp || a.uploadDate || a.updateDate || 0);
      const dateB = new Date(b.exactUploadTime?.timestamp || b.uploadDate || b.updateDate || 0);
      return dateB - dateA;
    });
  };

  // Add search state for reports modal
  const [reportsSearchTerm, setReportsSearchTerm] = useState('');

  // Filter reports based on search term
  const getFilteredReports = () => {
    const allReports = getAllReports();
    if (!reportsSearchTerm) return allReports;
    
    return allReports.filter(report => 
      report.fileName.toLowerCase().includes(reportsSearchTerm.toLowerCase()) ||
      report.labName.toLowerCase().includes(reportsSearchTerm.toLowerCase())
    );
  };

  // Update the employee modal content
  // eslint-disable-next-line
  const renderEmployeeTable = () => {
    if (employeeLoading) {
      return (
        <div className="text-center py-4">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900 mx-auto"></div>
          <p className="mt-2">Loading employees...</p>
        </div>
      );
    }

    if (employeeError) {
      return (
        <div className="text-center text-red-500 py-4">{employeeError}</div>
      );
    }

    return (
      <div className="employee-table-container">
        <table className="employee-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Position</th>
              <th>Email</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {selectedEmployees.map((employee) => (
              <tr key={employee.id}>
                <td>{employee.name}</td>
                <td>{employee.position}</td>
                <td>{employee.email}</td>
                <td>
                  <span className={`status-badge ${
                    employee.status === 'Active' ? 'status-active' : 
                    employee.status === 'Inactive' ? 'status-inactive' : 'status-leave'
                  }`}>
                    {employee.status}
                  </span>
                </td>
              </tr>
            ))}
            {selectedEmployees.length === 0 && (
              <tr>
                <td colSpan="4" className="text-center py-4">
                  No employees found for this lab
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    );
  };

  return (
    <div className={`app-container ${darkMode ? 'dark-mode' : ''}`}>
      {/* Custom CSS for styling */}
      <style>
        {`
          /* Modern UI Color Scheme */
          :root {
            --primary-light: #6366f1;
            --primary-dark: #4f46e5;
            --bg-light: #f8fafc;
            --bg-dark: #0f172a;
            --card-light: #ffffff;
            --card-dark: #1e293b;
            --text-light: #334155;
            --text-dark: #e2e8f0;
            --border-light: #e2e8f0;
            --border-dark: #334155;
            --hover-light: #f1f5f9;
            --hover-dark: #2d3748;
          }

          /* Base Styles */
          body {
            margin: 0;
            padding: 0;
            font-family: 'Inter', sans-serif;
            background-color: ${darkMode ? 'var(--bg-dark)' : 'var(--bg-light)'};
            color: ${darkMode ? 'var(--text-dark)' : 'var(--text-light)'};
            transition: background-color 0.3s, color 0.3s;
          }
          
          .app-container {
            display: flex;
            min-height: 100vh;
          }
          
          /* Sidebar Styling */
          .sidebar {
            background-color: ${darkMode ? 'var(--card-dark)' : 'var(--card-light)'};
            border-right: 1px solid ${darkMode ? 'var(--border-dark)' : 'var(--border-light)'};
            height: 100vh;
            position: fixed;
            left: 0;
            top: 0;
            width: ${sidebarCollapsed ? '72px' : '240px'};
            overflow-y: auto;
            transition: width 0.3s ease;
            z-index: 40;
            display: flex;
            flex-direction: column;
            box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
          }
          
          .sidebar-header {
            display: flex;
            align-items: center;
            padding: 1rem;
            border-bottom: 1px solid ${darkMode ? 'var(--border-dark)' : 'var(--border-light)'};
            height: 64px;
          }
          
          .logo-container {
            display: flex;
            align-items: center;
            justify-content: ${sidebarCollapsed ? 'center' : 'flex-start'};
            width: 100%;
          }
          
          .logo-image {
            height: 32px;
            width: auto;
          }
          
          .logo-text {
            margin-left: 0.75rem;
            font-weight: 600;
            font-size: 1.125rem;
            color: ${darkMode ? 'var(--text-dark)' : 'var(--text-light)'};
            display: ${sidebarCollapsed ? 'none' : 'block'};
            white-space: nowrap;
          }
          
          /* Sidebar Menu */
          .sidebar-menu {
            display: flex;
            flex-direction: column;
            padding: 1rem 0;
            flex-grow: 1;
          }
          
          .menu-item {
            display: flex;
            align-items: center;
            padding: ${sidebarCollapsed ? '0.75rem 0' : '0.75rem 1rem'};
            justify-content: ${sidebarCollapsed ? 'center' : 'flex-start'};
            color: ${darkMode ? 'var(--text-light)' : 'var(--text-dark)'};
            transition: background-color 0.2s, color 0.2s;
            text-decoration: none;
            position: relative;
            margin: 0.25rem 0.5rem;
            border-radius: 0.375rem;
            cursor: pointer;
            overflow: hidden;
          }
          
          .menu-item::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: linear-gradient(135deg, var(--primary-light), var(--primary-dark));
            opacity: 0;
            transition: opacity 0.2s;
            z-index: 0;
          }
          
          .menu-item:hover::before,
          .menu-item.active::before {
            opacity: 1;
          }
          
          .menu-item.active {
            color: white;
            font-weight: 500;
          }
          
          .menu-item:hover {
            color: white;
          }
          
          .menu-icon {
            width: 1.25rem;
            height: 1.25rem;
            flex-shrink: 0;
            position: relative;
            z-index: 1;
          }
          
          .menu-text {
            margin-left: 0.75rem;
            white-space: nowrap;
            display: ${sidebarCollapsed ? 'none' : 'block'};
            position: relative;
            z-index: 1;
          }
          
          /* Sidebar Footer */
          .sidebar-footer {
            padding: 1rem;
            border-top: 1px solid ${darkMode ? 'var(--border-dark)' : 'var(--border-light)'};
            display: flex;
            align-items: center;
            justify-content: center;
          }
          
          .sidebar-collapse-btn {
            background: none;
            border: none;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            color: ${darkMode ? 'var(--text-light)' : 'var(--text-dark)'};
            padding: 0.5rem;
            border-radius: 0.375rem;
            transition: background-color 0.2s;
          }
          
          .sidebar-collapse-btn:hover {
            background-color: ${darkMode ? 'var(--hover-dark)' : 'var(--hover-light)'};
            color: white;
          }
          
          /* Main Content Area */
          .main-content {
            flex: 1;
            margin-left: ${sidebarCollapsed ? '72px' : '240px'};
            transition: margin-left 0.3s ease;
            min-height: 100vh;
            display: flex;
            flex-direction: column;
            overflow-x: hidden;
          }
          
          /* Topbar */
          .topbar {
            background-color: ${darkMode ? 'var(--card-dark)' : 'var(--card-light)'};
            border-bottom: 1px solid ${darkMode ? 'var(--border-dark)' : 'var(--border-light)'};
            height: 64px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 0 1.5rem;
            position: sticky;
            top: 0;
            z-index: 30;
          }
          
          .page-title {
            font-size: 1.125rem;
            font-weight: 600;
            color: ${darkMode ? 'var(--text-dark)' : 'var(--text-light)'};
          }
          
          .topbar-controls {
            display: flex;
            align-items: center;
            gap: 1rem;
          }
          
          /* Theme Toggle */
          .theme-toggle {
            background: ${darkMode ? 
              'linear-gradient(135deg, #4f46e5, #6366f1)' : 
              'linear-gradient(135deg, #e2e8f0, #cbd5e1)'};
            border-radius: 20px;
            padding: 2px;
            width: 40px;
            height: 20px;
            position: relative;
            cursor: pointer;
            transition: background-color 0.3s;
          }
          
          .toggle-thumb {
            background-color: white;
            box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
            border-radius: 50%;
            width: 16px;
            height: 16px;
            position: absolute;
            top: 2px;
            left: ${darkMode ? '22px' : '2px'};
            transition: left 0.3s;
          }
          
          /* Logout Button */
          .logout-button {
            background: linear-gradient(135deg, #ef4444, #dc2626);
            color: white;
            font-size: 0.875rem;
            font-weight: 500;
            padding: 0.5rem 0.75rem;
            border-radius: 0.375rem;
            display: flex;
            align-items: center;
            gap: 0.5rem;
            border: none;
            cursor: pointer;
            transition: transform 0.2s;
          }
          
          .logout-button:hover {
            transform: translateY(-1px);
            background: linear-gradient(135deg, #dc2626, #b91c1c);
          }
          
          .logout-icon {
            width: 1rem;
            height: 1rem;
          }
          
          /* Dashboard Content */
          .dashboard-content {
            padding: 1.5rem;
            flex-grow: 1;
          }
          
          .time-display {
            font-size: 0.875rem;
            color: ${darkMode ? 'var(--text-dark)' : 'var(--text-light)'};
            text-align: right;
            margin: 2rem 0;
            padding: 0 1.5rem;
            font-weight: 600;
          }
          
          /* Welcome text styling */
          .welcome-text {
            font-size: 1.1rem;
            color: ${darkMode ? 'var(--text-dark)' : 'var(--text-light)'};
            font-weight: 600;
            margin-bottom: 2rem;
            text-align: right;
            padding: 0 1.5rem;
          }
          
          /* Modal Header Styling */
          .modal-header {
            padding: 1.5rem;
            border-bottom: 1px solid ${darkMode ? 'var(--border-dark)' : 'var(--border-light)'};
            display: flex;
            justify-content: space-between;
            align-items: center;
          }
          
          .modal-title {
            font-size: 1.25rem;
            font-weight: 600;
            color: ${darkMode ? 'var(--text-dark)' : 'var(--text-light)'};
            margin: 0;
          }
          
          .modal-close {
            background: none;
            border: none;
            color: ${darkMode ? 'var(--text-dark)' : 'var(--text-light)'};
            font-size: 1.5rem;
            cursor: pointer;
            padding: 0.5rem;
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: 0.375rem;
            transition: background-color 0.2s;
          }
          
          .modal-close:hover {
            background-color: ${darkMode ? 'var(--hover-dark)' : 'var(--hover-light)'};
          }
          
          .modal-content {
            padding: 1.5rem;
            display: flex;
            gap: 2rem;
          }
          
          /* Employee Table Container */
          .employee-table-wrapper {
            flex: 1;
            min-width: 0;
          }
          
          /* Lab Image Display */
          .lab-image-display {
            width: 300px;
            flex-shrink: 0;
            border-radius: 0.5rem;
            overflow: hidden;
            box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
            height: fit-content;
            position: sticky;
            top: 1.5rem;
          }
          
          .lab-image-display img {
            width: 100%;
            height: 200px;
            object-fit: cover;
          }
          
          .lab-image-info {
            padding: 1rem;
            background-color: ${darkMode ? 'var(--card-dark)' : 'var(--card-light)'};
          }
          
          .lab-image-info h3 {
            margin: 0 0 0.5rem 0;
            font-size: 1.1rem;
            color: ${darkMode ? 'var(--text-dark)' : 'var(--text-light)'};
          }
          
          .lab-image-info p {
            margin: 0;
            font-size: 0.875rem;
            color: ${darkMode ? 'var(--text-light)' : 'var(--text-dark)'};
          }
          
          /* Lab Cards Grid */
          .card-grid {
            display: grid;
            grid-template-columns: repeat(1, 1fr);
            gap: 1rem;
          }
          
          @media (min-width: 640px) {
            .card-grid {
              grid-template-columns: repeat(2, 1fr);
            }
          }
          
          @media (min-width: 768px) {
            .card-grid {
              grid-template-columns: repeat(3, 1fr);
            }
          }
          
          @media (min-width: 1024px) {
            .card-grid {
              grid-template-columns: repeat(3, 1fr);
            }
          }
          
          @media (min-width: 1280px) {
            .card-grid {
              grid-template-columns: repeat(4, 1fr);
            }
          }
          
          /* Card Styling */
          .card {
            background-color: ${darkMode ? 'var(--card-dark)' : 'var(--card-light)'};
            border: none;
            box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
            transition: transform 0.2s, box-shadow 0.2s;
            border-radius: 0.5rem;
            overflow: hidden;
            height: 100%;
            display: flex;
            flex-direction: column;
            position: relative;
          }
          
          .card:hover {
            transform: translateY(-4px);
            box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
          }
          
          .card-image-container {
            height: 160px;
            overflow: hidden;
            position: relative;
          }
          
          .card-image {
            width: 100%;
            height: 100%;
            object-fit: cover;
          }
          
          .card-image-overlay {
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: linear-gradient(to bottom, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.6) 100%);
          }
          
          .card-content {
            padding: 1rem;
            flex-grow: 1;
            display: flex;
            flex-direction: column;
            position: relative;
          }
          
          .card-title {
            font-size: 1rem;
            font-weight: 600;
            color: ${darkMode ? 'var(--text-dark)' : 'var(--text-light)'};
            margin-bottom: 1rem;
            text-align: center;
          }
          
          .view-button {
            background-color: var(--primary-light);
            color: white;
            font-size: 0.875rem;
            font-weight: 500;
            padding: 0.5rem 1rem;
            border-radius: 0.375rem;
            width: 100%;
            transition: background-color 0.2s, transform 0.2s;
            margin-top: auto;
            display: flex;
            justify-content: center;
            align-items: center;
            gap: 0.5rem;
            border: none;
            cursor: pointer;
            position: relative;
            overflow: hidden;
            z-index: 1;
          }
          
          .view-button::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: linear-gradient(90deg, rgba(14, 165, 233, 1) 0%, rgba(56, 189, 248, 1) 100%);
            z-index: -1;
            transition: all 0.3s ease;
          }
          
          .view-button:hover::before {
            opacity: 0.9;
            transform: scale(1.05);
          }
          
          .view-icon {
            width: 1rem;
            height: 1rem;
          }
          
          /* Modal Styles */
          .modal-overlay {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background-color: rgba(0, 0, 0, 0.5);
            z-index: 50;
            display: ${showEmployeeModal ? 'flex' : 'none'};
            justify-content: center;
            align-items: center;
          }
          
          .employee-modal {
            background-color: ${darkMode ? 'var(--card-dark)' : 'var(--card-light)'};
            border: none;
            box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
            border-radius: 0.5rem;
            width: 95%;
            max-width: 1400px;
            height: 90vh;
            display: flex;
            flex-direction: column;
          }
          
          .employee-header {
            padding: 1.5rem;
            border-bottom: 1px solid ${darkMode ? 'var(--border-dark)' : 'var(--border-light)'};
            display: flex;
            justify-content: space-between;
            align-items: center;
          }
          
          .employee-content {
            display: flex;
            gap: 2rem;
            padding: 1.5rem;
            height: calc(90vh - 80px);
            overflow: hidden;
          }
          
          .employee-table-container {
            flex: 1;
            overflow: auto;
            border-radius: 0.5rem;
            background-color: ${darkMode ? 'var(--card-dark)' : 'var(--card-light)'};
          }
          
          .employee-table {
            width: 100%;
            border-collapse: separate;
            border-spacing: 0;
          }
          
          .employee-table th {
            position: sticky;
            top: 0;
            background-color: ${darkMode ? 'var(--card-dark)' : 'var(--card-light)'};
            padding: 1rem;
            text-align: left;
            font-weight: 600;
            color: ${darkMode ? 'var(--text-dark)' : 'var(--text-light)'};
            border-bottom: 2px solid ${darkMode ? 'var(--border-dark)' : 'var(--border-light)'};
          }
          
          .employee-table td {
            padding: 1rem;
            border-bottom: 1px solid ${darkMode ? 'var(--border-dark)' : 'var(--border-light)'};
            color: ${darkMode ? 'var(--text-dark)' : 'var(--text-light)'};
          }
          
          .lab-selector {
            display: flex;
            gap: 0.5rem;
            margin-bottom: 1rem;
            flex-wrap: wrap;
          }
          
          .lab-selector-button {
            padding: 0.5rem 1rem;
            border: none;
            border-radius: 0.375rem;
            background-color: ${darkMode ? 'var(--hover-dark)' : 'var(--hover-light)'};
            color: ${darkMode ? 'var(--text-dark)' : 'var(--text-light)'};
            cursor: pointer;
            transition: all 0.2s;
            font-size: 0.875rem;
          }
          
          .lab-selector-button.active {
            background: linear-gradient(135deg, var(--primary-light), var(--primary-dark));
            color: white;
          }
          
          .lab-selector-button:hover {
            background: linear-gradient(135deg, var(--primary-light), var(--primary-dark));
            color: white;
          }
          
          .status-badge {
            padding: 0.25rem 0.75rem;
            border-radius: 9999px;
            font-size: 0.75rem;
            font-weight: 500;
            color: white;
            display: inline-block;
          }
          
          .status-active {
            background: linear-gradient(135deg, #10b981, #059669);
          }
          
          .status-inactive {
            background: linear-gradient(135deg, #ef4444, #dc2626);
          }
          
          .status-leave {
            background: linear-gradient(135deg, #f59e0b, #d97706);
          }
          
          .lab-details {
            width: 300px;
            flex-shrink: 0;
            display: flex;
            flex-direction: column;
            gap: 1rem;
          }
          
          .lab-image-container {
            border-radius: 0.5rem;
            overflow: hidden;
            box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
            background-color: ${darkMode ? 'var(--card-dark)' : 'var(--card-light)'};
          }
          
          .lab-image {
            width: 100%;
            height: 200px;
            object-fit: cover;
          }
          
          .lab-info {
            padding: 1rem;
            background-color: ${darkMode ? 'var(--card-dark)' : 'var(--card-light)'};
            border-radius: 0.5rem;
          }
          
          .lab-info h3 {
            margin: 0 0 0.5rem 0;
            font-size: 1.1rem;
            color: ${darkMode ? 'var(--text-dark)' : 'var(--text-light)'};
          }
          
          .lab-info p {
            margin: 0;
            font-size: 0.875rem;
            color: ${darkMode ? 'var(--text-light)' : 'var(--text-dark)'};
          }

          /* Reports Modal Specific Styles */
          .reports-modal {
            background-color: ${darkMode ? 'var(--card-dark)' : 'var(--card-light)'};
            border: none;
            box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
            border-radius: 0.5rem;
            width: 95%;
            max-width: 1400px;
            height: 90vh;
            display: flex;
            flex-direction: column;
          }

          .reports-header {
            padding: 1.5rem;
            border-bottom: 1px solid ${darkMode ? 'var(--border-dark)' : 'var(--border-light)'};
            display: flex;
            justify-content: space-between;
            align-items: center;
          }

          .reports-content {
            flex: 1;
            display: flex;
            flex-direction: column;
            overflow: hidden;
          }

          .reports-search-container {
            padding: 1rem 1.5rem;
            border-bottom: 1px solid ${darkMode ? 'var(--border-dark)' : 'var(--border-light)'};
            background-color: ${darkMode ? 'var(--card-dark)' : 'var(--card-light)'};
          }

          .reports-search-input {
            width: 100%;
            padding: 0.75rem 1rem;
            border: 1px solid ${darkMode ? 'var(--border-dark)' : 'var(--border-light)'};
            border-radius: 0.5rem;
            background-color: ${darkMode ? 'var(--hover-dark)' : 'var(--bg-light)'};
            color: ${darkMode ? 'var(--text-dark)' : 'var(--text-light)'};
            font-size: 0.875rem;
            transition: all 0.2s;
          }

          .reports-search-input:focus {
            outline: none;
            border-color: var(--primary-light);
            box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.2);
          }

          .reports-table-container {
            flex: 1;
            overflow-y: auto;
            padding: 0 1.5rem 1.5rem;
          }

          .reports-table {
            width: 100%;
            border-collapse: separate;
            border-spacing: 0;
          }

          .reports-table th {
            position: sticky;
            top: 0;
            background-color: ${darkMode ? 'var(--card-dark)' : 'var(--card-light)'};
            padding: 1rem;
            text-align: left;
            font-weight: 600;
            color: ${darkMode ? 'var(--text-dark)' : 'var(--text-light)'};
            border-bottom: 2px solid ${darkMode ? 'var(--border-dark)' : 'var(--border-light)'};
          }

          .reports-table td {
            padding: 1rem;
            border-bottom: 1px solid ${darkMode ? 'var(--border-dark)' : 'var(--border-light)'};
            color: ${darkMode ? 'var(--text-dark)' : 'var(--text-light)'};
          }

          .view-report-button {
            background: linear-gradient(135deg, var(--primary-light), var(--primary-dark));
            color: white;
            padding: 0.5rem 1rem;
            border-radius: 0.375rem;
            border: none;
            cursor: pointer;
            font-size: 0.875rem;
            display: flex;
            align-items: center;
            gap: 0.5rem;
            transition: opacity 0.2s;
          }

          .view-report-button:hover {
            opacity: 0.9;
          }

          .button-icon {
            width: 1rem;
            height: 1rem;
          }
        `}
      </style>
      
      {/* Sidebar */}
      <div className="sidebar">
        <div className="sidebar-header">
          <div className="logo-container">
            <img src="/assets/images/cmtis.png" alt="CMTI Logo" className="logo-image" />
            {!sidebarCollapsed && <span className="logo-text"></span>}
          </div>
        </div>
        
        <div className="sidebar-menu">
          {menuItems.map((item, index) => (
            <div
              key={index}
              className={`menu-item ${item.active ? 'active' : ''}`}
              onClick={() => item.action ? item.action() : navigate(item.path)}
            >
              {item.icon}
              <span className="menu-text">{item.name}</span>
            </div>
          ))}
        </div>
        
        <div className="sidebar-footer">
          <button className="sidebar-collapse-btn" onClick={toggleSidebar}>
            {sidebarCollapsed ? (
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="13 17 18 12 13 7"></polyline>
                <polyline points="6 17 11 12 6 7"></polyline>
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="11 17 6 12 11 7"></polyline>
                <polyline points="18 17 13 12 18 7"></polyline>
              </svg>
            )}
          </button>
        </div>
      </div>
      
      {/* Main content */}
      <div className="main-content">
        <div className="topbar">
          <h1 className="page-title">Supervisor Dashboard</h1>
          
          <div className="topbar-controls">
            <div className="time-display">
              {currentTime.toLocaleString('en-US', {
                weekday: 'short',
                day: 'numeric',
                month: 'short',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
              })}
            </div>
            
            <div className="theme-toggle" onClick={toggleDarkMode}>
              <div className="toggle-thumb"></div>
            </div>
            
            <button className="logout-button" onClick={handleLogout}>
              <svg xmlns="http://www.w3.org/2000/svg" className="logout-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
                <polyline points="16 17 21 12 16 7"></polyline>
                <line x1="21" y1="12" x2="9" y2="12"></line>
              </svg>
              <span>Logout</span>
            </button>
          </div>
        </div>
        
        <div className="dashboard-content">
          <p className="welcome-text">Welcome back! Here's a list of all labs under your supervision.</p>
          
          <div className="card-grid">
            {labData.map((lab) => (
              <div key={lab.id} className="card">
                <div className="card-image-container">
                  <img src={lab.image} alt={lab.name} className="card-image" />
                  <div className="card-image-overlay"></div>
                </div>
                <div className="card-content">
                  <h3 className="card-title">{lab.name}</h3>
                  <button className="view-button" onClick={() => handleViewDetails(lab)}>
                    <svg xmlns="http://www.w3.org/2000/svg" className="view-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                      <circle cx="12" cy="12" r="3"></circle>
                    </svg>
                    <span>View Details</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      {/* Employee Modal */}
      <div className="modal-overlay" style={{ display: showEmployeeModal ? 'flex' : 'none' }}>
        <div className="employee-modal">
          <div className="employee-header">
            <h2 className="modal-title">Employee Management</h2>
            <button className="modal-close" onClick={closeEmployeeModal}>×</button>
          </div>

          <div className="employee-content">
            <div className="employee-table-container">
              <div className="lab-selector">
                <button 
                  className={`lab-selector-button ${!selectedLab ? 'active' : ''}`}
                  onClick={() => setSelectedLab(null)}
                >
                  All Labs
                </button>
                {labData.map((lab) => (
                  <button
                    key={lab.id}
                    className={`lab-selector-button ${selectedLab === lab.id ? 'active' : ''}`}
                    onClick={() => setSelectedLab(lab.id)}
                  >
                    {lab.name}
                  </button>
                ))}
              </div>

              <table className="employee-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Position</th>
                    <th>Email</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {selectedEmployees.map((employee) => (
                    <tr key={employee.id}>
                      <td>{employee.name}</td>
                      <td>{employee.position}</td>
                      <td>{employee.email}</td>
                      <td>
                        <span className={`status-badge ${
                          employee.status === 'Active' ? 'status-active' : 
                          employee.status === 'Inactive' ? 'status-inactive' : 'status-leave'
                        }`}>
                          {employee.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                  {selectedEmployees.length === 0 && (
                    <tr>
                      <td colSpan="4" className="text-center py-4">
                        No employees found for this lab
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {selectedLab && (
              <div className="lab-details">
                <div className="lab-image-container">
                  <img
                    src={labData.find(lab => lab.id === selectedLab)?.image || '/assets/images/default-lab.jpg'}
                    alt="Lab"
                    className="lab-image"
                  />
                </div>
                <div className="lab-info">
                  <h3>{labData.find(lab => lab.id === selectedLab)?.name}</h3>
                  <p>Lab ID: {selectedLab}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Reports Modal */}
      <div className="modal-overlay" style={{ display: showReportsModal ? 'flex' : 'none' }}>
        <div className="reports-modal">
          <div className="reports-header">
            <h2 className="modal-title">All Lab Reports</h2>
            <button className="modal-close" onClick={closeReportsModal}>×</button>
          </div>

          <div className="reports-content">
            <div className="reports-search-container">
              <input
                type="text"
                placeholder="Search reports..."
                value={reportsSearchTerm}
                onChange={(e) => setReportsSearchTerm(e.target.value)}
                className="reports-search-input"
              />
            </div>

            <div className="reports-table-container">
              <table className="reports-table">
                <thead>
                  <tr>
                    <th>Lab Name</th>
                    <th>Report Name</th>
                    <th>Upload Date</th>
                    <th>Upload Time</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {getFilteredReports().map((report, index) => (
                    <tr key={report.id || index}>
                      <td>{report.labName}</td>
                      <td>{report.fileName}</td>
                      <td>
                        {new Date(
                          report.exactUploadTime?.timestamp || 
                          report.uploadDate || 
                          report.updateDate || 
                          new Date()
                        ).toLocaleDateString()}
                      </td>
                      <td>
                        {new Date(
                          report.exactUploadTime?.timestamp || 
                          report.uploadDate || 
                          report.updateDate || 
                          new Date()
                        ).toLocaleTimeString()}
                      </td>
                      <td>
                        <button 
                          className="view-report-button"
                          onClick={() => handleViewReport(report, report.labType)}
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" className="button-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                            <circle cx="12" cy="12" r="3"></circle>
                          </svg>
                          View
                        </button>
                      </td>
                    </tr>
                  ))}
                  {getFilteredReports().length === 0 && (
                    <tr>
                      <td colSpan="5" className="text-center py-4">
                        No reports found
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SupervisorDashboard;          
          
                            