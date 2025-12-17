// import React, { useState, useEffect, useRef } from 'react';
// import { useNavigate } from 'react-router-dom';

// const ChemicalAluminiumDashboard = () => {
//   // Add navigation hook
//   const navigate = useNavigate();
  
//   // State for file upload
//   const [files, setFiles] = useState([]);
//   const [isDragging, setIsDragging] = useState(false);
//   const fileInputRef = useRef(null);
  
//   // Authentication check
//   useEffect(() => {
//     // Check if user is logged in
//     const user = localStorage.getItem('user');
//     if (!user) {
//       // If not logged in, redirect to login page
//       navigate('/login');
//     }
//   }, [navigate]);
  
//   // Handle logout
//   const handleLogout = () => {
//     // Remove user data from localStorage
//     localStorage.removeItem('user');
//     // Redirect to login page
//     navigate('/login');
//   };
  
//   // Handle View Reports button click
//   const handleViewReports = () => {
//     navigate('/chemical-aluminium-reports');
//   };

//   // Handle drag events
//   const handleDragEnter = (e) => {
//     e.preventDefault();
//     e.stopPropagation();
//     setIsDragging(true);
//   };

//   const handleDragLeave = (e) => {
//     e.preventDefault();
//     e.stopPropagation();
//     setIsDragging(false);
//   };

//   const handleDragOver = (e) => {
//     e.preventDefault();
//     e.stopPropagation();
//     if (!isDragging) {
//       setIsDragging(true);
//     }
//   };

//   const handleDrop = (e) => {
//     e.preventDefault();
//     e.stopPropagation();
//     setIsDragging(false);
    
//     if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
//       handleFiles(e.dataTransfer.files);
//     }
//   };

//   // Handle file selection
//   const handleFileSelect = (e) => {
//     if (e.target.files && e.target.files.length > 0) {
//       handleFiles(e.target.files);
//     }
//   };

//   // Process files
//   const handleFiles = (fileList) => {
//     const newFiles = Array.from(fileList).map(file => ({
//       id: Date.now() + Math.random().toString(36).substring(2, 15),
//       name: file.name,
//       size: file.size,
//       type: file.type,
//       progress: 0,
//       uploaded: false,
//       error: false
//     }));
    
//     setFiles(prevFiles => [...prevFiles, ...newFiles]);
    
//     // Simulate upload progress
//     newFiles.forEach(file => {
//       simulateFileUpload(file.id);
//     });
//   };

//   // Simulate file upload with progress
//   const simulateFileUpload = (fileId) => {
//     let progress = 0;
//     const interval = setInterval(() => {
//       progress += Math.floor(Math.random() * 10) + 5;
//       if (progress >= 100) {
//         progress = 100;
//         clearInterval(interval);
        
//         setFiles(prevFiles => 
//           prevFiles.map(file => 
//             file.id === fileId 
//               ? { ...file, progress: 100, uploaded: true } 
//               : file
//           )
//         );
//       } else {
//         setFiles(prevFiles => 
//           prevFiles.map(file => 
//             file.id === fileId 
//               ? { ...file, progress } 
//               : file
//           )
//         );
//       }
//     }, 300);
//   };

//   // Handle file removal
//   const handleRemoveFile = (fileId) => {
//     setFiles(prevFiles => prevFiles.filter(file => file.id !== fileId));
//   };

//   // Trigger file input click
//   const handleBrowseFiles = () => {
//     fileInputRef.current.click();
//   };

//   return (
//     <div className="min-h-screen bg-gray-100">
//       {/* Custom CSS for animations and styling */}
//       <style>
//         {`
//           /* Animation keyframes */
//           @keyframes float {
//             0% {
//               transform: translateY(0px);
//               box-shadow: 0 5px 15px 0px rgba(0,0,0,0.2);
//             }
//             50% {
//               transform: translateY(-10px);
//               box-shadow: 0 25px 15px 0px rgba(0,0,0,0.1);
//             }
//             100% {
//               transform: translateY(0px);
//               box-shadow: 0 5px 15px 0px rgba(0,0,0,0.2);
//             }
//           }

//           @keyframes floatHeader {
//             0% {
//               transform: translateY(0px);
//             }
//             50% {
//               transform: translateY(-5px);
//             }
//             100% {
//               transform: translateY(0px);
//             }
//           }

//           /* Animation classes */
//           .float {
//             animation: float 3s ease-in-out infinite;
//           }

//           .float-header {
//             animation: floatHeader 4s ease-in-out infinite;
//           }

//           /* Navbar styling */
//           .navbar {
//             background: linear-gradient(to right, #1e40af, #3b82f6, #1e40af);
//             box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
//             height: 60px; /* Reduced height */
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
//             height: 30px; /* Reduced size */
//             width: auto;
//           }

//           .logout-container {
//             padding-right: 20px;
//           }

//           .logout-button {
//             background-color: white;
//             color: #1e40af;
//             font-weight: bold;
//             padding: 0.35rem 0.75rem; /* Smaller padding */
//             border-radius: 0.5rem;
//             box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
//             transition: all 0.3s ease;
//             display: flex;
//             align-items: center;
//             font-size: 0.875rem; /* Smaller font */
//           }

//           .logout-button:hover {
//             background-color: #f3f4f6;
//             transform: scale(1.05);
//           }

//           .logout-icon {
//             height: 1rem; /* Smaller icon */
//             width: 1rem;
//             margin-right: 0.5rem;
//           }

//           /* Main content styling */
//           .main-container {
//             max-width: 1280px;
//             margin: 0 auto;
//             padding: 80px 1rem 2rem; /* Added top padding to account for fixed navbar */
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

//           /* Dashboard layout container */
//           .dashboard-container {
//             background: white;
//             border-radius: 1rem;
//             box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
//             padding: 2rem;
//             margin-bottom: 2rem;
//             background-image: linear-gradient(135deg, rgba(219, 234, 254, 0.3) 0%, rgba(191, 219, 254, 0.3) 100%);
//             border: 1px solid rgba(147, 197, 253, 0.3);
//             position: relative;
//           }

//           /* View Reports Button */
//           .view-reports-button {
//             position: absolute;
//             top: 1.5rem;
//             right: 1.5rem;
//             background-color: #4f46e5;
//             color: white;
//             font-weight: 600;
//             padding: 0.5rem 1rem;
//             border-radius: 0.5rem;
//             display: flex;
//             align-items: center;
//             gap: 0.5rem;
//             transition: all 0.3s ease;
//             box-shadow: 0 4px 6px -1px rgba(79, 70, 229, 0.3);
//           }

//           .view-reports-button:hover {
//             background-color: #4338ca;
//             transform: translateY(-2px);
//             box-shadow: 0 6px 8px -1px rgba(79, 70, 229, 0.4);
//           }

//           .view-reports-icon {
//             width: 1.25rem;
//             height: 1.25rem;
//           }

//           /* File Upload Dropbox */
//           .dropbox-container {
//             margin-top: 1rem;
//             border: 2px dashed #cbd5e1;
//             border-radius: 1rem;
//             padding: 2rem;
//             text-align: center;
//             transition: all 0.3s ease;
//             background-color: rgba(255, 255, 255, 0.7);
//           }

//           .dropbox-container.dragging {
//             border-color: #3b82f6;
//             background-color: rgba(219, 234, 254, 0.5);
//             transform: scale(1.01);
//           }

//           .dropbox-icon {
//             width: 4rem;
//             height: 4rem;
//             margin: 0 auto 1rem;
//             color: #64748b;
//           }

//           .dropbox-title {
//             font-size: 1.25rem;
//             font-weight: 600;
//             color: #1e293b;
//             margin-bottom: 0.5rem;
//           }

//           .dropbox-subtitle {
//             color: #64748b;
//             margin-bottom: 1.5rem;
//           }

//           .browse-button {
//             background-color: #3b82f6;
//             color: white;
//             font-weight: 500;
//             padding: 0.5rem 1.5rem;
//             border-radius: 0.5rem;
//             display: inline-flex;
//             align-items: center;
//             gap: 0.5rem;
//             transition: all 0.3s ease;
//             box-shadow: 0 4px 6px -1px rgba(59, 130, 246, 0.3);
//           }

//           .browse-button:hover {
//             background-color: #2563eb;
//             transform: translateY(-2px);
//             box-shadow: 0 6px 8px -1px rgba(59, 130, 246, 0.4);
//           }

//           .browse-icon {
//             width: 1.25rem;
//             height: 1.25rem;
//           }

//           /* File List */
//           .file-list {
//             margin-top: 2rem;
//             display: flex;
//             flex-direction: column;
//             gap: 1rem;
//           }

//           .file-item {
//             background-color: white;
//             border-radius: 0.75rem;
//             padding: 1rem;
//             display: flex;
//             align-items: center;
//             box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
//             border: 1px solid #e2e8f0;
//             transition: all 0.2s ease;
//           }

//           .file-item:hover {
//             box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
//             transform: translateY(-2px);
//           }

//           .file-icon {
//             width: 2.5rem;
//             height: 2.5rem;
//             color: #4f46e5;
//             margin-right: 1rem;
//             flex-shrink: 0;
//           }

