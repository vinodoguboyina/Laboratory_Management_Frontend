// import React, { useState, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';

// const RadiologyReports = () => {
//   const navigate = useNavigate();
//   const [reports, setReports] = useState([]);
  
//   // Authentication check
//   useEffect(() => {
//     // Check if user is logged in
//     const user = localStorage.getItem('user');
//     if (!user) {
//       // If not logged in, redirect to login page
//       navigate('/login');
//     } else {
//       // Check if user is a Radiology operator
//       const userData = JSON.parse(user);
//       if (userData.employee_status !== 'operator_radiology') {
//         // If not a Radiology operator, redirect based on role
//         if (userData.employee_status === 'supervisor') {
//           navigate('/');
//         } else {
//           // For other operators, redirect to login
//           navigate('/login');
//         }
//       }
//     }
//   }, [navigate]);

//   // Fetch reports data from API
//   useEffect(() => {
//     // This would be replaced with an actual API call
//     // For now, we'll use an empty array to remove dummy data
//     setReports([]);
//   }, []);
  
//   // Handle logout
//   const handleLogout = () => {
//     localStorage.removeItem('user');
//     navigate('/login');
//   };
  
//   // Handle back button click
//   const handleBack = () => {
//     navigate('/radiology-dashboard');
//   };
  
//   // Handle view report
//   const handleViewReport = (report) => {
//     // Store the report data in localStorage to access it in the RadiologyReport component
//     localStorage.setItem('currentReport', JSON.stringify(report));
//     navigate(`/radiology-report/${report.id}`);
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

//           .page-header {
//             display: flex;
//             justify-content: space-between;
//             align-items: center;
//             margin-bottom: 2rem;
//           }

//           .page-title {
//             font-size: 1.875rem;
//             font-weight: bold;
//             background: linear-gradient(to right, #2563eb, #7c3aed);
//             -webkit-background-clip: text;
//             -webkit-text-fill-color: transparent;
//             background-clip: text;
//             color: transparent;
//           }

//           .back-button {
//             display: flex;
//             align-items: center;
//             gap: 0.5rem;
//             background-color: #3b82f6;
//             color: white;
//             padding: 0.5rem 1rem;
//             border-radius: 0.5rem;
//             transition: all 0.3s ease;
//             font-weight: 500;
//           }

//           .back-button:hover {
//             background-color: #2563eb;
//             transform: translateX(-2px);
//           }

//           .back-icon {
//             width: 1.25rem;
//             height: 1.25rem;
//           }

//           /* Reports grid - Updated styling */
//           .reports-grid {
//             display: grid;
//             grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
//             gap: 1.5rem;
//           }

//           .report-card {
//             background-color: white;
//             border-radius: 1rem;
//             box-shadow: 0 4px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
//             overflow: hidden;
//             transition: all 0.3s ease;
//             border: 1px solid #e5e7eb;
//             height: 100%;
//             display: flex;
//             flex-direction: column;
//           }

//           .report-card:hover {
//             transform: translateY(-5px);
//             box-shadow: 0 15px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
//             border-color: #93c5fd;
//           }

//           .report-header {
//             padding: 1.25rem;
//             background: linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%);
//             border-bottom: 1px solid #e5e7eb;
//           }

//           .report-title {
//             font-size: 1.25rem;
//             font-weight: 600;
//             color: #1e40af;
//             margin-bottom: 0.75rem;
//           }

//           .report-body {
//             padding: 1.25rem;
//             flex-grow: 1;
//           }

//           .report-info {
//             display: flex;
//             flex-direction: column;
//             gap: 0.75rem;
//             margin-bottom: 1rem;
//           }

//           .report-info-item {
//             display: flex;
//             justify-content: space-between;
//             font-size: 0.875rem;
//             align-items: center;
//           }

//           .report-info-label {
//             color: #6b7280;
//             font-weight: 500;
//           }

//           .report-info-value {
//             color: #1f2937;
//             font-weight: 500;
//           }

//           .report-footer {
//             padding: 1.25rem;
//             border-top: 1px solid #e5e7eb;
//             display: flex;
//             justify-content: space-between;
//             align-items: center;
//             background-color: #f9fafb;
//           }

//           .report-update-date {
//             color: #6b7280;
//             font-size: 0.875rem;
//           }

//           .view-button {
//             background-color: #4f46e5;
//             color: white;
//             font-weight: 500;
//             padding: 0.5rem 1rem;
//             border-radius: 0.5rem;
//             display: flex;
//             align-items: center;
//             gap: 0.5rem;
//             transition: all 0.3s ease;
//           }

//           .view-button:hover {
//             background-color: #4338ca;
//             transform: scale(1.05);
//           }

//           .view-icon {
//             width: 1rem;
//             height: 1rem;
//           }

//           .no-reports-message {
//             grid-column: 1 / -1;
//             text-align: center;
//             padding: 3rem 0;
//             color: #6b7280;
//             font-size: 1rem;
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
//                   <path fillRule="evenodd" d="M3 3a1 1 0 00-1 1v12a1 1 0 001 1h12a1 1 0 001-1V4a1 1 0 00-1-1H3zm5 4a1 1 0 011-1h2a1 1 0 110 2H9a1 1 0 01-1-1zm0 4a1 1 0 011-1h2a1 1 0 110 2H9a1 1 0 01-1-1z" clipRule="evenodd" />
//                 </svg>
//                 Logout
//               </button>
//             </div>
//           </div>
//         </div>
//       </nav>

//       {/* Main Content */}
//       <div className="main-container">
//         <div className="page-header">
//           <h1 className="page-title">Radiology Test Reports</h1>
//           <button className="back-button" onClick={handleBack}>
//             <svg className="back-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path>
//             </svg>
//             Back to Dashboard
//           </button>
//         </div>

