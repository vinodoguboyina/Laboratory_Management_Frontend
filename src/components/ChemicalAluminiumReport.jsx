// import React, { useState, useEffect } from 'react';
// import { useParams, useNavigate } from 'react-router-dom';

// function ChemicalAluminiumReport() {
//   const { id } = useParams();
//   const navigate = useNavigate();
  
//   const [formData, setFormData] = useState({
//     reportNo: '',
//     customerName: '',
//     forwardingLetter: '',
//     specification: '',
//     receiptDate: '',
//     testDate: '',
//     testMethod: '',
//     environmentalConditions: {
//       temperature: '',
//       humidity: ''
//     },
//     customerSampleNo: '',
//     sampleDescription: '',
//     sampleColor: '',
//     labSampleNo: '',
//     sampleNo: '',
//     chemicalComposition: {
//       si: '',
//       fe: '',
//       cu: '',
//       mn: '',
//       mg: '',
//       zn: '',
//       ti: '',
//       cr: ''
//     }
//   });
  
//   // Load report data from localStorage
//   useEffect(() => {
//     const currentReport = localStorage.getItem('currentReport');
    
//     if (currentReport) {
//       const reportData = JSON.parse(currentReport);
      
//       if (reportData.formData) {
//         populateFormData(reportData.formData);
//       } else {
//         navigate('/chemical-reports');
//       }
//     } else {
//       const allReports = localStorage.getItem('chemicalReports');
      
//       if (allReports) {
//         const reports = JSON.parse(allReports);
//         const report = reports.find(r => r.id === id);
        
//         if (report && report.formData) {
//           populateFormData(report.formData);
//         } else {
//           navigate('/chemical-reports');
//         }
//       } else {
//         navigate('/chemical-reports');
//       }
//     }
//   }, [id, navigate]);
  
//   // Handle back button click
//   const handleBack = () => {
//     navigate('/chemical-reports');
//   };
  
//   // Populate form with data extracted from PDF
//   const populateFormData = (data) => {
//     const newFormData = {
//       reportNo: data.report_number || data.ulr || '',
//       customerName: data.name_and_address || '',
//       forwardingLetter: data.forwarding_letter || '',
//       specification: data.specification || '',
//       receiptDate: data.receipt_date || '',
//       testDate: data.test_date || '',
//       testMethod: data.test_method || '',
//       environmentalConditions: {
//         temperature: data.temperature || '',
//         humidity: data.humidity || ''
//       },
//       // Handle keys with spaces
//       customerSampleNo: data['Customer Sample No'] || '',
//       sampleDescription: data['Sample Description/Size'] || '',
//       sampleColor: data['Sample Colour/Condition'] || '',
//       labSampleNo: data['Lab Sample No'] || '',
//       // Handle the sample number with the period in the key
//       sampleNo: data['Sample No.'] || '',
      
//       // Map chemical composition directly
//       chemicalComposition: {
//         si: data.Si || '',
//         fe: data.Fe || '',
//         cu: data.Cu || '',
//         mn: data.Mn || '',
//         mg: data.Mg || '',
//         zn: data.Zn || '',
//         ti: data.Ti || '',
//         cr: data.Cr || ''
//       }
//     };
    
//     setFormData(newFormData);
//   };

//   const styles = {
//     container: {
//       display: 'flex',
//       flexDirection: 'column',
//       minHeight: '100vh',
//       backgroundColor: '#f5f5f5',
//     },
//     navbar: {
//       background: 'linear-gradient(to right, #1e40af, #3b82f6, #1e40af)',
//       padding: '15px 20px',
//       display: 'flex',
//       justifyContent: 'space-between',
//       alignItems: 'center',
//       color: 'white',
//       position: 'sticky',
//       top: 0,
//       zIndex: 100,
//     },
//     navTitle: {
//       margin: 0,
//       fontSize: '1.25rem',
//       fontWeight: 'bold',
//     },
//     backButton: {
//       backgroundColor: 'white',
//       color: '#1e40af',
//       border: 'none',
//       borderRadius: '4px',
//       padding: '8px 12px',
//       cursor: 'pointer',
//       display: 'flex',
//       alignItems: 'center',
//       gap: '5px',
//       fontWeight: 'bold',
//     },
//     reportContainer: {
//       fontFamily: 'Arial, sans-serif',
//       maxWidth: '800px',
//       margin: '20px auto',
//       padding: '20px',
//       border: '1px solid black',
//       boxSizing: 'border-box',
//       fontSize: '9pt',
//       backgroundColor: 'white',
//       boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
//     },
//     header: {
//       textAlign: 'center',
//       marginBottom: '15px',
//     },
//     headerTitle: {
//       fontSize: '12pt',
//       margin: '3px 0',
//     },
//     subHeader: {
//       textAlign: 'right',
//       fontSize: '7pt',
//       marginBottom: '3px',
//     },
//     logo: {
//       padding: '5px 15px',
//       marginRight: '30px',
//       fontWeight: 'bold',
//     },
//     table: {
//       width: '100%',
//       borderCollapse: 'collapse',
//       margin: '5px 0 15px 0',
//       fontSize: '8pt',
//     },
//     th: {
//       border: '1px solid black',
//       padding: '6px',
//       textAlign: 'left',
//       fontSize: '8pt',
//       backgroundColor: '#f9f9f9',
//     },
//     td: {
//       border: '1px solid black',
//       padding: '6px',
//       textAlign: 'left',
//       fontSize: '8pt',
//     },
//     formLabel: {
//       width: '30%',
//       fontWeight: '600',
//       backgroundColor: '#f9f9f9',
//     },
//     terms: {
//       margin: '15px 0',
//       border: '1px solid black',
//       padding: '10px',
//       fontSize: '8pt',
//     },
//     snoCol: {
//       width: '5%',
//     },
//     descCol: {
//       width: '20%',
//     },
//     dataCol: {
//       width: '15%',
//     },
//     emptyData: {
//       backgroundColor: 'white',
//     },
//     sectionTitle: {
//       fontSize: '10pt',
//       margin: '3px 0',
//     },
//     paragraph: {
//       margin: '2px 0',
//       fontSize: '8pt',
//     },
//     subTest: {
//       marginLeft: '15px',
//       fontSize: '8pt',
//       margin: '2px 0',
//     },
//     chemCompositionHeader: {
//       margin: '10px 0 3px 0',
//       fontWeight: 'bold',
//       fontSize: '9pt',
//     },
//     signatures: {
//       display: 'flex',
//       justifyContent: 'space-between',
//       margin: '15px 0',
//       padding: '15px 0',
//       fontSize: '8pt',
//     },
//     endReport: {
//       textAlign: 'center',
//       margin: '15px 0',
//       fontWeight: 'bold',
//       fontSize: '8pt',
//     },
//     footer: {
//       display: 'flex',
//       justifyContent: 'space-between',
//       marginTop: '15px',
//       borderTop: '1px solid #ccc',
//       paddingTop: '5px',
//       fontSize: '7pt',
//     },
//     noField: {
//       display: 'flex',
//       justifyContent: 'space-between',
//       marginBottom: '5px',
//       fontSize: '8pt',
//     },
//     gridContainer: {
//       display: 'grid',
//       gridTemplateColumns: 'repeat(19, 1fr)',
//       border: '1px solid black',
//       height: '30px',
//     },
//     gridItem: {
//       borderRight: '1px solid black',
//       height: '100%',
//       fontSize: '7pt',
//       display: 'flex',
//       alignItems: 'center',
//       justifyContent: 'center',
//       textAlign: 'center',
//       padding: '0 2px',
//     },
//     gridItemLast: {
//       height: '100%',
//       fontSize: '7pt',
//       display: 'flex',
//       alignItems: 'center',
//       justifyContent: 'center',
//       textAlign: 'center',
//       padding: '0 2px',
//     },
//     termsTable: {
//       border: '1px solid black',
//       margin: '5px 0',
//       width: '100%',
//       borderCollapse: 'collapse',
//       fontSize: '7pt',
//     },
//     elementCell: {
//       fontWeight: 'bold',
//       textAlign: 'center',
//     },
//     valueCell: {
//       textAlign: 'center',
//     },
//   };

//   // Get current date in DD/MM/YYYY format
//   const getCurrentDate = () => {
//     const today = new Date();
//     const day = String(today.getDate()).padStart(2, '0');
//     const month = String(today.getMonth() + 1).padStart(2, '0');
//     const year = today.getFullYear();
//     return `${day}/${month}/${year}`;
//   };

//   return (
//     <div style={styles.container}>
//       {/* Navbar with back button */}
//       <div style={styles.navbar}>
//         <h2 style={styles.navTitle}>Chemical Aluminium Test Report</h2>
//         <button style={styles.backButton} onClick={handleBack}>
//           ← Back to Reports
//         </button>
//       </div>
      
//       {/* Chemical Aluminium Report Form */}
//       <div style={styles.reportContainer}>
//         <div style={styles.header}>
//           <h2 style={styles.headerTitle}>METALLURGICAL LABORATORY<br/>TEST REPORT</h2>
//         </div>
//         <div style={styles.subHeader}>Format No. TR/ML/CHEM/01 Rev. 01, Date: 20.02.2024</div>

//         <div style={styles.noField}>
//           <div>No: OFMK/ML-11/TR/20</div>
//           <div>Date: {getCurrentDate()}</div>
//         </div>

//         <table style={styles.table}>
//           <tbody>
//             <tr>
//               <td style={{...styles.td, ...styles.formLabel}}>Report No.</td>
//               <td style={{...styles.td, padding: '0'}}>
//                 <div style={styles.gridContainer}>
//                   <div style={styles.gridItem}>ULR</div>
//                   <div style={styles.gridItem}>TC</div>
//                   {[...Array(17)].map((_, index) => (
//                     <div key={index} style={index === 16 ? styles.gridItemLast : styles.gridItem}>
//                       {formData.reportNo && index < formData.reportNo.length ? formData.reportNo[index+2] : ''}
//                     </div>
//                   ))}
//                 </div>
//               </td>
//             </tr>
//             <tr>
//               <td style={{...styles.td, ...styles.formLabel}}>Name and address of customer</td>
//               <td style={styles.td}>{formData.customerName}</td>
//             </tr>
//             <tr>
//               <td style={{...styles.td, ...styles.formLabel}}>Sample Forwarding Letter No. & Date</td>
//               <td style={styles.td}>{formData.forwardingLetter}</td>
//             </tr>
//             <tr>
//               <td style={{...styles.td, ...styles.formLabel}}>Specification / Grade</td>
//               <td style={styles.td}>{formData.specification}</td>
//             </tr>
//             <tr>
//               <td style={{...styles.td, ...styles.formLabel}}>Date of Receipt of sample</td>
//               <td style={styles.td}>{formData.receiptDate}</td>
//             </tr>
//             <tr>
//               <td style={{...styles.td, ...styles.formLabel}}>Test Performed on</td>
//               <td style={styles.td}>{formData.testDate}</td>
//             </tr>
//             <tr>
//               <td style={{...styles.td, ...styles.formLabel}}>Test Method</td>
//               <td style={styles.td}>{formData.testMethod}</td>
//             </tr>
//           </tbody>
//         </table>