//           .file-info {
//             flex-grow: 1;
//           }

//           .file-name {
//             font-weight: 500;
//             color: #1e293b;
//             margin-bottom: 0.25rem;
//             white-space: nowrap;
//             overflow: hidden;
//             text-overflow: ellipsis;
//             max-width: 20rem;
//           }

//           .file-meta {
//             display: flex;
//             align-items: center;
//             gap: 1rem;
//             color: #64748b;
//             font-size: 0.875rem;
//           }

//           .file-size {
//             white-space: nowrap;
//           }

//           .file-progress-container {
//             flex-grow: 1;
//             height: 0.5rem;
//             background-color: #e2e8f0;
//             border-radius: 9999px;
//             overflow: hidden;
//           }

//           .file-progress-bar {
//             height: 100%;
//             background: linear-gradient(to right, #3b82f6, #4f46e5);
//             border-radius: 9999px;
//             transition: width 0.3s ease;
//           }

//           .file-status {
//             display: flex;
//             align-items: center;
//             gap: 0.5rem;
//             white-space: nowrap;
//           }

//           .file-status-icon {
//             width: 1.25rem;
//             height: 1.25rem;
//           }

//           .file-status-text {
//             font-weight: 500;
//           }

//           .file-status.uploaded {
//             color: #10b981;
//           }

//           .file-status.uploading {
//             color: #3b82f6;
//           }

//           .file-status.error {
//             color: #ef4444;
//           }

//           .file-actions {
//             margin-left: 1rem;
//           }

//           .file-remove-button {
//             color: #64748b;
//             padding: 0.25rem;
//             border-radius: 9999px;
//             transition: all 0.2s ease;
//           }

//           .file-remove-button:hover {
//             color: #ef4444;
//             background-color: #fee2e2;
//           }

//           .file-remove-icon {
//             width: 1.25rem;
//             height: 1.25rem;
//           }

//           /* Empty state */
//           .empty-state {
//             margin-top: 2rem;
//             text-align: center;
//             color: #64748b;
//             font-style: italic;
//           }
//         `}
//       </style>

//       {/* Navbar with CMTI logo - REDUCED HEIGHT */}
//       <nav className="navbar">
//         <div className="navbar-container">
//           <div className="navbar-content">
//             <div className="logo-container">
//               {/* CMTI Logo */}
//               <img 
//                 src="/assets/images/logo.png" 
//                 alt="CMTI Logo" 
//                 className="logo-image"
//               />
//             </div>

//             {/* Logout Button */}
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
//         {/* Centered Welcome Message with floating animation */}
//         <div className="welcome-container float-header">
//           <h1 className="welcome-text">
//             Chemical Aluminium Lab Dashboard
//           </h1>
//           <div className="welcome-underline"></div>
//         </div>

//         {/* Dashboard Container */}
//         <div className="dashboard-container">
//           {/* View Reports Button in right corner */}
//           <button 
//             className="view-reports-button"
//             onClick={handleViewReports}
//           >
//             <svg className="view-reports-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
//             </svg>
//             View Reports
//           </button>

//           {/* File Upload Dropbox */}
//           <div 
//             className={`dropbox-container ${isDragging ? 'dragging' : ''}`}
//             onDragEnter={handleDragEnter}
//             onDragOver={handleDragOver}
//             onDragLeave={handleDragLeave}
//             onDrop={handleDrop}
//           >
//             <svg className="dropbox-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"></path>
//             </svg>
//             <h3 className="dropbox-title">Upload Test Files</h3>
//             <p className="dropbox-subtitle">Drag and drop files here, or click the button below</p>
//             <button 
//               className="browse-button"
//               onClick={handleBrowseFiles}
//             >
//               <svg className="browse-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13"></path>
//               </svg>
//               Browse Files
//             </button>
//             <input 
//               type="file" 
//               ref={fileInputRef} 
//               onChange={handleFileSelect} 
//               multiple 
//               style={{ display: 'none' }} 
//             />
//           </div>

//           {/* File List */}
//           {files.length > 0 ? (
//             <div className="file-list">
//               {files.map(file => (
//                 <div key={file.id} className="file-item">
//                   <svg className="file-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
//                   </svg>
//                   <div className="file-info">
//                     <div className="file-name">{file.name}</div>
//                     <div className="file-meta">
//                       <span className="file-size">{(file.size / 1024).toFixed(2)} KB</span>
//                       <div className="file-progress-container">
//                         <div 
//                           className="file-progress-bar" 
//                           style={{ width: `${file.progress}%` }}
//                         ></div>
//                       </div>
//                       <div className={`file-status ${file.uploaded ? 'uploaded' : file.error ? 'error' : 'uploading'}`}>
//                         {file.uploaded ? (
//                           <>
//                             <svg className="file-status-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
//                             </svg>
//                             <span className="file-status-text">Uploaded</span>
//                           </>
//                         ) : file.error ? (
//                           <>
//                             <svg className="file-status-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
//                             </svg>
//                             <span className="file-status-text">Error</span>
//                           </>
//                         ) : (
//                           <>
//                             <svg className="file-status-icon animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path>
//                             </svg>
//                             <span className="file-status-text">{file.progress}%</span>
//                           </>
//                         )}
//                       </div>
//                     </div>
//                   </div>
//                   <div className="file-actions">
//                     <button 
//                       className="file-remove-button"
//                       onClick={() => handleRemoveFile(file.id)}
//                     >
//                       <svg className="file-remove-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
//                       </svg>
//                     </button>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           ) : (
//             <div className="empty-state">
//               No files uploaded yet. Drag and drop files or use the browse button above.
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ChemicalAluminiumDashboard;





















// import React, { useState, useEffect, useRef } from 'react';
// import { useNavigate } from 'react-router-dom';

// const ChemicalAluminiumDashboard = () => {
//   // Add navigation hook
//   const navigate = useNavigate();
  
//   // State for file upload
//   const [files, setFiles] = useState([]);
//   const [isDragging, setIsDragging] = useState(false);
//   const fileInputRef = useRef(null);
  
//   // Authentication check
//   useEffect(() => {
//     // Check if user is logged in
//     const user = localStorage.getItem('user');
//     if (!user) {
//       // If not logged in, redirect to login page
//       navigate('/login');
//     }
//   }, [navigate]);
  
//   // Handle logout
//   const handleLogout = () => {
//     // Remove user data from localStorage
//     localStorage.removeItem('user');
//     // Redirect to login page
//     navigate('/login');
//   };
  
//   // Handle View Reports button click
//   const handleViewReports = () => {
//     navigate('/chemical-aluminium-reports');
//   };
//   // Handle drag events
//   const handleDragEnter = (e) => {
//     e.preventDefault();
//     e.stopPropagation();
//     setIsDragging(true);
//   };

//   const handleDragLeave = (e) => {
//     e.preventDefault();
//     e.stopPropagation();
//     setIsDragging(false);
//   };

//   const handleDragOver = (e) => {
//     e.preventDefault();
//     e.stopPropagation();
//     if (!isDragging) {
//       setIsDragging(true);
//     }
//   };

//   const handleDrop = (e) => {
//     e.preventDefault();
//     e.stopPropagation();
//     setIsDragging(false);
    
//     if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
//       handleFiles(e.dataTransfer.files);
//     }
//   };

//   // Handle file selection
//   const handleFileSelect = (e) => {
//     if (e.target.files && e.target.files.length > 0) {
//       handleFiles(e.target.files);
//     }
//   };

//   // Process files
//   const handleFiles = (fileList) => {
//     const newFiles = Array.from(fileList).map(file => ({
//       id: Date.now() + Math.random().toString(36).substring(2, 15),
//       name: file.name,
//       size: file.size,
//       type: file.type,
//       progress: 0,
//       uploaded: false,
//       error: false,
//       file: file // Store the actual file for processing
//     }));
    
//     setFiles(prevFiles => [...prevFiles, ...newFiles]);
    
//     // Process each file
//     newFiles.forEach(fileObj => {
//       processFile(fileObj);
//     });
//   };

//   // Process the uploaded PDF file
//   const processFile = async (fileObj) => {
//     // Simulate upload progress
//     let progress = 0;
//     const interval = setInterval(() => {
//       progress += Math.floor(Math.random() * 10) + 5;
//       if (progress >= 100) {
//         progress = 100;
//         clearInterval(interval);
        
//         setFiles(prevFiles => 
//           prevFiles.map(file => 
//             file.id === fileObj.id 
//               ? { ...file, progress: 100, uploaded: true } 
//               : file
//           )
//         );

//         // Once file is uploaded, process it
//         processPdfContent(fileObj);
//       } else {
//         setFiles(prevFiles => 
//           prevFiles.map(file => 
//             file.id === fileObj.id 
//               ? { ...file, progress } 
//               : file
//           )
//         );
//       }
//     }, 300);
//   };

//   // Process PDF content and store data
//   const processPdfContent = async (fileObj) => {
//     try {
//       // In a real implementation, you would send the file to the server for processing
//       // Here we'll simulate sending the file to the backend API
//       const formData = new FormData();
//       formData.append('file', fileObj.file);
      