//         {/* Reports Grid */}
//         <div className="reports-grid">
//           {reports.length > 0 ? (
//             reports.map(report => (
//               <div key={report.id} className="report-card">
//                 <div className="report-header">
//                   <h3 className="report-title">{report.title}</h3>
//                 </div>
//                 <div className="report-body">
//                   <div className="report-info">
//                     <div className="report-info-item">
//                       <span className="report-info-label">Update Time:</span>
//                       <span className="report-info-value">{report.updateDate}</span>
//                     </div>
//                   </div>
//                 </div>
//                 <div className="report-footer">
//                   <div className="report-update-date">
//                     {report.updateDate}
//                   </div>
//                   <button 
//                     className="view-button"
//                     onClick={() => handleViewReport(report)}
//                   >
//                     <svg className="view-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
//                     </svg>
//                     View Report
//                   </button>
//                 </div>
//               </div>
//             ))
//           ) : (
//             <div className="no-reports-message">
//               No reports available at this time.
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };
    
// export default RadiologyReports;


































// import React, { useState, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';

// const RadiologyReports = () => {
//   const navigate = useNavigate();
//   const [reports, setReports] = useState([]);
  
//   // Authentication check
//   useEffect(() => {
//     // Check if user is logged in
//     const user = localStorage.getItem('user');
//     if (!user) {
//       // If not logged in, redirect to login page
//       navigate('/login');
//     } else {
//       // Check if user is a Radiology operator
//       const userData = JSON.parse(user);
//       if (userData.employee_status !== 'operator_radiology') {
//         // If not a Radiology operator, redirect based on role
//         if (userData.employee_status === 'supervisor') {
//           navigate('/');
//         } else {
//           // For other operators, redirect to login
//           navigate('/login');
//         }
//       }
//     }
//   }, [navigate]);

//   // Fetch reports data from localStorage
//   useEffect(() => {
//     const savedReports = localStorage.getItem('radiologyReports');
//     if (savedReports) {
//       setReports(JSON.parse(savedReports));
//     }
//   }, []);
  
//   // Handle logout
//   const handleLogout = () => {
//     localStorage.removeItem('user');
//     navigate('/login');
//   };
  
//   // Handle back button click
//   const handleBack = () => {
//     navigate('/radiology-dashboard');
//   };
  
//   // Handle view report
//   const handleViewReport = (report) => {
//     // Store the report data in localStorage to access it in the RadiologyReport component
//     localStorage.setItem('currentReport', JSON.stringify(report));
//     navigate(`/radiology-report/${report.id}`);
//   };
  
//   // Handle edit report
//   const handleEditReport = (report) => {
//     // Store the report data to access it in the RadiologyForm component
//     localStorage.setItem('editReport', JSON.stringify(report));
//     navigate('/radiology-form');
//   };

//   // Handle delete report
//   const handleDeleteReport = (reportId) => {
//     // Filter out the report with the given ID
//     const updatedReports = reports.filter(report => report.id !== reportId);
    
//     // Update state
//     setReports(updatedReports);
    
//     // Update localStorage
//     localStorage.setItem('radiologyReports', JSON.stringify(updatedReports));
//   };
  
//   // Format date and time with proper timezone handling
//   const formatDateTime = (dateTimeString) => {
//     if (!dateTimeString) return 'N/A';
    
//     const date = new Date(dateTimeString);
//     if (isNaN(date.getTime())) return dateTimeString; // Return original if invalid
    
//     // Use the browser's timezone for display (this will respect the user's local time)
//     const formattedDate = date.toLocaleDateString('en-US', {
//       year: 'numeric',
//       month: '2-digit',
//       day: '2-digit'
//     });
    
//     const formattedTime = date.toLocaleTimeString('en-US', {
//       hour: '2-digit',
//       minute: '2-digit',
//       hour12: true
//     });
    
//     return `${formattedDate} at ${formattedTime}`;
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

//           .page-header {
//             display: flex;
//             justify-content: space-between;
//             align-items: center;
//             margin-bottom: 2rem;
//           }

//           .page-title {
//             font-size: 1.875rem;
//             font-weight: bold;
//             background: linear-gradient(to right, #2563eb, #7c3aed);
//             -webkit-background-clip: text;
//             -webkit-text-fill-color: transparent;
//             background-clip: text;
//             color: transparent;
//           }

//           .back-button {
//             display: flex;
//             align-items: center;
//             gap: 0.5rem;
//             background-color: #3b82f6;
//             color: white;
//             padding: 0.5rem 1rem;
//             border-radius: 0.5rem;
//             transition: all 0.3s ease;
//             font-weight: 500;
//           }

//           .back-button:hover {
//             background-color: #2563eb;
//             transform: translateX(-2px);
//           }

//           .back-icon {
//             width: 1.25rem;
//             height: 1.25rem;
//           }

//           /* Reports grid - Updated styling */
//           .reports-grid {
//             display: grid;
//             grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
//             gap: 1.5rem;
//           }

//           .report-card {
//             background-color: white;
//             border-radius: 1rem;
//             box-shadow: 0 4px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
//             overflow: hidden;
//             transition: all 0.3s ease;
//             border: 1px solid #e5e7eb;
//             height: 100%;
//             display: flex;
//             flex-direction: column;
//           }

//           .report-card:hover {
//             transform: translateY(-5px);
//             box-shadow: 0 15px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
//             border-color: #93c5fd;
//           }

//           .report-header {
//             padding: 1.25rem;
//             background: linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%);
//             border-bottom: 1px solid #e5e7eb;
//             display: flex;
//             justify-content: space-between;
//             align-items: flex-start;
//           }

//           .report-title {
//             font-size: 1.25rem;
//             font-weight: 600;
//             color: #1e40af;
//             margin-bottom: 0.75rem;
//             word-break: break-word;
//             flex-grow: 1;
//             padding-right: 0.5rem;
//           }

