// import React, { useState, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';

// const ChemicalAluminiumReports = () => {
//   const navigate = useNavigate();
//   const [reports, setReports] = useState([]);
//   const [searchTerm, setSearchTerm] = useState('');
//   const [sortConfig, setSortConfig] = useState({ key: 'testDate', direction: 'descending' });
  
//   // Authentication check
//   useEffect(() => {
//     // Check if user is logged in
//     const user = localStorage.getItem('user');
//     if (!user) {
//       // If not logged in, redirect to login page
//       navigate('/login');
//     } else {
//       // Check if user is a Chemical Lab operator
//       const userData = JSON.parse(user);
//       if (userData.employee_status !== 'operator_chemical_lab' && userData.employee_status !== 'supervisor') {
//         // If not a Chemical Lab operator or supervisor, redirect based on role
//         navigate('/login');
//       }
//     }
//   }, [navigate]);

//   // Fetch reports data from localStorage
//   useEffect(() => {
//     const loadReports = () => {
//       const savedReports = localStorage.getItem('chemicalAluminiumReports');
//       if (savedReports) {
//         setReports(JSON.parse(savedReports));
//       }
//     };
    
//     loadReports();
    
//     // Set up storage event listener to update in real-time
//     const handleStorageChange = (e) => {
//       if (e.key === 'chemicalAluminiumReports') {
//         loadReports();
//       }
//     };
    
//     window.addEventListener('storage', handleStorageChange);
    
//     return () => {
//       window.removeEventListener('storage', handleStorageChange);
//     };
//   }, []);
  
//   // Handle sort requests for the table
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
//         // Handle date sorting
//         if (sortConfig.key === 'testDate' || sortConfig.key === 'receiptDate') {
//           const aValue = new Date(a[sortConfig.key] || '').getTime();
//           const bValue = new Date(b[sortConfig.key] || '').getTime();
//           return sortConfig.direction === 'ascending' ? aValue - bValue : bValue - aValue;
//         }
        
//         // Handle other properties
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
//       report.reportNo || '',
//       report.customerName || '',
//       report.labSampleNo || '',
//       report.testDate || '',
//       report.customerSampleNo || ''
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
//     navigate('/chemical-lab-dashboard');
//   };
  
//   // Handle view report
//   const handleViewReport = (report) => {
//     // Store the report data in localStorage to access it in the ChemicalAluminiumReport component
//     localStorage.setItem('currentChemicalReport', JSON.stringify(report));
//     navigate(`/chemical-aluminium-report/${report.id}`);
//   };
  
//   // Handle edit report
//   const handleEditReport = (report) => {
//     // Store the report data to access it in the ChemicalAluminiumForm component
//     localStorage.setItem('editChemicalReport', JSON.stringify(report));
//     navigate('/chemical-aluminium-form');
//   };

//   // Handle delete report
//   const handleDeleteReport = (reportId) => {
//     // Add confirmation dialog
//     if (!window.confirm('Are you sure you want to delete this chemical aluminium report?')) {
//       return;
//     }
    
//     // Filter out the report with the given ID
//     const updatedReports = reports.filter(report => report.id !== reportId);
    
//     // Update state
//     setReports(updatedReports);
    
//     // Update localStorage
//     localStorage.setItem('chemicalAluminiumReports', JSON.stringify(updatedReports));
    
//     // Trigger storage event for real-time updates in other components
//     window.dispatchEvent(new Event('storage'));
//   };
  
//   // Format date and time with proper timezone handling
//   const formatDateTime = (dateTimeString) => {
//     try {
//       const date = new Date(dateTimeString);
//       if (isNaN(date.getTime())) return dateTimeString || 'N/A';
      
//       // Use the browser's timezone for display
//       const formattedDate = date.toLocaleDateString('en-US', {
//         year: 'numeric',
//         month: '2-digit',
//         day: '2-digit'
//       });
      
//       const formattedTime = date.toLocaleTimeString('en-US', {
//         hour: '2-digit',
//         minute: '2-digit',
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
//     try {
//       const dateString = report.testDate || report.receiptDate;
//       if (!dateString) return false;
      
//       const reportDate = new Date(dateString);
//       if (isNaN(reportDate.getTime())) return false;
      
//       const now = new Date();
//       const diffTime = Math.abs(now - reportDate);
//       const diffHours = diffTime / (1000 * 60 * 60);
//       return diffHours < 24;
//     } catch (error) {
//       console.error('Error in isReportNew:', error);
//       return false;
//     }
//   };
  
//   return (
//     <div className="min-h-screen bg-gray-100">
//       {/* Custom CSS (same as RadiologyReports.jsx, you can extract to a separate CSS file) */}
//       <style>
//         {`
//           /* Previous RadiologyReports CSS remains the same */
//         `}
//       </style>

//       {/* Navbar (similar to RadiologyReports.jsx) */}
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
//           <h1 className="page-title">Chemical Aluminium Test Reports</h1>
          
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
//                       Chemical Aluminium Report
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
//                         <span className="report-info-label">Lab Sample No:</span>
//                         <span className="report-info-value">{report.labSampleNo || 'N/A'}</span>
//                       </div>
                      
