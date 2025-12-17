

// import React, { useState, useEffect } from 'react';
// import { useParams, useNavigate, useLocation } from 'react-router-dom';

// const LabDetailsPage = () => {
//   const { labName, labId } = useParams();
//   const navigate = useNavigate();
//   const location = useLocation();
//   const [files, setFiles] = useState([]);
//   const [searchTerm, setSearchTerm] = useState('');
//   const [sortConfig, setSortConfig] = useState({ key: 'updatedDate', direction: 'descending' });
//   const [darkMode, setDarkMode] = useState(false);
//   const [currentTime, setCurrentTime] = useState(new Date());
  
//   // Initialize files and theme settings on component mount
//   useEffect(() => {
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
    
//     const loadFilesForLab = () => {
//       const decodedLabName = decodeURIComponent(labName || 'Lab');
//       let labFiles = [];
      
//       // If this is the Metallurgical Lab (id: 1), fetch its reports
//       if (parseInt(labId) === 1) {
//         const metallurgicalReports = JSON.parse(localStorage.getItem('metallurgicalReports') || '[]');
        
//         // Convert reports to file format for display
//         labFiles = metallurgicalReports.map((report, index) => {
//           // Check for exactUploadTime first for accurate timestamp
//           let dateTime, formattedTime;
          
//           if (report.exactUploadTime && report.exactUploadTime.timestamp) {
//             // Use the exact timestamp if available
//             const timestamp = typeof report.exactUploadTime.timestamp === 'string' 
//               ? parseInt(report.exactUploadTime.timestamp, 10) 
//               : report.exactUploadTime.timestamp;
              
//             dateTime = new Date(timestamp);
//             formattedTime = dateTime.toLocaleTimeString('en-US', { 
//               hour: '2-digit', 
//               minute: '2-digit',
//               second: '2-digit',
//               hour12: true 
//             });
//           } else {
//             // Fallback to uploadDate or updateDate
//             dateTime = new Date(report.uploadDate || report.updateDate || new Date());
//             formattedTime = dateTime.toLocaleTimeString('en-US', { 
//               hour: '2-digit', 
//               minute: '2-digit',
//               hour12: true 
//             });
//           }
          
//           return {
//             id: report.id || `metal-${index}`,
//             fileName: report.title || `Metallurgical_Report_${index + 1}.pdf`,
//             updatedTime: formattedTime,
//             updatedDate: dateTime.toISOString().split('T')[0],
//             exactTimestamp: report.exactUploadTime?.timestamp,
//             reportData: report,
//             labType: 'metallurgical'
//           };
//         });
//       }
//       // If this is the Chemical Foundry Lab (id: 2), fetch its reports
//       else if (parseInt(labId) === 2) {
//         // FIXED: Using "chemicalReports" to match ChemicalFoundryReports component
//         const chemicalFoundryReports = JSON.parse(localStorage.getItem('chemicalReports') || '[]');
        
//         // Convert reports to file format for display
//         labFiles = chemicalFoundryReports.map((report, index) => {
//           // Check for exactUploadTime first for accurate timestamp
//           let dateTime, formattedTime;
          
//           if (report.exactUploadTime && report.exactUploadTime.timestamp) {
//             // Use the exact timestamp if available
//             const timestamp = typeof report.exactUploadTime.timestamp === 'string' 
//               ? parseInt(report.exactUploadTime.timestamp, 10) 
//               : report.exactUploadTime.timestamp;
              
//             dateTime = new Date(timestamp);
//             formattedTime = dateTime.toLocaleTimeString('en-US', { 
//               hour: '2-digit', 
//               minute: '2-digit',
//               second: '2-digit',
//               hour12: true 
//             });
//           } else {
//             // Fallback to uploadDate or updateDate
//             dateTime = new Date(report.uploadDate || report.updateDate || new Date());
//             formattedTime = dateTime.toLocaleTimeString('en-US', { 
//               hour: '2-digit', 
//               minute: '2-digit',
//               hour12: true 
//             });
//           }
          
//           return {
//             id: report.id || `foundry-${index}`,
//             fileName: report.title || `Chemical_Foundry_Report_${index + 1}.pdf`,
//             updatedTime: formattedTime,
//             updatedDate: dateTime.toISOString().split('T')[0],
//             exactTimestamp: report.exactUploadTime?.timestamp,
//             reportData: report,
//             labType: 'chemical-foundry'
//           };
//         });
//       }
//       // If this is the Mechanical Lab (id: 4), fetch its reports
//       else if (parseInt(labId) === 4) {
//         const mechanicalReports = JSON.parse(localStorage.getItem('mechanicalReports') || '[]');
        
//         // Convert reports to file format for display
//         labFiles = mechanicalReports.map((report, index) => {
//           // Check for exactUploadTime first for accurate timestamp
//           let dateTime, formattedTime;
          
//           if (report.exactUploadTime && report.exactUploadTime.timestamp) {
//             // Use the exact timestamp if available
//             const timestamp = typeof report.exactUploadTime.timestamp === 'string' 
//               ? parseInt(report.exactUploadTime.timestamp, 10) 
//               : report.exactUploadTime.timestamp;
              
//             dateTime = new Date(timestamp);
//             formattedTime = dateTime.toLocaleTimeString('en-US', { 
//               hour: '2-digit', 
//               minute: '2-digit',
//               second: '2-digit',
//               hour12: true 
//             });
//           } else {
//             // Fallback to uploadDate or updateDate
//             dateTime = new Date(report.uploadDate || report.updateDate || new Date());
//             formattedTime = dateTime.toLocaleTimeString('en-US', { 
//               hour: '2-digit', 
//               minute: '2-digit',
//               hour12: true 
//             });
//           }
          
//           return {
//             id: report.id || `mech-${index}`,
//             fileName: report.title || `Mechanical_Report_${index + 1}.pdf`,
//             updatedTime: formattedTime,
//             updatedDate: dateTime.toISOString().split('T')[0],
//             exactTimestamp: report.exactUploadTime?.timestamp,
//             reportData: report,
//             labType: 'mechanical'
//           };
//         });
//       }
//       // If this is the Radiology Lab (id: 5), fetch its reports
//       else if (parseInt(labId) === 5) {
//         const radiologyReports = JSON.parse(localStorage.getItem('radiologyReports') || '[]');
        
//         // Convert reports to file format for display
//         labFiles = radiologyReports.map((report, index) => {
//           // Check for exactUploadTime first for accurate timestamp
//           let dateTime, formattedTime;
          
//           if (report.exactUploadTime && report.exactUploadTime.timestamp) {
//             // Use the exact timestamp if available
//             dateTime = new Date(report.exactUploadTime.timestamp);
//             formattedTime = dateTime.toLocaleTimeString('en-US', { 
//               hour: '2-digit', 
//               minute: '2-digit',
//               second: '2-digit',
//               hour12: true 
//             });
//           } else {
//             // Fallback to uploadDate or updateDate
//             dateTime = new Date(report.uploadDate || report.updateDate || new Date());
//             formattedTime = dateTime.toLocaleTimeString('en-US', { 
//               hour: '2-digit', 
//               minute: '2-digit',
//               hour12: true 
//             });
//           }
          
//           return {
//             id: report.id || `rad-${index}`,
//             fileName: report.title || `Radiology_Report_${index + 1}.pdf`,
//             updatedTime: formattedTime,
//             updatedDate: dateTime.toISOString().split('T')[0],
//             exactTimestamp: report.exactUploadTime?.timestamp,
//             reportData: report,
//             labType: 'radiology'
//           };
//         });
//       } 
//       // If this is the Chemical Aluminium Lab (id: 6), fetch its reports
//       else if (parseInt(labId) === 6) {
//         const chemicalAluminiumReports = JSON.parse(localStorage.getItem('chemicalAluminiumReports') || '[]');
        