//         <div style={styles.sectionTitle}>
//           <h3 style={styles.sectionTitle}>II. Chemical Testing</h3>
//           <p style={styles.paragraph}>i. Aluminium Alloy Analysis</p>
//         </div>

//         <table style={styles.table}>
//           <thead>
//             <tr>
//               <th style={styles.th}>Customer Sample No.</th>
//               <th style={styles.th}>Sample Description/Size</th>
//               <th style={styles.th}>Sample colour / Condition</th>
//               <th style={styles.th}>Lab. Sample No.</th>
//             </tr>
//           </thead>
//           <tbody>
//             <tr>
//               <td style={styles.td}>{formData.customerSampleNo}</td>
//               <td style={styles.td}>{formData.sampleDescription}</td>
//               <td style={styles.td}>{formData.sampleColor}</td>
//               <td style={styles.td}>{formData.labSampleNo}</td>
//             </tr>
//           </tbody>
//         </table>

//         <table style={styles.table}>
//           <tbody>
//             <tr>
//               <td style={{...styles.td, ...styles.formLabel}}>Sample No.</td>
//               <td style={styles.td}>{formData.sampleNo}</td>
//             </tr>
//             <tr>
//               <td style={{...styles.td, ...styles.formLabel}}>Environmental Conditions</td>
//               <td style={styles.td}>
//                 Temperature: {formData.environmentalConditions.temperature}, 
//                 Humidity: {formData.environmentalConditions.humidity}
//               </td>
//             </tr>
//           </tbody>
//         </table>

//         {/* Chemical Composition Table */}
//         <div style={styles.chemCompositionHeader}>CHEMICAL COMPOSITION (% by weight)</div>

//         <table style={styles.table}>
//           <thead>
//             <tr>
//               <th style={styles.th}>Si</th>
//               <th style={styles.th}>Fe</th>
//               <th style={styles.th}>Cu</th>
//               <th style={styles.th}>Mn</th>
//               <th style={styles.th}>Mg</th>
//               <th style={styles.th}>Zn</th>
//               <th style={styles.th}>Ti</th>
//               <th style={styles.th}>Cr</th>
//             </tr>
//           </thead>
//           <tbody>
//             <tr>
//               <td style={{...styles.td, ...styles.valueCell}}>{formData.chemicalComposition.si}</td>
//               <td style={{...styles.td, ...styles.valueCell}}>{formData.chemicalComposition.fe}</td>
//               <td style={{...styles.td, ...styles.valueCell}}>{formData.chemicalComposition.cu}</td>
//               <td style={{...styles.td, ...styles.valueCell}}>{formData.chemicalComposition.mn}</td>
//               <td style={{...styles.td, ...styles.valueCell}}>{formData.chemicalComposition.mg}</td>
//               <td style={{...styles.td, ...styles.valueCell}}>{formData.chemicalComposition.zn}</td>
//               <td style={{...styles.td, ...styles.valueCell}}>{formData.chemicalComposition.ti}</td>
//               <td style={{...styles.td, ...styles.valueCell}}>{formData.chemicalComposition.cr}</td>
//             </tr>
//           </tbody>
//         </table>

//         {/* Specification Values Table */}
//         <table style={styles.table}>
//           <thead>
//             <tr>
//               <th colSpan="2" style={styles.th}>Specification Values as per Standard</th>
//             </tr>
//           </thead>
//           <tbody>
//             <tr>
//               <td style={{...styles.td, ...styles.elementCell}}>Si</td>
//               <td style={styles.td}>0.40% max</td>
//             </tr>
//             <tr>
//               <td style={{...styles.td, ...styles.elementCell}}>Fe</td>
//               <td style={styles.td}>0.40% max</td>
//             </tr>
//             <tr>
//               <td style={{...styles.td, ...styles.elementCell}}>Cu</td>
//               <td style={styles.td}>0.10% max</td>
//             </tr>
//             <tr>
//               <td style={{...styles.td, ...styles.elementCell}}>Mn</td>
//               <td style={styles.td}>0.05% max</td>
//             </tr>
//             <tr>
//               <td style={{...styles.td, ...styles.elementCell}}>Mg</td>
//               <td style={styles.td}>4.0 - 4.9%</td>
//             </tr>
//             <tr>
//               <td style={{...styles.td, ...styles.elementCell}}>Zn</td>
//               <td style={styles.td}>0.25% max</td>
//             </tr>
//             <tr>
//               <td style={{...styles.td, ...styles.elementCell}}>Ti</td>
//               <td style={styles.td}>0.10% max</td>
//             </tr>
//             <tr>
//               <td style={{...styles.td, ...styles.elementCell}}>Cr</td>
//               <td style={styles.td}>0.05 - 0.20%</td>
//             </tr>
//           </tbody>
//         </table>

//         {/* Terms and Conditions */}
//         <table style={styles.termsTable}>
//           <thead>
//             <tr>
//               <th colSpan="1" style={{textAlign: 'center', fontWeight: 'bold', border: '1px solid black', padding: '6px'}}>Terms & Conditions</th>
//             </tr>
//           </thead>
//           <tbody>
//             <tr>
//               <td style={styles.td}>1. Samples are tested as received at the Laboratory.</td>
//             </tr>
//             <tr>
//               <td style={styles.td}>2. The above results relate to the test items as received at the Laboratory.</td>
//             </tr>
//             <tr>
//               <td style={styles.td}>3. Sample will be retained for a period of six months from the date of receipt of the sample unless demanded by the customer.</td>
//             </tr>
//             <tr>
//               <td style={styles.td}>4. This test report shall not be reproduced without written approval from the Laboratory except in full.</td>
//             </tr>
//             <tr>
//               <td style={styles.td}>5. Date of test is between the date of receipt of indent & report.</td>
//             </tr>
//           </tbody>
//         </table>

//         <div style={styles.signatures}>
//           <div>H/O: _______</div>
//           <div>Reviewed By _______</div>
//           <div>Authorized Signatory _______</div>
//         </div>

//         <div style={styles.endReport}>***** END OF THE REPORT *****</div>

//         <div style={styles.footer}>
//           <div>Tel: 040-23283425, 23283635</div>
//           <div>Fax: 08455 - 230974</div>
//           <div>Email: _______</div>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default ChemicalAluminiumReport;





















// import React, { useState, useEffect } from 'react';
// import { useParams, useNavigate } from 'react-router-dom';

// function ChemicalAluminiumReport() {
//   const { id } = useParams();
//   const navigate = useNavigate();
  
//   const [formData, setFormData] = useState({
//     reportNo: '',
//     customerName: '',
//     forwardingLetter: '',
//     specification: '',
//     receiptDate: '',
//     testDate: '',
//     testMethod: '',
//     environmentalConditions: {
//       temperature: '',
//       humidity: ''
//     },
//     customerSampleNo: '',
//     sampleDescription: '',
//     sampleColor: '',
//     labSampleNo: '',
//     sampleNo: '',
//     chemicalComposition: {
//       si: '',
//       fe: '',
//       cu: '',
//       mn: '',
//       mg: '',
//       zn: '',
//       ti: '',
//       cr: ''
//     }
//   });
  
//   // Populate form with data extracted from PDF
//   const populateFormData = (data) => {
//     const newFormData = {
//       reportNo: data.reportNo || data.report_number || data.ulr || '',
//       customerName: data.customerName || data.name_and_address || '',
//       forwardingLetter: data.forwardingLetter || data.forwarding_letter || '',
//       specification: data.specification || '',
//       receiptDate: data.receiptDate || data.receipt_date || '',
//       testDate: data.testDate || data.test_date || '',
//       testMethod: data.testMethod || data.test_method || '',
//       environmentalConditions: {
//         temperature: data.environmentalConditions?.temperature || data.temperature || '',
//         humidity: data.environmentalConditions?.humidity || data.humidity || ''
//       },
//       // Handle keys with spaces or direct property access
//       customerSampleNo: data.customerSampleNo || data['Customer Sample No'] || '',
//       sampleDescription: data.sampleDescription || data['Sample Description/Size'] || '',
//       sampleColor: data.sampleColor || data['Sample Colour/Condition'] || '',
//       labSampleNo: data.labSampleNo || data['Lab Sample No'] || '',
//       // Handle the sample number with the period in the key
//       sampleNo: data.sampleNo || data['Sample No.'] || '',
      
//       // Map chemical composition, checking both naming conventions
//       chemicalComposition: {
//         si: data.chemicalComposition?.si || data.Si || '',
//         fe: data.chemicalComposition?.fe || data.Fe || '',
//         cu: data.chemicalComposition?.cu || data.Cu || '',
//         mn: data.chemicalComposition?.mn || data.Mn || '',
//         mg: data.chemicalComposition?.mg || data.Mg || '',
//         zn: data.chemicalComposition?.zn || data.Zn || '',
//         ti: data.chemicalComposition?.ti || data.Ti || '',
//         cr: data.chemicalComposition?.cr || data.Cr || ''
//       }
//     };
    
//     setFormData(newFormData);
//   };
  
//   // Load report data from localStorage
//   useEffect(() => {
//     const fetchReportData = () => {
//       // First try 'currentReport' which is set when clicking "View" in reports list
//       const currentReport = localStorage.getItem('currentReport');
      
//       if (currentReport) {
//         try {
//           const reportData = JSON.parse(currentReport);
          
//           if (reportData) {
//             // Check if we have formData property or use the report data directly
//             const dataToUse = reportData.formData || reportData;
//             populateFormData(dataToUse);
//           } else {
//             navigate('/chemical-aluminium-reports');
//           }
//         } catch (error) {
//           console.error('Error parsing report data:', error);
//           navigate('/chemical-aluminium-reports');
//         }
//       } else {
//         // Next try to find the report by ID in the reports list
//         const allReports = localStorage.getItem('chemicalAluminiumReports');
        
//         if (allReports) {
//           try {
//             const reports = JSON.parse(allReports);
//             const report = reports.find(r => r.id === id);
            
//             if (report) {
//               // Check if we have formData property or use the report data directly
//               const dataToUse = report.formData || report;
//               populateFormData(dataToUse);
//             } else {
//               navigate('/chemical-aluminium-reports');
//             }
//           } catch (error) {
//             console.error('Error finding report by ID:', error);
//             navigate('/chemical-aluminium-reports');
//           }
//         } else {
//           navigate('/chemical-aluminium-reports');
//         }
//       }
//     };
    
//     fetchReportData();
//   }, [id, navigate]);
  