//           .delete-button {
//             background-color: #ef4444;
//             color: white;
//             border-radius: 0.375rem;
//             padding: 0.375rem;
//             display: flex;
//             align-items: center;
//             justify-content: center;
//             transition: all 0.3s ease;
//             flex-shrink: 0;
//           }

//           .delete-button:hover {
//             background-color: #dc2626;
//             transform: scale(1.1);
//           }

//           .delete-icon {
//             width: 1rem;
//             height: 1rem;
//           }

//           .report-body {
//             padding: 1.25rem;
//             flex-grow: 1;
//           }

//           .report-info {
//             display: flex;
//             flex-direction: column;
//             gap: 0.75rem;
//           }

//           .report-info-item {
//             display: flex;
//             flex-direction: column;
//             font-size: 0.875rem;
//           }

//           .report-info-label {
//             color: #6b7280;
//             font-weight: 500;
//             margin-bottom: 0.25rem;
//           }

//           .report-info-value {
//             color: #1f2937;
//             font-weight: 500;
//           }

//           .report-footer {
//             padding: 1.25rem;
//             border-top: 1px solid #e5e7eb;
//             display: flex;
//             justify-content: flex-end;
//             align-items: center;
//             background-color: #f9fafb;
//             gap: 0.5rem;
//           }

//           .button-group {
//             display: flex;
//             gap: 0.5rem;
//           }

//           .view-button, .edit-button {
//             font-weight: 500;
//             padding: 0.5rem 1rem;
//             border-radius: 0.5rem;
//             display: flex;
//             align-items: center;
//             gap: 0.5rem;
//             transition: all 0.3s ease;
//           }

//           .view-button {
//             background-color: #4f46e5;
//             color: white;
//           }

//           .edit-button {
//             background-color: #10b981;
//             color: white;
//           }

//           .view-button:hover {
//             background-color: #4338ca;
//             transform: scale(1.05);
//           }

//           .edit-button:hover {
//             background-color: #059669;
//             transform: scale(1.05);
//           }

//           .view-icon, .edit-icon {
//             width: 1rem;
//             height: 1rem;
//           }

//           .no-reports-message {
//             grid-column: 1 / -1;
//             text-align: center;
//             padding: 3rem 0;
//             color: #6b7280;
//             font-size: 1rem;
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
//                   <path fillRule="evenodd" d="M3 3a1 1 0 00-1 1v12a1 1 0 001 1h12a1 1 0 001-1V4a1 1 0 00-1-1H3zm5 4a1 1 0 011-1h2a1 1 0 110 2H9a1 1 0 01-1-1zm0 4a1 1 0 011-1h2a1 1 0 110 2H9a1 1 0 01-1-1z" clipRule="evenodd" />
//                 </svg>
//                 Logout
//               </button>
//             </div>
//           </div>
//         </div>
//       </nav>

//       {/* Main Content */}
//       <div className="main-container">
//         <div className="page-header">
//           <h1 className="page-title">Radiology Test Reports</h1>
//           <button className="back-button" onClick={handleBack}>
//             <svg className="back-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path>
//             </svg>
//             Back to Dashboard
//           </button>
//         </div>

//         {/* Reports Grid */}
//         <div className="reports-grid">
//           {reports.length > 0 ? (
//             reports.map(report => (
//               <div key={report.id} className="report-card">
//                 <div className="report-header">
//                   <h3 className="report-title">{report.title}</h3>
//                   <button 
//                     className="delete-button"
//                     onClick={() => handleDeleteReport(report.id)}
//                     title="Delete Report"
//                   >
//                     <svg className="delete-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
//                     </svg>
//                   </button>
//                 </div>
//                 <div className="report-body">
//                   <div className="report-info">
//                     <div className="report-info-item">
//                       <span className="report-info-label">Upload Date & Time:</span>
//                       <span className="report-info-value">{formatDateTime(report.uploadDateTime || report.updateDate)}</span>
//                     </div>
//                   </div>
//                 </div>
//                 <div className="report-footer">
//                   <div className="button-group">
//                     <button 
//                       className="edit-button"
//                       onClick={() => handleEditReport(report)}
//                     >
//                       <svg className="edit-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
//                       </svg>
//                       Edit
//                     </button>
//                     <button 
//                       className="view-button"
//                       onClick={() => handleViewReport(report)}
//                     >
//                       <svg className="view-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
//                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
//                       </svg>
//                       View
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             ))
//           ) : (
//             <div className="no-reports-message">
//               No reports available at this time. Upload PDF reports from the dashboard.
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };
    
// export default RadiologyReports;
















// import React, { useState, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';

// const RadiologyReports = () => {
//   const navigate = useNavigate();
//   const [reports, setReports] = useState([]);
//   const [searchTerm, setSearchTerm] = useState('');
//   const [sortConfig, setSortConfig] = useState({ key: 'uploadDate', direction: 'descending' });
  
//   // Authentication check
//   useEffect(() => {
//     // Check if user is logged in
//     const user = localStorage.getItem('user');
//     if (!user) {
//       // If not logged in, redirect to login page
//       navigate('/login');
//     } else {
//       // Check if user is a Radiology operator
//       const userData = JSON.parse(user);
//       if (userData.employee_status !== 'operator_radiology' && userData.employee_status !== 'supervisor') {
//         // If not a Radiology operator or supervisor, redirect based on role
//         navigate('/login');
//       }
//     }
//   }, [navigate]);

//   // Fetch reports data from localStorage
//   useEffect(() => {
//     const loadReports = () => {
//       const savedReports = localStorage.getItem('radiologyReports');
//       if (savedReports) {
//         setReports(JSON.parse(savedReports));
//       }
//     };
    
//     loadReports();
    