//         console.log('Chemical Aluminium Reports:', chemicalAluminiumReports);
        
//         // Convert reports to file format for display
//         labFiles = chemicalAluminiumReports.map((report, index) => {
//           // Check for exactUploadTime first for accurate timestamp
//           let dateTime, formattedTime;
          
//           if (report.exactUploadTime && report.exactUploadTime.timestamp) {
//             // Use the exact timestamp if available
//             const timestamp = typeof report.exactUploadTime.timestamp === 'string' 
//               ? parseInt(report.exactUploadTime.timestamp, 10) 
//               : report.exactUploadTime.timestamp;
              
//             dateTime = new Date(timestamp);
//             formattedTime = dateTime.toLocaleTimeString('en-US', { 
//               hour: '2-digit', 
//               minute: '2-digit',
//               second: '2-digit',
//               hour12: true 
//             });
//           } else {
//             // Fallback to uploadDate or updateDate
//             dateTime = new Date(report.uploadDate || report.updateDate || new Date());
//             formattedTime = dateTime.toLocaleTimeString('en-US', { 
//               hour: '2-digit', 
//               minute: '2-digit',
//               hour12: true 
//             });
//           }
          
//           return {
//             id: report.id || `chem-${index}`,
//             fileName: report.title || `Chemical_Aluminium_Report_${index + 1}.pdf`,
//             updatedTime: formattedTime,
//             updatedDate: dateTime.toISOString().split('T')[0],
//             exactTimestamp: report.exactUploadTime?.timestamp,
//             reportData: report,
//             labType: 'chemical-aluminium'
//           };
//         });
//       } 
//       // If this is the Chemical Steel Lab (id: 7), fetch its reports
//       else if (parseInt(labId) === 7) {
//         const chemicalSteelReports = JSON.parse(localStorage.getItem('chemicalSteelReports') || '[]');
        
//         // Convert reports to file format for display
//         labFiles = chemicalSteelReports.map((report, index) => {
//           // Check for exactUploadTime first for accurate timestamp
//           let dateTime, formattedTime;
          
//           if (report.exactUploadTime && report.exactUploadTime.timestamp) {
//             // Use the exact timestamp if available
//             const timestamp = typeof report.exactUploadTime.timestamp === 'string' 
//               ? parseInt(report.exactUploadTime.timestamp, 10) 
//               : report.exactUploadTime.timestamp;
              
//             dateTime = new Date(timestamp);
//             formattedTime = dateTime.toLocaleTimeString('en-US', { 
//               hour: '2-digit', 
//               minute: '2-digit',
//               second: '2-digit',
//               hour12: true 
//             });
//           } else {
//             // Fallback to uploadDate or updateDate
//             dateTime = new Date(report.uploadDate || report.updateDate || new Date());
//             formattedTime = dateTime.toLocaleTimeString('en-US', { 
//               hour: '2-digit', 
//               minute: '2-digit',
//               hour12: true 
//             });
//           }
          
//           return {
//             id: report.id || `steel-${index}`,
//             fileName: report.title || `Chemical_Steel_Report_${index + 1}.pdf`,
//             updatedTime: formattedTime,
//             updatedDate: dateTime.toISOString().split('T')[0],
//             exactTimestamp: report.exactUploadTime?.timestamp,
//             reportData: report,
//             labType: 'chemical-steel'
//           };
//         });
//       } 
//       else if (parseInt(labId) === 3) {
//         const rubberReports = JSON.parse(localStorage.getItem('rubberReports') || '[]');
        
//         // Convert reports to file format for display
//         labFiles = rubberReports.map((report, index) => {
//           // Check for exactUploadTime first for accurate timestamp
//           let dateTime, formattedTime;
          
//           if (report.exactUploadTime && report.exactUploadTime.timestamp) {
//             // Use the exact timestamp if available
//             const timestamp = typeof report.exactUploadTime.timestamp === 'string' 
//               ? parseInt(report.exactUploadTime.timestamp, 10) 
//               : report.exactUploadTime.timestamp;
              
//             dateTime = new Date(timestamp);
//             formattedTime = dateTime.toLocaleTimeString('en-US', { 
//               hour: '2-digit', 
//               minute: '2-digit',
//               second: '2-digit',
//               hour12: true 
//             });
//           } else {
//             // Fallback to uploadDate or updateDate
//             dateTime = new Date(report.uploadDate || report.updateDate || new Date());
//             formattedTime = dateTime.toLocaleTimeString('en-US', { 
//               hour: '2-digit', 
//               minute: '2-digit',
//               hour12: true 
//             });
//           }
          
//           return {
//             id: report.id || `rubber-${index}`,
//             fileName: report.title || `Rubber_Report_${index + 1}.pdf`,
//             updatedTime: formattedTime,
//             updatedDate: dateTime.toISOString().split('T')[0],
//             exactTimestamp: report.exactUploadTime?.timestamp,
//             reportData: report,
//             labType: 'rubber'
//           };
//         });
//       }
//       else {
//         // For other labs, we don't have real data yet, so use placeholder data (2 files per lab)
//         labFiles = Array.from({ length: 2 }, (_, index) => {
//           const date = new Date();
//           date.setDate(date.getDate() - Math.floor(Math.random() * 10));
          
//           const formattedDate = date.toISOString().split('T')[0];
//           const hours = String(Math.floor(Math.random() * 24)).padStart(2, '0');
//           const minutes = String(Math.floor(Math.random() * 60)).padStart(2, '0');
//           const formattedTime = `${hours}:${minutes}`;
          
//           return {
//             id: `${labId}-${index + 1}`,
//             fileName: `${decodedLabName.replace(/\s+/g, '_')}_Report_${index + 1}.pdf`,
//             updatedTime: formattedTime,
//             updatedDate: formattedDate,
//             placeholder: true
//           };
//         });
//       }
      
//       setFiles(labFiles);
//     };
    
//     loadFilesForLab();
    
//     // Listen for storage changes to update in real time
//     const handleStorageChange = () => {
//       loadFilesForLab();
//     };
    
//     window.addEventListener('storage', handleStorageChange);
    
//     return () => {
//       window.removeEventListener('storage', handleStorageChange);
//       clearInterval(timeInterval);
//     };
//   }, [labId, labName]);
  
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
  
//   // Handle sorting
//   const requestSort = (key) => {
//     let direction = 'ascending';
//     if (sortConfig.key === key && sortConfig.direction === 'ascending') {
//       direction = 'descending';
//     }
//     setSortConfig({ key, direction });
//   };
  
//   // Sort files based on current sort configuration
//   const sortedFiles = React.useMemo(() => {
//     const sortableFiles = [...files];
//     if (sortConfig.key) {
//       sortableFiles.sort((a, b) => {
//         // Special handling for timestamp-based sorting
//         if (sortConfig.key === 'updatedDate' && a.exactTimestamp && b.exactTimestamp) {
//           // Use the exact timestamp for more accurate sorting if available
//           const aValue = a.exactTimestamp;
//           const bValue = b.exactTimestamp;
//           return sortConfig.direction === 'ascending' ? aValue - bValue : bValue - aValue;
//         }
        
//         // Default string-based sorting for other fields
//         if (a[sortConfig.key] < b[sortConfig.key]) {
//           return sortConfig.direction === 'ascending' ? -1 : 1;
//         }
//         if (a[sortConfig.key] > b[sortConfig.key]) {
//           return sortConfig.direction === 'ascending' ? 1 : -1;
//         }
//         return 0;
//       });
//     }
//     return sortableFiles;
//   }, [files, sortConfig]);
  