//       try {
//         // Actual API call to process the PDF
//         const response = await fetch('http://localhost:19001/aluminium/upload-pdf', {
//           method: 'POST',
//           body: formData,
//         });
        
//         if (!response.ok) {
//           throw new Error(`Server responded with status ${response.status}`);
//         }
        
//         const result = await response.json();
        
//         if (result.status === 'success') {
//           // Create a report object from the extracted data
//           saveReportToLocalStorage(fileObj, result.data);
//         } else {
//           throw new Error(result.message || 'Failed to process PDF');
//         }
//       } catch (error) {
//         console.error('API Error:', error);
        
//         // For development/demo purposes, create sample data if the API call fails
//         // In production, you would want to show an error message instead
//         const today = new Date().toISOString().split('T')[0];
//         const sampleData = {
//           reportNo: `ALRPT-${Math.random().toString().substring(2, 8)}`,
//           customerName: 'Sample Customer',
//           forwardingLetter: `FL-${today}`,
//           specification: 'ASTM B209-14',
//           receiptDate: today,
//           testDate: today,
//           testMethod: 'ICP-OES Method',
//           environmentalConditions: {
//             temperature: '25°C ±2°C',
//             humidity: '50% ±5%'
//           },
//           customerSampleNo: `CSN-${Math.floor(Math.random() * 10000)}`,
//           sampleDescription: 'Aluminum Alloy Plate',
//           sampleColor: 'Metallic Silver',
//           labSampleNo: `ALAB-${Math.floor(Math.random() * 10000)}`,
//           sampleNo: `S-${Math.floor(Math.random() * 1000)}`,
//           chemicalComposition: {
//             si: '0.40',
//             fe: '0.35',
//             cu: '0.10',
//             mn: '0.05',
//             mg: '0.45',
//             zn: '0.10',
//             ti: '0.05',
//             cr: '0.05'
//           }
//         };
        
//         saveReportToLocalStorage(fileObj, sampleData);
//       }
//     } catch (error) {
//       console.error('Error processing PDF:', error);
//       // Update file status to error
//       setFiles(prevFiles => 
//         prevFiles.map(file => 
//           file.id === fileObj.id 
//             ? { ...file, error: true } 
//             : file
//         )
//       );
//     }
//   };

//   // Save report data to localStorage with exact timestamp
//   const saveReportToLocalStorage = (fileObj, data) => {
//     // Create the current timestamp to store the exact upload time
//     const currentTimestamp = Date.now();
    
//     // Create a new report from the processed data
//     const newReport = {
//       id: fileObj.id,
//       title: fileObj.name, // Use the filename as the title
//       uploadDate: new Date().toISOString().split('T')[0],
//       updateDate: new Date().toISOString().split('T')[0],
//       // Store exact upload time with timestamp for better time tracking
//       exactUploadTime: {
//         timestamp: currentTimestamp,
//         formattedTime: new Date(currentTimestamp).toISOString()
//       },
//       reportNo: data.reportNo || '',
//       customerName: data.customerName || '',
//       forwardingLetter: data.forwardingLetter || '',
//       specification: data.specification || '',
//       receiptDate: data.receiptDate || '',
//       testDate: data.testDate || '',
//       testMethod: data.testMethod || '',
//       environmentalConditions: data.environmentalConditions || {
//         temperature: '',
//         humidity: ''
//       },
//       customerSampleNo: data.customerSampleNo || '',
//       sampleDescription: data.sampleDescription || '',
//       sampleColor: data.sampleColor || '',
//       labSampleNo: data.labSampleNo || '',
//       sampleNo: data.sampleNo || '',
//       chemicalComposition: data.chemicalComposition || {
//         si: '',
//         fe: '',
//         cu: '',
//         mn: '',
//         mg: '',
//         zn: '',
//         ti: '',
//         cr: ''
//       },
//       formData: data // Store the complete original data for reference
//     };
    
//     // Get existing reports from localStorage
//     const existingReports = localStorage.getItem('chemicalAluminiumReports');
//     let updatedReports = [];
    
//     if (existingReports) {
//       updatedReports = JSON.parse(existingReports);
//     }
    
//     // Add the new report to the beginning of the array
//     updatedReports = [newReport, ...updatedReports];
    
//     // Save the updated reports to localStorage
//     localStorage.setItem('chemicalAluminiumReports', JSON.stringify(updatedReports));
//   };

//   // Handle file removal
//   const handleRemoveFile = (fileId) => {
//     setFiles(prevFiles => prevFiles.filter(file => file.id !== fileId));
//   };

//   // Trigger file input click
//   const handleBrowseFiles = () => {
//     fileInputRef.current.click();
//   };

//   return (
//     <div className="min-h-screen bg-gray-100">
//       {/* Custom CSS for animations and styling */}
//       <style>
//         {`
//           /* Animation keyframes */
//           @keyframes float {
//             0% {
//               transform: translateY(0px);
//               box-shadow: 0 5px 15px 0px rgba(0,0,0,0.2);
//             }
//             50% {
//               transform: translateY(-10px);
//               box-shadow: 0 25px 15px 0px rgba(0,0,0,0.1);
//             }
//             100% {
//               transform: translateY(0px);
//               box-shadow: 0 5px 15px 0px rgba(0,0,0,0.2);
//             }
//           }

//           @keyframes floatHeader {
//             0% {
//               transform: translateY(0px);
//             }
//             50% {
//               transform: translateY(-5px);
//             }
//             100% {
//               transform: translateY(0px);
//             }
//           }

//           /* Animation classes */
//           .float {
//             animation: float 3s ease-in-out infinite;
//           }

//           .float-header {
//             animation: floatHeader 4s ease-in-out infinite;
//           }

//           /* Navbar styling */
//           .navbar {
//             background: linear-gradient(to right, #1e40af, #3b82f6, #1e40af);
//             box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
//             height: 60px; /* Reduced height */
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
//             height: 30px; /* Reduced size */
//             width: auto;
//           }

//           .logout-container {
//             padding-right: 20px;
//           }

//           .logout-button {
//             background-color: white;
//             color: #1e40af;
//             font-weight: bold;
//             padding: 0.35rem 0.75rem; /* Smaller padding */
//             border-radius: 0.5rem;
//             box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
//             transition: all 0.3s ease;
//             display: flex;
//             align-items: center;
//             font-size: 0.875rem; /* Smaller font */
//           }

//           .logout-button:hover {
//             background-color: #f3f4f6;
//             transform: scale(1.05);
//           }

//           .logout-icon {
//             height: 1rem; /* Smaller icon */
//             width: 1rem;
//             margin-right: 0.5rem;
//           }

//           /* Main content styling */
//           .main-container {
//             max-width: 1280px;
//             margin: 0 auto;
//             padding: 80px 1rem 2rem; /* Added top padding to account for fixed navbar */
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

//           /* Dashboard layout container */
//           .dashboard-container {
//             background: white;
//             border-radius: 1rem;
//             box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
//             padding: 2rem;
//             margin-bottom: 2rem;
//             background-image: linear-gradient(135deg, rgba(219, 234, 254, 0.3) 0%, rgba(191, 219, 254, 0.3) 100%);
//             border: 1px solid rgba(147, 197, 253, 0.3);
//             position: relative;
//           }

//           /* View Reports Button */
//           .view-reports-button {
//             position: absolute;
//             top: 1.5rem;
//             right: 1.5rem;
//             background-color: #4f46e5;
//             color: white;
//             font-weight: 600;
//             padding: 0.5rem 1rem;
//             border-radius: 0.5rem;
//             display: flex;
//             align-items: center;
//             gap: 0.5rem;
//             transition: all 0.3s ease;
//             box-shadow: 0 4px 6px -1px rgba(79, 70, 229, 0.3);
//           }

//           .view-reports-button:hover {
//             background-color: #4338ca;
//             transform: translateY(-2px);
//             box-shadow: 0 6px 8px -1px rgba(79, 70, 229, 0.4);
//           }

//           .view-reports-icon {
//             width: 1.25rem;
//             height: 1.25rem;
//           }

//           /* File Upload Dropbox */
//           .dropbox-container {
//             margin-top: 1rem;
//             border: 2px dashed #cbd5e1;
//             border-radius: 1rem;
//             padding: 2rem;
//             text-align: center;
//             transition: all 0.3s ease;
//             background-color: rgba(255, 255, 255, 0.7);
//           }

//           .dropbox-container.dragging {
//             border-color: #3b82f6;
//             background-color: rgba(219, 234, 254, 0.5);
//             transform: scale(1.01);
//           }

//           .dropbox-icon {
//             width: 4rem;
//             height: 4rem;
//             margin: 0 auto 1rem;
//             color: #64748b;
//           }

//           .dropbox-title {
//             font-size: 1.25rem;
//             font-weight: 600;
//             color: #1e293b;
//             margin-bottom: 0.5rem;
//           }

//           .dropbox-subtitle {
//             color: #64748b;
//             margin-bottom: 1.5rem;
//           }

//           .browse-button {
//             background-color: #3b82f6;
//             color: white;
//             font-weight: 500;
//             padding: 0.5rem 1.5rem;
//             border-radius: 0.5rem;
//             display: inline-flex;
//             align-items: center;
//             gap: 0.5rem;
//             transition: all 0.3s ease;
//             box-shadow: 0 4px 6px -1px rgba(59, 130, 246, 0.3);
//           }