//     // Set up storage event listener to update in real-time
//     const handleStorageChange = (e) => {
//       if (e.key === 'radiologyReports') {
//         loadReports();
//       }
//     };
    
//     window.addEventListener('storage', handleStorageChange);
    
//     return () => {
//       window.removeEventListener('storage', handleStorageChange);
//     };
//   }, []);
  
//   // Handle sort requests
//   const requestSort = (key) => {
//     let direction = 'ascending';
//     if (sortConfig.key === key && sortConfig.direction === 'ascending') {
//       direction = 'descending';
//     }
//     setSortConfig({ key, direction });
//   };
  
//   // Get sorted reports
//   const sortedReports = React.useMemo(() => {
//     const sortableReports = [...reports];
//     if (sortConfig.key) {
//       sortableReports.sort((a, b) => {
//         // Special case for exactUploadTime
//         if (sortConfig.key === 'exactUploadTime' && a.exactUploadTime && b.exactUploadTime) {
//           const aValue = a.exactUploadTime.timestamp;
//           const bValue = b.exactUploadTime.timestamp;
//           return sortConfig.direction === 'ascending' ? aValue - bValue : bValue - aValue;
//         }
        
//         // Handle nested properties like 'updateDate' or 'uploadDate'
//         const aValue = a[sortConfig.key] || '';
//         const bValue = b[sortConfig.key] || '';
        
//         if (aValue < bValue) {
//           return sortConfig.direction === 'ascending' ? -1 : 1;
//         }
//         if (aValue > bValue) {
//           return sortConfig.direction === 'ascending' ? 1 : -1;
//         }
//         return 0;
//       });
//     }
//     return sortableReports;
//   }, [reports, sortConfig]);
  
//   // Filter reports based on search term
//   const filteredReports = sortedReports.filter(report => {
//     const searchFields = [
//       report.title || '',
//       report.reportNo || '',
//       report.customerName || '',
//       report.uploadDate || ''
//     ];
    
//     return searchFields.some(field => 
//       field.toLowerCase().includes(searchTerm.toLowerCase())
//     );
//   });
  
//   // Handle logout
//   const handleLogout = () => {
//     localStorage.removeItem('user');
//     navigate('/login');
//   };
  
//   // Handle back button click
//   const handleBack = () => {
//     navigate('/radiology-dashboard');
//   };
  
//   // Handle view report
//   const handleViewReport = (report) => {
//     // Store the report data in localStorage to access it in the RadiologyReport component
//     localStorage.setItem('currentReport', JSON.stringify(report));
//     navigate(`/radiology-report/${report.id}`);
//   };
  
//   // Handle edit report
//   const handleEditReport = (report) => {
//     // Store the report data to access it in the RadiologyForm component
//     localStorage.setItem('editReport', JSON.stringify(report));
//     navigate('/radiology-form');
//   };

//   // Handle delete report
//   const handleDeleteReport = (reportId) => {
//     // Add confirmation dialog
//     if (!window.confirm('Are you sure you want to delete this report?')) {
//       return;
//     }
    
//     // Filter out the report with the given ID
//     const updatedReports = reports.filter(report => report.id !== reportId);
    
//     // Update state
//     setReports(updatedReports);
    
//     // Update localStorage
//     localStorage.setItem('radiologyReports', JSON.stringify(updatedReports));
    
//     // Trigger storage event for real-time updates in other components
//     window.dispatchEvent(new Event('storage'));
//   };
  
//   // Format date and time with proper timezone handling
//   const formatDateTime = (dateTimeString, exactTimeObj) => {
//     if (!dateTimeString) return 'N/A';
    
//     // If we have exact time information, use that for more accurate display
//     if (exactTimeObj && exactTimeObj.timestamp) {
//       try {
//         const date = new Date(exactTimeObj.timestamp);
        
//         // Format date
//         const formattedDate = date.toLocaleDateString('en-US', {
//           year: 'numeric',
//           month: '2-digit',
//           day: '2-digit'
//         });
        
//         // Format time with seconds for more precision
//         const formattedTime = date.toLocaleTimeString('en-US', {
//           hour: '2-digit',
//           minute: '2-digit',
//           second: '2-digit',
//           hour12: true
//         });
        
//         return `${formattedDate} at ${formattedTime}`;
//       } catch (error) {
//         console.error('Error formatting exact time:', error);
//         // Fall back to standard formatting if there's an error
//       }
//     }
    
//     // Standard formatting if exact time object is not available
//     try {
//       const date = new Date(dateTimeString);
//       if (isNaN(date.getTime())) return dateTimeString; // Return original if invalid
      
//       // Use the browser's timezone for display (this will respect the user's local time)
//       const formattedDate = date.toLocaleDateString('en-US', {
//         year: 'numeric',
//         month: '2-digit',
//         day: '2-digit'
//       });
      
//       const formattedTime = date.toLocaleTimeString('en-US', {
//         hour: '2-digit',
//         minute: '2-digit',
//         second: '2-digit', // Include seconds for more precision
//         hour12: true
//       });
      
//       return `${formattedDate} at ${formattedTime}`;
//     } catch (error) {
//       console.error('Error formatting date:', error);
//       return dateTimeString || 'N/A';
//     }
//   };
  
//   // Determine if a report is new (uploaded within the last 24 hours)
//   const isReportNew = (report) => {
//     // Use exact time if available
//     if (report.exactUploadTime && report.exactUploadTime.timestamp) {
//       const now = new Date();
//       const diffTime = Math.abs(now.getTime() - report.exactUploadTime.timestamp);
//       const diffHours = diffTime / (1000 * 60 * 60);
//       return diffHours < 24;
//     }
    
//     // Fall back to uploadDate if exactUploadTime is not available
//     const reportDate = new Date(report.uploadDate || report.updateDate);
//     const now = new Date();
//     const diffTime = Math.abs(now - reportDate);
//     const diffHours = diffTime / (1000 * 60 * 60);
//     return diffHours < 24;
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