//   // Handle back button click
//   const handleBack = () => {
//     navigate('/chemical-aluminium-reports');
//   };

//   const styles = {
//     container: {
//       display: 'flex',
//       flexDirection: 'column',
//       minHeight: '100vh',
//       backgroundColor: '#f5f5f5',
//     },
//     navbar: {
//       background: 'linear-gradient(to right, #1e40af, #3b82f6, #1e40af)',
//       padding: '15px 20px',
//       display: 'flex',
//       justifyContent: 'space-between',
//       alignItems: 'center',
//       color: 'white',
//       position: 'sticky',
//       top: 0,
//       zIndex: 100,
//     },
//     navTitle: {
//       margin: 0,
//       fontSize: '1.25rem',
//       fontWeight: 'bold',
//     },
//     backButton: {
//       backgroundColor: 'white',
//       color: '#1e40af',
//       border: 'none',
//       borderRadius: '4px',
//       padding: '8px 12px',
//       cursor: 'pointer',
//       display: 'flex',
//       alignItems: 'center',
//       gap: '5px',
//       fontWeight: 'bold',
//     },
//     reportContainer: {
//       fontFamily: 'Arial, sans-serif',
//       maxWidth: '800px',
//       margin: '20px auto',
//       padding: '20px',
//       border: '1px solid black',
//       boxSizing: 'border-box',
//       fontSize: '9pt',
//       backgroundColor: 'white',
//       boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
//     },
//     header: {
//       textAlign: 'center',
//       marginBottom: '15px',
//     },
//     headerTitle: {
//       fontSize: '12pt',
//       margin: '3px 0',
//     },
//     subHeader: {
//       textAlign: 'right',
//       fontSize: '7pt',
//       marginBottom: '3px',
//     },
//     logo: {
//       padding: '5px 15px',
//       marginRight: '30px',
//       fontWeight: 'bold',
//     },
//     table: {
//       width: '100%',
//       borderCollapse: 'collapse',
//       margin: '5px 0 15px 0',
//       fontSize: '8pt',
//     },
//     th: {
//       border: '1px solid black',
//       padding: '6px',
//       textAlign: 'left',
//       fontSize: '8pt',
//       backgroundColor: '#f9f9f9',
//     },
//     td: {
//       border: '1px solid black',
//       padding: '6px',
//       textAlign: 'left',
//       fontSize: '8pt',
//     },
//     formLabel: {
//       width: '30%',
//       fontWeight: '600',
//       backgroundColor: '#f9f9f9',
//     },
//     terms: {
//       margin: '15px 0',
//       border: '1px solid black',
//       padding: '10px',
//       fontSize: '8pt',
//     },
//     snoCol: {
//       width: '5%',
//     },
//     descCol: {
//       width: '20%',
//     },
//     dataCol: {
//       width: '15%',
//     },
//     emptyData: {
//       backgroundColor: 'white',
//     },
//     sectionTitle: {
//       fontSize: '10pt',
//       margin: '3px 0',
//     },
//     paragraph: {
//       margin: '2px 0',
//       fontSize: '8pt',
//     },
//     subTest: {
//       marginLeft: '15px',
//       fontSize: '8pt',
//       margin: '2px 0',
//     },
//     chemCompositionHeader: {
//       margin: '10px 0 3px 0',
//       fontWeight: 'bold',
//       fontSize: '9pt',
//     },
//     signatures: {
//       display: 'flex',
//       justifyContent: 'space-between',
//       margin: '15px 0',
//       padding: '15px 0',
//       fontSize: '8pt',
//     },
//     endReport: {
//       textAlign: 'center',
//       margin: '15px 0',
//       fontWeight: 'bold',
//       fontSize: '8pt',
//     },
//     footer: {
//       display: 'flex',
//       justifyContent: 'space-between',
//       marginTop: '15px',
//       borderTop: '1px solid #ccc',
//       paddingTop: '5px',
//       fontSize: '7pt',
//     },
//     noField: {
//       display: 'flex',
//       justifyContent: 'space-between',
//       marginBottom: '5px',
//       fontSize: '8pt',
//     },
//     gridContainer: {
//       display: 'grid',
//       gridTemplateColumns: 'repeat(19, 1fr)',
//       border: '1px solid black',
//       height: '30px',
//     },
//     gridItem: {
//       borderRight: '1px solid black',
//       height: '100%',
//       fontSize: '7pt',
//       display: 'flex',
//       alignItems: 'center',
//       justifyContent: 'center',
//       textAlign: 'center',
//       padding: '0 2px',
//     },
//     gridItemLast: {
//       height: '100%',
//       fontSize: '7pt',
//       display: 'flex',
//       alignItems: 'center',
//       justifyContent: 'center',
//       textAlign: 'center',
//       padding: '0 2px',
//     },
//     termsTable: {
//       border: '1px solid black',
//       margin: '5px 0',
//       width: '100%',
//       borderCollapse: 'collapse',
//       fontSize: '7pt',
//     },
//     elementCell: {
//       fontWeight: 'bold',
//       textAlign: 'center',
//     },
//     valueCell: {
//       textAlign: 'center',
//     },
//   };

//   // Get current date in DD/MM/YYYY format
//   const getCurrentDate = () => {
//     const today = new Date();
//     const day = String(today.getDate()).padStart(2, '0');
//     const month = String(today.getMonth() + 1).padStart(2, '0');
//     const year = today.getFullYear();
//     return `${day}/${month}/${year}`;
//   };

//   return (
//     <div style={styles.container}>
//       {/* Navbar with back button */}
//       <div style={styles.navbar}>
//         <h2 style={styles.navTitle}>Chemical Aluminium Test Report</h2>
//         <button style={styles.backButton} onClick={handleBack}>
//           ← Back to Reports
//         </button>
//       </div>
      
//       {/* Chemical Aluminium Report Form */}
//       <div style={styles.reportContainer}>
//         <div style={styles.header}>
//           <h2 style={styles.headerTitle}>METALLURGICAL LABORATORY<br/>TEST REPORT</h2>
//         </div>
//         <div style={styles.subHeader}>Format No. TR/ML/CHEM/01 Rev. 01, Date: 20.02.2024</div>

//         <div style={styles.noField}>
//           <div>No: OFMK/ML-11/TR/20</div>
//           <div>Date: {getCurrentDate()}</div>
//         </div>

//         <table style={styles.table}>
//           <tbody>
//             <tr>
//               <td style={{...styles.td, ...styles.formLabel}}>Report No.</td>
//               <td style={{...styles.td, padding: '0'}}>
//                 <div style={styles.gridContainer}>
//                   <div style={styles.gridItem}>ULR</div>
//                   <div style={styles.gridItem}>TC</div>
//                   {[...Array(17)].map((_, index) => (
//                     <div key={index} style={index === 16 ? styles.gridItemLast : styles.gridItem}>
//                       {formData.reportNo && index < formData.reportNo.length ? formData.reportNo[index+2] : ''}
//                     </div>
//                   ))}
//                 </div>
//               </td>
//             </tr>
//             <tr>
//               <td style={{...styles.td, ...styles.formLabel}}>Name and address of customer</td>
//               <td style={styles.td}>{formData.customerName}</td>
//             </tr>
//             <tr>
//               <td style={{...styles.td, ...styles.formLabel}}>Sample Forwarding Letter No. & Date</td>
//               <td style={styles.td}>{formData.forwardingLetter}</td>
//             </tr>
//             <tr>
//               <td style={{...styles.td, ...styles.formLabel}}>Specification / Grade</td>
//               <td style={styles.td}>{formData.specification}</td>
//             </tr>
//             <tr>
//               <td style={{...styles.td, ...styles.formLabel}}>Date of Receipt of sample</td>
//               <td style={styles.td}>{formData.receiptDate}</td>
//             </tr>
//             <tr>
//               <td style={{...styles.td, ...styles.formLabel}}>Test Performed on</td>
//               <td style={styles.td}>{formData.testDate}</td>
//             </tr>
//             <tr>
//               <td style={{...styles.td, ...styles.formLabel}}>Test Method</td>
//               <td style={styles.td}>{formData.testMethod}</td>
//             </tr>
//           </tbody>
//         </table>

//         <div style={styles.sectionTitle}>
//           <h3 style={styles.sectionTitle}>II. Chemical Testing</h3>
//           <p style={styles.paragraph}>i. Aluminium Alloy Analysis</p>
//         </div>

//         <table style={styles.table}>
//           <thead>
//             <tr>
//               <th style={styles.th}>Customer Sample No.</th>
//               <th style={styles.th}>Sample Description/Size</th>
//               <th style={styles.th}>Sample colour / Condition</th>
//               <th style={styles.th}>Lab. Sample No.</th>
//             </tr>
//           </thead>
//           <tbody>
//             <tr>
//               <td style={styles.td}>{formData.customerSampleNo}</td>
//               <td style={styles.td}>{formData.sampleDescription}</td>
//               <td style={styles.td}>{formData.sampleColor}</td>
//               <td style={styles.td}>{formData.labSampleNo}</td>
//             </tr>
//           </tbody>
//         </table>

//         <table style={styles.table}>
//           <tbody>
//             <tr>
//               <td style={{...styles.td, ...styles.formLabel}}>Sample No.</td>
//               <td style={styles.td}>{formData.sampleNo}</td>
//             </tr>
//             <tr>
//               <td style={{...styles.td, ...styles.formLabel}}>Environmental Conditions</td>
//               <td style={styles.td}>
//                 Temperature: {formData.environmentalConditions.temperature}, 
//                 Humidity: {formData.environmentalConditions.humidity}
//               </td>
//             </tr>
//           </tbody>
//         </table>

//         {/* Chemical Composition Table */}
//         <div style={styles.chemCompositionHeader}>CHEMICAL COMPOSITION (% by weight)</div>

//         <table style={styles.table}>
//           <thead>
//             <tr>
//               <th style={styles.th}>Si</th>
//               <th style={styles.th}>Fe</th>
//               <th style={styles.th}>Cu</th>
//               <th style={styles.th}>Mn</th>
//               <th style={styles.th}>Mg</th>
//               <th style={styles.th}>Zn</th>
//               <th style={styles.th}>Ti</th>
//               <th style={styles.th}>Cr</th>
//             </tr>
//           </thead>
//           <tbody>
//             <tr>
//               <td style={{...styles.td, ...styles.valueCell}}>{formData.chemicalComposition.si}</td>
//               <td style={{...styles.td, ...styles.valueCell}}>{formData.chemicalComposition.fe}</td>
//               <td style={{...styles.td, ...styles.valueCell}}>{formData.chemicalComposition.cu}</td>
//               <td style={{...styles.td, ...styles.valueCell}}>{formData.chemicalComposition.mn}</td>
//               <td style={{...styles.td, ...styles.valueCell}}>{formData.chemicalComposition.mg}</td>
//               <td style={{...styles.td, ...styles.valueCell}}>{formData.chemicalComposition.zn}</td>
//               <td style={{...styles.td, ...styles.valueCell}}>{formData.chemicalComposition.ti}</td>
//               <td style={{...styles.td, ...styles.valueCell}}>{formData.chemicalComposition.cr}</td>
//             </tr>
//           </tbody>
//         </table>