//           .browse-button:hover {
//             background-color: #2563eb;
//             transform: translateY(-2px);
//             box-shadow: 0 6px 8px -1px rgba(59, 130, 246, 0.4);
//           }

//           .browse-icon {
//             width: 1.25rem;
//             height: 1.25rem;
//           }

//           /* File List */
//           .file-list {
//             margin-top: 2rem;
//             display: flex;
//             flex-direction: column;
//             gap: 1rem;
//           }

//           .file-item {
//             background-color: white;
//             border-radius: 0.75rem;
//             padding: 1rem;
//             display: flex;
//             align-items: center;
//             box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
//             border: 1px solid #e2e8f0;
//             transition: all 0.2s ease;
//           }

//           .file-item:hover {
//             box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
//             transform: translateY(-2px);
//           }

//           .file-icon {
//             width: 2.5rem;
//             height: 2.5rem;
//             color: #4f46e5;
//             margin-right: 1rem;
//             flex-shrink: 0;
//           }

//           .file-info {
//             flex-grow: 1;
//           }

//           .file-name {
//             font-weight: 500;
//             color: #1e293b;
//             margin-bottom: 0.25rem;
//             white-space: nowrap;
//             overflow: hidden;
//             text-overflow: ellipsis;
//             max-width: 20rem;
//           }

//           .file-meta {
//             display: flex;
//             align-items: center;
//             gap: 1rem;
//             color: #64748b;
//             font-size: 0.875rem;
//           }

//           .file-size {
//             white-space: nowrap;
//           }

//           .file-progress-container {
//             flex-grow: 1;
//             height: 0.5rem;
//             background-color: #e2e8f0;
//             border-radius: 9999px;
//             overflow: hidden;
//           }

//           .file-progress-bar {
//             height: 100%;
//             background: linear-gradient(to right, #3b82f6, #4f46e5);
//             border-radius: 9999px;
//             transition: width 0.3s ease;
//           }

//           .file-status {
//             display: flex;
//             align-items: center;
//             gap: 0.5rem;
//             white-space: nowrap;
//           }

//           .file-status-icon {
//             width: 1.25rem;
//             height: 1.25rem;
//           }

//           .file-status-text {
//             font-weight: 500;
//           }

//           .file-status.uploaded {
//             color: #10b981;
//           }

//           .file-status.uploading {
//             color: #3b82f6;
//           }

//           .file-status.error {
//             color: #ef4444;
//           }

//           .file-actions {
//             margin-left: 1rem;
//           }

//           .file-remove-button {
//             color: #64748b;
//             padding: 0.25rem;
//             border-radius: 9999px;
//             transition: all 0.2s ease;
//           }

//           .file-remove-button:hover {
//             color: #ef4444;
//             background-color: #fee2e2;
//           }

//           .file-remove-icon {
//             width: 1.25rem;
//             height: 1.25rem;
//           }

//           /* Empty state */
//           .empty-state {
//             margin-top: 2rem;
//             text-align: center;
//             color: #64748b;
//             font-style: italic;
//           }
          
//           @keyframes spin {
//             to {
//               transform: rotate(360deg);
//             }
//           }

//           .animate-spin {
//             animation: spin 1s linear infinite;
//           }
//         `}
//       </style>

//       {/* Navbar with CMTI logo - REDUCED HEIGHT */}
//       <nav className="navbar">
//         <div className="navbar-container">
//           <div className="navbar-content">
//             <div className="logo-container">
//               {/* CMTI Logo */}
//               <img 
//                 src="/assets/images/logo.png" 
//                 alt="CMTI Logo" 
//                 className="logo-image"
//               />
//             </div>

//             {/* Logout Button */}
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
//         {/* Centered Welcome Message with floating animation */}
//         <div className="welcome-container float-header">
//           <h1 className="welcome-text">
//             Chemical Aluminium Lab Dashboard
//           </h1>
//           <div className="welcome-underline"></div>
//         </div>

//         {/* Dashboard Container */}
//         <div className="dashboard-container">
//           {/* View Reports Button in right corner */}
//           <button 
//             className="view-reports-button"
//             onClick={handleViewReports}
//           >
//             <svg className="view-reports-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
//             </svg>
//             View Reports
//           </button>

//           {/* File Upload Dropbox */}
//           <div 
//             className={`dropbox-container ${isDragging ? 'dragging' : ''}`}
//             onDragEnter={handleDragEnter}
//             onDragOver={handleDragOver}
//             onDragLeave={handleDragLeave}
//             onDrop={handleDrop}
//           >
//             <svg className="dropbox-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"></path>
//             </svg>
//             <h3 className="dropbox-title">Upload Chemical Analysis Reports</h3>
//             <p className="dropbox-subtitle">Drag and drop PDF chemical aluminium reports here, or click the button below</p>
//             <button 
//               className="browse-button"
//               onClick={handleBrowseFiles}
//             >
//               <svg className="browse-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13"></path>
//               </svg>
//               Browse Files
//             </button>
//             <input 
//               type="file" 
//               ref={fileInputRef} 
//               onChange={handleFileSelect} 
//               multiple 
//               accept=".pdf"
//               style={{ display: 'none' }} 
//             />
//           </div>

//           {/* File List */}
//           {files.length > 0 ? (
//             <div className="file-list">
//               {files.map(file => (
//                 <div key={file.id} className="file-item">
//                   <svg className="file-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
//                   </svg>
//                   <div className="file-info">
//                     <div className="file-name">{file.name}</div>
//                     <div className="file-meta">
//                       <span className="file-size">{(file.size / 1024).toFixed(2)} KB</span>
//                       <div className="file-progress-container">
//                         <div 
//                           className="file-progress-bar" 
//                           style={{ width: `${file.progress}%` }}
//                         ></div>
//                       </div>
//                       <div className={`file-status ${file.uploaded ? 'uploaded' : file.error ? 'error' : 'uploading'}`}>
//                         {file.uploaded ? (
//                           <>
//                             <svg className="file-status-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
//                             </svg>
//                             <span className="file-status-text">Uploaded</span>
//                           </>
//                         ) : file.error ? (
//                           <>
//                             <svg className="file-status-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
//                             </svg>
//                             <span className="file-status-text">Error</span>
//                           </>
//                         ) : (
//                           <>
//                             <svg className="file-status-icon animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path>
//                             </svg>
//                             <span className="file-status-text">{file.progress}%</span>
//                           </>
//                         )}
//                       </div>
//                     </div>
//                   </div>
//                   <div className="file-actions">
//                     <button 
//                       className="file-remove-button"
//                       onClick={() => handleRemoveFile(file.id)}
//                     >
//                       <svg className="file-remove-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
//                       </svg>
//                     </button>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           ) : (
//             <div className="empty-state">
//               No files uploaded yet. Drag and drop files or use the browse button above.
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ChemicalAluminiumDashboard;





































// import React, { useState, useEffect, useRef } from 'react';
// import { useNavigate } from 'react-router-dom';

// const ChemicalAluminiumDashboard = () => {
//   // Add navigation hook
//   const navigate = useNavigate();
  
//   // State for file upload
//   const [files, setFiles] = useState([]);
//   const [isDragging, setIsDragging] = useState(false);
//   const fileInputRef = useRef(null);
  
//   // Authentication check
//   useEffect(() => {
//     // Check if user is logged in
//     const user = localStorage.getItem('user');
//     if (!user) {
//       // If not logged in, redirect to login page
//       navigate('/login');
//     }
//   }, [navigate]);
  
//   // Handle logout
//   const handleLogout = () => {
//     // Remove user data from localStorage
//     localStorage.removeItem('user');
//     // Redirect to login page
//     navigate('/login');
//   };
  
//   // Handle View Reports button click
//   const handleViewReports = () => {
//     navigate('/chemical-aluminium-reports');
//   };

//   // Handle drag events
//   const handleDragEnter = (e) => {
//     e.preventDefault();
//     e.stopPropagation();
//     setIsDragging(true);
//   };

//   const handleDragLeave = (e) => {
//     e.preventDefault();
//     e.stopPropagation();
//     setIsDragging(false);
//   };

//   const handleDragOver = (e) => {
//     e.preventDefault();
//     e.stopPropagation();
//     if (!isDragging) {
//       setIsDragging(true);
//     }
//   };

//   const handleDrop = (e) => {
//     e.preventDefault();
//     e.stopPropagation();
//     setIsDragging(false);
    
//     if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
//       handleFiles(e.dataTransfer.files);
//     }
//   };

//   // Handle file selection
//   const handleFileSelect = (e) => {
//     if (e.target.files && e.target.files.length > 0) {
//       handleFiles(e.target.files);
//     }
//   };

//   // Process files
//   const handleFiles = (fileList) => {
//     const newFiles = Array.from(fileList).map(file => ({
//       id: Date.now() + Math.random().toString(36).substring(2, 15),
//       name: file.name,
//       size: file.size,
//       type: file.type,
//       progress: 0,
//       uploaded: false,
//       error: false,
//       file: file // Store the actual file for processing
//     }));
    