//                       <div className="report-info-item">
//                         <span className="report-info-label">Test Date:</span>
//                         <span className="report-info-value timestamp">
//                           {formatDateTime(report.testDate)}
//                         </span>
//                       </div>
                      
//                       <div className="report-info-item">
//                         <span className="report-info-label">Specification:</span>
//                         <span className="report-info-value">{report.specification || 'N/A'}</span>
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
//               No chemical aluminium reports available at this time. Upload reports from the dashboard.
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ChemicalAluminiumReports;
















// import React, { useState, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';

// const ChemicalAluminiumReports = () => {
//   const navigate = useNavigate();
//   const [reports, setReports] = useState([]);
//   const [searchTerm, setSearchTerm] = useState('');
//   const [sortConfig, setSortConfig] = useState({ key: 'testDate', direction: 'descending' });
  
//   // Authentication check
//   useEffect(() => {
//     // Check if user is logged in
//     const user = localStorage.getItem('user');
//     if (!user) {
//       // If not logged in, redirect to login page
//       navigate('/login');
//     } else {
//       // Check if user is a Chemical Lab operator
//       const userData = JSON.parse(user);
//       if (userData.employee_status !== 'operator_chemical_lab' && userData.employee_status !== 'supervisor') {
//         // If not a Chemical Lab operator or supervisor, redirect based on role
//         navigate('/login');
//       }
//     }
//   }, [navigate]);

//   // Fetch reports data from localStorage
//   useEffect(() => {
//     const loadReports = () => {
//       const savedReports = localStorage.getItem('aluminiumReports');
//       if (savedReports) {
//         setReports(JSON.parse(savedReports));
//       }
//     };
    
//     loadReports();
    
//     // Set up storage event listener to update in real-time
//     const handleStorageChange = (e) => {
//       if (e.key === 'aluminiumReports') {
//         loadReports();
//       }
//     };
    
//     window.addEventListener('storage', handleStorageChange);
    
//     return () => {
//       window.removeEventListener('storage', handleStorageChange);
//     };
//   }, []);
  
//   // Handle sort requests for the table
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
//         // Handle date sorting
//         if (sortConfig.key === 'testDate' || sortConfig.key === 'receiptDate') {
//           const aValue = new Date(a[sortConfig.key] || '').getTime();
//           const bValue = new Date(b[sortConfig.key] || '').getTime();
//           return sortConfig.direction === 'ascending' ? aValue - bValue : bValue - aValue;
//         }
        
//         // Handle other properties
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
//       report.reportNo || '',
//       report.customerName || '',
//       report.formData?.labSampleNo || '',
//       report.formData?.testDate || '',
//       report.formData?.customerSampleNo || ''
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
//     navigate('/chemical-aluminium-dashboard');
//   };
  
//   // Handle view report
//   const handleViewReport = (report) => {
//     // Store the report data in localStorage to access it in the ChemicalAluminiumReport component
//     localStorage.setItem('currentChemicalReport', JSON.stringify(report));
//     navigate(`/chemical-aluminium-report/${report.id}`);
//   };
  
//   // Handle edit report
//   const handleEditReport = (report) => {
//     // Store the report data to access it in the ChemicalAluminiumForm component
//     localStorage.setItem('editChemicalReport', JSON.stringify(report));
//     navigate('/chemical-aluminium-form');
//   };

//   // Handle delete report
//   const handleDeleteReport = (reportId) => {
//     // Add confirmation dialog
//     if (!window.confirm('Are you sure you want to delete this chemical aluminium report?')) {
//       return;
//     }
    
//     // Filter out the report with the given ID
//     const updatedReports = reports.filter(report => report.id !== reportId);
    
//     // Update state
//     setReports(updatedReports);
    
//     // Update localStorage
//     localStorage.setItem('aluminiumReports', JSON.stringify(updatedReports));
    
//     // Trigger storage event for real-time updates in other components
//     window.dispatchEvent(new Event('storage'));
//   };
  
//   // Format date and time with proper timezone handling
//   const formatDateTime = (dateTimeString) => {
//     try {
//       const date = new Date(dateTimeString);
//       if (isNaN(date.getTime())) return dateTimeString || 'N/A';
      
//       // Use the browser's timezone for display
//       const formattedDate = date.toLocaleDateString('en-US', {
//         year: 'numeric',
//         month: '2-digit',
//         day: '2-digit'
//       });
      
//       const formattedTime = date.toLocaleTimeString('en-US', {
//         hour: '2-digit',
//         minute: '2-digit',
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
//     try {
//       // Check if report has exactUploadTime 
//       if (report.exactUploadTime && report.exactUploadTime.timestamp) {
//         const now = Date.now();
//         const diff = now - report.exactUploadTime.timestamp;
//         // Return true if less than 24 hours
//         return diff < 24 * 60 * 60 * 1000;
//       }

//       // Fallback to testDate or receiptDate
//       const dateString = report.formData?.testDate || report.formData?.receiptDate;
//       if (!dateString) return false;
      
//       const reportDate = new Date(dateString);
//       if (isNaN(reportDate.getTime())) return false;
      
//       const now = new Date();
//       const diffTime = Math.abs(now - reportDate);
//       const diffHours = diffTime / (1000 * 60 * 60);
//       return diffHours < 24;
//     } catch (error) {
//       console.error('Error in isReportNew:', error);
//       return false;
//     }
//   };
  