//         {/* Specification Values Table */}
//         <table style={styles.table}>
//           <thead>
//             <tr>
//               <th colSpan="2" style={styles.th}>Specification Values as per Standard</th>
//             </tr>
//           </thead>
//           <tbody>
//             <tr>
//               <td style={{...styles.td, ...styles.elementCell}}>Si</td>
//               <td style={styles.td}>0.40% max</td>
//             </tr>
//             <tr>
//               <td style={{...styles.td, ...styles.elementCell}}>Fe</td>
//               <td style={styles.td}>0.40% max</td>
//             </tr>
//             <tr>
//               <td style={{...styles.td, ...styles.elementCell}}>Cu</td>
//               <td style={styles.td}>0.10% max</td>
//             </tr>
//             <tr>
//               <td style={{...styles.td, ...styles.elementCell}}>Mn</td>
//               <td style={styles.td}>0.05% max</td>
//             </tr>
//             <tr>
//               <td style={{...styles.td, ...styles.elementCell}}>Mg</td>
//               <td style={styles.td}>4.0 - 4.9%</td>
//             </tr>
//             <tr>
//               <td style={{...styles.td, ...styles.elementCell}}>Zn</td>
//               <td style={styles.td}>0.25% max</td>
//             </tr>
//             <tr>
//               <td style={{...styles.td, ...styles.elementCell}}>Ti</td>
//               <td style={styles.td}>0.10% max</td>
//             </tr>
//             <tr>
//               <td style={{...styles.td, ...styles.elementCell}}>Cr</td>
//               <td style={styles.td}>0.05 - 0.20%</td>
//             </tr>
//           </tbody>
//         </table>

//         {/* Terms and Conditions */}
//         <table style={styles.termsTable}>
//           <thead>
//             <tr>
//               <th colSpan="1" style={{textAlign: 'center', fontWeight: 'bold', border: '1px solid black', padding: '6px'}}>Terms & Conditions</th>
//             </tr>
//           </thead>
//           <tbody>
//             <tr>
//               <td style={styles.td}>1. Samples are tested as received at the Laboratory.</td>
//             </tr>
//             <tr>
//               <td style={styles.td}>2. The above results relate to the test items as received at the Laboratory.</td>
//             </tr>
//             <tr>
//               <td style={styles.td}>3. Sample will be retained for a period of six months from the date of receipt of the sample unless demanded by the customer.</td>
//             </tr>
//             <tr>
//               <td style={styles.td}>4. This test report shall not be reproduced without written approval from the Laboratory except in full.</td>
//             </tr>
//             <tr>
//               <td style={styles.td}>5. Date of test is between the date of receipt of indent & report.</td>
//             </tr>
//           </tbody>
//         </table>

//         <div style={styles.signatures}>
//           <div>H/O: _______</div>
//           <div>Reviewed By _______</div>
//           <div>Authorized Signatory _______</div>
//         </div>

//         <div style={styles.endReport}>***** END OF THE REPORT *****</div>

//         <div style={styles.footer}>
//           <div>Tel: 040-23283425, 23283635</div>
//           <div>Fax: 08455 - 230974</div>
//           <div>Email: _______</div>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default ChemicalAluminiumReport;























// import React, { useState, useEffect } from 'react';
// import { useParams, useNavigate } from 'react-router-dom';

// function ChemicalAluminiumReport() {
//   const { id } = useParams();
//   const navigate = useNavigate();
  
//   const [formData, setFormData] = useState({
//     reportNo: '',
//     customerName: '',
//     forwardingLetter: '',
//     specification: '',
//     receiptDate: '',
//     testDate: '',
//     testMethod: '',
//     environmentalConditions: {
//       temperature: '',
//       humidity: ''
//     },
//     customerSampleNo: '',
//     sampleDescription: '',
//     sampleColor: '',
//     labSampleNo: '',
//     sampleNo: '',
//     chemicalComposition: {
//       si: '',
//       fe: '',
//       cu: '',
//       mn: '',
//       mg: '',
//       zn: '',
//       ti: '',
//       cr: ''
//     }
//   });
  
//   // Populate form with data extracted from PDF
//   const populateFormData = (data) => {
//     const newFormData = {
//       reportNo: data.reportNo || data.report_number || data.ulr || '',
//       customerName: data.customerName || data.name_and_address || '',
//       forwardingLetter: data.forwardingLetter || data.forwarding_letter || '',
//       specification: data.specification || '',
//       receiptDate: data.receiptDate || data.receipt_date || '',
//       testDate: data.testDate || data.test_date || '',
//       testMethod: data.testMethod || data.test_method || '',
//       environmentalConditions: {
//         temperature: data.environmentalConditions?.temperature || data.temperature || '',
//         humidity: data.environmentalConditions?.humidity || data.humidity || ''
//       },
//       // Handle keys with spaces
//       customerSampleNo: data.customerSampleNo || data['Customer Sample No'] || '',
//       sampleDescription: data.sampleDescription || data['Sample Description/Size'] || '',
//       sampleColor: data.sampleColor || data['Sample Colour/Condition'] || '',
//       labSampleNo: data.labSampleNo || data['Lab Sample No'] || '',
//       // Handle the sample number with the period in the key
//       sampleNo: data.sampleNo || data['Sample No.'] || '',
      
//       // Map chemical composition directly
//       chemicalComposition: {
//         si: data.chemicalComposition?.si || data.Si || '',
//         fe: data.chemicalComposition?.fe || data.Fe || '',
//         cu: data.chemicalComposition?.cu || data.Cu || '',
//         mn: data.chemicalComposition?.mn || data.Mn || '',
//         mg: data.chemicalComposition?.mg || data.Mg || '',
//         zn: data.chemicalComposition?.zn || data.Zn || '',
//         ti: data.chemicalComposition?.ti || data.Ti || '',
//         cr: data.chemicalComposition?.cr || data.Cr || ''
//       }
//     };
    
//     setFormData(newFormData);
//   };
  
//   // Load report data from localStorage
//   useEffect(() => {
//     const fetchReportData = () => {
//       // First try 'currentReport' which is set when clicking "View" in reports list
//       const currentReport = localStorage.getItem('currentReport');
      
//       if (currentReport) {
//         try {
//           const reportData = JSON.parse(currentReport);
          
//           if (reportData) {
//             // Check if we have formData property or use the report data directly
//             const dataToUse = reportData.formData || reportData;
//             populateFormData(dataToUse);
//           } else {
//             navigate('/chemical-aluminium-reports');
//           }
//         } catch (error) {
//           console.error('Error parsing report data:', error);
//           navigate('/chemical-aluminium-reports');
//         }
//       } else {
//         // Next try to find the report by ID in the reports list
//         const allReports = localStorage.getItem('chemicalAluminiumReports');
        
//         if (allReports) {
//           try {
//             const reports = JSON.parse(allReports);
//             const report = reports.find(r => r.id === id);
            
//             if (report) {
//               // Check if we have formData property or use the report data directly
//               const dataToUse = report.formData || report;
//               populateFormData(dataToUse);
//             } else {
//               navigate('/chemical-aluminium-reports');
//             }
//           } catch (error) {
//             console.error('Error finding report by ID:', error);
//             navigate('/chemical-aluminium-reports');
//           }
//         } else {
//           navigate('/chemical-aluminium-reports');
//         }
//       }
//     };
    
//     fetchReportData();
//   }, [id, navigate]);
  
//   // Handle back button click
//   const handleBack = () => {
//     navigate('/chemical-aluminium-reports');
//   };

//   // Get current date in DD/MM/YYYY format
//   const getCurrentDate = () => {
//     const today = new Date();
//     const day = String(today.getDate()).padStart(2, '0');
//     const month = String(today.getMonth() + 1).padStart(2, '0');
//     const year = today.getFullYear();
//     return `${day}/${month}/${year}`;
//   };
  
//   const styles = {
//     container: {
//       display: 'flex',
//       flexDirection: 'column',
//       minHeight: '100vh',
//       backgroundColor: '#f5f5f5',
//     },
//     navbar: {
//       background: 'linear-gradient(to right, #1e40af, #3b82f6, #1e40af)',
//       padding: '15px 20px',
//       display: 'flex',
//       justifyContent: 'space-between',
//       alignItems: 'center',
//       color: 'white',
//       position: 'sticky',
//       top: 0,
//       zIndex: 100,
//     },
//     navTitle: {
//       margin: 0,
//       fontSize: '1.25rem',
//       fontWeight: 'bold',
//     },
//     backButton: {
//       backgroundColor: 'white',
//       color: '#1e40af',
//       border: 'none',
//       borderRadius: '4px',
//       padding: '8px 12px',
//       cursor: 'pointer',
//       display: 'flex',
//       alignItems: 'center',
//       gap: '5px',
//       fontWeight: 'bold',
//     },
//     reportContainer: {
//       fontFamily: 'Arial, sans-serif',
//       width: '210mm',
//       height: '297mm',
//       margin: '0 auto',
//       padding: '10mm',
//       border: '1px solid black',
//       boxSizing: 'border-box',
//       fontSize: '10pt',
//     },
//     header: {
//       textAlign: 'center',
//       marginBottom: '10px',
//     },
//     headerTitle: {
//       fontSize: '14pt',
//       margin: '5px 0',
//     },
//     subHeader: {
//       textAlign: 'right',
//       fontSize: '8pt',
//       marginBottom: '5px',
//     },
//     table: {
//       width: '100%',
//       borderCollapse: 'collapse',
//       margin: '5px 0',
//       fontSize: '9pt',
//     },
//     th: {
//       border: '1px solid black',
//       padding: '4px',
//       textAlign: 'left',
//       fontSize: '9pt',
//       backgroundColor: '#f9f9f9',
//     },
//     td: {
//       border: '1px solid black',
//       padding: '4px',
//       textAlign: 'left',
//       fontSize: '9pt',
//     },
//     formLabel: {
//       width: '30%',
//       fontWeight: '600',
//       backgroundColor: '#f9f9f9',
//     },
//     gridContainer: {
//       display: 'grid',
//       gridTemplateColumns: 'repeat(19, 1fr)',
//     },
//     gridItem: {
//       borderRight: '1px solid black',
//       height: '20px',
//       fontSize: '8pt',
//     },
//     gridItemLast: {
//       height: '20px',
//       fontSize: '8pt',
//     },
//     envTable: {
//       width: '100%',
//       borderCollapse: 'collapse',
//       fontSize: '9pt',
//     },
//     envLabel: {
//       border: '1px solid black',
//       padding: '4px',
//       fontWeight: '600',
//       fontSize: '9pt',
//     },
//     envParam: {
//       border: '1px solid black',
//       padding: '4px',
//       fontWeight: '600',
//       fontSize: '9pt',
//     },
//     chemicalTesting: {
//       margin: '8px 0',
//     },
//     sectionTitle: {
//       fontSize: '11pt',
//       margin: '5px 0',
//     },
//     paragraph: {
//       margin: '3px 0',
//       fontSize: '9pt',
//     },
//     subTest: {
//       marginLeft: '15px',
//       fontSize: '9pt',
//       margin: '3px 0',
//     },
//     termsTable: {
//       border: '1px solid black',
//       margin: '10px 0',
//       width: '100%',
//       borderCollapse: 'collapse',
//       fontSize: '8pt',
//     },
//     signatures: {
//       display: 'flex',
//       justifyContent: 'space-between',
//       margin: '15px 0',
//       padding: '10px 0',
//       fontSize: '9pt',
//     },
//     footer: {
//       display: 'flex',
//       justifyContent: 'space-between',
//       marginTop: '10px',
//       borderTop: '1px solid #ccc',
//       paddingTop: '5px',
//       fontSize: '8pt',
//     },
//     endReport: {
//       textAlign: 'center',
//       margin: '10px 0',
//       fontWeight: 'bold',
//       fontSize: '9pt',
//     },
//     noField: {
//       display: 'flex',
//       justifyContent: 'space-between',
//       marginBottom: '5px',
//       fontSize: '9pt',
//     },
//     ulrGrid: {
//       display: 'grid',
//       gridTemplateColumns: 'repeat(19, 1fr)',
//       border: '1px solid black',
//       width: '100%',
//       height: '30px',
//     },
//     ulrGridItem: {
//       borderRight: '1px solid black',
//       height: '100%',
//       fontSize: '10pt',
//       textAlign: 'center',
//       display: 'flex',
//       alignItems: 'center',
//       justifyContent: 'center',
//       fontWeight: 'normal',
//       padding: '0',
//       margin: '0',
//       boxSizing: 'border-box',
//     },
//     ulrGridItemLast: {
//       height: '100%',
//       fontSize: '10pt',
//       textAlign: 'center',
//       display: 'flex',
//       alignItems: 'center',
//       justifyContent: 'center',
//       fontWeight: 'normal',
//       padding: '0',
//       margin: '0',
//       boxSizing: 'border-box',
//     },
//   };