//   // Filter files based on search term
//   const filteredFiles = sortedFiles.filter(file => 
//     file.fileName.toLowerCase().includes(searchTerm.toLowerCase())
//   );
  
//   // Handle view file
//   const handleViewFile = (file) => {
//     if (file.reportData) {
//       if (file.labType === 'metallurgical') {
//         // For Metallurgical Lab
//         localStorage.setItem('currentReport', JSON.stringify(file.reportData));
//         localStorage.setItem('fromLabDetails', `${labId}/${labName}`);
//         navigate(`/metallurgical-report/${file.id}`);
//       } else if (file.labType === 'rubber') {
//         // For Rubber Lab
//         localStorage.setItem('currentReport', JSON.stringify(file.reportData));
//         localStorage.setItem('fromLabDetails', `${labId}/${labName}`);
//         navigate(`/rubber-report/${file.id}`);
//       } else if (file.labType === 'chemical-foundry') {
//         // For Chemical Foundry Lab, use the chemical foundry view
//         localStorage.setItem('currentReport', JSON.stringify(file.reportData));
//         // Set flag to indicate navigation source is LabDetailsPage
//         localStorage.setItem('fromLabDetails', `${labId}/${labName}`);
//         navigate(`/chemical-foundry-report/${file.id}`);
//       } else if (file.labType === 'radiology') {
//         // For Radiology Lab, use the radiology view
//         localStorage.setItem('currentReport', JSON.stringify(file.reportData));
//         // Set flag to indicate navigation source is LabDetailsPage
//         localStorage.setItem('fromLabDetails', `${labId}/${labName}`);
//         navigate(`/radiology-report/${file.id}`);
//       } else if (file.labType === 'chemical-aluminium') {
//         // For Chemical Aluminium Lab, use the chemical aluminium view
//         localStorage.setItem('currentReport', JSON.stringify(file.reportData));
//         // Set flag to indicate navigation source is LabDetailsPage
//         localStorage.setItem('fromLabDetails', `${labId}/${labName}`);
//         navigate(`/chemical-aluminium-report/${file.id}`);
//       } else if (file.labType === 'chemical-steel') {
//         // For Chemical Steel Lab
//         localStorage.setItem('currentReport', JSON.stringify(file.reportData));
//         localStorage.setItem('fromLabDetails', `${labId}/${labName}`);
//         navigate(`/chemical-steel-report/${file.id}`);
//       } else if (file.labType === 'mechanical') {
//         // For Mechanical Lab
//         localStorage.setItem('currentReport', JSON.stringify(file.reportData));
//         // Set flag to indicate navigation source is LabDetailsPage
//         localStorage.setItem('fromLabDetails', `${labId}/${labName}`);
//         navigate(`/mechanical-report/${file.id}`);
//       } else {
//         // For other labs, just show an alert
//         alert(`Viewing file: ${file.fileName}`);
//       }
//     } else {
//       // For placeholder data, just show an alert
//       alert(`Viewing file: ${file.fileName}`);
//     }
//   };
  
//   // Handle edit file
//   // eslint-disable-next-line
//   const handleEditFile = (file) => {
//     if (file.reportData) {
//       if (file.labType === 'metallurgical') {
//         // For Metallurgical Lab
//         localStorage.setItem('editReport', JSON.stringify(file.reportData));
//         navigate('/metallurgical-form');
//       } else if (file.labType === 'rubber') {
//         // For Rubber Lab
//         localStorage.setItem('editReport', JSON.stringify(file.reportData));
//         navigate('/rubber-form');
//       } else if (file.labType === 'chemical-foundry') {
//         // For Chemical Foundry Lab, use the chemical foundry edit functionality
//         localStorage.setItem('editReport', JSON.stringify(file.reportData));
//         navigate('/chemical-foundry-form');
//       } else if (file.labType === 'radiology') {
//         // For Radiology Lab, use the radiology edit functionality
//         localStorage.setItem('editReport', JSON.stringify(file.reportData));
//         navigate('/radiology-form');
//       } else if (file.labType === 'chemical-aluminium') {
//         // For Chemical Aluminium Lab, use the chemical aluminium edit functionality
//         localStorage.setItem('editReport', JSON.stringify(file.reportData));
//         navigate('/chemical-aluminium-form');
//       } else if (file.labType === 'chemical-steel') {
//         // For Chemical Steel Lab
//         localStorage.setItem('editReport', JSON.stringify(file.reportData));
//         navigate('/chemical-steel-form');
//       } else if (file.labType === 'mechanical') {
//         // For Mechanical Lab, use the mechanical edit functionality
//         localStorage.setItem('editReport', JSON.stringify(file.reportData));
//         navigate('/mechanical-form');
//       } else {
//         // For other labs, just show an alert for now
//         alert(`Editing file: ${file.fileName}`);
//       }
//     } else {
//       // For placeholder data, just show an alert
//       alert(`Editing file: ${file.fileName}`);
//     }
//   };
  
//   // Handle back button
//   // eslint-disable-next-line
//   const handleBack = () => {
//     navigate('/');
//   };
  
//   // Handle logout
//   const handleLogout = () => {
//     localStorage.removeItem('user');
//     navigate('/login');
//   };

//   const handleBackToDashboard = () => {
//     // Check if we came from supervisor dashboard
//     if (location.state?.fromDashboard === 'supervisor') {
//       navigate('/supervisor-dashboard');
//     } else {
//       // Default fallback to operator dashboard or home
//       navigate('/operator-dashboard');
//     }
//   };

//   return (
//     <div className={`min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-gray-100'}`}>
//       {/* Custom CSS */}
//       <style>
//         {`
//           body.dark-theme {
//             background-color: #111827;
//             color: #f3f4f6;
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

//           /* Header container with back button and search */
//           .header-container {
//             display: flex;
//             justify-content: space-between;
//             align-items: center;
//             margin-bottom: 1.5rem;
//           }

//           /* Back button */
//           .back-button {
//             background-color: #0ea5e9;
//             color: white;
//             font-weight: 500;
//             padding: 0.5rem 1rem;
//             border-radius: 0.375rem;
//             display: flex;
//             align-items: center;
//             gap: 0.5rem;
//             transition: all 0.3s ease;
//             position: relative;
//             overflow: hidden;
//           }

//           .back-button::before {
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

//           .back-button:hover::before {
//             opacity: 0.9;
//             transform: scale(1.05);
//           }

//           .back-button svg {
//             width: 1rem;
//             height: 1rem;
//           }

//           .search-container {
//             position: relative;
//             width: 100%;
//             max-width: 24rem;
//           }

//           .search-input {
//             width: 100%;
//             padding: 0.5rem 1rem 0.5rem 2.5rem;
//             border: ${darkMode ? '1px solid #374151' : '1px solid #d1d5db'};
//             border-radius: 0.5rem;
//             font-size: 0.875rem;
//             background-color: ${darkMode ? '#1f2937' : 'white'};
//             color: ${darkMode ? '#f3f4f6' : '#1f2937'};
//           }

//           .search-input:focus {
//             outline: none;
//             border-color: #0ea5e9;
//             box-shadow: 0 0 0 3px rgba(14, 165, 233, 0.2);
//           }

//           .search-icon {
//             position: absolute;
//             left: 0.75rem;
//             top: 50%;
//             transform: translateY(-50%);
//             color: ${darkMode ? '#9ca3af' : '#6b7280'};
//             width: 1rem;
//             height: 1rem;
//           }