//           .header-container {
//             display: flex;
//             justify-content: space-between;
//             align-items: center;
//             margin-bottom: 1.5rem;
//           }

//           .page-title {
//             font-size: 1.875rem;
//             font-weight: bold;
//             background: linear-gradient(to right, #2563eb, #7c3aed);
//             -webkit-background-clip: text;
//             -webkit-text-fill-color: transparent;
//             background-clip: text;
//             color: transparent;
//           }

//           .back-button {
//             display: flex;
//             align-items: center;
//             gap: 0.5rem;
//             background-color: #3b82f6;
//             color: white;
//             padding: 0.5rem 1rem;
//             border-radius: 0.5rem;
//             transition: all 0.3s ease;
//             font-weight: 500;
//           }

//           .back-button:hover {
//             background-color: #2563eb;
//             transform: translateX(-2px);
//           }

//           .back-icon {
//             width: 1.25rem;
//             height: 1.25rem;
//           }

//           .search-container {
//             position: relative;
//             width: 100%;
//             max-width: 24rem;
//           }

//           .search-input {
//             width: 100%;
//             padding: 0.5rem 1rem 0.5rem 2.5rem;
//             border: 1px solid #d1d5db;
//             border-radius: 0.5rem;
//             font-size: 0.875rem;
//           }

//           .search-icon {
//             position: absolute;
//             left: 0.75rem;
//             top: 50%;
//             transform: translateY(-50%);
//             color: #6b7280;
//             width: 1rem;
//             height: 1rem;
//           }

//           /* Reports grid - Updated styling */
//           .reports-grid {
//             display: grid;
//             grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
//             gap: 1.5rem;
//           }

//           .report-card {
//             background-color: white;
//             border-radius: 1rem;
//             box-shadow: 0 4px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
//             overflow: hidden;
//             transition: all 0.3s ease;
//             border: 1px solid #e5e7eb;
//             height: 100%;
//             display: flex;
//             flex-direction: column;
//           }

//           .report-card:hover {
//             transform: translateY(-5px);
//             box-shadow: 0 15px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
//             border-color: #93c5fd;
//           }

//           .report-header {
//             padding: 1.25rem;
//             background: linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%);
//             border-bottom: 1px solid #e5e7eb;
//             display: flex;
//             justify-content: space-between;
//             align-items: flex-start;
//           }

//           .report-title {
//             font-size: 1.25rem;
//             font-weight: 600;
//             color: #1e40af;
//             margin-bottom: 0.75rem;
//             word-break: break-word;
//             flex-grow: 1;
//             padding-right: 0.5rem;
//             position: relative;
//           }

//           .delete-button {
//             background-color: #ef4444;
//             color: white;
//             border-radius: 0.375rem;
//             padding: 0.375rem;
//             display: flex;
//             align-items: center;
//             justify-content: center;
//             transition: all 0.3s ease;
//             flex-shrink: 0;
//           }

//           .delete-button:hover {
//             background-color: #dc2626;
//             transform: scale(1.1);
//           }

//           .delete-icon {
//             width: 1rem;
//             height: 1rem;
//           }

//           .report-body {
//             padding: 1.25rem;
//             flex-grow: 1;
//           }

//           .report-info {
//             display: flex;
//             flex-direction: column;
//             gap: 0.75rem;
//           }

//           .report-info-item {
//             display: flex;
//             flex-direction: column;
//             font-size: 0.875rem;
//           }

//           .report-info-label {
//             color: #6b7280;
//             font-weight: 500;
//             margin-bottom: 0.25rem;
//           }

//           .report-info-value {
//             color: #1f2937;
//             font-weight: 500;
//           }

//           .report-footer {
//             padding: 1.25rem;
//             border-top: 1px solid #e5e7eb;
//             display: flex;
//             justify-content: flex-end;
//             align-items: center;
//             background-color: #f9fafb;
//             gap: 0.5rem;
//           }

//           .button-group {
//             display: flex;
//             gap: 0.5rem;
//           }

//           .view-button, .edit-button {
//             font-weight: 500;
//             padding: 0.5rem 1rem;
//             border-radius: 0.5rem;
//             display: flex;
//             align-items: center;
//             gap: 0.5rem;
//             transition: all 0.3s ease;
//           }

//           .view-button {
//             background-color: #4f46e5;
//             color: white;
//           }

//           .edit-button {
//             background-color: #10b981;
//             color: white;
//           }

//           .view-button:hover {
//             background-color: #4338ca;
//             transform: scale(1.05);
//           }

//           .edit-button:hover {
//             background-color: #059669;
//             transform: scale(1.05);
//           }

//           .view-icon, .edit-icon {
//             width: 1rem;
//             height: 1rem;
//           }

//           .no-reports-message {
//             grid-column: 1 / -1;
//             text-align: center;
//             padding: 3rem 0;
//             color: #6b7280;
//             font-size: 1rem;
//           }
          
//           .new-badge {
//             position: absolute;
//             top: -0.5rem;
//             right: -0.5rem;
//             background-color: #f59e0b;
//             color: white;
//             font-size: 0.65rem;
//             font-weight: 600;
//             padding: 0.15rem 0.4rem;
//             border-radius: 9999px;
//             box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
//           }
          
//           .timestamp {
//             font-weight: 600;
//             color: #1e40af;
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
//                   <path fillRule="evenodd" d="M3 3a1 1 0 00-1 1v12a1 1 0 001 1h12a1 1 0 001-1V4a1 1 0 00-1-1H3zm5 4a1 1 0 011-1h2a1 1 0 110 2H9a1 1 0 01-1-1zm0 4a1 1 0 011-1h2a1 1 0 110 2H9a1 1 0 01-1-1z" clipRule="evenodd" />
//                 </svg>
//                 Logout
//               </button>
//             </div>
//           </div>
//         </div>
//       </nav>