//   return (
//     <div style={styles.container}>
//       {/* Navbar with back button */}
//       <div style={styles.navbar}>
//         <h2 style={styles.navTitle}>Chemical Aluminium Test Report</h2>
//         <button style={styles.backButton} onClick={handleBack}>
//           ← Back to Reports
//         </button>
//       </div>
      
//       {/* Report Display */}
//       <div style={styles.reportContainer}>
//         <div style={styles.header}>
//           <h2 style={styles.headerTitle}>METALLURGICAL LABORATORY<br/>TEST REPORT</h2>
//         </div>
//         <div style={styles.subHeader}>Format No. TR/ML/C/02 Rev.01, Date: 20.02.2024</div>

//         <div style={styles.noField}>
//           <div>No: OFMK/ML-11/TR/20</div>
//           <div>Date: {formData.testDate || getCurrentDate()}</div>
//         </div>

//         <table style={styles.table}>
//           <tbody>
//             <tr>
//               <td style={{...styles.td, ...styles.formLabel}}>Report No.</td>
//               <td style={{...styles.td, padding: '0'}}>
//                 <div style={styles.ulrGrid}>
//                   <div style={styles.ulrGridItem}>ULR</div>
//                   <div style={styles.ulrGridItem}>TC</div>
                  
//                   {[...Array(17)].map((_, index) => {
//                     const char = formData.reportNo && index < formData.reportNo.length ? formData.reportNo[index] : '';
//                     return (
//                       <div 
//                         key={index} 
//                         style={index === 16 ? styles.ulrGridItemLast : styles.ulrGridItem}
//                       >
//                         {char}
//                       </div>
//                     );
//                   })}
//                 </div>
//               </td>
//             </tr>
//             <tr>
//               <td style={{...styles.td, ...styles.formLabel}}>Name and address of customer</td>
//               <td style={styles.td}>{formData.customerName}</td>
//             </tr>
//             <tr>
//               <td style={{...styles.td, ...styles.formLabel}}>Sample Forwarding Letter No. & Date</td>
//               <td style={styles.td}>{formData.forwardingLetter}</td>
//             </tr>
//             <tr>
//               <td style={{...styles.td, ...styles.formLabel}}>Specification / Grade</td>
//               <td style={styles.td}>{formData.specification}</td>
//             </tr>
//             <tr>
//               <td style={{...styles.td, ...styles.formLabel}}>Date of Receipt of sample</td>
//               <td style={styles.td}>{formData.receiptDate}</td>
//             </tr>
//             <tr>
//               <td style={{...styles.td, ...styles.formLabel}}>Test Performed on</td>
//               <td style={styles.td}>{formData.testDate}</td>
//             </tr>
//             <tr>
//               <td style={{...styles.td, ...styles.formLabel}}>Test Method</td>
//               <td style={styles.td}>{formData.testMethod}</td>
//             </tr>
//           </tbody>
//         </table>

//         <table style={styles.envTable}>
//           <tbody>
//             <tr>
//               <td rowSpan="2" style={styles.envLabel}>Environmental Conditions</td>
//               <td style={styles.envParam}>Temperature in °C</td>
//               <td style={styles.td}>{formData.environmentalConditions.temperature}</td>
//             </tr>
//             <tr>
//               <td style={styles.envParam}>Relative Humidity (%)</td>
//               <td style={styles.td}>{formData.environmentalConditions.humidity}</td>
//             </tr>
//           </tbody>
//         </table>

//         <div style={styles.chemicalTesting}>
//           <h3 style={styles.sectionTitle}>I. Chemical Testing</h3>
//           <p style={styles.paragraph}>i. Metals & Alloys</p>
//           <p style={styles.subTest}>a. Aluminium & its alloys</p>
//         </div>

//         <table style={styles.table}>
//           <thead>
//             <tr>
//               <th style={styles.th}>Customer Sample No.</th>
//               <th style={styles.th}>Sample Description/Size</th>
//               <th style={styles.th}>Sample colour / Condition</th>
//               <th style={styles.th}>Lab Sample No.</th>
//             </tr>
//           </thead>
//           <tbody>
//             <tr>
//               <td style={styles.td}>{formData.customerSampleNo}</td>
//               <td style={styles.td}>{formData.sampleDescription}</td>
//               <td style={styles.td}>{formData.sampleColor}</td>
//               <td style={styles.td}>{formData.labSampleNo}</td>
//             </tr>
//           </tbody>
//         </table>

//         <table style={styles.table}>
//           <thead>
//             <tr>
//               <th style={styles.th}>Sample No.</th>
//               <th style={styles.th}>%Si</th>
//               <th style={styles.th}>%Fe</th>
//               <th style={styles.th}>%Cu</th>
//               <th style={styles.th}>%Mn</th>
//               <th style={styles.th}>%Mg</th>
//               <th style={styles.th}>%Zn</th>
//               <th style={styles.th}>%Ti</th>
//               <th style={styles.th}>%Cr</th>
//             </tr>
//           </thead>
//           <tbody>
//             <tr>
//               <td style={styles.td}>{formData.sampleNo}</td>
//               <td style={styles.td}>{formData.chemicalComposition.si}</td>
//               <td style={styles.td}>{formData.chemicalComposition.fe}</td>
//               <td style={styles.td}>{formData.chemicalComposition.cu}</td>
//               <td style={styles.td}>{formData.chemicalComposition.mn}</td>
//               <td style={styles.td}>{formData.chemicalComposition.mg}</td>
//               <td style={styles.td}>{formData.chemicalComposition.zn}</td>
//               <td style={styles.td}>{formData.chemicalComposition.ti}</td>
//               <td style={styles.td}>{formData.chemicalComposition.cr}</td>
//             </tr>
//           </tbody>
//         </table>

//         <table style={styles.termsTable}>
//           <tbody>
//             <tr><td style={styles.td}>1. Samples are tested as received at Laboratory.</td></tr>
//             <tr><td style={styles.td}>2. The above results relate to the test items as received at the Laboratory.</td></tr>
//             <tr><td style={styles.td}>3. Samples will be retained for a period of six months from the date of receipt of sample unless demanded by the customer.</td></tr>
//             <tr><td style={styles.td}>4. This test report shall not be reproduced without written approval from the Laboratory except in full.</td></tr>
//             <tr><td style={styles.td}>5. Date of test is between the date of receipt of indent & report.</td></tr>
//           </tbody>
//         </table>

//         <div style={styles.signatures}>
//           <div>H/O: _______</div>
//           <div>Reviewed By _______</div>
//           <div>Authorized Signatory _______</div>
//         </div>

//         <div style={styles.endReport}>***** END OF THE REPORT *****</div>

//         <div style={styles.footer}>
//           <div>Tel: 040-23283425, 23283635</div>
//           <div>Fax: 08455 - 239074</div>
//           <div>Email: _______</div>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default ChemicalAluminiumReport;




















// import React, { useState, useEffect } from 'react';
// import { useParams, useNavigate } from 'react-router-dom';

// function ChemicalAluminiumReport() {
//   const { id } = useParams();
//   const navigate = useNavigate();
  
//   const [formData, setFormData] = useState({
//     reportNo: '',
//     customerName: '',
//     forwardingLetter: '',
//     specification: '',
//     receiptDate: '',
//     testDate: '',
//     testMethod: '',
//     environmentalConditions: {
//       temperature: '',
//       humidity: ''
//     },
//     customerSampleNo: '',
//     sampleDescription: '',
//     sampleColor: '',
//     labSampleNo: '',
//     sampleNo: '',
//     chemicalComposition: {
//       si: '',
//       fe: '',
//       cu: '',
//       mn: '',
//       mg: '',
//       zn: '',
//       ti: '',
//       cr: ''
//     }
//   });
  
//   // Populate form with data extracted from PDF
//   const populateFormData = (data) => {
//     const newFormData = {
//       reportNo: data.reportNo || data.report_number || data.ulr || '',
//       customerName: data.customerName || data.name_and_address || '',
//       forwardingLetter: data.forwardingLetter || data.forwarding_letter || '',
//       specification: data.specification || '',
//       receiptDate: data.receiptDate || data.receipt_date || '',
//       testDate: data.testDate || data.test_date || '',
//       testMethod: data.testMethod || data.test_method || '',
//       environmentalConditions: {
//         temperature: data.environmentalConditions?.temperature || data.temperature || '',
//         humidity: data.environmentalConditions?.humidity || data.humidity || ''
//       },
//       // Handle keys with spaces
//       customerSampleNo: data.customerSampleNo || data['Customer Sample No'] || '',
//       sampleDescription: data.sampleDescription || data['Sample Description/Size'] || '',
//       sampleColor: data.sampleColor || data['Sample Colour/Condition'] || '',
//       labSampleNo: data.labSampleNo || data['Lab Sample No'] || '',
//       // Handle the sample number with the period in the key
//       sampleNo: data.sampleNo || data['Sample No.'] || '',
      