//   return (
//     <div className="min-h-screen bg-gray-100">
//       {/* Custom CSS styling for the component */}
//       <style>
//         {`
//           /* Navbar styling */
//           .navbar {
//             background: linear-gradient(to right, #10803d, #16a34a, #10803d);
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
//             color: #10803d;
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

//           /* Header styling */
//           .header-container {
//             display: flex;
//             justify-content: space-between;
//             align-items: center;
//             margin-bottom: 2rem;
//             flex-wrap: wrap;
//             gap: 1rem;
//           }

//           .page-title {
//             font-size: 1.875rem;
//             font-weight: bold;
//             color: #10803d;
//             margin: 0;
//           }

//           .search-container {
//             display: flex;
//             align-items: center;
//             background-color: white;
//             border-radius: 0.5rem;
//             padding: 0.5rem;
//             box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
//             border: 1px solid #e5e7eb;
//             width: 300px;
//           }

//           .search-icon {
//             width: 1.25rem;
//             height: 1.25rem;
//             color: #64748b;
//             margin-right: 0.5rem;
//           }

//           .search-input {
//             border: none;
//             outline: none;
//             flex-grow: 1;
//             color: #1e293b;
//             font-size: 0.875rem;
//           }

//           .back-button {
//             display: flex;
//             align-items: center;
//             background-color: #16a34a;
//             color: white;
//             font-weight: 600;
//             padding: 0.5rem 1rem;
//             border-radius: 0.5rem;
//             transition: all 0.3s ease;
//             box-shadow: 0 4px 6px -1px rgba(22, 163, 74, 0.3);
//           }

//           .back-button:hover {
//             background-color: #15803d;
//             transform: translateY(-2px);
//             box-shadow: 0 6px 8px -1px rgba(22, 163, 74, 0.4);
//           }

//           .back-icon {
//             width: 1.25rem;
//             height: 1.25rem;
//             margin-right: 0.5rem;
//           }

//           /* Reports grid */
//           .reports-grid {
//             display: grid;
//             grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
//             gap: 1.5rem;
//           }

//           .report-card {
//             background-color: white;
//             border-radius: 0.75rem;
//             box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
//             overflow: hidden;
//             transition: all 0.3s ease;
//             display: flex;
//             flex-direction: column;
//             border: 1px solid rgba(187, 247, 208, 0.3);
//           }

//           .report-card:hover {
//             transform: translateY(-5px);
//             box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
//           }

//           .report-header {
//             background: linear-gradient(to right, #16a34a, #059669);
//             padding: 1rem;
//             color: white;
//             display: flex;
//             justify-content: space-between;
//             align-items: center;
//           }

//           .report-title {
//             font-size: 1.125rem;
//             font-weight: 600;
//             margin: 0;
//             display: flex;
//             align-items: center;
//           }

//           .new-badge {
//             background-color: #fbbf24;
//             color: #92400e;
//             font-size: 0.75rem;
//             font-weight: 600;
//             padding: 0.125rem 0.5rem;
//             border-radius: 9999px;
//             margin-left: 0.5rem;
//             animation: pulse 2s infinite;
//           }

//           @keyframes pulse {
//             0% {
//               box-shadow: 0 0 0 0 rgba(251, 191, 36, 0.7);
//             }
//             70% {
//               box-shadow: 0 0 0 6px rgba(251, 191, 36, 0);
//             }
//             100% {
//               box-shadow: 0 0 0 0 rgba(251, 191, 36, 0);
//             }
//           }

//           .delete-button {
//             background-color: transparent;
//             border: none;
//             color: white;
//             padding: 0.25rem;
//             border-radius: 9999px;
//             transition: all 0.2s ease;
//             cursor: pointer;
//           }

//           .delete-button:hover {
//             background-color: rgba(255, 255, 255, 0.2);
//             transform: scale(1.1);
//           }

//           .delete-icon {
//             width: 1.25rem;
//             height: 1.25rem;
//           }

//           .report-body {
//             padding: 1rem;
//             flex-grow: 1;
//           }

//           .report-info {
//             display: flex;
//             flex-direction: column;
//             gap: 0.5rem;
//           }

//           .report-info-item {
//             display: flex;
//             flex-direction: column;
//           }

//           .report-info-label {
//             font-size: 0.75rem;
//             color: #64748b;
//             margin-bottom: 0.125rem;
//           }

//           .report-info-value {
//             font-size: 0.875rem;
//             color: #1e293b;
//             font-weight: 500;
//           }

//           .timestamp {
//             font-size: 0.75rem;
//             color: #64748b;
//           }

//           .report-footer {
//             padding: 1rem;
//             border-top: 1px solid #e2e8f0;
//             background-color: #f8fafc;
//           }

//           .button-group {
//             display: flex;
//             gap: 0.5rem;
//           }

//           .edit-button, .view-button {
//             display: flex;
//             align-items: center;
//             gap: 0.5rem;
//             padding: 0.5rem 1rem;
//             border-radius: 0.375rem;
//             font-size: 0.875rem;
//             font-weight: 500;
//             flex-grow: 1;
//             justify-content: center;
//             transition: all 0.2s ease;
//           }