//       {/* Main Content */}
//       <div className="main-container">
//         <div className="header-container">
//           <h1 className="page-title">Radiology Test Reports</h1>
          
//           <div className="search-container">
//             <svg xmlns="http://www.w3.org/2000/svg" className="search-icon" viewBox="0 0 20 20" fill="currentColor">
//               <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
//             </svg>
//             <input
//               type="text"
//               placeholder="Search reports..."
//               className="search-input"
//               value={searchTerm}
//               onChange={(e) => setSearchTerm(e.target.value)}
//             />
//           </div>
          
//           <button className="back-button" onClick={handleBack}>
//             <svg className="back-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path>
//             </svg>
//             Back to Dashboard
//           </button>
//         </div>

//         {/* Reports Grid */}
//         <div className="reports-grid">
//           {filteredReports.length > 0 ? (
//             filteredReports.map(report => {
//               const isNew = isReportNew(report);
              
//               return (
//                 <div key={report.id} className="report-card">
//                   <div className="report-header">
//                     <h3 className="report-title">
//                       {report.title}
//                       {isNew && <span className="new-badge">New</span>}
//                     </h3>
//                     <button 
//                       className="delete-button"
//                       onClick={() => handleDeleteReport(report.id)}
//                       title="Delete Report"
//                     >
//                       <svg className="delete-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
//                       </svg>
//                     </button>
//                   </div>
//                   <div className="report-body">
//                     <div className="report-info">
//                       <div className="report-info-item">
//                         <span className="report-info-label">Report Number:</span>
//                         <span className="report-info-value">{report.reportNo || 'N/A'}</span>
//                       </div>
                      
//                       <div className="report-info-item">
//                         <span className="report-info-label">Customer:</span>
//                         <span className="report-info-value">{report.customerName || 'N/A'}</span>
//                       </div>
                      
//                       <div className="report-info-item">
//                         <span className="report-info-label">Upload Date & Time:</span>
//                         <span className="report-info-value timestamp">
//                           {formatDateTime(report.uploadDate || report.updateDate, report.exactUploadTime)}
//                         </span>
//                       </div>
//                     </div>
//                   </div>
//                   <div className="report-footer">
//                     <div className="button-group">
//                       <button 
//                         className="edit-button"
//                         onClick={() => handleEditReport(report)}
//                       >
//                         <svg className="edit-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
//                         </svg>
//                         Edit
//                       </button>
//                       <button 
//                         className="view-button"
//                         onClick={() => handleViewReport(report)}
//                       >
//                         <svg className="view-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
//                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
//                         </svg>
//                         View
//                       </button>
//                     </div>
//                   </div>
//                 </div>
//               );
//             })
//           ) : (
//             <div className="no-reports-message">
//               No reports available at this time. Upload PDF reports from the dashboard.
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default RadiologyReports;




