//       // Map chemical composition directly
//       chemicalComposition: {
//         si: data.chemicalComposition?.si || data.Si || '',
//         fe: data.chemicalComposition?.fe || data.Fe || '',
//         cu: data.chemicalComposition?.cu || data.Cu || '',
//         mn: data.chemicalComposition?.mn || data.Mn || '',
//         mg: data.chemicalComposition?.mg || data.Mg || '',
//         zn: data.chemicalComposition?.zn || data.Zn || '',
//         ti: data.chemicalComposition?.ti || data.Ti || '',
//         cr: data.chemicalComposition?.cr || data.Cr || ''
//       }
//     };
    
//     setFormData(newFormData);
//   };
  
//   // Load report data from localStorage
//   useEffect(() => {
//     const fetchReportData = () => {
//       // First try 'currentReport' which is set when clicking "View" in reports list
//       const currentReport = localStorage.getItem('currentReport');
      
//       if (currentReport) {
//         try {
//           const reportData = JSON.parse(currentReport);
          
//           if (reportData) {
//             // Check if we have formData property or use the report data directly
//             const dataToUse = reportData.formData || reportData;
//             populateFormData(dataToUse);
//           } else {
//             navigate('/chemical-aluminium-reports');
//           }
//         } catch (error) {
//           console.error('Error parsing report data:', error);
//           navigate('/chemical-aluminium-reports');
//         }
//       } else {
//         // Next try to find the report by ID in the reports list
//         const allReports = localStorage.getItem('chemicalAluminiumReports');
        
//         if (allReports) {
//           try {
//             const reports = JSON.parse(allReports);
//             const report = reports.find(r => r.id === id);
            
//             if (report) {
//               // Check if we have formData property or use the report data directly
//               const dataToUse = report.formData || report;
//               populateFormData(dataToUse);
//             } else {
//               navigate('/chemical-aluminium-reports');
//             }
//           } catch (error) {
//             console.error('Error finding report by ID:', error);
//             navigate('/chemical-aluminium-reports');
//           }
//         } else {
//           navigate('/chemical-aluminium-reports');
//         }
//       }
//     };
    
//     fetchReportData();
//   }, [id, navigate]);
  
//   // Handle back button click
//   const handleBack = () => {
//     navigate('/chemical-aluminium-reports');
//   };

//   // Get current date in DD/MM/YYYY format
//   const getCurrentDate = () => {
//     const today = new Date();
//     const day = String(today.getDate()).padStart(2, '0');
//     const month = String(today.getMonth() + 1).padStart(2, '0');
//     const year = today.getFullYear();
//     return `${day}/${month}/${year}`;
//   };
  
//   const styles = {
//     container: {
//       display: 'flex',
//       flexDirection: 'column',
//       minHeight: '100vh',
//       backgroundColor: '#f5f5f5',
//     },
//     navbar: {
//       background: 'linear-gradient(to right, #1e40af, #3b82f6, #1e40af)',
//       padding: '15px 20px',
//       display: 'flex',
//       justifyContent: 'space-between',
//       alignItems: 'center',
//       color: 'white',
//       position: 'sticky',
//       top: 0,
//       zIndex: 100,
//     },
//     navTitle: {
//       margin: 0,
//       fontSize: '1.25rem',
//       fontWeight: 'bold',
//     },
//     backButton: {
//       backgroundColor: 'white',
//       color: '#1e40af',
//       border: 'none',
//       borderRadius: '4px',
//       padding: '8px 12px',
//       cursor: 'pointer',
//       display: 'flex',
//       alignItems: 'center',
//       gap: '5px',
//       fontWeight: 'bold',
//     },
//     reportContainer: {
//       fontFamily: 'Arial, sans-serif',
//       width: '210mm',
//       minHeight: '297mm',
//       margin: '20px auto',
//       padding: '10mm',
//       border: '1px solid black',
//       boxSizing: 'border-box',
//       fontSize: '10pt',
//       backgroundColor: 'white',
//     },
//     header: {
//       textAlign: 'center',
//       marginBottom: '10px',
//     },
//     headerTitle: {
//       fontSize: '14pt',
//       margin: '5px 0',
//     },
//     subHeader: {
//       textAlign: 'right',
//       fontSize: '8pt',
//       marginBottom: '5px',
//     },
//     table: {
//       width: '100%',
//       borderCollapse: 'collapse',
//       margin: '10px 0', // Increased margin
//       fontSize: '10pt', // Increased font size
//     },
//     th: {
//       border: '1px solid black',
//       padding: '6px', // Increased padding
//       textAlign: 'left',
//       fontSize: '10pt', // Increased font size
//       backgroundColor: '#f9f9f9',
//       fontWeight: 'bold',
//     },
//     td: {
//       border: '1px solid black',
//       padding: '6px', // Increased padding
//       textAlign: 'left',
//       fontSize: '10pt', // Increased font size
//     },
//     formLabel: {
//       width: '30%',
//       fontWeight: '600',
//       backgroundColor: '#f9f9f9',
//     },
//     gridContainer: {
//       display: 'grid',
//       gridTemplateColumns: 'repeat(19, 1fr)',
//     },
//     gridItem: {
//       borderRight: '1px solid black',
//       height: '20px',
//       fontSize: '8pt',
//     },
//     gridItemLast: {
//       height: '20px',
//       fontSize: '8pt',
//     },
//     envTable: {
//       width: '100%',
//       borderCollapse: 'collapse',
//       fontSize: '10pt', // Increased font size
//       margin: '10px 0', // Increased margin
//     },
//     envLabel: {
//       border: '1px solid black',
//       padding: '6px', // Increased padding
//       fontWeight: '600',
//       fontSize: '10pt', // Increased font size
//     },
//     envParam: {
//       border: '1px solid black',
//       padding: '6px', // Increased padding
//       fontWeight: '600',
//       fontSize: '10pt', // Increased font size
//     },
//     chemicalTesting: {
//       margin: '15px 0', // Increased margin
//     },
//     sectionTitle: {
//       fontSize: '12pt', // Increased font size
//       margin: '8px 0', // Increased margin
//       fontWeight: 'bold',
//     },
//     paragraph: {
//       margin: '5px 0', // Increased margin
//       fontSize: '10pt', // Increased font size
//     },
//     subTest: {
//       marginLeft: '15px',
//       fontSize: '10pt', // Increased font size
//       margin: '5px 0', // Increased margin
//     },
//     termsTable: {
//       border: '1px solid black',
//       margin: '15px 0', // Increased margin
//       width: '100%',
//       borderCollapse: 'collapse',
//       fontSize: '10pt', // Increased font size
//     },
//     termsHeader: {
//       textAlign: 'center',
//       fontWeight: 'bold',
//       border: '1px solid black',
//       padding: '8px', // Increased padding
//       backgroundColor: '#f9f9f9',
//       fontSize: '11pt', // Increased font size
//     },
//     signatures: {
//       display: 'flex',
//       justifyContent: 'space-between',
//       margin: '20px 0', // Increased margin
//       padding: '15px 0', // Increased padding
//       fontSize: '10pt', // Increased font size
//     },
//     footer: {
//       display: 'flex',
//       justifyContent: 'space-between',
//       marginTop: '15px', // Increased margin
//       borderTop: '1px solid #ccc',
//       paddingTop: '8px', // Increased padding
//       fontSize: '9pt', // Increased font size
//     },
//     endReport: {
//       textAlign: 'center',
//       margin: '15px 0', // Increased margin
//       fontWeight: 'bold',
//       fontSize: '11pt', // Increased font size
//     },
//     noField: {
//       display: 'flex',
//       justifyContent: 'space-between',
//       marginBottom: '10px', // Increased margin
//       fontSize: '10pt', // Increased font size
//     },
//     ulrGrid: {
//       display: 'grid',
//       gridTemplateColumns: 'repeat(19, 1fr)',
//       border: '1px solid black',
//       width: '100%',
//       height: '35px', // Increased height
//     },
//     ulrGridItem: {
//       borderRight: '1px solid black',
//       height: '100%',
//       fontSize: '10pt',
//       textAlign: 'center',
//       display: 'flex',
//       alignItems: 'center',
//       justifyContent: 'center',
//       fontWeight: 'normal',
//       padding: '0',
//       margin: '0',
//       boxSizing: 'border-box',
//     },
//     ulrGridItemLast: {
//       height: '100%',
//       fontSize: '10pt',
//       textAlign: 'center',
//       display: 'flex',
//       alignItems: 'center',
//       justifyContent: 'center',
//       fontWeight: 'normal',
//       padding: '0',
//       margin: '0',
//       boxSizing: 'border-box',
//     },
//   };

//   return (
//     <div style={styles.container}>
//       {/* Navbar with back button */}
//       <div style={styles.navbar}>
//         <h2 style={styles.navTitle}>Chemical Aluminium Test Report</h2>
//         <button style={styles.backButton} onClick={handleBack}>
//           ← Back to Reports
//         </button>
//       </div>
      
//       {/* Report Display */}
//       <div style={styles.reportContainer}>
//         <div style={styles.header}>
//           <h2 style={styles.headerTitle}>METALLURGICAL LABORATORY<br/>TEST REPORT</h2>
//         </div>
//         <div style={styles.subHeader}>Format No. TR/ML/C/02 Rev.01, Date: 20.02.2024</div>

//         <div style={styles.noField}>
//           <div>No: OFMK/ML-11/TR/20</div>
//           <div>Date: {formData.testDate || getCurrentDate()}</div>
//         </div>

//         <table style={styles.table}>
//           <tbody>
//             <tr>
//               <td style={{...styles.td, ...styles.formLabel}}>Report No.</td>
//               <td style={{...styles.td, padding: '0'}}>
//                 <div style={styles.ulrGrid}>
//                   <div style={styles.ulrGridItem}>ULR</div>
//                   <div style={styles.ulrGridItem}>TC</div>
                  