//     setFiles(prevFiles => [...prevFiles, ...newFiles]);
    
//     // Process each file
//     newFiles.forEach(fileObj => {
//       processFile(fileObj);
//     });
//   };

//   // Process the uploaded PDF file
//   const processFile = async (fileObj) => {
//     // Simulate upload progress
//     let progress = 0;
//     const interval = setInterval(() => {
//       progress += Math.floor(Math.random() * 10) + 5;
//       if (progress >= 100) {
//         progress = 100;
//         clearInterval(interval);
        
//         setFiles(prevFiles => 
//           prevFiles.map(file => 
//             file.id === fileObj.id 
//               ? { ...file, progress: 100, uploaded: true } 
//               : file
//           )
//         );

//         // Once file is uploaded, process it
//         processPdfContent(fileObj);
//       } else {
//         setFiles(prevFiles => 
//           prevFiles.map(file => 
//             file.id === fileObj.id 
//               ? { ...file, progress } 
//               : file
//           )
//         );
//       }
//     }, 300);
//   };

//   // Process PDF content and store data
//   const processPdfContent = async (fileObj) => {
//     try {
//       // In a real implementation, you would send the file to the server for processing
//       // Here we'll simulate sending the file to the backend API
//       const formData = new FormData();
//       formData.append('file', fileObj.file);
      
//       try {
//         // Actual API call to process the PDF
//         const response = await fetch('http://localhost:19001/aluminium/upload-pdf', {
//           method: 'POST',
//           body: formData,
//         });
        
//         if (!response.ok) {
//           throw new Error(`Server responded with status ${response.status}`);
//         }
        
//         const result = await response.json();
        
//         if (result.status === 'success') {
//           // Create a report object from the extracted data
//           saveReportToLocalStorage(fileObj, result.data);
//         } else {
//           throw new Error(result.message || 'Failed to process PDF');
//         }
//       } catch (error) {
//         console.error('API Error:', error);
        
//         // For development/demo purposes, create sample data if the API call fails
//         // In production, you would want to show an error message instead
//         const today = new Date().toISOString().split('T')[0];
//         const sampleData = {
//           reportNo: `ALRPT-${Math.random().toString().substring(2, 8)}`,
//           customerName: 'Sample Customer',
//           forwardingLetter: `FL-${today}`,
//           specification: 'ASTM B209-14',
//           receiptDate: today,
//           testDate: today,
//           testMethod: 'ICP-OES Method',
//           environmentalConditions: {
//             temperature: '25°C ±2°C',
//             humidity: '50% ±5%'
//           },
//           customerSampleNo: `CSN-${Math.floor(Math.random() * 10000)}`,
//           sampleDescription: 'Aluminum Alloy Plate',
//           sampleColor: 'Metallic Silver',
//           labSampleNo: `ALAB-${Math.floor(Math.random() * 10000)}`,
//           sampleNo: `S-${Math.floor(Math.random() * 1000)}`,
//           chemicalComposition: {
//             si: '0.40',
//             fe: '0.35',
//             cu: '0.10',
//             mn: '0.05',
//             mg: '0.45',
//             zn: '0.10',
//             ti: '0.05',
//             cr: '0.05'
//           }
//         };
        
//         saveReportToLocalStorage(fileObj, sampleData);
//       }
//     } catch (error) {
//       console.error('Error processing PDF:', error);
//       // Update file status to error
//       setFiles(prevFiles => 
//         prevFiles.map(file => 
//           file.id === fileObj.id 
//             ? { ...file, error: true } 
//             : file
//         )
//       );
//     }
//   };

//   // Save report data to localStorage with exact timestamp
//   const saveReportToLocalStorage = (fileObj, data) => {
//     // Create the current timestamp to store the exact upload time
//     const currentTimestamp = Date.now();
    
//     // Create a new report from the processed data
//     const newReport = {
//       id: fileObj.id,
//       title: fileObj.name, // Use the filename as the title
//       uploadDate: new Date().toISOString().split('T')[0],
//       updateDate: new Date().toISOString().split('T')[0],
//       // Store exact upload time with timestamp for better time tracking
//       exactUploadTime: {
//         timestamp: currentTimestamp,
//         formattedTime: new Date(currentTimestamp).toISOString()
//       },
//       reportNo: data.reportNo || '',
//       customerName: data.customerName || '',
//       forwardingLetter: data.forwardingLetter || '',
//       specification: data.specification || '',
//       receiptDate: data.receiptDate || '',
//       testDate: data.testDate || '',
//       testMethod: data.testMethod || '',
//       environmentalConditions: data.environmentalConditions || {
//         temperature: '',
//         humidity: ''
//       },
//       customerSampleNo: data.customerSampleNo || '',
//       sampleDescription: data.sampleDescription || '',
//       sampleColor: data.sampleColor || '',
//       labSampleNo: data.labSampleNo || '',
//       sampleNo: data.sampleNo || '',
//       chemicalComposition: data.chemicalComposition || {
//         si: '',
//         fe: '',
//         cu: '',
//         mn: '',
//         mg: '',
//         zn: '',
//         ti: '',
//         cr: ''
//       },
//       formData: data // Store the complete original data for reference
//     };
    
//     console.log('Saving report to localStorage:', newReport);
    
//     // Get existing reports from localStorage
//     const existingReports = localStorage.getItem('chemicalAluminiumReports');
//     let updatedReports = [];
    
//     if (existingReports) {
//       updatedReports = JSON.parse(existingReports);
//     }
    
//     // Add the new report to the beginning of the array
//     updatedReports = [newReport, ...updatedReports];
    
//     console.log('Updated reports:', updatedReports);
    
//     // Save the updated reports to localStorage
//     localStorage.setItem('chemicalAluminiumReports', JSON.stringify(updatedReports));
    
//     // Trigger storage event for real-time updates in other components
//     window.dispatchEvent(new Event('storage'));
//   };

//   // Handle file removal
//   const handleRemoveFile = (fileId) => {
//     setFiles(prevFiles => prevFiles.filter(file => file.id !== fileId));
//   };

//   // Trigger file input click
//   const handleBrowseFiles = () => {
//     fileInputRef.current.click();
//   };

//   return (
//     <div className="min-h-screen bg-gray-100">
//       {/* Custom CSS for animations and styling */}
//       <style>
//         {`
//           /* Animation keyframes */
//           @keyframes float {
//             0% {
//               transform: translateY(0px);
//               box-shadow: 0 5px 15px 0px rgba(0,0,0,0.2);
//             }
//             50% {
//               transform: translateY(-10px);
//               box-shadow: 0 25px 15px 0px rgba(0,0,0,0.1);
//             }
//             100% {
//               transform: translateY(0px);
//               box-shadow: 0 5px 15px 0px rgba(0,0,0,0.2);
//             }
//           }

//           @keyframes floatHeader {
//             0% {
//               transform: translateY(0px);
//             }
//             50% {
//               transform: translateY(-5px);
//             }
//             100% {
//               transform: translateY(0px);
//             }
//           }

//           /* Animation classes */
//           .float {
//             animation: float 3s ease-in-out infinite;
//           }

//           .float-header {
//             animation: floatHeader 4s ease-in-out infinite;
//           }

//           /* Navbar styling */
//           .navbar {
//             background: linear-gradient(to right, #1e40af, #3b82f6, #1e40af);
//             box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
//             height: 60px; /* Reduced height */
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
//             height: 30px; /* Reduced size */
//             width: auto;
//           }

//           .logout-container {
//             padding-right: 20px;
//           }

//           .logout-button {
//             background-color: white;
//             color: #1e40af;
//             font-weight: bold;
//             padding: 0.35rem 0.75rem; /* Smaller padding */
//             border-radius: 0.5rem;
//             box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
//             transition: all 0.3s ease;
//             display: flex;
//             align-items: center;
//             font-size: 0.875rem; /* Smaller font */
//           }

//           .logout-button:hover {
//             background-color: #f3f4f6;
//             transform: scale(1.05);
//           }

//           .logout-icon {
//             height: 1rem; /* Smaller icon */
//             width: 1rem;
//             margin-right: 0.5rem;
//           }

//           /* Main content styling */
//           .main-container {
//             max-width: 1280px;
//             margin: 0 auto;
//             padding: 80px 1rem 2rem; /* Added top padding to account for fixed navbar */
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

//           /* Dashboard layout container */
//           .dashboard-container {
//             background: white;
//             border-radius: 1rem;
//             box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
//             padding: 2rem;
//             margin-bottom: 2rem;
//             background-image: linear-gradient(135deg, rgba(219, 234, 254, 0.3) 0%, rgba(191, 219, 254, 0.3) 100%);
//             border: 1px solid rgba(147, 197, 253, 0.3);
//             position: relative;
//           }

//           /* View Reports Button */
//           .view-reports-button {
//             position: absolute;
//             top: 1.5rem;
//             right: 1.5rem;
//             background-color: #4f46e5;
//             color: white;
//             font-weight: 600;
//             padding: 0.5rem 1rem;
//             border-radius: 0.5rem;
//             display: flex;
//             align-items: center;
//             gap: 0.5rem;
//             transition: all 0.3s ease;
//             box-shadow: 0 4px 6px -1px rgba(79, 70, 229, 0.3);
//           }