//           .edit-button {
//             background-color: #f9fafb;
//             color: #475569;
//             border: 1px solid #e2e8f0;
//           }

//           .edit-button:hover {
//             background-color: #f1f5f9;
//             border-color: #cbd5e1;
//           }

//           .view-button {
//             background-color: #059669;
//             color: white;
//             border: 1px solid #059669;
//           }

//           .view-button:hover {
//             background-color: #047857;
//             border-color: #047857;
//           }

//           .edit-icon, .view-icon {
//             width: 1rem;
//             height: 1rem;
//           }

//           .no-reports-message {
//             grid-column: 1 / -1;
//             text-align: center;
//             padding: 3rem;
//             color: #64748b;
//             font-style: italic;
//             background-color: white;
//             border-radius: 0.5rem;
//             box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
//           }
//         `}
//       </style>

//       {/* Navbar with CMTI logo */}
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
//           <h1 className="page-title">Chemical Aluminium Test Reports</h1>
          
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
//               const formData = report.formData || {};
              
//               return (
//                 <div key={report.id} className="report-card">
//                   <div className="report-header">
//                     <h3 className="report-title">
//                       Chemical Aluminium Report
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
//                         <span className="report-info-value">{report.reportNo || formData.reportNo || 'N/A'}</span>
//                       </div>
                      
//                       <div className="report-info-item">
//                         <span className="report-info-label">Customer:</span>
//                         <span className="report-info-value">{report.customerName || formData.customerName || 'N/A'}</span>
//                       </div>
                      
//                       <div className="report-info-item">
//                         <span className="report-info-label">Lab Sample No:</span>
//                         <span className="report-info-value">{formData.labSampleNo || 'N/A'}</span>
//                       </div>
                      
//                       <div className="report-info-item">
//                         <span className="report-info-label">Test Date:</span>
//                         <span className="report-info-value timestamp">
//                           {formatDateTime(formData.testDate)}
//                         </span>
//                       </div>
                      
//                       <div className="report-info-item">
//                         <span className="report-info-label">Specification:</span>
//                         <span className="report-info-value">{formData.specification || 'N/A'}</span>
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
//               No chemical aluminium reports available at this time. Upload reports from the dashboard.
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ChemicalAluminiumReports;































// import React, { useState, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';

// const ChemicalAluminiumReports = () => {
//   const navigate = useNavigate();
//   const [reports, setReports] = useState([]);
//   const [searchTerm, setSearchTerm] = useState('');
//   const [sortConfig, setSortConfig] = useState({ key: 'uploadDate', direction: 'descending' });
  
//   // Authentication check
// // In ChemicalAluminiumReports.jsx - modify authentication check
// useEffect(() => {
//   // Check if user is logged in
//   const user = localStorage.getItem('user');
//   if (!user) {
//     // If not logged in, redirect to login page
//     navigate('/login');
//   } else {
//     try {
//       // Check if user is a Chemical Aluminium operator
//       const userData = JSON.parse(user);
//       // Add more permissive role checking
//       if (!userData.employee_status || 
//           (userData.employee_status !== 'operator_chemical_lab' && 
//            userData.employee_status !== 'supervisor' &&
//            userData.employee_status !== 'admin' &&
//            userData.employee_status !== 'operator' &&
//            !userData.employee_status.includes('chemical'))) {
//         // If not a Chemical Lab operator or supervisor, redirect based on role
//         navigate('/login');
//       }
//     } catch (error) {
//       console.error('Error parsing user data:', error);
//       navigate('/login');
//     }
//   }
// }, [navigate]);

//   // Fetch reports data from localStorage
//   useEffect(() => {
//     const loadReports = () => {
//       const savedReports = localStorage.getItem('chemicalAluminiumReports');
//       if (savedReports) {
//         setReports(JSON.parse(savedReports));
//       }
//     };
    
//     loadReports();
    
//     // Set up storage event listener to update in real-time
//     const handleStorageChange = (e) => {
//       if (e.key === 'chemicalAluminiumReports') {
//         loadReports();
//       }
//     };
    
//     window.addEventListener('storage', handleStorageChange);
    
//     return () => {
//       window.removeEventListener('storage', handleStorageChange);
//     };
//   }, []);
  
//   // Handle sort requests - now actually used in the table header click handlers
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
//         // Check for exactUploadTime - improved handling
//         if (sortConfig.key === 'uploadDate' || sortConfig.key === 'updateDate') {
//           // First try to use exactUploadTime if available
//           if (a.exactUploadTime && a.exactUploadTime.timestamp && 
//               b.exactUploadTime && b.exactUploadTime.timestamp) {
//             const aValue = new Date(a.exactUploadTime.timestamp).getTime();
//             const bValue = new Date(b.exactUploadTime.timestamp).getTime();
//             return sortConfig.direction === 'ascending' ? aValue - bValue : bValue - aValue;
//           }
          
//           // Fall back to string date comparison
//           const aValue = new Date(a[sortConfig.key] || '').getTime();
//           const bValue = new Date(b[sortConfig.key] || '').getTime();
//           return sortConfig.direction === 'ascending' ? aValue - bValue : bValue - aValue;
//         }
        