import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const RadiologyReports = () => {
  const navigate = useNavigate();
  const [reports, setReports] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortConfig, setSortConfig] = useState({ key: 'uploadDate', direction: 'descending' });
  
  // Authentication check
  useEffect(() => {
    // Check if user is logged in
    const user = localStorage.getItem('user');
    if (!user) {
      // If not logged in, redirect to login page
      navigate('/login');
    } else {
      // Check if user is a Radiology operator
      const userData = JSON.parse(user);
      if (userData.employee_status !== 'operator_radiology' && userData.employee_status !== 'supervisor') {
        // If not a Radiology operator or supervisor, redirect based on role
        navigate('/login');
      }
    }
  }, [navigate]);

  // Fetch reports data from localStorage
  useEffect(() => {
    const loadReports = () => {
      const savedReports = localStorage.getItem('radiologyReports');
      if (savedReports) {
        setReports(JSON.parse(savedReports));
      }
    };
    
    loadReports();
    
    // Set up storage event listener to update in real-time
    const handleStorageChange = (e) => {
      if (e.key === 'radiologyReports') {
        loadReports();
      }
    };
    
    window.addEventListener('storage', handleStorageChange);
    
    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);
  
  // Handle sort requests - now actually used in the table header click handlers
  // const requestSort = (key) => {
  //   let direction = 'ascending';
  //   if (sortConfig.key === key && sortConfig.direction === 'ascending') {
  //     direction = 'descending';
  //   }
  //   setSortConfig({ key, direction });
  // };


  // eslint-disable-next-line
  const requestSort = (key) => {
    let direction = 'ascending';
    if (sortConfig.key === key && sortConfig.direction === 'ascending') {
      direction = 'descending';
    }
    setSortConfig({ key, direction });
  };


  
  // Get sorted reports
  const sortedReports = React.useMemo(() => {
    const sortableReports = [...reports];
    if (sortConfig.key) {
      sortableReports.sort((a, b) => {
        // Check for exactUploadTime - improved handling
        if (sortConfig.key === 'uploadDate' || sortConfig.key === 'updateDate') {
          // First try to use exactUploadTime if available
          if (a.exactUploadTime && a.exactUploadTime.timestamp && 
              b.exactUploadTime && b.exactUploadTime.timestamp) {
            const aValue = new Date(a.exactUploadTime.timestamp).getTime();
            const bValue = new Date(b.exactUploadTime.timestamp).getTime();
            return sortConfig.direction === 'ascending' ? aValue - bValue : bValue - aValue;
          }
          
          // Fall back to string date comparison
          const aValue = new Date(a[sortConfig.key] || '').getTime();
          const bValue = new Date(b[sortConfig.key] || '').getTime();
          return sortConfig.direction === 'ascending' ? aValue - bValue : bValue - aValue;
        }
        
        // Handle other properties
        const aValue = a[sortConfig.key] || '';
        const bValue = b[sortConfig.key] || '';
        
        if (aValue < bValue) {
          return sortConfig.direction === 'ascending' ? -1 : 1;
        }
        if (aValue > bValue) {
          return sortConfig.direction === 'ascending' ? 1 : -1;
        }
        return 0;
      });
    }
    return sortableReports;
  }, [reports, sortConfig]);
  
  // Filter reports based on search term
  const filteredReports = sortedReports.filter(report => {
    const searchFields = [
      report.title || '',
      report.reportNo || '',
      report.customerName || '',
      report.uploadDate || ''
    ];
    
    return searchFields.some(field => 
      field.toLowerCase().includes(searchTerm.toLowerCase())
    );
  });
  
  // Handle logout
  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/login');
  };
  
  // Handle back button click
  const handleBack = () => {
    navigate('/radiology-dashboard');
  };
  
  // Handle view report
  const handleViewReport = (report) => {
    // Store the report data in localStorage to access it in the RadiologyReport component
    localStorage.setItem('currentReport', JSON.stringify(report));
    navigate(`/radiology-report/${report.id}`);
  };
  
  // Handle edit report
  const handleEditReport = (report) => {
    // Store the report data to access it in the RadiologyForm component
    localStorage.setItem('editReport', JSON.stringify(report));
    navigate('/radiology-form');
  };

  // Handle delete report
  const handleDeleteReport = (reportId) => {
    // Add confirmation dialog
    if (!window.confirm('Are you sure you want to delete this report?')) {
      return;
    }
    
    // Filter out the report with the given ID
    const updatedReports = reports.filter(report => report.id !== reportId);
    
    // Update state
    setReports(updatedReports);
    
    // Update localStorage
    localStorage.setItem('radiologyReports', JSON.stringify(updatedReports));
    
    // Trigger storage event for real-time updates in other components
    window.dispatchEvent(new Event('storage'));
  };
  
  // Improved format date and time function with proper timezone handling
  // Format date and time with proper timezone handling
  const formatDateTime = (dateTimeString, exactTimeObj) => {
    // First try to use exactUploadTime if available
    if (exactTimeObj && exactTimeObj.timestamp) {
      try {
        // Ensure timestamp is handled as a number if it's stored as string
        const timestamp = typeof exactTimeObj.timestamp === 'string' 
          ? parseInt(exactTimeObj.timestamp, 10) 
          : exactTimeObj.timestamp;
          
        if (isNaN(timestamp)) throw new Error('Invalid timestamp');
        
        const date = new Date(timestamp);
        
        // Format date
        const formattedDate = date.toLocaleDateString('en-US', {
          year: 'numeric',
          month: '2-digit',
          day: '2-digit'
        });
        
        // Format time with seconds for more precision
        const formattedTime = date.toLocaleTimeString('en-US', {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true
        });
        
        return `${formattedDate} at ${formattedTime}`;
      } catch (error) {
        console.error('Error formatting exact time:', error);
        // Fall back to standard formatting if there's an error
      }
    }
    
    // Fallback to dateTimeString if exactTimeObj is not available or invalid
    try {
      const date = new Date(dateTimeString);
      if (isNaN(date.getTime())) return dateTimeString; // Return original if invalid
      
      // Use the browser's timezone for display
      const formattedDate = date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit'
      });
      
      const formattedTime = date.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
      });
      
      return `${formattedDate} at ${formattedTime}`;
    } catch (error) {
      console.error('Error formatting date:', error);
      return dateTimeString || 'N/A';
    }
  };
  // Improved function to determine if a report is new (uploaded within the last 24 hours)
  const isReportNew = (report) => {
    // Check if we have exactUploadTime with timestamp
    if (report.exactUploadTime && report.exactUploadTime.timestamp) {
      try {
        // Ensure timestamp is handled as a number if it's stored as string
        const timestamp = typeof report.exactUploadTime.timestamp === 'string' 
          ? parseInt(report.exactUploadTime.timestamp, 10) 
          : report.exactUploadTime.timestamp;
          
        if (isNaN(timestamp)) throw new Error('Invalid timestamp');
        
        const now = new Date();
        const diffTime = Math.abs(now.getTime() - timestamp);
        const diffHours = diffTime / (1000 * 60 * 60);
        return diffHours < 24;
      } catch (error) {
        console.error('Error calculating time difference:', error);
        // Fall back to date string comparison if error
      }
    }
    
    // Fall back to uploadDate if exactUploadTime is not available or invalid
    try {
      const dateString = report.uploadDate || report.updateDate;
      if (!dateString) return false;
      
      const reportDate = new Date(dateString);
      if (isNaN(reportDate.getTime())) return false;
      
      const now = new Date();
      const diffTime = Math.abs(now - reportDate);
      const diffHours = diffTime / (1000 * 60 * 60);
      return diffHours < 24;
    } catch (error) {
      console.error('Error in isReportNew fallback:', error);
      return false;
    }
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

          .header-container {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 1.5rem;
          }

          .page-title {
            font-size: 1.875rem;
            font-weight: bold;
            background: linear-gradient(to right, #2563eb, #7c3aed);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
            color: transparent;
          }

          .back-button {
            display: flex;
            align-items: center;
            gap: 0.5rem;
            background-color: #3b82f6;
            color: white;
            padding: 0.5rem 1rem;
            border-radius: 0.5rem;
            transition: all 0.3s ease;
            font-weight: 500;
          }

          .back-button:hover {
            background-color: #2563eb;
            transform: translateX(-2px);
          }

          .back-icon {
            width: 1.25rem;
            height: 1.25rem;
          }

          .search-container {
            position: relative;
            width: 100%;
            max-width: 24rem;
          }

          .search-input {
            width: 100%;
            padding: 0.5rem 1rem 0.5rem 2.5rem;
            border: 1px solid #d1d5db;
            border-radius: 0.5rem;
            font-size: 0.875rem;
          }

          .search-icon {
            position: absolute;
            left: 0.75rem;
            top: 50%;
            transform: translateY(-50%);
            color: #6b7280;
            width: 1rem;
            height: 1rem;
          }

          /* Reports grid */
          .reports-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
            gap: 1.5rem;
          }

          .report-card {
            background-color: white;
            border-radius: 1rem;
            box-shadow: 0 4px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
            overflow: hidden;
            transition: all 0.3s ease;
            border: 1px solid #e5e7eb;
            height: 100%;
            display: flex;
            flex-direction: column;
          }

          .report-card:hover {
            transform: translateY(-5px);
            box-shadow: 0 15px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
            border-color: #93c5fd;
          }

          .report-header {
            padding: 1.25rem;
            background: linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%);
            border-bottom: 1px solid #e5e7eb;
            display: flex;
            justify-content: space-between;
            align-items: flex-start;
          }

          .report-title {
            font-size: 1.25rem;
            font-weight: 600;
            color: #1e40af;
            margin-bottom: 0.75rem;
            word-break: break-word;
            flex-grow: 1;
            padding-right: 0.5rem;
            position: relative;
          }

          .delete-button {
            background-color: #ef4444;
            color: white;
            border-radius: 0.375rem;
            padding: 0.375rem;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: all 0.3s ease;
            flex-shrink: 0;
          }

          .delete-button:hover {
            background-color: #dc2626;
            transform: scale(1.1);
          }

          .delete-icon {
            width: 1rem;
            height: 1rem;
          }

          .report-body {
            padding: 1.25rem;
            flex-grow: 1;
          }

          .report-info {
            display: flex;
            flex-direction: column;
            gap: 0.75rem;
          }

          .report-info-item {
            display: flex;
            flex-direction: column;
            font-size: 0.875rem;
          }

          .report-info-label {
            color: #6b7280;
            font-weight: 500;
            margin-bottom: 0.25rem;
          }

          .report-info-value {
            color: #1f2937;
            font-weight: 500;
          }

          .report-footer {
            padding: 1.25rem;
            border-top: 1px solid #e5e7eb;
            display: flex;
            justify-content: flex-end;
            align-items: center;
            background-color: #f9fafb;
            gap: 0.5rem;
          }

          .button-group {
            display: flex;
            gap: 0.5rem;
          }

          .view-button, .edit-button {
            font-weight: 500;
            padding: 0.5rem 1rem;
            border-radius: 0.5rem;
            display: flex;
            align-items: center;
            gap: 0.5rem;
            transition: all 0.3s ease;
          }

          .view-button {
            background-color: #4f46e5;
            color: white;
          }

          .edit-button {
            background-color: #10b981;
            color: white;
          }

          .view-button:hover {
            background-color: #4338ca;
            transform: scale(1.05);
          }

          .edit-button:hover {
            background-color: #059669;
            transform: scale(1.05);
          }

          .view-icon, .edit-icon {
            width: 1rem;
            height: 1rem;
          }

          .no-reports-message {
            grid-column: 1 / -1;
            text-align: center;
            padding: 3rem 0;
            color: #6b7280;
            font-size: 1rem;
          }
          
          .new-badge {
            position: absolute;
            top: -0.5rem;
            right: -0.5rem;
            background-color: #f59e0b;
            color: white;
            font-size: 0.65rem;
            font-weight: 600;
            padding: 0.15rem 0.4rem;
            border-radius: 9999px;
            box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
          }
          
          .timestamp {
            font-weight: 600;
            color: #1e40af;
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
        <div className="header-container">
          <h1 className="page-title">Radiology Test Reports</h1>
          
          <div className="search-container">
            <svg xmlns="http://www.w3.org/2000/svg" className="search-icon" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
            </svg>
            <input
              type="text"
              placeholder="Search reports..."
              className="search-input"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <button className="back-button" onClick={handleBack}>
            <svg className="back-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path>
            </svg>
            Back to Dashboard
          </button>
        </div>

        {/* Reports Grid */}
        <div className="reports-grid">
          {filteredReports.length > 0 ? (
            filteredReports.map(report => {
              const isNew = isReportNew(report);
              
              return (
                <div key={report.id} className="report-card">
                  <div className="report-header">
                    <h3 className="report-title">
                      {report.title}
                      {isNew && <span className="new-badge">New</span>}
                    </h3>
                    <button 
                      className="delete-button"
                      onClick={() => handleDeleteReport(report.id)}
                      title="Delete Report"
                    >
                      <svg className="delete-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                      </svg>
                    </button>
                  </div>
                  <div className="report-body">
                    <div className="report-info">
                      <div className="report-info-item">
                        <span className="report-info-label">Report Number:</span>
                        <span className="report-info-value">{report.reportNo || 'N/A'}</span>
                      </div>
                      
                      <div className="report-info-item">
                        <span className="report-info-label">Customer:</span>
                        <span className="report-info-value">{report.customerName || 'N/A'}</span>
                      </div>
                      
                      <div className="report-info-item">
                        <span className="report-info-label">Upload Date & Time:</span>
                        <span className="report-info-value timestamp">
                          {formatDateTime(report.uploadDate || report.updateDate, report.exactUploadTime)}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="report-footer">
                    <div className="button-group">
                      <button 
                        className="edit-button"
                        onClick={() => handleEditReport(report)}
                      >
                        <svg className="edit-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
                        </svg>
                        Edit
                      </button>
                      <button 
                        className="view-button"
                        onClick={() => handleViewReport(report)}
                      >
                        <svg className="view-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
                        </svg>
                        View
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="no-reports-message">
              No reports available at this time. Upload PDF reports from the dashboard.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default RadiologyReports;