//           .view-reports-button:hover {
//             background-color: #4338ca;
//             transform: translateY(-2px);
//             box-shadow: 0 6px 8px -1px rgba(79, 70, 229, 0.4);
//           }

//           .view-reports-icon {
//             width: 1.25rem;
//             height: 1.25rem;
//           }

//           /* File Upload Dropbox */
//           .dropbox-container {
//             margin-top: 1rem;
//             border: 2px dashed #cbd5e1;
//             border-radius: 1rem;
//             padding: 2rem;
//             text-align: center;
//             transition: all 0.3s ease;
//             background-color: rgba(255, 255, 255, 0.7);
//           }

//           .dropbox-container.dragging {
//             border-color: #3b82f6;
//             background-color: rgba(219, 234, 254, 0.5);
//             transform: scale(1.01);
//           }

//           .dropbox-icon {
//             width: 4rem;
//             height: 4rem;
//             margin: 0 auto 1rem;
//             color: #64748b;
//           }

//           .dropbox-title {
//             font-size: 1.25rem;
//             font-weight: 600;
//             color: #1e293b;
//             margin-bottom: 0.5rem;
//           }

//           .dropbox-subtitle {
//             color: #64748b;
//             margin-bottom: 1.5rem;
//           }

//           .browse-button {
//             background-color: #3b82f6;
//             color: white;
//             font-weight: 500;
//             padding: 0.5rem 1.5rem;
//             border-radius: 0.5rem;
//             display: inline-flex;
//             align-items: center;
//             gap: 0.5rem;
//             transition: all 0.3s ease;
//             box-shadow: 0 4px 6px -1px rgba(59, 130, 246, 0.3);
//           }

//           .browse-button:hover {
//             background-color: #2563eb;
//             transform: translateY(-2px);
//             box-shadow: 0 6px 8px -1px rgba(59, 130, 246, 0.4);
//           }

//           .browse-icon {
//             width: 1.25rem;
//             height: 1.25rem;
//           }

//           /* File List */
//           .file-list {
//             margin-top: 2rem;
//             display: flex;
//             flex-direction: column;
//             gap: 1rem;
//           }

//           .file-item {
//             background-color: white;
//             border-radius: 0.75rem;
//             padding: 1rem;
//             display: flex;
//             align-items: center;
//             box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
//             border: 1px solid #e2e8f0;
//             transition: all 0.2s ease;
//           }

//           .file-item:hover {
//             box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
//             transform: translateY(-2px);
//           }

//           .file-icon {
//             width: 2.5rem;
//             height: 2.5rem;
//             color: #4f46e5;
//             margin-right: 1rem;
//             flex-shrink: 0;
//           }

//           .file-info {
//             flex-grow: 1;
//           }

//           .file-name {
//             font-weight: 500;
//             color: #1e293b;
//             margin-bottom: 0.25rem;
//             white-space: nowrap;
//             overflow: hidden;
//             text-overflow: ellipsis;
//             max-width: 20rem;
//           }

//           .file-meta {
//             display: flex;
//             align-items: center;
//             gap: 1rem;
//             color: #64748b;
//             font-size: 0.875rem;
//           }

//           .file-size {
//             white-space: nowrap;
//           }

//           .file-progress-container {
//             flex-grow: 1;
//             height: 0.5rem;
//             background-color: #e2e8f0;
//             border-radius: 9999px;
//             overflow: hidden;
//           }

//           .file-progress-bar {
//             height: 100%;
//             background: linear-gradient(to right, #3b82f6, #4f46e5);
//             border-radius: 9999px;
//             transition: width 0.3s ease;
//           }

//           .file-status {
//             display: flex;
//             align-items: center;
//             gap: 0.5rem;
//             white-space: nowrap;
//           }

//           .file-status-icon {
//             width: 1.25rem;
//             height: 1.25rem;
//           }

//           .file-status-text {
//             font-weight: 500;
//           }

//           .file-status.uploaded {
//             color: #10b981;
//           }

//           .file-status.uploading {
//             color: #3b82f6;
//           }

//           .file-status.error {
//             color: #ef4444;
//           }

//           .file-actions {
//             margin-left: 1rem;
//           }

//           .file-remove-button {
//             color: #64748b;
//             padding: 0.25rem;
//             border-radius: 9999px;
//             transition: all 0.2s ease;
//           }

//           .file-remove-button:hover {
//             color: #ef4444;
//             background-color: #fee2e2;
//           }

//           .file-remove-icon {
//             width: 1.25rem;
//             height: 1.25rem;
//           }

//           /* Empty state */
//           .empty-state {
//             margin-top: 2rem;
//             text-align: center;
//             color: #64748b;
//             font-style: italic;
//           }
          
//           @keyframes spin {
//             to {
//               transform: rotate(360deg);
//             }
//           }

//           .animate-spin {
//             animation: spin 1s linear infinite;
//           }
//         `}
//       </style>

//       {/* Navbar with CMTI logo - REDUCED HEIGHT */}
//       <nav className="navbar">
//         <div className="navbar-container">
//           <div className="navbar-content">
//             <div className="logo-container">
//               {/* CMTI Logo */}
//               <img 
//                 src="/assets/images/logo.png" 
//                 alt="CMTI Logo" 
//                 className="logo-image"
//               />
//             </div>

//             {/* Logout Button */}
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
//         {/* Centered Welcome Message with floating animation */}
//         <div className="welcome-container float-header">
//           <h1 className="welcome-text">
//             Chemical Aluminium Lab Dashboard
//           </h1>
//           <div className="welcome-underline"></div>
//         </div>

//         {/* Dashboard Container */}
//         <div className="dashboard-container">
//           {/* View Reports Button in right corner */}
//           <button 
//             className="view-reports-button"
//             onClick={handleViewReports}
//           >
//             <svg className="view-reports-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
//             </svg>
//             View Reports
//           </button>

//           {/* File Upload Dropbox */}
//           <div 
//             className={`dropbox-container ${isDragging ? 'dragging' : ''}`}
//             onDragEnter={handleDragEnter}
//             onDragOver={handleDragOver}
//             onDragLeave={handleDragLeave}
//             onDrop={handleDrop}
//           >
//             <svg className="dropbox-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"></path>
//             </svg>
//             <h3 className="dropbox-title">Upload Chemical Analysis Reports</h3>
//             <p className="dropbox-subtitle">Drag and drop PDF chemical aluminium reports here, or click the button below</p>
//             <button 
//               className="browse-button"
//               onClick={handleBrowseFiles}
//             >
//               <svg className="browse-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13"></path>
//               </svg>
//               Browse Files
//             </button>
//             <input 
//               type="file" 
//               ref={fileInputRef} 
//               onChange={handleFileSelect} 
//               multiple 
//               accept=".pdf"
//               style={{ display: 'none' }} 
//             />
//           </div>

//           {/* File List */}
//           {files.length > 0 ? (
//             <div className="file-list">
//               {files.map(file => (
//                 <div key={file.id} className="file-item">
//                   <svg className="file-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
//                   </svg>
//                   <div className="file-info">
//                     <div className="file-name">{file.name}</div>
//                     <div className="file-meta">
//                       <span className="file-size">{(file.size / 1024).toFixed(2)} KB</span>
//                       <div className="file-progress-container">
//                         <div 
//                           className="file-progress-bar" 
//                           style={{ width: `${file.progress}%` }}
//                         ></div>
//                       </div>
//                       <div className={`file-status ${file.uploaded ? 'uploaded' : file.error ? 'error' : 'uploading'}`}>
//                         {file.uploaded ? (
//                           <>
//                             <svg className="file-status-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
//                             </svg>
//                             <span className="file-status-text">Uploaded</span>
//                           </>
//                         ) : file.error ? (
//                           <>
//                             <svg className="file-status-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
//                             </svg>
//                             <span className="file-status-text">Error</span>
//                           </>
//                         ) : (
//                           <>
//                             <svg className="file-status-icon animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path>
//                             </svg>
//                             <span className="file-status-text">{file.progress}%</span>
//                           </>
//                         )}
//                       </div>
//                     </div>
//                   </div>
//                   <div className="file-actions">
//                     <button 
//                       className="file-remove-button"
//                       onClick={() => handleRemoveFile(file.id)}
//                     >
//                       <svg className="file-remove-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
//                       </svg>
//                     </button>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           ) : (
//             <div className="empty-state">
//               No files uploaded yet. Drag and drop files or use the browse button above.
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ChemicalAluminiumDashboard;




































import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