//         // Handle other properties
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
//       report.uploadDate || '',
//       report.labSampleNo || '',
//       report.sampleDescription || '',
//       report.sampleNo || '',
//       report.customerSampleNo || ''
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
//     navigate('/chemical-aluminium-dashboard');
//   };
  
//   // Handle view report
//   const handleViewReport = (report) => {
//     // Store the report data in localStorage to access it in the ChemicalAluminiumReport component
//     localStorage.setItem('currentReport', JSON.stringify(report));
//     navigate(`/chemical-aluminium-report/${report.id}`);
//   };
  
//   // Handle edit report
//   const handleEditReport = (report) => {
//     // Store the report data to access it in the ChemicalAluminiumForm component
//     localStorage.setItem('editReport', JSON.stringify(report));
//     navigate('/chemical-aluminium-form');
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
//     localStorage.setItem('chemicalAluminiumReports', JSON.stringify(updatedReports));
    
//     // Trigger storage event for real-time updates in other components
//     window.dispatchEvent(new Event('storage'));
//   };
  
//   // Improved format date and time function with proper timezone handling
//   const formatDateTime = (dateTimeString, exactTimeObj) => {
//     // First try to use exactUploadTime if available
//     if (exactTimeObj && exactTimeObj.timestamp) {
//       try {
//         // Ensure timestamp is handled as a number if it's stored as string
//         const timestamp = typeof exactTimeObj.timestamp === 'string' 
//           ? parseInt(exactTimeObj.timestamp, 10) 
//           : exactTimeObj.timestamp;
          
//         if (isNaN(timestamp)) throw new Error('Invalid timestamp');
        
//         const date = new Date(timestamp);
        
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
    
//     // Fallback to dateTimeString if exactTimeObj is not available or invalid
//     try {
//       const date = new Date(dateTimeString);
//       if (isNaN(date.getTime())) return dateTimeString; // Return original if invalid
      
//       // Use the browser's timezone for display
//       const formattedDate = date.toLocaleDateString('en-US', {
//         year: 'numeric',
//         month: '2-digit',
//         day: '2-digit'
//       });
      
//       const formattedTime = date.toLocaleTimeString('en-US', {
//         hour: '2-digit',
//         minute: '2-digit',
//         hour12: true
//       });
      
//       return `${formattedDate} at ${formattedTime}`;
//     } catch (error) {
//       console.error('Error formatting date:', error);
//       return dateTimeString || 'N/A';
//     }
//   };
  
//   // Improved function to determine if a report is new (uploaded within the last 24 hours)
//   const isReportNew = (report) => {
//     // Check if we have exactUploadTime with timestamp
//     if (report.exactUploadTime && report.exactUploadTime.timestamp) {
//       try {
//         // Ensure timestamp is handled as a number if it's stored as string
//         const timestamp = typeof report.exactUploadTime.timestamp === 'string' 
//           ? parseInt(report.exactUploadTime.timestamp, 10) 
//           : report.exactUploadTime.timestamp;
          
//         if (isNaN(timestamp)) throw new Error('Invalid timestamp');
        
//         const now = new Date();
//         const diffTime = Math.abs(now.getTime() - timestamp);
//         const diffHours = diffTime / (1000 * 60 * 60);
//         return diffHours < 24;
//       } catch (error) {
//         console.error('Error calculating time difference:', error);
//         // Fall back to date string comparison if error
//       }
//     }
    
//     // Fall back to uploadDate if exactUploadTime is not available or invalid
//     try {
//       const dateString = report.uploadDate || report.updateDate;
//       if (!dateString) return false;
      
//       const reportDate = new Date(dateString);
//       if (isNaN(reportDate.getTime())) return false;
      
//       const now = new Date();
//       const diffTime = Math.abs(now - reportDate);
//       const diffHours = diffTime / (1000 * 60 * 60);
//       return diffHours < 24;
//     } catch (error) {
//       console.error('Error in isReportNew fallback:', error);
//       return false;
//     }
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

//           /* Reports grid */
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
//           <h1 className="page-title">Chemical Aluminium Test Reports</h1>
          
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
//                         <span className="report-info-label">Lab Sample No:</span>
//                         <span className="report-info-value">{report.labSampleNo || 'N/A'}</span>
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
//               No chemical aluminium reports available at this time. Upload PDF reports from the dashboard.
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ChemicalAluminiumReports;



























// import React, { useState, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';

// const ChemicalAluminiumReports = () => {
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
//       // Check if user is a Chemical Lab operator
//       const userData = JSON.parse(user);
//       // More permissive role checking to prevent unauthorized access issues
//       if (!userData.employee_status || 
//           (userData.employee_status !== 'operator_chemical_lab' && 
//            userData.employee_status !== 'supervisor' && 
//            userData.employee_status !== 'admin' && 
//            !userData.employee_status.includes('chemical'))) {
//         // If not a Chemical Lab operator or supervisor, redirect based on role
//         navigate('/login');
//       }
//     }
//   }, [navigate]);

//   // Fetch reports data from localStorage
//   useEffect(() => {
//     const loadReports = () => {
//       const savedReports = localStorage.getItem('chemicalAluminiumReports');
//       if (savedReports) {
//         setReports(JSON.parse(savedReports));
//       }
//     };
    
//     loadReports();
    
//     // Set up storage event listener to update in real-time
//     const handleStorageChange = (e) => {
//       if (e.key === 'chemicalAluminiumReports') {
//         loadReports();
//       }
//     };
    