//                   {[...Array(17)].map((_, index) => {
//                     const char = formData.reportNo && index < formData.reportNo.length ? formData.reportNo[index] : '';
//                     return (
//                       <div 
//                         key={index} 
//                         style={index === 16 ? styles.ulrGridItemLast : styles.ulrGridItem}
//                       >
//                         {char}
//                       </div>
//                     );
//                   })}
//                 </div>
//               </td>
//             </tr>
//             <tr>
//               <td style={{...styles.td, ...styles.formLabel}}>Name and address of customer</td>
//               <td style={styles.td}>{formData.customerName}</td>
//             </tr>
//             <tr>
//               <td style={{...styles.td, ...styles.formLabel}}>Sample Forwarding Letter No. & Date</td>
//               <td style={styles.td}>{formData.forwardingLetter}</td>
//             </tr>
//             <tr>
//               <td style={{...styles.td, ...styles.formLabel}}>Specification / Grade</td>
//               <td style={styles.td}>{formData.specification}</td>
//             </tr>
//             <tr>
//               <td style={{...styles.td, ...styles.formLabel}}>Date of Receipt of sample</td>
//               <td style={styles.td}>{formData.receiptDate}</td>
//             </tr>
//             <tr>
//               <td style={{...styles.td, ...styles.formLabel}}>Test Performed on</td>
//               <td style={styles.td}>{formData.testDate}</td>
//             </tr>
//             <tr>
//               <td style={{...styles.td, ...styles.formLabel}}>Test Method</td>
//               <td style={styles.td}>{formData.testMethod}</td>
//             </tr>
//           </tbody>
//         </table>

//         <table style={styles.envTable}>
//           <tbody>
//             <tr>
//               <td rowSpan="2" style={styles.envLabel}>Environmental Conditions</td>
//               <td style={styles.envParam}>Temperature in °C</td>
//               <td style={styles.td}>{formData.environmentalConditions.temperature}</td>
//             </tr>
//             <tr>
//               <td style={styles.envParam}>Relative Humidity (%)</td>
//               <td style={styles.td}>{formData.environmentalConditions.humidity}</td>
//             </tr>
//           </tbody>
//         </table>

//         <div style={styles.chemicalTesting}>
//           <h3 style={styles.sectionTitle}>I. Chemical Testing</h3>
//           <p style={styles.paragraph}>i. Metals & Alloys</p>
//           <p style={styles.subTest}>a. Aluminium & its alloys</p>
//         </div>

//         <table style={styles.table}>
//           <thead>
//             <tr>
//               <th style={styles.th}>Customer Sample No.</th>
//               <th style={styles.th}>Sample Description/Size</th>
//               <th style={styles.th}>Sample colour / Condition</th>
//               <th style={styles.th}>Lab Sample No.</th>
//             </tr>
//           </thead>
//           <tbody>
//             <tr>
//               <td style={styles.td}>{formData.customerSampleNo}</td>
//               <td style={styles.td}>{formData.sampleDescription}</td>
//               <td style={styles.td}>{formData.sampleColor}</td>
//               <td style={styles.td}>{formData.labSampleNo}</td>
//             </tr>
//           </tbody>
//         </table>

//         <table style={styles.table}>
//           <thead>
//             <tr>
//               <th style={styles.th}>Sample No.</th>
//               <th style={styles.th}>%Si</th>
//               <th style={styles.th}>%Fe</th>
//               <th style={styles.th}>%Cu</th>
//               <th style={styles.th}>%Mn</th>
//               <th style={styles.th}>%Mg</th>
//               <th style={styles.th}>%Zn</th>
//               <th style={styles.th}>%Ti</th>
//               <th style={styles.th}>%Cr</th>
//             </tr>
//           </thead>
//           <tbody>
//             <tr>
//               <td style={styles.td}>{formData.sampleNo}</td>
//               <td style={styles.td}>{formData.chemicalComposition.si}</td>
//               <td style={styles.td}>{formData.chemicalComposition.fe}</td>
//               <td style={styles.td}>{formData.chemicalComposition.cu}</td>
//               <td style={styles.td}>{formData.chemicalComposition.mn}</td>
//               <td style={styles.td}>{formData.chemicalComposition.mg}</td>
//               <td style={styles.td}>{formData.chemicalComposition.zn}</td>
//               <td style={styles.td}>{formData.chemicalComposition.ti}</td>
//               <td style={styles.td}>{formData.chemicalComposition.cr}</td>
//             </tr>
//           </tbody>
//         </table>

//         <table style={styles.termsTable}>
//           <thead>
//             <tr>
//               <th colSpan="1" style={styles.termsHeader}>Terms & Conditions</th>
//             </tr>
//           </thead>
//           <tbody>
//             <tr><td style={styles.td}>1. Samples are tested as received at Laboratory.</td></tr>
//             <tr><td style={styles.td}>2. The above results relate to the test items as received at the Laboratory.</td></tr>
//             <tr><td style={styles.td}>3. Samples will be retained for a period of six months from the date of receipt of sample unless demanded by the customer.</td></tr>
//             <tr><td style={styles.td}>4. This test report shall not be reproduced without written approval from the Laboratory except in full.</td></tr>
//             <tr><td style={styles.td}>5. Date of test is between the date of receipt of indent & report.</td></tr>
//           </tbody>
//         </table>

//         <div style={styles.signatures}>
//           <div>H/O: _______</div>
//           <div>Reviewed By _______</div>
//           <div>Authorized Signatory _______</div>
//         </div>

//         <div style={styles.endReport}>***** END OF THE REPORT *****</div>

//         <div style={styles.footer}>
//           <div>Tel: 040-23283425, 23283635</div>
//           <div>Fax: 08455 - 239074</div>
//           <div>Email: _______</div>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default ChemicalAluminiumReport;























import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