//           /* Lab title styling */
//           .lab-title {
//             font-size: 1.5rem;
//             font-weight: 600;
//             color: ${darkMode ? '#f3f4f6' : '#1f2937'};
//             margin-bottom: 0.5rem;
//           }

//           .lab-subtitle {
//             font-size: 0.875rem;
//             color: ${darkMode ? '#9ca3af' : '#6b7280'};
//             margin-bottom: 1.5rem;
//           }

//           /* Time display styling */
//           .time-display {
//             font-size: 0.875rem;
//             color: ${darkMode ? '#9ca3af' : '#64748b'};
//             text-align: right;
//             margin-bottom: 1rem;
//           }

//           /* Table styling */
//           .table-container {
//             background-color: ${darkMode ? '#1f2937' : 'white'};
//             border-radius: 0.75rem;
//             box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
//             overflow: hidden;
//             border: ${darkMode ? '1px solid #374151' : 'none'};
//           }

//           .table {
//             width: 100%;
//             border-collapse: collapse;
//           }

//           .table th {
//             background-color: ${darkMode ? '#111827' : '#f3f4f6'};
//             padding: 0.75rem 1rem;
//             text-align: left;
//             font-weight: 600;
//             color: ${darkMode ? '#e5e7eb' : '#374151'};
//             border-bottom: ${darkMode ? '1px solid #374151' : '1px solid #e5e7eb'};
//             cursor: pointer;
//             transition: background-color 0.2s;
//           }

//           .table th:hover {
//             background-color: ${darkMode ? '#1f2937' : '#e5e7eb'};
//           }

//           .table td {
//             padding: 0.75rem 1rem;
//             border-bottom: ${darkMode ? '1px solid #374151' : '1px solid #e5e7eb'};
//             color: ${darkMode ? '#d1d5db' : '#4b5563'};
//           }

//           .table tr:last-child td {
//             border-bottom: none;
//           }

//           .table tr:nth-child(even) {
//             background-color: ${darkMode ? '#1a2234' : '#f9fafb'};
//           }

//           .table tr:hover {
//             background-color: ${darkMode ? '#2d3748' : '#f3f4f6'};
//           }

//           .sort-icon {
//             display: inline-block;
//             width: 0.75rem;
//             height: 0.75rem;
//             margin-left: 0.5rem;
//           }

//           /* Button styling */
//           .action-buttons {
//             display: flex;
//             gap: 0.5rem;
//           }

//           .view-button, .edit-button {
//             color: white;
//             font-size: 0.75rem;
//             font-weight: 500;
//             padding: 0.25rem 0.75rem;
//             border-radius: 0.375rem;
//             display: flex;
//             align-items: center;
//             gap: 0.25rem;
//             transition: all 0.2s;
//             position: relative;
//             overflow: hidden;
//             z-index: 1;
//           }

//           .view-button::before, .edit-button::before {
//             content: '';
//             position: absolute;
//             top: 0;
//             left: 0;
//             width: 100%;
//             height: 100%;
//             z-index: -1;
//             transition: all 0.3s ease;
//           }

//           .view-button::before {
//             background: linear-gradient(90deg, rgba(14, 165, 233, 1) 0%, rgba(56, 189, 248, 1) 100%);
//           }

//           .edit-button::before {
//             background: linear-gradient(90deg, rgba(16, 185, 129, 1) 0%, rgba(5, 150, 105, 1) 100%);
//           }

//           .view-button:hover::before, .edit-button:hover::before {
//             opacity: 0.9;
//             transform: scale(1.05);
//           }
//             .button-icon {
//             width: 0.75rem;
//             height: 0.75rem;
//           }

//           /* Empty state */
//           .empty-state {
//             text-align: center;
//             padding: 3rem 1rem;
//             color: ${darkMode ? '#9ca3af' : '#6b7280'};
//           }

//           .empty-icon {
//             width: 3rem;
//             height: 3rem;
//             margin: 0 auto 1rem;
//             color: ${darkMode ? '#374151' : '#d1d5db'};
//           }

//           .empty-text {
//             font-size: 0.875rem;
//             margin-bottom: 1rem;
//           }
//         `}
//       </style>

//       {/* Navbar with logo */}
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
//         {/* Header with back button and search */}
//         <div className="header-container">
//           <button className="back-button" onClick={handleBackToDashboard}>
//             <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//               <line x1="19" y1="12" x2="5" y2="12" />
//               <polyline points="12 19 5 12 12 5" />
//             </svg>
//             Back to Dashboard
//           </button>

//           <div className="search-container">
//             <svg xmlns="http://www.w3.org/2000/svg" className="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//               <circle cx="11" cy="11" r="8" />
//               <line x1="21" y1="21" x2="16.65" y2="16.65" />
//             </svg>
//             <input
//               type="text"
//               placeholder="Search files..."
//               className="search-input"
//               value={searchTerm}
//               onChange={(e) => setSearchTerm(e.target.value)}
//             />
//           </div>
//         </div>

//         {/* Lab Title and time display */}
//         <h1 className="lab-title">{decodeURIComponent(labName || 'Lab')} Details</h1>
//         <p className="lab-subtitle">View and manage reports for this laboratory</p>
        
//         <div className="time-display">
//           {currentTime.toLocaleString('en-US', { 
//             weekday: 'long', 
//             year: 'numeric', 
//             month: 'long', 
//             day: 'numeric',
//             hour: '2-digit',
//             minute: '2-digit'
//           })}
//         </div>

//         {/* Files Table */}
//         <div className="table-container">
//           {filteredFiles.length > 0 ? (
//             <table className="table">
//               <thead>
//                 <tr>
//                   <th onClick={() => requestSort('id')}>
//                     S.No
//                     {sortConfig.key === 'id' && (
//                       <span className="sort-icon">
//                         {sortConfig.direction === 'ascending' ? '↑' : '↓'}
//                       </span>
//                     )}
//                   </th>
//                   <th onClick={() => requestSort('fileName')}>
//                     Filename
//                     {sortConfig.key === 'fileName' && (
//                       <span className="sort-icon">
//                         {sortConfig.direction === 'ascending' ? '↑' : '↓'}
//                       </span>
//                     )}
//                   </th>
//                   <th onClick={() => requestSort('updatedTime')}>
//                     Updated Time
//                     {sortConfig.key === 'updatedTime' && (
//                       <span className="sort-icon">
//                         {sortConfig.direction === 'ascending' ? '↑' : '↓'}
//                       </span>
//                     )}
//                   </th>
//                   <th onClick={() => requestSort('updatedDate')}>
//                     Updated Date
//                     {sortConfig.key === 'updatedDate' && (
//                       <span className="sort-icon">
//                         {sortConfig.direction === 'ascending' ? '↑' : '↓'}
//                       </span>
//                     )}
//                   </th>
//                   <th>Actions</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {filteredFiles.map((file, index) => (
//                   <tr key={file.id}>
//                     <td>{index + 1}</td>
//                     <td>{file.fileName}</td>
//                     <td>{file.updatedTime}</td>
//                     <td>{file.updatedDate}</td>
//                     <td>
//                       <div className="action-buttons">
//                         <button 
//                           className="view-button"
//                           onClick={() => handleViewFile(file)}
//                         >
//                           <svg className="button-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//                             <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
//                             <circle cx="12" cy="12" r="3" />
//                           </svg>
//                           View
//                         </button>
//                         {/* <button 
//                           className="edit-button"
//                           onClick={() => handleEditFile(file)}
//                         >
//                           <svg className="button-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//                             <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
//                             <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
//                           </svg>
//                           Edit
//                         </button> */}
//                       </div>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           ) : (
//             <div className="empty-state">
//               <svg className="empty-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//                 <path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" />
//                 <polyline points="13 2 13 9 20 9" />
//               </svg>
//               <p className="empty-text">No files found matching your search criteria.</p>
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default LabDetailsPage;






