//     window.addEventListener('storage', handleStorageChange);
    
//     return () => {
//       window.removeEventListener('storage', handleStorageChange);
//     };
//   }, []);
  
//   // Get sorted reports
//   const sortedReports = React.useMemo(() => {
//     const sortableReports = [...reports];
//     if (sortConfig.key) {
//       sortableReports.sort((a, b) => {
//         // Check for exactUploadTime - improved handling
//         if (sortConfig.key === 'uploadDate' || sortConfig.key === 'updateDate') {
//           // First try to use exactUploadTime if available
//           if (a.exactUploadTime && a.exactUploadTime.timestamp && 
//               b.exactUploadTime && b.exactUploadTime.timestamp) {
//             const aValue = new Date(a.exactUploadTime.timestamp).getTime();
//             const bValue = new Date(b.exactUploadTime.timestamp).getTime();
//             return sortConfig.direction === 'ascending' ? aValue - bValue : bValue - aValue;
//           }
          
//           // Fall back to string date comparison
//           const aValue = new Date(a[sortConfig.key] || '').getTime();
//           const bValue = new Date(b[sortConfig.key] || '').getTime();
//           return sortConfig.direction === 'ascending' ? aValue - bValue : bValue - aValue;
//         }
        
//         // Handle other properties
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
//       report.uploadDate || '',
//       report.labSampleNo || '',
//       report.sampleDescription || '',
//       report.sampleNo || '',
//       report.customerSampleNo || ''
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
//     navigate('/chemical-aluminium-dashboard');
//   };
  
//   // Handle view report
//   const handleViewReport = (report) => {
//     // Store the report data in localStorage to access it in the ChemicalAluminiumReport component
//     localStorage.setItem('currentReport', JSON.stringify(report));
//     navigate(`/chemical-aluminium-report/${report.id}`);
//   };
  
//   // Handle edit report
//   const handleEditReport = (report) => {
//     // Store the report data to access it in the ChemicalAluminiumForm component
//     localStorage.setItem('editReport', JSON.stringify(report));
//     navigate('/chemical-aluminium-form');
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
//     localStorage.setItem('chemicalAluminiumReports', JSON.stringify(updatedReports));
    
//     // Trigger storage event for real-time updates in other components
//     window.dispatchEvent(new Event('storage'));
//   };
  
//   // Improved format date and time function with proper timezone handling
//   const formatDateTime = (dateTimeString, exactTimeObj) => {
//     // First try to use exactUploadTime if available
//     if (exactTimeObj && exactTimeObj.timestamp) {
//       try {
//         // Ensure timestamp is handled as a number if it's stored as string
//         const timestamp = typeof exactTimeObj.timestamp === 'string' 
//           ? parseInt(exactTimeObj.timestamp, 10) 
//           : exactTimeObj.timestamp;
          
//         if (isNaN(timestamp)) throw new Error('Invalid timestamp');
        
//         const date = new Date(timestamp);
        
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
    
//     // Fallback to dateTimeString if exactTimeObj is not available or invalid
//     try {
//       const date = new Date(dateTimeString);
//       if (isNaN(date.getTime())) return dateTimeString; // Return original if invalid
      
//       // Use the browser's timezone for display
//       const formattedDate = date.toLocaleDateString('en-US', {
//         year: 'numeric',
//         month: '2-digit',
//         day: '2-digit'
//       });
      
//       const formattedTime = date.toLocaleTimeString('en-US', {
//         hour: '2-digit',
//         minute: '2-digit',
//         hour12: true
//       });
      
//       return `${formattedDate} at ${formattedTime}`;
//     } catch (error) {
//       console.error('Error formatting date:', error);
//       return dateTimeString || 'N/A';
//     }
//   };
  
//   // Improved function to determine if a report is new (uploaded within the last 24 hours)
//   const isReportNew = (report) => {
//     // Check if we have exactUploadTime with timestamp
//     if (report.exactUploadTime && report.exactUploadTime.timestamp) {
//       try {
//         // Ensure timestamp is handled as a number if it's stored as string
//         const timestamp = typeof report.exactUploadTime.timestamp === 'string' 
//           ? parseInt(report.exactUploadTime.timestamp, 10) 
//           : report.exactUploadTime.timestamp;
          
//         if (isNaN(timestamp)) throw new Error('Invalid timestamp');
        
//         const now = new Date();
//         const diffTime = Math.abs(now.getTime() - timestamp);
//         const diffHours = diffTime / (1000 * 60 * 60);
//         return diffHours < 24;
//       } catch (error) {
//         console.error('Error calculating time difference:', error);
//         // Fall back to date string comparison if error
//       }
//     }
    
//     // Fall back to uploadDate if exactUploadTime is not available or invalid
//     try {
//       const dateString = report.uploadDate || report.updateDate;
//       if (!dateString) return false;
      
//       const reportDate = new Date(dateString);
//       if (isNaN(reportDate.getTime())) return false;
      
//       const now = new Date();
//       const diffTime = Math.abs(now - reportDate);
//       const diffHours = diffTime / (1000 * 60 * 60);
//       return diffHours < 24;
//     } catch (error) {
//       console.error('Error in isReportNew fallback:', error);
//       return false;
//     }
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