function ChemicalAluminiumReport() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    reportNo: '',
    customerName: '',
    forwardingLetter: '',
    specification: '',
    receiptDate: '',
    testDate: '',
    testMethod: '',
    environmentalConditions: {
      temperature: '',
      humidity: ''
    },
    customerSampleNo: '',
    sampleDescription: '',
    sampleColor: '',
    labSampleNo: '',
    sampleNo: '',
    chemicalComposition: {
      si: '',
      fe: '',
      cu: '',
      mn: '',
      mg: '',
      zn: '',
      ti: '',
      cr: ''
    }
  });
  
  // Populate form with data extracted from PDF
  const populateFormData = (data) => {
    const newFormData = {
      reportNo: data.reportNo || data.report_number || data.ulr || '',
      customerName: data.customerName || data.name_and_address || '',
      forwardingLetter: data.forwardingLetter || data.forwarding_letter || '',
      specification: data.specification || '',
      receiptDate: data.receiptDate || data.receipt_date || '',
      testDate: data.testDate || data.test_date || '',
      testMethod: data.testMethod || data.test_method || '',
      environmentalConditions: {
        temperature: data.environmentalConditions?.temperature || data.temperature || '',
        humidity: data.environmentalConditions?.humidity || data.humidity || ''
      },
      // Handle keys with spaces
      customerSampleNo: data.customerSampleNo || data['Customer Sample No'] || '',
      sampleDescription: data.sampleDescription || data['Sample Description/Size'] || '',
      sampleColor: data.sampleColor || data['Sample Colour/Condition'] || '',
      labSampleNo: data.labSampleNo || data['Lab Sample No'] || '',
      // Handle the sample number with the period in the key
      sampleNo: data.sampleNo || data['Sample No.'] || '',
      
      // Map chemical composition directly
      chemicalComposition: {
        si: data.chemicalComposition?.si || data.Si || '',
        fe: data.chemicalComposition?.fe || data.Fe || '',
        cu: data.chemicalComposition?.cu || data.Cu || '',
        mn: data.chemicalComposition?.mn || data.Mn || '',
        mg: data.chemicalComposition?.mg || data.Mg || '',
        zn: data.chemicalComposition?.zn || data.Zn || '',
        ti: data.chemicalComposition?.ti || data.Ti || '',
        cr: data.chemicalComposition?.cr || data.Cr || ''
      }
    };
    
    setFormData(newFormData);
  };
  
  // Load report data from localStorage
  useEffect(() => {
    const fetchReportData = () => {
      // First try 'currentReport' which is set when clicking "View" in reports list
      const currentReport = localStorage.getItem('currentReport');
      
      if (currentReport) {
        try {
          const reportData = JSON.parse(currentReport);
          
          if (reportData) {
            // Check if we have formData property or use the report data directly
            const dataToUse = reportData.formData || reportData;
            populateFormData(dataToUse);
          } else {
            navigate('/chemical-aluminium-reports');
          }
        } catch (error) {
          console.error('Error parsing report data:', error);
          navigate('/chemical-aluminium-reports');
        }
      } else {
        // Next try to find the report by ID in the reports list
        const allReports = localStorage.getItem('chemicalAluminiumReports');
        
        if (allReports) {
          try {
            const reports = JSON.parse(allReports);
            const report = reports.find(r => r.id === id);
            
            if (report) {
              // Check if we have formData property or use the report data directly
              const dataToUse = report.formData || report;
              populateFormData(dataToUse);
            } else {
              navigate('/chemical-aluminium-reports');
            }
          } catch (error) {
            console.error('Error finding report by ID:', error);
            navigate('/chemical-aluminium-reports');
          }
        } else {
          navigate('/chemical-aluminium-reports');
        }
      }
    };
    
    fetchReportData();
  }, [id, navigate]);
  
  // Handle back button click - UPDATED to check navigation source
  const handleBack = () => {
    // Check if the user came from LabDetailsPage
    const fromLabDetails = localStorage.getItem('fromLabDetails');
    // Check if the user came from Supervisor Dashboard
    const fromSupervisorDashboard = localStorage.getItem('fromSupervisorDashboard');

    if (fromLabDetails) {
      // If coming from LabDetailsPage, go back to it
      localStorage.removeItem('fromLabDetails'); // Clear the flag
      const [labId, labName] = fromLabDetails.split('/');
      navigate(`/lab/${labId}/${labName}`);
    } else if (fromSupervisorDashboard) {
      // If coming from Supervisor Dashboard, go back to it
      localStorage.removeItem('fromSupervisorDashboard'); // Clear the flag
      navigate('/supervisor-dashboard');
    } else {
      // Default behavior - go to reports page
      navigate('/chemical-aluminium-reports');
    }
  };
  // Get current date in DD/MM/YYYY format
  const getCurrentDate = () => {
    const today = new Date();
    const day = String(today.getDate()).padStart(2, '0');
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const year = today.getFullYear();
    return `${day}/${month}/${year}`;
  };
  
  const styles = {
    container: {
      display: 'flex',
      flexDirection: 'column',
      minHeight: '100vh',
      backgroundColor: '#f5f5f5',
    },
    navbar: {
      background: 'linear-gradient(to right, #1e40af, #3b82f6, #1e40af)',
      padding: '15px 20px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      color: 'white',
      position: 'sticky',
      top: 0,
      zIndex: 100,
    },
    navTitle: {
      margin: 0,
      fontSize: '1.25rem',
      fontWeight: 'bold',
    },
    backButton: {
      backgroundColor: 'white',
      color: '#1e40af',
      border: 'none',
      borderRadius: '4px',
      padding: '8px 12px',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      gap: '5px',
      fontWeight: 'bold',
    },
    reportContainer: {
      fontFamily: 'Arial, sans-serif',
      width: '210mm',
      minHeight: '297mm',
      margin: '20px auto',
      padding: '10mm',
      border: '1px solid black',
      boxSizing: 'border-box',
      fontSize: '10pt',
      backgroundColor: 'white',
    },
    header: {
      textAlign: 'center',
      marginBottom: '10px',
    },
    headerTitle: {
      fontSize: '14pt',
      margin: '5px 0',
    },
    subHeader: {
      textAlign: 'right',
      fontSize: '8pt',
      marginBottom: '5px',
    },
    table: {
      width: '100%',
      borderCollapse: 'collapse',
      margin: '10px 0', // Increased margin
      fontSize: '10pt', // Increased font size
    },
    th: {
      border: '1px solid black',
      padding: '6px', // Increased padding
      textAlign: 'left',
      fontSize: '10pt', // Increased font size
      backgroundColor: '#f9f9f9',
      fontWeight: 'bold',
    },
    td: {
      border: '1px solid black',
      padding: '6px', // Increased padding
      textAlign: 'left',
      fontSize: '10pt', // Increased font size
    },
    formLabel: {
      width: '30%',
      fontWeight: '600',
      backgroundColor: '#f9f9f9',
    },
    gridContainer: {
      display: 'grid',
      gridTemplateColumns: 'repeat(19, 1fr)',
    },
    gridItem: {
      borderRight: '1px solid black',
      height: '20px',
      fontSize: '8pt',
    },
    gridItemLast: {
      height: '20px',
      fontSize: '8pt',
    },
    envTable: {
      width: '100%',
      borderCollapse: 'collapse',
      fontSize: '10pt', // Increased font size
      margin: '10px 0', // Increased margin
    },
    envLabel: {
      border: '1px solid black',
      padding: '6px', // Increased padding
      fontWeight: '600',
      fontSize: '10pt', // Increased font size
    },
    envParam: {
      border: '1px solid black',
      padding: '6px', // Increased padding
      fontWeight: '600',
      fontSize: '10pt', // Increased font size
    },
    chemicalTesting: {
      margin: '15px 0', // Increased margin
    },
    sectionTitle: {
      fontSize: '12pt', // Increased font size
      margin: '8px 0', // Increased margin
      fontWeight: 'bold',
    },
    paragraph: {
      margin: '5px 0', // Increased margin
      fontSize: '10pt', // Increased font size
    },
    subTest: {
      marginLeft: '15px',
      fontSize: '10pt', // Increased font size
      margin: '5px 0', // Increased margin
    },
    termsTable: {
      border: '1px solid black',
      margin: '15px 0', // Increased margin
      width: '100%',
      borderCollapse: 'collapse',
      fontSize: '10pt', // Increased font size
    },
    termsHeader: {
      textAlign: 'center',
      fontWeight: 'bold',
      border: '1px solid black',
      padding: '8px', // Increased padding
      backgroundColor: '#f9f9f9',
      fontSize: '11pt', // Increased font size
    },
    signatures: {
      display: 'flex',
      justifyContent: 'space-between',
      margin: '20px 0', // Increased margin
      padding: '15px 0', // Increased padding
      fontSize: '10pt', // Increased font size
    },
    footer: {
      display: 'flex',
      justifyContent: 'space-between',
      marginTop: '15px', // Increased margin
      borderTop: '1px solid #ccc',
      paddingTop: '8px', // Increased padding
      fontSize: '9pt', // Increased font size
    },
    endReport: {
      textAlign: 'center',
      margin: '15px 0', // Increased margin
      fontWeight: 'bold',
      fontSize: '11pt', // Increased font size
    },
    noField: {
      display: 'flex',
      justifyContent: 'space-between',
      marginBottom: '10px', // Increased margin
      fontSize: '10pt', // Increased font size
    },
    ulrGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(19, 1fr)',
      border: '0px',
      width: '100%',
      height: '35px', // Increased height
    },
    ulrGridItem: {
      borderRight: '1px solid black',
      height: '100%',
      fontSize: '10pt',
      textAlign: 'center',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontWeight: 'normal',
      padding: '5px',
      margin: '0',
      boxSizing: 'border-box',
    },
    ulrGridItemLast: {
      height: '100%',
      fontSize: '10pt',
      textAlign: 'center',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontWeight: 'normal',
      padding: '0',
      margin: '0',
      boxSizing: 'border-box',
    },
  };

  return (
    <div style={styles.container}>
      {/* Navbar with back button */}
      <div style={styles.navbar}>
        <h2 style={styles.navTitle}>Chemical Aluminium Test Report</h2>
        <button style={styles.backButton} onClick={handleBack}>
          ← Back to Reports
        </button>
      </div>
      
      {/* Report Display */}
      <div style={styles.reportContainer}>
        <div style={styles.header}>
          <h2 style={styles.headerTitle}>METALLURGICAL LABORATORY<br/>TEST REPORT</h2>
        </div>
        <div style={styles.subHeader}>Format No. TR/ML/C/02 Rev.01, Date: 20.02.2024</div>

        <div style={styles.noField}>
          <div>No: OFMK/ML-11/TR/20</div>
          <div>Date: {formData.testDate || getCurrentDate()}</div>
        </div>

        <table style={styles.table}>
          <tbody>
            <tr>
              <td style={{...styles.td, ...styles.formLabel}}>Report No.</td>
              <td style={{...styles.td, padding: '0'}}>
                <div style={styles.ulrGrid}>
                  <div style={styles.ulrGridItem}>ULR</div>
                  <div style={styles.ulrGridItem}>TC</div>
                  
                  {[...Array(17)].map((_, index) => {
                    const char = formData.reportNo && index < formData.reportNo.length ? formData.reportNo[index] : '';
                    return (
                      <div 
                        key={index} 
                        style={index === 16 ? styles.ulrGridItemLast : styles.ulrGridItem}
                      >
                        {char}
                      </div>
                    );
                  })}
                </div>
              </td>
            </tr>
            <tr>
              <td style={{...styles.td, ...styles.formLabel}}>Name and address of customer</td>
              <td style={styles.td}>{formData.customerName}</td>
            </tr>
            <tr>
              <td style={{...styles.td, ...styles.formLabel}}>Sample Forwarding Letter No. & Date</td>
              <td style={styles.td}>{formData.forwardingLetter}</td>
            </tr>
            <tr>
              <td style={{...styles.td, ...styles.formLabel}}>Specification / Grade</td>
              <td style={styles.td}>{formData.specification}</td>
            </tr>
            <tr>
              <td style={{...styles.td, ...styles.formLabel}}>Date of Receipt of sample</td>
              <td style={styles.td}>{formData.receiptDate}</td>
            </tr>
            <tr>
              <td style={{...styles.td, ...styles.formLabel}}>Test Performed on</td>
              <td style={styles.td}>{formData.testDate}</td>
            </tr>
            <tr>
              <td style={{...styles.td, ...styles.formLabel}}>Test Method</td>
              <td style={styles.td}>{formData.testMethod}</td>
            </tr>
          </tbody>
        </table>

        <table style={styles.envTable}>
          <tbody>
            <tr>
              <td rowSpan="2" style={styles.envLabel}>Environmental Conditions</td>
              <td style={styles.envParam}>Temperature in °C</td>
              <td style={styles.td}>{formData.environmentalConditions.temperature}</td>
            </tr>
            <tr>
              <td style={styles.envParam}>Relative Humidity (%)</td>
              <td style={styles.td}>{formData.environmentalConditions.humidity}</td>
            </tr>
          </tbody>
        </table>

        <div style={styles.chemicalTesting}>
          <h3 style={styles.sectionTitle}>I. Chemical Testing</h3>
          <p style={styles.paragraph}>i. Metals & Alloys</p>
          <p style={styles.subTest}>a. Aluminium & its alloys</p>
        </div>

        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Customer Sample No.</th>
              <th style={styles.th}>Sample Description/Size</th>
              <th style={styles.th}>Sample colour / Condition</th>
              <th style={styles.th}>Lab Sample No.</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={styles.td}>{formData.customerSampleNo}</td>
              <td style={styles.td}>{formData.sampleDescription}</td>
              <td style={styles.td}>{formData.sampleColor}</td>
              <td style={styles.td}>{formData.labSampleNo}</td>
            </tr>
          </tbody>
        </table>

        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Sample No.</th>
              <th style={styles.th}>%Si</th>
              <th style={styles.th}>%Fe</th>
              <th style={styles.th}>%Cu</th>
              <th style={styles.th}>%Mn</th>
              <th style={styles.th}>%Mg</th>
              <th style={styles.th}>%Zn</th>
              <th style={styles.th}>%Ti</th>
              <th style={styles.th}>%Cr</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={styles.td}>{formData.sampleNo}</td>
              <td style={styles.td}>{formData.chemicalComposition.si}</td>
              <td style={styles.td}>{formData.chemicalComposition.fe}</td>
              <td style={styles.td}>{formData.chemicalComposition.cu}</td>
              <td style={styles.td}>{formData.chemicalComposition.mn}</td>
              <td style={styles.td}>{formData.chemicalComposition.mg}</td>
              <td style={styles.td}>{formData.chemicalComposition.zn}</td>
              <td style={styles.td}>{formData.chemicalComposition.ti}</td>
              <td style={styles.td}>{formData.chemicalComposition.cr}</td>
            </tr>
          </tbody>
        </table>

        <table style={styles.termsTable}>
          <thead>
            <tr>
              <th colSpan="1" style={styles.termsHeader}>Terms & Conditions</th>
            </tr>
          </thead>
          <tbody>
            <tr><td style={styles.td}>1. Samples are tested as received at Laboratory.</td></tr>
            <tr><td style={styles.td}>2. The above results relate to the test items as received at the Laboratory.</td></tr>
            <tr><td style={styles.td}>3. Samples will be retained for a period of six months from the date of receipt of sample unless demanded by the customer.</td></tr>
            <tr><td style={styles.td}>4. This test report shall not be reproduced without written approval from the Laboratory except in full.</td></tr>
            <tr><td style={styles.td}>5. Date of test is between the date of receipt of indent & report.</td></tr>
          </tbody>
        </table>

        <div style={styles.signatures}>
          <div>H/O: _______</div>
          <div>Reviewed By _______</div>
          <div>Authorized Signatory _______</div>
        </div>

        <div style={styles.endReport}>***** END OF THE REPORT *****</div>

        <div style={styles.footer}>
          <div>Tel: 040-23283425, 23283635</div>
          <div>Fax: 08455 - 239074</div>
          <div>Email: _______</div>
        </div>
      </div>
    </div>
  );
}

export default ChemicalAluminiumReport;