import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';

const LabDetailsPage = () => {
  const { labName, labId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const [files, setFiles] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortConfig, setSortConfig] = useState({ key: 'updatedDate', direction: 'descending' });
  const [darkMode, setDarkMode] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());
  
  // Initialize files and theme settings on component mount
  useEffect(() => {
    // Check for saved theme preference
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      setDarkMode(true);
      document.body.classList.add('dark-theme');
    }
    
    // Update time every minute
    const timeInterval = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000);
    
    const loadFilesForLab = () => {
      const decodedLabName = decodeURIComponent(labName || 'Lab');
      let labFiles = [];
      
      // If this is the Metallurgical Lab (id: 1), fetch its reports
      if (parseInt(labId) === 1) {
        const metallurgicalReports = JSON.parse(localStorage.getItem('metallurgicalReports') || '[]');
        
        // Convert reports to file format for display
        labFiles = metallurgicalReports.map((report, index) => {
          // Check for exactUploadTime first for accurate timestamp
          let dateTime, formattedTime;
          
          if (report.exactUploadTime && report.exactUploadTime.timestamp) {
            // Use the exact timestamp if available
            const timestamp = typeof report.exactUploadTime.timestamp === 'string' 
              ? parseInt(report.exactUploadTime.timestamp, 10) 
              : report.exactUploadTime.timestamp;
              
            dateTime = new Date(timestamp);
            formattedTime = dateTime.toLocaleTimeString('en-US', { 
              hour: '2-digit', 
              minute: '2-digit',
              second: '2-digit',
              hour12: true 
            });
          } else {
            // Fallback to uploadDate or updateDate
            dateTime = new Date(report.uploadDate || report.updateDate || new Date());
            formattedTime = dateTime.toLocaleTimeString('en-US', { 
              hour: '2-digit', 
              minute: '2-digit',
              hour12: true 
            });
          }
          
          return {
            id: report.id || `metal-${index}`,
            fileName: report.title || `Metallurgical_Report_${index + 1}.pdf`,
            updatedTime: formattedTime,
            updatedDate: dateTime.toISOString().split('T')[0],
            exactTimestamp: report.exactUploadTime?.timestamp,
            reportData: report,
            labType: 'metallurgical'
          };
        });
      }
      // If this is the Chemical Foundry Lab (id: 2), fetch its reports
      else if (parseInt(labId) === 2) {
        // FIXED: Using "chemicalReports" to match ChemicalFoundryReports component
        const chemicalFoundryReports = JSON.parse(localStorage.getItem('chemicalReports') || '[]');
        
        // Convert reports to file format for display
        labFiles = chemicalFoundryReports.map((report, index) => {
          // Check for exactUploadTime first for accurate timestamp
          let dateTime, formattedTime;
          
          if (report.exactUploadTime && report.exactUploadTime.timestamp) {
            // Use the exact timestamp if available
            const timestamp = typeof report.exactUploadTime.timestamp === 'string' 
              ? parseInt(report.exactUploadTime.timestamp, 10) 
              : report.exactUploadTime.timestamp;
              
            dateTime = new Date(timestamp);
            formattedTime = dateTime.toLocaleTimeString('en-US', { 
              hour: '2-digit', 
              minute: '2-digit',
              second: '2-digit',
              hour12: true 
            });
          } else {
            // Fallback to uploadDate or updateDate
            dateTime = new Date(report.uploadDate || report.updateDate || new Date());
            formattedTime = dateTime.toLocaleTimeString('en-US', { 
              hour: '2-digit', 
              minute: '2-digit',
              hour12: true 
            });
          }
          
          return {
            id: report.id || `foundry-${index}`,
            fileName: report.title || `Chemical_Foundry_Report_${index + 1}.pdf`,
            updatedTime: formattedTime,
            updatedDate: dateTime.toISOString().split('T')[0],
            exactTimestamp: report.exactUploadTime?.timestamp,
            reportData: report,
            labType: 'chemical-foundry'
          };
        });
      }
      // If this is the Mechanical Lab (id: 4), fetch its reports
      else if (parseInt(labId) === 4) {
        const mechanicalReports = JSON.parse(localStorage.getItem('mechanicalReports') || '[]');
        
        // Convert reports to file format for display
        labFiles = mechanicalReports.map((report, index) => {
          // Check for exactUploadTime first for accurate timestamp
          let dateTime, formattedTime;
          
          if (report.exactUploadTime && report.exactUploadTime.timestamp) {
            // Use the exact timestamp if available
            const timestamp = typeof report.exactUploadTime.timestamp === 'string' 
              ? parseInt(report.exactUploadTime.timestamp, 10) 
              : report.exactUploadTime.timestamp;
              
            dateTime = new Date(timestamp);
            formattedTime = dateTime.toLocaleTimeString('en-US', { 
              hour: '2-digit', 
              minute: '2-digit',
              second: '2-digit',
              hour12: true 
            });
          } else {
            // Fallback to uploadDate or updateDate
            dateTime = new Date(report.uploadDate || report.updateDate || new Date());
            formattedTime = dateTime.toLocaleTimeString('en-US', { 
              hour: '2-digit', 
              minute: '2-digit',
              hour12: true 
            });
          }
          
          return {
            id: report.id || `mech-${index}`,
            fileName: report.title || `Mechanical_Report_${index + 1}.pdf`,
            updatedTime: formattedTime,
            updatedDate: dateTime.toISOString().split('T')[0],
            exactTimestamp: report.exactUploadTime?.timestamp,
            reportData: report,
            labType: 'mechanical'
          };
        });
      }
      // If this is the Radiology Lab (id: 5), fetch its reports
      else if (parseInt(labId) === 5) {
        const radiologyReports = JSON.parse(localStorage.getItem('radiologyReports') || '[]');
        
        // Convert reports to file format for display
        labFiles = radiologyReports.map((report, index) => {
          // Check for exactUploadTime first for accurate timestamp
          let dateTime, formattedTime;
          
          if (report.exactUploadTime && report.exactUploadTime.timestamp) {
            // Use the exact timestamp if available
            dateTime = new Date(report.exactUploadTime.timestamp);
            formattedTime = dateTime.toLocaleTimeString('en-US', { 
              hour: '2-digit', 
              minute: '2-digit',
              second: '2-digit',
              hour12: true 
            });
          } else {
            // Fallback to uploadDate or updateDate
            dateTime = new Date(report.uploadDate || report.updateDate || new Date());
            formattedTime = dateTime.toLocaleTimeString('en-US', { 
              hour: '2-digit', 
              minute: '2-digit',
              hour12: true 
            });
          }
          
          return {
            id: report.id || `rad-${index}`,
            fileName: report.title || `Radiology_Report_${index + 1}.pdf`,
            updatedTime: formattedTime,
            updatedDate: dateTime.toISOString().split('T')[0],
            exactTimestamp: report.exactUploadTime?.timestamp,
            reportData: report,
            labType: 'radiology'
          };
        });
      } 
      // If this is the Chemical Aluminium Lab (id: 6), fetch its reports
      else if (parseInt(labId) === 6) {
        const chemicalAluminiumReports = JSON.parse(localStorage.getItem('chemicalAluminiumReports') || '[]');
        
        console.log('Chemical Aluminium Reports:', chemicalAluminiumReports);
        
        // Convert reports to file format for display
        labFiles = chemicalAluminiumReports.map((report, index) => {
          // Check for exactUploadTime first for accurate timestamp
          let dateTime, formattedTime;
          
          if (report.exactUploadTime && report.exactUploadTime.timestamp) {
            // Use the exact timestamp if available
            const timestamp = typeof report.exactUploadTime.timestamp === 'string' 
              ? parseInt(report.exactUploadTime.timestamp, 10) 
              : report.exactUploadTime.timestamp;
              
            dateTime = new Date(timestamp);
            formattedTime = dateTime.toLocaleTimeString('en-US', { 
              hour: '2-digit', 
              minute: '2-digit',
              second: '2-digit',
              hour12: true 
            });
          } else {
            // Fallback to uploadDate or updateDate
            dateTime = new Date(report.uploadDate || report.updateDate || new Date());
            formattedTime = dateTime.toLocaleTimeString('en-US', { 
              hour: '2-digit', 
              minute: '2-digit',
              hour12: true 
            });
          }
          
          return {
            id: report.id || `chem-${index}`,
            fileName: report.title || `Chemical_Aluminium_Report_${index + 1}.pdf`,
            updatedTime: formattedTime,
            updatedDate: dateTime.toISOString().split('T')[0],
            exactTimestamp: report.exactUploadTime?.timestamp,
            reportData: report,
            labType: 'chemical-aluminium'
          };
        });
      } 
      // If this is the Chemical Steel Lab (id: 7), fetch its reports
      else if (parseInt(labId) === 7) {
        const chemicalSteelReports = JSON.parse(localStorage.getItem('chemicalSteelReports') || '[]');
        
        // Convert reports to file format for display
        labFiles = chemicalSteelReports.map((report, index) => {
          // Check for exactUploadTime first for accurate timestamp
          let dateTime, formattedTime;
          
          if (report.exactUploadTime && report.exactUploadTime.timestamp) {
            // Use the exact timestamp if available
            const timestamp = typeof report.exactUploadTime.timestamp === 'string' 
              ? parseInt(report.exactUploadTime.timestamp, 10) 
              : report.exactUploadTime.timestamp;
              
            dateTime = new Date(timestamp);
            formattedTime = dateTime.toLocaleTimeString('en-US', { 
              hour: '2-digit', 
              minute: '2-digit',
              second: '2-digit',
              hour12: true 
            });
          } else {
            // Fallback to uploadDate or updateDate
            dateTime = new Date(report.uploadDate || report.updateDate || new Date());
            formattedTime = dateTime.toLocaleTimeString('en-US', { 
              hour: '2-digit', 
              minute: '2-digit',
              hour12: true 
            });
          }
          
          return {
            id: report.id || `steel-${index}`,
            fileName: report.title || `Chemical_Steel_Report_${index + 1}.pdf`,
            updatedTime: formattedTime,
            updatedDate: dateTime.toISOString().split('T')[0],
            exactTimestamp: report.exactUploadTime?.timestamp,
            reportData: report,
            labType: 'chemical-steel'
          };
        });
      } 
      else if (parseInt(labId) === 3) {
        const rubberReports = JSON.parse(localStorage.getItem('rubberReports') || '[]');
        
        // Convert reports to file format for display
        labFiles = rubberReports.map((report, index) => {
          // Check for exactUploadTime first for accurate timestamp
          let dateTime, formattedTime;
          
          if (report.exactUploadTime && report.exactUploadTime.timestamp) {
            // Use the exact timestamp if available
            const timestamp = typeof report.exactUploadTime.timestamp === 'string' 
              ? parseInt(report.exactUploadTime.timestamp, 10) 
              : report.exactUploadTime.timestamp;
              
            dateTime = new Date(timestamp);
            formattedTime = dateTime.toLocaleTimeString('en-US', { 
              hour: '2-digit', 
              minute: '2-digit',
              second: '2-digit',
              hour12: true 
            });
          } else {
            // Fallback to uploadDate or updateDate
            dateTime = new Date(report.uploadDate || report.updateDate || new Date());
            formattedTime = dateTime.toLocaleTimeString('en-US', { 
              hour: '2-digit', 
              minute: '2-digit',
              hour12: true 
            });
          }
          
          // Use the actual file name from the report if available
          const fileName = report.fileName || report.title || `Rubber_Report_${index + 1}.pdf`;
          
          return {
            id: report.id || `rubber-${index}`,
            fileName: fileName,
            updatedTime: formattedTime,
            updatedDate: dateTime.toISOString().split('T')[0],
            exactTimestamp: report.exactUploadTime?.timestamp,
            reportData: report,
            labType: 'rubber'
          };
        });
      }
      else {
        // For other labs, we don't have real data yet, so use placeholder data (2 files per lab)
        labFiles = Array.from({ length: 2 }, (_, index) => {
          const date = new Date();
          date.setDate(date.getDate() - Math.floor(Math.random() * 10));
          
          const formattedDate = date.toISOString().split('T')[0];
          const hours = String(Math.floor(Math.random() * 24)).padStart(2, '0');
          const minutes = String(Math.floor(Math.random() * 60)).padStart(2, '0');
          const formattedTime = `${hours}:${minutes}`;
          
          return {
            id: `${labId}-${index + 1}`,
            fileName: `${decodedLabName.replace(/\s+/g, '_')}_Report_${index + 1}.pdf`,
            updatedTime: formattedTime,
            updatedDate: formattedDate,
            placeholder: true
          };
        });
      }
      
      setFiles(labFiles);
    };
    
    loadFilesForLab();
    
    // Listen for storage changes to update in real time
    const handleStorageChange = () => {
      loadFilesForLab();
    };
    
    window.addEventListener('storage', handleStorageChange);
    
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      clearInterval(timeInterval);
    };
  }, [labId, labName]);
  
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
  
  // Handle sorting
  const requestSort = (key) => {
    let direction = 'ascending';
    if (sortConfig.key === key && sortConfig.direction === 'ascending') {
      direction = 'descending';
    }
    setSortConfig({ key, direction });
  };
  
  // Sort files based on current sort configuration
  const sortedFiles = React.useMemo(() => {
    const sortableFiles = [...files];
    if (sortConfig.key) {
      sortableFiles.sort((a, b) => {
        // Special handling for timestamp-based sorting
        if (sortConfig.key === 'updatedDate' && a.exactTimestamp && b.exactTimestamp) {
          // Use the exact timestamp for more accurate sorting if available
          const aValue = a.exactTimestamp;
          const bValue = b.exactTimestamp;
          return sortConfig.direction === 'ascending' ? aValue - bValue : bValue - aValue;
        }
        
        // Default string-based sorting for other fields
        if (a[sortConfig.key] < b[sortConfig.key]) {
          return sortConfig.direction === 'ascending' ? -1 : 1;
        }
        if (a[sortConfig.key] > b[sortConfig.key]) {
          return sortConfig.direction === 'ascending' ? 1 : -1;
        }
        return 0;
      });
    }
    return sortableFiles;
  }, [files, sortConfig]);
  
  // Filter files based on search term
  const filteredFiles = sortedFiles.filter(file => 
    file.fileName.toLowerCase().includes(searchTerm.toLowerCase())
  );
  
  // Handle view file
  const handleViewFile = (file) => {
    if (file.reportData) {
      if (file.labType === 'metallurgical') {
        // For Metallurgical Lab
        localStorage.setItem('currentReport', JSON.stringify(file.reportData));
        localStorage.setItem('fromLabDetails', `${labId}/${labName}`);
        navigate(`/metallurgical-report/${file.id}`);
      } else if (file.labType === 'rubber') {
        // For Rubber Lab
        localStorage.setItem('currentReport', JSON.stringify(file.reportData));
        localStorage.setItem('fromLabDetails', `${labId}/${labName}`);
        navigate(`/rubber-report/${file.id}`);
      } else if (file.labType === 'chemical-foundry') {
        // For Chemical Foundry Lab, use the chemical foundry view
        localStorage.setItem('currentReport', JSON.stringify(file.reportData));
        // Set flag to indicate navigation source is LabDetailsPage
        localStorage.setItem('fromLabDetails', `${labId}/${labName}`);
        navigate(`/chemical-foundry-report/${file.id}`);
      } else if (file.labType === 'radiology') {
        // For Radiology Lab, use the radiology view
        localStorage.setItem('currentReport', JSON.stringify(file.reportData));
        // Set flag to indicate navigation source is LabDetailsPage
        localStorage.setItem('fromLabDetails', `${labId}/${labName}`);
        navigate(`/radiology-report/${file.id}`);
      } else if (file.labType === 'chemical-aluminium') {
        // For Chemical Aluminium Lab, use the chemical aluminium view
        localStorage.setItem('currentReport', JSON.stringify(file.reportData));
        // Set flag to indicate navigation source is LabDetailsPage
        localStorage.setItem('fromLabDetails', `${labId}/${labName}`);
        navigate(`/chemical-aluminium-report/${file.id}`);
      } else if (file.labType === 'chemical-steel') {
        // For Chemical Steel Lab
        localStorage.setItem('currentReport', JSON.stringify(file.reportData));
        localStorage.setItem('fromLabDetails', `${labId}/${labName}`);
        navigate(`/chemical-steel-report/${file.id}`);
      } else if (file.labType === 'mechanical') {
        // For Mechanical Lab
        localStorage.setItem('currentReport', JSON.stringify(file.reportData));
        // Set flag to indicate navigation source is LabDetailsPage
        localStorage.setItem('fromLabDetails', `${labId}/${labName}`);
        navigate(`/mechanical-report/${file.id}`);
      } else {
        // For other labs, just show an alert
        alert(`Viewing file: ${file.fileName}`);
      }
    } else {
      // For placeholder data, just show an alert
      alert(`Viewing file: ${file.fileName}`);
    }
  };
  
  // Handle edit file
  // eslint-disable-next-line
  const handleEditFile = (file) => {
    if (file.reportData) {
      if (file.labType === 'metallurgical') {
        // For Metallurgical Lab
        localStorage.setItem('editReport', JSON.stringify(file.reportData));
        navigate('/metallurgical-form');
      } else if (file.labType === 'rubber') {
        // For Rubber Lab
        localStorage.setItem('editReport', JSON.stringify(file.reportData));
        navigate('/rubber-form');
      } else if (file.labType === 'chemical-foundry') {
        // For Chemical Foundry Lab, use the chemical foundry edit functionality
        localStorage.setItem('editReport', JSON.stringify(file.reportData));
        navigate('/chemical-foundry-form');
      } else if (file.labType === 'radiology') {
        // For Radiology Lab, use the radiology edit functionality
        localStorage.setItem('editReport', JSON.stringify(file.reportData));
        navigate('/radiology-form');
      } else if (file.labType === 'chemical-aluminium') {
        // For Chemical Aluminium Lab, use the chemical aluminium edit functionality
        localStorage.setItem('editReport', JSON.stringify(file.reportData));
        navigate('/chemical-aluminium-form');
      } else if (file.labType === 'chemical-steel') {
        // For Chemical Steel Lab
        localStorage.setItem('editReport', JSON.stringify(file.reportData));
        navigate('/chemical-steel-form');
      } else if (file.labType === 'mechanical') {
        // For Mechanical Lab, use the mechanical edit functionality
        localStorage.setItem('editReport', JSON.stringify(file.reportData));
        navigate('/mechanical-form');
      } else {
        // For other labs, just show an alert for now
        alert(`Editing file: ${file.fileName}`);
      }
    } else {
      // For placeholder data, just show an alert
      alert(`Editing file: ${file.fileName}`);
    }
  };
  
  // Handle back button
  // eslint-disable-next-line
  const handleBack = () => {
    navigate('/');
  };
  
  // Handle logout
  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/login');
  };

  const handleBackToDashboard = () => {
    // Check if we came from supervisor dashboard
    if (location.state?.fromDashboard === 'supervisor') {
      navigate('/supervisor-dashboard');
    } else {
      // Default fallback to operator dashboard or home
      navigate('/operator-dashboard');
    }
  };

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-gray-100'}`}>
      {/* Custom CSS */}
      <style>
        {`
          body.dark-theme {
            background-color: #111827;
            color: #f3f4f6;
          }
          
          /* Dark mode styles */
          .dark-card {
            background-color: #1f2937;
            color: #f3f4f6;
          }
          
          .dark-text {
            color: #f3f4f6;
          }
          
          .dark-container {
            background-color: #111827;
            border: 1px solid #374151;
          }

          /* Navbar styling */
          .navbar {
            background: ${darkMode ? '#111827' : '#1e293b'};
            box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
            height: 64px;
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
            height: 32px;
            width: auto;
          }
          
          .controls-container {
            display: flex;
            align-items: center;
            gap: 1rem;
          }

          .logout-button {
            background-color: #0ea5e9; /* Sky blue */
            color: white;
            font-weight: bold;
            padding: 0.5rem 1rem;
            border-radius: 0.375rem;
            box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
            transition: all 0.3s ease;
            display: flex;
            align-items: center;
            font-size: 0.875rem;
          }

          .logout-button:hover {
            background-color: #0284c7;
            transform: scale(1.05);
          }

          .logout-icon {
            height: 1rem;
            width: 1rem;
            margin-right: 0.5rem;
          }
          
          /* Theme toggle */
          .theme-toggle {
            width: 48px;
            height: 24px;
            border-radius: 12px;
            background-color: ${darkMode ? '#4f46e5' : '#cbd5e1'};
            position: relative;
            cursor: pointer;
            transition: all 0.3s ease;
          }
          
          .toggle-thumb {
            position: absolute;
            top: 2px;
            left: ${darkMode ? '26px' : '2px'};
            width: 20px;
            height: 20px;
            border-radius: 50%;
            background-color: white;
            transition: all 0.3s ease;
          }

          /* Main content styling */
          .main-container {
            max-width: 1280px;
            margin: 0 auto;
            padding: 84px 1rem 2rem; /* Added top padding to account for fixed navbar */
          }

          /* Header container with back button and search */
          .header-container {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 1.5rem;
          }

          /* Back button */
          .back-button {
            background-color: #0ea5e9;
            color: white;
            font-weight: 500;
            padding: 0.5rem 1rem;
            border-radius: 0.375rem;
            display: flex;
            align-items: center;
            gap: 0.5rem;
            transition: all 0.3s ease;
            position: relative;
            overflow: hidden;
          }

          .back-button::before {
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

          .back-button:hover::before {
            opacity: 0.9;
            transform: scale(1.05);
          }

          .back-button svg {
            width: 1rem;
            height: 1rem;
          }

          .search-container {
            position: relative;
            width: 100%;
            max-width: 24rem;
          }

          .search-input {
            width: 100%;
            padding: 0.5rem 1rem 0.5rem 2.5rem;
            border: ${darkMode ? '1px solid #374151' : '1px solid #d1d5db'};
            border-radius: 0.5rem;
            font-size: 0.875rem;
            background-color: ${darkMode ? '#1f2937' : 'white'};
            color: ${darkMode ? '#f3f4f6' : '#1f2937'};
          }

          .search-input:focus {
            outline: none;
            border-color: #0ea5e9;
            box-shadow: 0 0 0 3px rgba(14, 165, 233, 0.2);
          }

          .search-icon {
            position: absolute;
            left: 0.75rem;
            top: 50%;
            transform: translateY(-50%);
            color: ${darkMode ? '#9ca3af' : '#6b7280'};
            width: 1rem;
            height: 1rem;
          }

          /* Lab title styling */
          .lab-title {
            font-size: 1.5rem;
            font-weight: 600;
            color: ${darkMode ? '#f3f4f6' : '#1f2937'};
            margin-bottom: 0.5rem;
          }

          .lab-subtitle {
            font-size: 0.875rem;
            color: ${darkMode ? '#9ca3af' : '#6b7280'};
            margin-bottom: 1.5rem;
          }

          /* Time display styling */
          .time-display {
            font-size: 0.875rem;
            color: ${darkMode ? '#9ca3af' : '#64748b'};
            text-align: right;
            margin-bottom: 1rem;
          }

          /* Table styling */
          .table-container {
            background-color: ${darkMode ? '#1f2937' : 'white'};
            border-radius: 0.75rem;
            box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
            overflow: hidden;
            border: ${darkMode ? '1px solid #374151' : 'none'};
          }

          .table {
            width: 100%;
            border-collapse: collapse;
          }

          .table th {
            background-color: ${darkMode ? '#111827' : '#f3f4f6'};
            padding: 0.75rem 1rem;
            text-align: left;
            font-weight: 600;
            color: ${darkMode ? '#e5e7eb' : '#374151'};
            border-bottom: ${darkMode ? '1px solid #374151' : '1px solid #e5e7eb'};
            cursor: pointer;
            transition: background-color 0.2s;
          }

          .table th:hover {
            background-color: ${darkMode ? '#1f2937' : '#e5e7eb'};
          }

          .table td {
            padding: 0.75rem 1rem;
            border-bottom: ${darkMode ? '1px solid #374151' : '1px solid #e5e7eb'};
            color: ${darkMode ? '#d1d5db' : '#4b5563'};
          }

          .table tr:last-child td {
            border-bottom: none;
          }

          .table tr:nth-child(even) {
            background-color: ${darkMode ? '#1a2234' : '#f9fafb'};
          }

          .table tr:hover {
            background-color: ${darkMode ? '#2d3748' : '#f3f4f6'};
          }

          .sort-icon {
            display: inline-block;
            width: 0.75rem;
            height: 0.75rem;
            margin-left: 0.5rem;
          }

          /* Button styling */
          .action-buttons {
            display: flex;
            gap: 0.5rem;
          }

          .view-button, .edit-button {
            color: white;
            font-size: 0.75rem;
            font-weight: 500;
            padding: 0.25rem 0.75rem;
            border-radius: 0.375rem;
            display: flex;
            align-items: center;
            gap: 0.25rem;
            transition: all 0.2s;
            position: relative;
            overflow: hidden;
            z-index: 1;
          }

          .view-button::before, .edit-button::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            z-index: -1;
            transition: all 0.3s ease;
          }

          .view-button::before {
            background: linear-gradient(90deg, rgba(14, 165, 233, 1) 0%, rgba(56, 189, 248, 1) 100%);
          }

          .edit-button::before {
            background: linear-gradient(90deg, rgba(16, 185, 129, 1) 0%, rgba(5, 150, 105, 1) 100%);
          }

          .view-button:hover::before, .edit-button:hover::before {
            opacity: 0.9;
            transform: scale(1.05);
          }
            .button-icon {
            width: 0.75rem;
            height: 0.75rem;
          }

          /* Empty state */
          .empty-state {
            text-align: center;
            padding: 3rem 1rem;
            color: ${darkMode ? '#9ca3af' : '#6b7280'};
          }

          .empty-icon {
            width: 3rem;
            height: 3rem;
            margin: 0 auto 1rem;
            color: ${darkMode ? '#374151' : '#d1d5db'};
          }

          .empty-text {
            font-size: 0.875rem;
            margin-bottom: 1rem;
          }
        `}
      </style>

      {/* Navbar with logo */}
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

            {/* Controls container with theme toggle and logout */}
            <div className="controls-container">
              {/* Theme toggle */}
              <div className="theme-toggle" onClick={toggleDarkMode}>
                <div className="toggle-thumb"></div>
              </div>
              
              {/* Logout Button */}
              <button className="logout-button" onClick={handleLogout}>
                <svg className="logout-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                  <polyline points="16 17 21 12 16 7" />
                  <line x1="21" y1="12" x2="9" y2="12" />
                </svg>
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="main-container">
        {/* Header with back button and search */}
        <div className="header-container">
          <button className="back-button" onClick={handleBackToDashboard}>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="19" y1="12" x2="5" y2="12" />
              <polyline points="12 19 5 12 12 5" />
            </svg>
            Back to Dashboard
          </button>

          <div className="search-container">
            <svg xmlns="http://www.w3.org/2000/svg" className="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              type="text"
              placeholder="Search files..."
              className="search-input"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {/* Lab Title and time display */}
        <h1 className="lab-title">{decodeURIComponent(labName || 'Lab')} Details</h1>
        <p className="lab-subtitle">View and manage reports for this laboratory</p>
        
        <div className="time-display">
          {currentTime.toLocaleString('en-US', { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
          })}
        </div>

        {/* Files Table */}
        <div className="table-container">
          {filteredFiles.length > 0 ? (
            <table className="table">
              <thead>
                <tr>
                  <th onClick={() => requestSort('id')}>
                    S.No
                    {sortConfig.key === 'id' && (
                      <span className="sort-icon">
                        {sortConfig.direction === 'ascending' ? '↑' : '↓'}
                      </span>
                    )}
                  </th>
                  <th onClick={() => requestSort('fileName')}>
                    Filename
                    {sortConfig.key === 'fileName' && (
                      <span className="sort-icon">
                        {sortConfig.direction === 'ascending' ? '↑' : '↓'}
                      </span>
                    )}
                  </th>
                  <th onClick={() => requestSort('updatedTime')}>
                    Updated Time
                    {sortConfig.key === 'updatedTime' && (
                      <span className="sort-icon">
                        {sortConfig.direction === 'ascending' ? '↑' : '↓'}
                      </span>
                    )}
                  </th>
                  <th onClick={() => requestSort('updatedDate')}>
                    Updated Date
                    {sortConfig.key === 'updatedDate' && (
                      <span className="sort-icon">
                        {sortConfig.direction === 'ascending' ? '↑' : '↓'}
                      </span>
                    )}
                  </th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredFiles.map((file, index) => (
                  <tr key={file.id}>
                    <td>{index + 1}</td>
                    <td>{file.fileName}</td>
                    <td>{file.updatedTime}</td>
                    <td>{file.updatedDate}</td>
                    <td>
                      <div className="action-buttons">
                        <button 
                          className="view-button"
                          onClick={() => handleViewFile(file)}
                        >
                          <svg className="button-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                            <circle cx="12" cy="12" r="3" />
                          </svg>
                          View
                        </button>
                        {/* <button 
                          className="edit-button"
                          onClick={() => handleEditFile(file)}
                        >
                          <svg className="button-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                          </svg>
                          Edit
                        </button> */}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div className="empty-state">
              <svg className="empty-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" />
                <polyline points="13 2 13 9 20 9" />
              </svg>
              <p className="empty-text">No files found matching your search criteria.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default LabDetailsPage;