//           /* Reports grid */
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
//           <h1 className="page-title">Chemical Aluminium Test Reports</h1>
          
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
//                         <span className="report-info-label">Lab Sample No:</span>
//                         <span className="report-info-value">{report.labSampleNo || 'N/A'}</span>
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
//               No chemical aluminium reports available at this time. Upload PDF reports from the dashboard.
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ChemicalAluminiumReports;





































// import React, { useState, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';

// const ChemicalAluminiumReports = () => {
//   const navigate = useNavigate();
//   const [reports, setReports] = useState([]);
//   const [searchTerm, setSearchTerm] = useState('');
//   // Removed the unused setSortConfig variable but kept the sortConfig state
//   const [sortConfig] = useState({ key: 'uploadDate', direction: 'descending' });
  
//   // Authentication check
//   useEffect(() => {
//     // Check if user is logged in
//     const user = localStorage.getItem('user');
//     if (!user) {
//       // If not logged in, redirect to login page
//       navigate('/login');
//     } else {
//       // Check if user is a Chemical Lab operator
//       const userData = JSON.parse(user);
//       // More permissive role checking to prevent unauthorized access issues
//       if (!userData.employee_status || 
//           (userData.employee_status !== 'operator_chemical_lab' && 
//            userData.employee_status !== 'supervisor' && 
//            userData.employee_status !== 'admin' && 
//            !userData.employee_status.includes('chemical'))) {
//         // If not a Chemical Lab operator or supervisor, redirect based on role
//         navigate('/login');
//       }
//     }
//   }, [navigate]);

//   // Fetch reports data from localStorage
//   useEffect(() => {
//     const loadReports = () => {
//       const savedReports = localStorage.getItem('chemicalAluminiumReports');
//       if (savedReports) {
//         setReports(JSON.parse(savedReports));
//       }
//     };
    
//     loadReports();
    
//     // Set up storage event listener to update in real-time
//     const handleStorageChange = (e) => {
//       if (e.key === 'chemicalAluminiumReports') {
//         loadReports();
//       }
//     };
    
//     window.addEventListener('storage', handleStorageChange);
    
//     return () => {
//       window.removeEventListener('storage', handleStorageChange);
//     };
//   }, []);
  
//   // Get sorted reports
//   const sortedReports = React.useMemo(() => {
//     const sortableReports = [...reports];
//     if (sortConfig.key) {
//       sortableReports.sort((a, b) => {
//         // Check for exactUploadTime - improved handling
//         if (sortConfig.key === 'uploadDate' || sortConfig.key === 'updateDate') {
//           // First try to use exactUploadTime if available
//           if (a.exactUploadTime && a.exactUploadTime.timestamp && 
//               b.exactUploadTime && b.exactUploadTime.timestamp) {
//             const aValue = new Date(a.exactUploadTime.timestamp).getTime();
//             const bValue = new Date(b.exactUploadTime.timestamp).getTime();
//             return sortConfig.direction === 'ascending' ? aValue - bValue : bValue - aValue;
//           }
          
//           // Fall back to string date comparison
//           const aValue = new Date(a[sortConfig.key] || '').getTime();
//           const bValue = new Date(b[sortConfig.key] || '').getTime();
//           return sortConfig.direction === 'ascending' ? aValue - bValue : bValue - aValue;
//         }
        
//         // Handle other properties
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
//       report.uploadDate || '',
//       report.labSampleNo || '',
//       report.sampleDescription || '',
//       report.sampleNo || '',
//       report.customerSampleNo || ''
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
//     navigate('/chemical-aluminium-dashboard');
//   };
  
//   // Handle view report
//   const handleViewReport = (report) => {
//     // Store the report data in localStorage to access it in the ChemicalAluminiumReport component
//     localStorage.setItem('currentReport', JSON.stringify(report));
//     navigate(`/chemical-aluminium-report/${report.id}`);
//   };
  
//   // Handle edit report
//   const handleEditReport = (report) => {
//     // Store the report data to access it in the ChemicalAluminiumForm component
//     localStorage.setItem('editReport', JSON.stringify(report));
//     navigate('/chemical-aluminium-form');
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
//     localStorage.setItem('chemicalAluminiumReports', JSON.stringify(updatedReports));
    
//     // Trigger storage event for real-time updates in other components
//     window.dispatchEvent(new Event('storage'));
//   };
  
//   // Improved format date and time function with proper timezone handling
//   const formatDateTime = (dateTimeString, exactTimeObj) => {
//     // First try to use exactUploadTime if available
//     if (exactTimeObj && exactTimeObj.timestamp) {
//       try {
//         // Ensure timestamp is handled as a number if it's stored as string
//         const timestamp = typeof exactTimeObj.timestamp === 'string' 
//           ? parseInt(exactTimeObj.timestamp, 10) 
//           : exactTimeObj.timestamp;
          
//         if (isNaN(timestamp)) throw new Error('Invalid timestamp');
        
//         const date = new Date(timestamp);
        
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
    
//     // Fallback to dateTimeString if exactTimeObj is not available or invalid
//     try {
//       const date = new Date(dateTimeString);
//       if (isNaN(date.getTime())) return dateTimeString; // Return original if invalid
      