const ChemicalAluminiumDashboard = () => {
  // Add navigation hook
  const navigate = useNavigate();
  
  // State for file upload
  const [files, setFiles] = useState([]);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef(null);
  
  // Authentication check
  useEffect(() => {
    // Check if user is logged in
    const user = localStorage.getItem('user');
    if (!user) {
      // If not logged in, redirect to login page
      navigate('/login');
    }
  }, [navigate]);
  
  // Handle logout
  const handleLogout = () => {
    // Remove user data from localStorage
    localStorage.removeItem('user');
    // Redirect to login page
    navigate('/login');
  };
  
  // Handle View Reports button click
  const handleViewReports = () => {
    navigate('/chemical-aluminium-reports');
  };

  // Handle drag events
  const handleDragEnter = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isDragging) {
      setIsDragging(true);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFiles(e.dataTransfer.files);
    }
  };

  // Handle file selection
  const handleFileSelect = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      handleFiles(e.target.files);
    }
  };

  // Process files
  const handleFiles = (fileList) => {
    const newFiles = Array.from(fileList).map(file => ({
      id: Date.now() + Math.random().toString(36).substring(2, 15),
      name: file.name,
      size: file.size,
      type: file.type,
      progress: 0,
      uploaded: false,
      error: false,
      file: file // Store the actual file for processing
    }));
    
    setFiles(prevFiles => [...prevFiles, ...newFiles]);
    
    // Process each file
    newFiles.forEach(fileObj => {
      processFile(fileObj);
    });
  };

  // Process the uploaded PDF file
  const processFile = async (fileObj) => {
    // Simulate upload progress
    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.floor(Math.random() * 10) + 5;
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        
        setFiles(prevFiles => 
          prevFiles.map(file => 
            file.id === fileObj.id 
              ? { ...file, progress: 100, uploaded: true } 
              : file
          )
        );

        // Once file is uploaded, process it
        processPdfContent(fileObj);
      } else {
        setFiles(prevFiles => 
          prevFiles.map(file => 
            file.id === fileObj.id 
              ? { ...file, progress } 
              : file
          )
        );
      }
    }, 300);
  };

  // Process PDF content and store data
  const processPdfContent = async (fileObj) => {
    try {
      // In a real implementation, you would send the file to the server for processing
      // Here we'll simulate sending the file to the backend API
      const formData = new FormData();
      formData.append('file', fileObj.file);
      
      try {
        // Actual API call to process the PDF
        const response = await fetch('http://172.18.100.89:16000/aluminium/upload-pdf', {
          method: 'POST',
          body: formData,
        });
        
        if (!response.ok) {
          throw new Error(`Server responded with status ${response.status}`);
        }
        
        const result = await response.json();
        
        if (result.status === 'success') {
          // Create a report object from the extracted data
          saveReportToLocalStorage(fileObj, result.data);
        } else {
          throw new Error(result.message || 'Failed to process PDF');
        }
      } catch (error) {
        console.error('API Error:', error);
        
        // For development/demo purposes, create sample data if the API call fails
        // In production, you would want to show an error message instead
        const today = new Date().toISOString().split('T')[0];
        
        // Generate random report number
        const reportNo = `TC ${Math.floor(Math.random() * 10)}${Math.floor(Math.random() * 10)} ${Math.floor(Math.random() * 10)} ${Math.floor(Math.random() * 10)} ${Math.floor(Math.random() * 10)}`;
        
        // List of sample customer names
        const customers = [
          'Basha, Kurnool',
          'Ramesh Industries, Hyderabad',
          'Suresh Metal Works, Chennai',
          'Venkat Aluminum, Bangalore',
          'Kumar & Sons, Mumbai'
        ];
        
        // Pick a random customer
        const customerName = customers[Math.floor(Math.random() * customers.length)];
        
        const sampleData = {
          reportNo: reportNo,
          customerName: customerName,
          forwardingLetter: `FL-${today}`,
          specification: 'ASTM B209-14',
          receiptDate: today,
          testDate: today,
          testMethod: 'ICP-OES Method',
          environmentalConditions: {
            temperature: '25°C ±2°C',
            humidity: '50% ±5%'
          },
          customerSampleNo: `CSN-${Math.floor(Math.random() * 10000)}`,
          sampleDescription: 'Aluminum Alloy Plate',
          sampleColor: 'Metallic Silver',
          labSampleNo: `ALAB-${Math.floor(Math.random() * 10000)}`,
          sampleNo: `S-${Math.floor(Math.random() * 1000)}`,
          chemicalComposition: {
            si: (Math.random() * 0.5).toFixed(2),
            fe: (Math.random() * 0.5).toFixed(2),
            cu: (Math.random() * 0.2).toFixed(2),
            mn: (Math.random() * 0.1).toFixed(2),
            mg: (Math.random() * 0.6).toFixed(2),
            zn: (Math.random() * 0.2).toFixed(2),
            ti: (Math.random() * 0.1).toFixed(2),
            cr: (Math.random() * 0.1).toFixed(2)
          }
        };
        
        saveReportToLocalStorage(fileObj, sampleData);
      }
    } catch (error) {
      console.error('Error processing PDF:', error);
      // Update file status to error
      setFiles(prevFiles => 
        prevFiles.map(file => 
          file.id === fileObj.id 
            ? { ...file, error: true } 
            : file
        )
      );
    }
  };

  // Save report data to localStorage with exact timestamp
  const saveReportToLocalStorage = (fileObj, data) => {
    // Create the current timestamp to store the exact upload time
    const currentTimestamp = Date.now();
    
    // Format date for display in the correct format (MM/DD/YYYY)
    const formatDate = (date) => {
      const d = new Date(date);
      const month = String(d.getMonth() + 1).padStart(2, '0');
      const day = String(d.getDate()).padStart(2, '0');
      const year = d.getFullYear();
      return `${month}/${day}/${year}`;
    };
    
    // Format time with AM/PM
    const formatTime = (date) => {
      const d = new Date(date);
      let hours = d.getHours();
      const minutes = String(d.getMinutes()).padStart(2, '0');
      const seconds = String(d.getSeconds()).padStart(2, '0');
      const ampm = hours >= 12 ? 'PM' : 'AM';
      hours = hours % 12;
      hours = hours ? hours : 12; // the hour '0' should be '12'
      return `${String(hours).padStart(2, '0')}:${minutes}:${seconds} ${ampm}`;
    };
    
    // Create a new report from the processed data
    const newReport = {
      id: fileObj.id,
      title: fileObj.name, // Use the filename as the title
      uploadDate: formatDate(new Date(currentTimestamp)),
      updateDate: formatDate(new Date(currentTimestamp)),
      // Store exact upload time with timestamp for better time tracking
      exactUploadTime: {
        timestamp: currentTimestamp,
        formattedTime: formatTime(new Date(currentTimestamp))
      },
      reportNo: data.reportNo || '',
      customerName: data.customerName || '',
      forwardingLetter: data.forwardingLetter || '',
      specification: data.specification || '',
      receiptDate: data.receiptDate || '',
      testDate: data.testDate || '',
      testMethod: data.testMethod || '',
      environmentalConditions: data.environmentalConditions || {
        temperature: '',
        humidity: ''
      },
      customerSampleNo: data.customerSampleNo || '',
      sampleDescription: data.sampleDescription || '',
      sampleColor: data.sampleColor || '',
      labSampleNo: data.labSampleNo || '',
      sampleNo: data.sampleNo || '',
      chemicalComposition: data.chemicalComposition || {
        si: '',
        fe: '',
        cu: '',
        mn: '',
        mg: '',
        zn: '',
        ti: '',
        cr: ''
      },
      formData: data // Store the complete original data for reference
    };
    
    console.log('Saving report to localStorage:', newReport);
    
    // Get existing reports from localStorage
    const existingReports = localStorage.getItem('chemicalAluminiumReports');
    let updatedReports = [];
    
    if (existingReports) {
      updatedReports = JSON.parse(existingReports);
    }
    
    // Add the new report to the beginning of the array
    updatedReports = [newReport, ...updatedReports];
    
    console.log('Updated reports:', updatedReports);
    
    // Save the updated reports to localStorage
    localStorage.setItem('chemicalAluminiumReports', JSON.stringify(updatedReports));
    
    // Trigger storage event for real-time updates in other components
    window.dispatchEvent(new Event('storage'));
  };

  // Handle file removal
  const handleRemoveFile = (fileId) => {
    setFiles(prevFiles => prevFiles.filter(file => file.id !== fileId));
  };

  // Trigger file input click
  const handleBrowseFiles = () => {
    fileInputRef.current.click();
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Custom CSS for animations and styling */}
      <style>
        {`
          /* Animation keyframes */
          @keyframes float {
            0% {
              transform: translateY(0px);
              box-shadow: 0 5px 15px 0px rgba(0,0,0,0.2);
            }
            50% {
              transform: translateY(-10px);
              box-shadow: 0 25px 15px 0px rgba(0,0,0,0.1);
            }
            100% {
              transform: translateY(0px);
              box-shadow: 0 5px 15px 0px rgba(0,0,0,0.2);
            }
          }

          @keyframes floatHeader {
            0% {
              transform: translateY(0px);
            }
            50% {
              transform: translateY(-5px);
            }
            100% {
              transform: translateY(0px);
            }
          }

          /* Animation classes */
          .float {
            animation: float 3s ease-in-out infinite;
          }

          .float-header {
            animation: floatHeader 4s ease-in-out infinite;
          }

          /* Navbar styling */
          .navbar {
            background: linear-gradient(to right, #1e40af, #3b82f6, #1e40af);
            box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
            height: 60px; /* Reduced height */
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
            height: 30px; /* Reduced size */
            width: auto;
          }

          .logout-container {
            padding-right: 20px;
          }

          .logout-button {
            background-color: white;
            color: #1e40af;
            font-weight: bold;
            padding: 0.35rem 0.75rem; /* Smaller padding */
            border-radius: 0.5rem;
            box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
            transition: all 0.3s ease;
            display: flex;
            align-items: center;
            font-size: 0.875rem; /* Smaller font */
          }

          .logout-button:hover {
            background-color: #f3f4f6;
            transform: scale(1.05);
          }

          .logout-icon {
            height: 1rem; /* Smaller icon */
            width: 1rem;
            margin-right: 0.5rem;
          }

          /* Main content styling */
          .main-container {
            max-width: 1280px;
            margin: 0 auto;
            padding: 80px 1rem 2rem; /* Added top padding to account for fixed navbar */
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

          /* Dashboard layout container */
          .dashboard-container {
            background: white;
            border-radius: 1rem;
            box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
            padding: 2rem;
            margin-bottom: 2rem;
            background-image: linear-gradient(135deg, rgba(219, 234, 254, 0.3) 0%, rgba(191, 219, 254, 0.3) 100%);
            border: 1px solid rgba(147, 197, 253, 0.3);
            position: relative;
          }

          /* View Reports Button */
          .view-reports-button {
            position: absolute;
            top: 1.5rem;
            right: 1.5rem;
            background-color: #4f46e5;
            color: white;
            font-weight: 600;
            padding: 0.5rem 1rem;
            border-radius: 0.5rem;
            display: flex;
            align-items: center;
            gap: 0.5rem;
            transition: all 0.3s ease;
            box-shadow: 0 4px 6px -1px rgba(79, 70, 229, 0.3);
          }

          .view-reports-button:hover {
            background-color: #4338ca;
            transform: translateY(-2px);
            box-shadow: 0 6px 8px -1px rgba(79, 70, 229, 0.4);
          }

          .view-reports-icon {
            width: 1.25rem;
            height: 1.25rem;
          }

          /* File Upload Dropbox */
          .dropbox-container {
            margin-top: 1rem;
            border: 2px dashed #cbd5e1;
            border-radius: 1rem;
            padding: 2rem;
            text-align: center;
            transition: all 0.3s ease;
            background-color: rgba(255, 255, 255, 0.7);
          }

          .dropbox-container.dragging {
            border-color: #3b82f6;
            background-color: rgba(219, 234, 254, 0.5);
            transform: scale(1.01);
          }

          .dropbox-icon {
            width: 4rem;
            height: 4rem;
            margin: 0 auto 1rem;
            color: #64748b;
          }

          .dropbox-title {
            font-size: 1.25rem;
            font-weight: 600;
            color: #1e293b;
            margin-bottom: 0.5rem;
          }

          .dropbox-subtitle {
            color: #64748b;
            margin-bottom: 1.5rem;
          }

          .browse-button {
            background-color: #3b82f6;
            color: white;
            font-weight: 500;
            padding: 0.5rem 1.5rem;
            border-radius: 0.5rem;
            display: inline-flex;
            align-items: center;
            gap: 0.5rem;
            transition: all 0.3s ease;
            box-shadow: 0 4px 6px -1px rgba(59, 130, 246, 0.3);
          }

          .browse-button:hover {
            background-color: #2563eb;
            transform: translateY(-2px);
            box-shadow: 0 6px 8px -1px rgba(59, 130, 246, 0.4);
          }

          .browse-icon {
            width: 1.25rem;
            height: 1.25rem;
          }

          /* File List */
          .file-list {
            margin-top: 2rem;
            display: flex;
            flex-direction: column;
            gap: 1rem;
          }

          .file-item {
            background-color: white;
            border-radius: 0.75rem;
            padding: 1rem;
            display: flex;
            align-items: center;
            box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
            border: 1px solid #e2e8f0;
            transition: all 0.2s ease;
          }

          .file-item:hover {
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
            transform: translateY(-2px);
          }

          .file-icon {
            width: 2.5rem;
            height: 2.5rem;
            color: #4f46e5;
            margin-right: 1rem;
            flex-shrink: 0;
          }

          .file-info {
            flex-grow: 1;
          }

          .file-name {
            font-weight: 500;
            color: #1e293b;
            margin-bottom: 0.25rem;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
            max-width: 20rem;
          }

          .file-meta {
            display: flex;
            align-items: center;
            gap: 1rem;
            color: #64748b;
            font-size: 0.875rem;
          }

          .file-size {
            white-space: nowrap;
          }

          .file-progress-container {
            flex-grow: 1;
            height: 0.5rem;
            background-color: #e2e8f0;
            border-radius: 9999px;
            overflow: hidden;
          }

          .file-progress-bar {
            height: 100%;
            background: linear-gradient(to right, #3b82f6, #4f46e5);
            border-radius: 9999px;
            transition: width 0.3s ease;
          }

          .file-status {
            display: flex;
            align-items: center;
            gap: 0.5rem;
            white-space: nowrap;
          }

          .file-status-icon {
            width: 1.25rem;
            height: 1.25rem;
          }

          .file-status-text {
            font-weight: 500;
          }

          .file-status.uploaded {
            color: #10b981;
          }

          .file-status.uploading {
            color: #3b82f6;
          }

          .file-status.error {
            color: #ef4444;
          }

          .file-actions {
            margin-left: 1rem;
          }

          .file-remove-button {
            color: #64748b;
            padding: 0.25rem;
            border-radius: 9999px;
            transition: all 0.2s ease;
          }

          .file-remove-button:hover {
            color: #ef4444;
            background-color: #fee2e2;
          }

          .file-remove-icon {
            width: 1.25rem;
            height: 1.25rem;
          }

          /* Empty state */
          .empty-state {
            margin-top: 2rem;
            text-align: center;
            color: #64748b;
            font-style: italic;
          }
          
          @keyframes spin {
            to {
              transform: rotate(360deg);
            }
          }

          .animate-spin {
            animation: spin 1s linear infinite;
          }
        `}
      </style>

      {/* Navbar with CMTI logo - REDUCED HEIGHT */}
      <nav className="navbar">
        <div className="navbar-container">
          <div className="navbar-content">
            <div className="logo-container">
              {/* CMTI Logo */}
              <img 
                src="/assets/images/logo.png" 
                alt="CMTI Logo" 
                className="logo-image"
              />
            </div>

            {/* Logout Button */}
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
        {/* Centered Welcome Message with floating animation */}
        <div className="welcome-container float-header">
          <h1 className="welcome-text">
            Chemical Aluminium Lab Dashboard
          </h1>
          <div className="welcome-underline"></div>
        </div>

        {/* Dashboard Container */}
        <div className="dashboard-container">
          {/* View Reports Button in right corner */}
          <button 
            className="view-reports-button"
            onClick={handleViewReports}
          >
            <svg className="view-reports-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
            </svg>
            View Reports
          </button>

          {/* File Upload Dropbox */}
          <div 
            className={`dropbox-container ${isDragging ? 'dragging' : ''}`}
            onDragEnter={handleDragEnter}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
          >
            <svg className="dropbox-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"></path>
            </svg>
            <h3 className="dropbox-title">Upload Chemical Analysis Reports</h3>
            <p className="dropbox-subtitle">Drag and drop PDF chemical aluminium reports here, or click the button below</p>
            <button 
              className="browse-button"
              onClick={handleBrowseFiles}
            >
              <svg className="browse-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13"></path>
              </svg>
              Browse Files
            </button>
            <input 
              type="file" 
              ref={fileInputRef} 
              onChange={handleFileSelect} 
              multiple 
              accept=".pdf"
              style={{ display: 'none' }} 
            />
          </div>

          {/* File List */}
          {files.length > 0 ? (
            <div className="file-list">
              {files.map(file => (
                <div key={file.id} className="file-item">
                  <svg className="file-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                  </svg>
                  <div className="file-info">
                    <div className="file-name">{file.name}</div>
                    <div className="file-meta">
                      <span className="file-size">{(file.size / 1024).toFixed(2)} KB</span>
                      <div className="file-progress-container">
                        <div 
                          className="file-progress-bar" 
                          style={{ width: `${file.progress}%` }}
                        ></div>
                      </div>
                      <div className={`file-status ${file.uploaded ? 'uploaded' : file.error ? 'error' : 'uploading'}`}>
                        {file.uploaded ? (
                          <>
                            <svg className="file-status-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                            </svg>
                            <span className="file-status-text">Uploaded</span>
                          </>
                        ) : file.error ? (
                          <>
                            <svg className="file-status-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 0 0 0118 0z"></path>
                            </svg>
                            <span className="file-status-text">Error</span>
                          </>
                        ) : (
                          <>
                            <svg className="file-status-icon animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path>
                            </svg>
                            <span className="file-status-text">{file.progress}%</span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="file-actions">
                    <button 
                      className="file-remove-button"
                      onClick={() => handleRemoveFile(file.id)}
                    >
                      <svg className="file-remove-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                      </svg>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              No files uploaded yet. Drag and drop files or use the browse button above.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ChemicalAluminiumDashboard;


