//       // Use the browser's timezone for display
//       const formattedDate = date.toLocaleDateString('en-US', {
//         year: 'numeric',
//         month: '2-digit',
//         day: '2-digit'
//       });
      
//       const formattedTime = date.toLocaleTimeString('en-US', {
//         hour: '2-digit',
//         minute: '2-digit',
//         hour12: true
//       });
      
//       return `${formattedDate} at ${formattedTime}`;
//     } catch (error) {
//       console.error('Error formatting date:', error);
//       return dateTimeString || 'N/A';
//     }
//   };
  
//   // Improved function to determine if a report is new (uploaded within the last 24 hours)
//   const isReportNew = (report) => {
//     // Check if we have exactUploadTime with timestamp
//     if (report.exactUploadTime && report.exactUploadTime.timestamp) {
//       try {
//         // Ensure timestamp is handled as a number if it's stored as string
//         const timestamp = typeof report.exactUploadTime.timestamp === 'string' 
//           ? parseInt(report.exactUploadTime.timestamp, 10) 
//           : report.exactUploadTime.timestamp;
          
//         if (isNaN(timestamp)) throw new Error('Invalid timestamp');
        
//         const now = new Date();
//         const diffTime = Math.abs(now.getTime() - timestamp);
//         const diffHours = diffTime / (1000 * 60 * 60);
//         return diffHours < 24;
//       } catch (error) {
//         console.error('Error calculating time difference:', error);
//         // Fall back to date string comparison if error
//       }
//     }
    
//     // Fall back to uploadDate if exactUploadTime is not available or invalid
//     try {
//       const dateString = report.uploadDate || report.updateDate;
//       if (!dateString) return false;
      
//       const reportDate = new Date(dateString);
//       if (isNaN(reportDate.getTime())) return false;
      
//       const now = new Date();
//       const diffTime = Math.abs(now - reportDate);
//       const diffHours = diffTime / (1000 * 60 * 60);
//       return diffHours < 24;
//     } catch (error) {
//       console.error('Error in isReportNew fallback:', error);
//       return false;
//     }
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

//           /* Reports grid */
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
//           <h1 className="page-title">Chemical Aluminium Test Reports</h1>
          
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
//                         <span className="report-info-label">Lab Sample No:</span>
//                         <span className="report-info-value">{report.labSampleNo || 'N/A'}</span>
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
//               No chemical aluminium reports available at this time. Upload PDF reports from the dashboard.
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ChemicalAluminiumReports;


















import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const ChemicalAluminiumReports = () => {
  const navigate = useNavigate();
  const [reports, setReports] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  // Removed the unused setSortConfig variable but kept the sortConfig state
  const [sortConfig] = useState({ key: 'uploadDate', direction: 'descending' });
  
  // Authentication check
  useEffect(() => {
    // Check if user is logged in
    const user = localStorage.getItem('user');
    if (!user) {
      // If not logged in, redirect to login page
      navigate('/login');
    } else {
      // Check if user is a Chemical Lab operator
      const userData = JSON.parse(user);
      // More permissive role checking to prevent unauthorized access issues
      if (!userData.employee_status || 
          (userData.employee_status !== 'operator_chemical_lab' && 
           userData.employee_status !== 'supervisor' && 
           userData.employee_status !== 'admin' && 
           !userData.employee_status.includes('chemical'))) {
        // If not a Chemical Lab operator or supervisor, redirect based on role
        navigate('/login');
      }
    }
  }, [navigate]);

  // Fetch reports data from localStorage
  useEffect(() => {
    const loadReports = () => {
      const savedReports = localStorage.getItem('chemicalAluminiumReports');
      if (savedReports) {
        setReports(JSON.parse(savedReports));
      }
    };
    
    loadReports();
    
    // Set up storage event listener to update in real-time
    const handleStorageChange = (e) => {
      if (e.key === 'chemicalAluminiumReports') {
        loadReports();
      }
    };
    
    window.addEventListener('storage', handleStorageChange);
    
    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);
  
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
      report.uploadDate || '',
      report.labSampleNo || '',
      report.sampleDescription || '',
      report.sampleNo || '',
      report.customerSampleNo || ''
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
    navigate('/chemical-aluminium-dashboard');
  };
  
  // Handle view report
  const handleViewReport = (report) => {
    // Store the report data in localStorage to access it in the ChemicalAluminiumReport component
    localStorage.setItem('currentReport', JSON.stringify(report));
    navigate(`/chemical-aluminium-report/${report.id}`);
  };
  
  // Handle edit report
  const handleEditReport = (report) => {
    // Store the report data to access it in the ChemicalAluminiumForm component
    localStorage.setItem('editReport', JSON.stringify(report));
    navigate('/chemical-aluminium-form');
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
    localStorage.setItem('chemicalAluminiumReports', JSON.stringify(updatedReports));
    
    // Trigger storage event for real-time updates in other components
    window.dispatchEvent(new Event('storage'));
  };
  
  // Improved format date and time function with proper timezone handling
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
          <h1 className="page-title">Chemical Aluminium Test Reports</h1>
          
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
                  </div>                  <div className="report-footer">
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
              No chemical aluminium reports available at this time. Upload PDF reports from the dashboard.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ChemicalAluminiumReports;
