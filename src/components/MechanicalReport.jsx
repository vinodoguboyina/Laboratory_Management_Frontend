

// import React, { useState, useEffect } from 'react';
// import { useParams, useNavigate } from 'react-router-dom';

// function MechanicalReport() {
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
//     meltBatchNo: '',
//     uts: '',
//     ys: '',
//     el: '',
//     ra: '',
//     ps: '',
//     hardness: '',
//     impactStrength: ''
//   });
  
//   // Populate form with data extracted from PDF
//   const populateFormData = (data) => {
//     console.log("Populating form data with:", data);
    
//     // Helper function to find values in nested objects or multiple possible keys
//     const findValue = (obj, possibleKeys) => {
//       if (!obj || typeof obj !== 'object') return '';
      
//       for (const key of possibleKeys) {
//         if (obj[key] !== undefined && obj[key] !== null && obj[key] !== '') {
//           return obj[key];
//         }
//       }
      
//       // If not found at top level, check in Mechanical_Properties
//       if (obj.Mechanical_Properties) {
//         for (const key of possibleKeys) {
//           if (obj.Mechanical_Properties[key] !== undefined && 
//               obj.Mechanical_Properties[key] !== null && 
//               obj.Mechanical_Properties[key] !== '') {
//             return obj.Mechanical_Properties[key];
//           }
//         }
//       }
      
//       return '';
//     };
    
//     // Create a new form data object with direct access to properties
   
    
//     const newFormData = {
//       reportNo: findValue(data, ['reportNo', 'Report_No', 'report_number']),
//       customerName: findValue(data, ['customerName', 'Name_and_address', 'name_and_address']),
//       forwardingLetter: findValue(data, ['forwardingLetter', 'Sample_Forwarding_Letter', 'forwarding_letter']),
//       specification: findValue(data, ['specification', 'Specification_Grade']),
//       receiptDate: findValue(data, ['receiptDate', 'Date_of_Receipt', 'receipt_date']),
//       testDate: findValue(data, ['testDate', 'Test_Performed_on', 'test_date']),
//       testMethod: findValue(data, ['testMethod', 'Test_Method', 'test_method']),
//       environmentalConditions: {
//         temperature: findValue(data.environmentalConditions || data.Environmental_Conditions || {}, ['temperature', 'Temperature']),
//         humidity: findValue(data.environmentalConditions || data.Environmental_Conditions || {}, ['humidity', 'Relative_Humidity', 'relative_humidity'])
//       },
//       customerSampleNo: findValue(data, ['customerSampleNo', 'Customer_Sample_No']) || 
//                        (data.Sample_Details ? findValue(data.Sample_Details, ['Customer_Sample_No', 'customerSampleNo']) : ''),
//       sampleDescription: findValue(data, ['sampleDescription', 'Sample_Description_Size']) || 
//                         (data.Sample_Details ? findValue(data.Sample_Details, ['Sample_Description_Size', 'sampleDescription']) : ''),
//       sampleColor: findValue(data, ['sampleColor', 'Sample_Colour_Condition']) || 
//                   (data.Sample_Details ? findValue(data.Sample_Details, ['Sample_Colour_Condition', 'sampleColor']) : ''),
//       labSampleNo: findValue(data, ['labSampleNo', 'Lab_Sample_No']) || 
//                   (data.Sample_Details ? findValue(data.Sample_Details, ['Lab_Sample_No', 'labSampleNo']) : ''),
      
//       // IMPORTANT: Direct mapping for mechanical properties with multiple possible keys
//       meltBatchNo: findValue(data, ['meltBatchNo', 'Melt_No_Batch_No']),
//       uts: findValue(data, ['uts', 'UTS', 'UTS_MPa']), // Added UTS_MPa as a possible key
//       ys: findValue(data, ['ys', 'YS', 'YS_MPa']),
//       el: findValue(data, ['el', 'EL']),
//       ra: findValue(data, ['ra', 'RA']),
//       ps: findValue(data, ['ps', 'PS', 'PS_02_MPa']),
//       hardness: findValue(data, ['hardness', 'Hardness']),
//       impactStrength: findValue(data, ['impactStrength', 'Impact_Strength', 'Impact_Strength_Joules'])
//     };
    
//     // Log the mechanical properties for debugging
//     console.log("Mechanical properties being set:", {
//       meltBatchNo: newFormData.meltBatchNo,
//       uts: newFormData.uts,
//       ys: newFormData.ys,
//       el: newFormData.el,
//       ra: newFormData.ra,
//       ps: newFormData.ps,
//       hardness: newFormData.hardness,
//       impactStrength: newFormData.impactStrength
//     });
    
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
//           console.log("Found report data in currentReport:", reportData);
          
//           if (reportData) {
//             populateFormData(reportData);
//           } else {
//             navigate('/mechanical-reports');
//           }
//         } catch (error) {
//           console.error('Error parsing report data:', error);
//           navigate('/mechanical-reports');
//         }
//       } else {
//         // Next try to find the report by ID in the reports list
//         const allReports = localStorage.getItem('mechanicalReports');
        
//         if (allReports) {
//           try {
//             const reports = JSON.parse(allReports);
//             const report = reports.find(r => r.id === id);
            
//             if (report) {
//               console.log("Found report by ID in mechanicalReports:", report);
//               populateFormData(report);
//             } else {
//               navigate('/mechanical-reports');
//             }
//           } catch (error) {
//             console.error('Error finding report by ID:', error);
//             navigate('/mechanical-reports');
//           }
//         } else {
//           navigate('/mechanical-reports');
//         }
//       }
//     };
    
//     fetchReportData();
//   }, [id, navigate]);
  
//   // Handle back button click - Updated to check navigation source
//   const handleBack = () => {
//     // Check if the user came from LabDetailsPage
//     const fromLabDetails = localStorage.getItem('fromLabDetails');
//     // Check if the user came from Supervisor Dashboard
//     const fromSupervisorDashboard = localStorage.getItem('fromSupervisorDashboard');
  
//     if (fromLabDetails) {
//       // If coming from LabDetailsPage, go back to it
//       localStorage.removeItem('fromLabDetails'); // Clear the flag
//       const [labId, labName] = fromLabDetails.split('/');
//       navigate(`/lab/${labId}/${labName}`);
//     } else if (fromSupervisorDashboard) {
//       // If coming from Supervisor Dashboard, go back to it
//       localStorage.removeItem('fromSupervisorDashboard'); // Clear the flag
//       navigate('/supervisor-dashboard');
//     } else {
//       // Default behavior - go to reports page
//       navigate('/mechanical-reports');
//     }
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
//       margin: '10px 0',
//       fontSize: '10pt',
//     },
//     th: {
//       border: '1px solid black',
//       padding: '6px',
//       textAlign: 'left',
//       fontSize: '10pt',
//       backgroundColor: '#f9f9f9',
//       fontWeight: 'bold',
//     },
//     td: {
//       border: '1px solid black',
//       padding: '6px',
//       textAlign: 'left',
//       fontSize: '10pt',
//     },
//     formLabel: {
//       width: '30%',
//       fontWeight: '600',
//       backgroundColor: '#f9f9f9',
//     },
//     envTable: {
//       width: '100%',
//       borderCollapse: 'collapse',
//       fontSize: '10pt',
//       margin: '10px 0',
//     },
//     envLabel: {
//       border: '1px solid black',
//       padding: '6px',
//       fontWeight: '600',
//       fontSize: '10pt',
//     },
//     envParam: {
//       border: '1px solid black',
//       padding: '6px',
//       fontWeight: '600',
//       fontSize: '10pt',
//     },
//     sectionTitle: {
//       fontSize: '12pt',
//       margin: '8px 0',
//       fontWeight: 'bold',
//     },
//     paragraph: {
//       margin: '5px 0',
//       fontSize: '10pt',
//     },
//     subTest: {
//       marginLeft: '15px',
//       fontSize: '10pt',
//       margin: '5px 0',
//     },
//     termsTable: {
//       border: '1px solid black',
//       margin: '15px 0',
//       width: '100%',
//       borderCollapse: 'collapse',
//       fontSize: '10pt',
//     },
//     termsHeader: {
//       textAlign: 'center',
//       fontWeight: 'bold',
//       border: '1px solid black',
//       padding: '8px',
//       backgroundColor: '#f9f9f9',
//       fontSize: '11pt',
//     },
//     signatures: {
//       display: 'flex',
//       justifyContent: 'space-between',
//       margin: '20px 0',
//       padding: '15px 0',
//       fontSize: '10pt',
//     },
//     footer: {
//       display: 'flex',
//       justifyContent: 'space-between',
//       marginTop: '15px',
//       borderTop: '1px solid #ccc',
//       paddingTop: '8px',
//       fontSize: '9pt',
//     },
//     endReport: {
//       textAlign: 'center',
//       margin: '15px 0',
//       fontWeight: 'bold',
//       fontSize: '11pt',
//     },
//     noField: {
//       display: 'flex',
//       justifyContent: 'space-between',
//       marginBottom: '10px',
//       fontSize: '10pt',
//     },
//     ulrGrid: {
//       display: 'grid',
//       gridTemplateColumns: 'repeat(19, 1fr)',
//       border: '1px solid black',
//       width: '100%',
//       height: '35px',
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
//     thCenter: {
//       border: '1px solid black',
//       padding: '6px',
//       textAlign: 'center',
//       fontSize: '10pt',
//       backgroundColor: '#f9f9f9',
//       fontWeight: 'bold',
//     },
//     tdCenter: {
//       border: '1px solid black',
//       padding: '6px',
//       textAlign: 'center',
//       fontSize: '10pt',
//     },
//     mechanicalTesting: {
//       margin: '15px 0',
//     },
//   };

//   return (
//     <div style={styles.container}>
//       {/* Navbar with back button */}
//       <div style={styles.navbar}>
//         <h2 style={styles.navTitle}>Mechanical Test Report</h2>
//         <button style={styles.backButton} onClick={handleBack}>
//           ← Back to Reports
//         </button>
//       </div>
      
//       {/* Report Display */}
//       <div style={styles.reportContainer}>
//         <div style={styles.header}>
//           <h2 style={styles.headerTitle}>METALLURGICAL LABORATORY<br/>TEST REPORT</h2>
//         </div>
//         <div style={styles.subHeader}>Format No. TR/ML/M/01 Rev.01, Date: 20.02.2024</div>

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

//         <div style={styles.mechanicalTesting}>
//           <h3 style={styles.sectionTitle}>I. Mechanical Testing</h3>
//           <p style={styles.paragraph}>i. Metallography test</p>
//           <p style={styles.subTest}>a. Ferrous Materials, alloys & products</p>
//         </div>

//         <table style={styles.table}>
//           <thead>
//             <tr>
//               <th style={styles.thCenter}>Customer Sample No.</th>
//               <th style={styles.thCenter}>Sample Description/Size</th>
//               <th style={styles.thCenter}>Sample colour / Condition</th>
//               <th style={styles.thCenter}>Lab Sample No.</th>
//             </tr>
//           </thead>
//           <tbody>
//             <tr>
//               <td style={styles.tdCenter}>{formData.customerSampleNo}</td>
//               <td style={styles.tdCenter}>{formData.sampleDescription}</td>
//               <td style={styles.tdCenter}>{formData.sampleColor}</td>
//               <td style={styles.tdCenter}>{formData.labSampleNo}</td>
//             </tr>
//           </tbody>
//         </table>

//         {/* This is the problematic table - showing values explicitly */}
//         <table style={styles.table}>
//           <thead>
//             <tr>
//               <th style={styles.thCenter}>Melt No./ Batch No.</th>
//               <th style={styles.thCenter}>UTS MPa</th>
//               <th style={styles.thCenter}>YS MPa</th>
//               <th style={styles.thCenter}>%EL</th>
//               <th style={styles.thCenter}>%RA</th>
//               <th style={styles.thCenter}>0.2%PS MPa</th>
//               <th style={styles.thCenter}>Hardness</th>
//               <th style={styles.thCenter}>Impact Strength Joules</th>
//             </tr>
//           </thead>
//           <tbody>
//             <tr>
//               <td style={styles.tdCenter}>{formData.meltBatchNo || ''}</td>
//               <td style={styles.tdCenter}>{formData.uts || ''}</td>
//               <td style={styles.tdCenter}>{formData.ys || ''}</td>
//               <td style={styles.tdCenter}>{formData.el || ''}</td>
//               <td style={styles.tdCenter}>{formData.ra || ''}</td>
//               <td style={styles.tdCenter}>{formData.ps || ''}</td>
//               <td style={styles.tdCenter}>{formData.hardness || ''}</td>
//               <td style={styles.tdCenter}>{formData.impactStrength || ''}</td>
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

// export default MechanicalReport;



























import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

function MechanicalReport() {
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
    meltBatchNo: '',
    uts: '',
    ys: '',
    el: '',
    ra: '',
    ps: '',
    hardness: '',
    impactStrength: ''
  });
  
  // Populate form with data extracted from PDF
  const populateFormData = (data) => {
    console.log("Populating form data with:", data);
    
    // Helper function to find values in nested objects or multiple possible keys
    const findValue = (obj, possibleKeys) => {
      if (!obj || typeof obj !== 'object') return '';
      
      for (const key of possibleKeys) {
        if (obj[key] !== undefined && obj[key] !== null && obj[key] !== '') {
          return obj[key];
        }
      }
      
      // If not found at top level, check in Mechanical_Properties
      if (obj.Mechanical_Properties) {
        for (const key of possibleKeys) {
          if (obj.Mechanical_Properties[key] !== undefined && 
              obj.Mechanical_Properties[key] !== null && 
              obj.Mechanical_Properties[key] !== '') {
            return obj.Mechanical_Properties[key];
          }
        }
      }
      
      return '';
    };
    
    // Create a new form data object with direct access to properties
    const newFormData = {
      reportNo: findValue(data, ['reportNo', 'Report_No', 'report_number']),
      customerName: findValue(data, ['customerName', 'Name_and_address', 'name_and_address']),
      forwardingLetter: findValue(data, ['forwardingLetter', 'Sample_Forwarding_Letter', 'forwarding_letter']),
      specification: findValue(data, ['specification', 'Specification_Grade']),
      receiptDate: findValue(data, ['receiptDate', 'Date_of_Receipt', 'receipt_date']),
      testDate: findValue(data, ['testDate', 'Test_Performed_on', 'test_date']),
      testMethod: findValue(data, ['testMethod', 'Test_Method', 'test_method']),
      environmentalConditions: {
        temperature: findValue(data.environmentalConditions || data.Environmental_Conditions || {}, ['temperature', 'Temperature']),
        humidity: findValue(data.environmentalConditions || data.Environmental_Conditions || {}, ['humidity', 'Relative_Humidity', 'relative_humidity'])
      },
      customerSampleNo: findValue(data, ['customerSampleNo', 'Customer_Sample_No']) || 
                       (data.Sample_Details ? findValue(data.Sample_Details, ['Customer_Sample_No', 'customerSampleNo']) : ''),
      sampleDescription: findValue(data, ['sampleDescription', 'Sample_Description_Size']) || 
                        (data.Sample_Details ? findValue(data.Sample_Details, ['Sample_Description_Size', 'sampleDescription']) : ''),
      sampleColor: findValue(data, ['sampleColor', 'Sample_Colour_Condition']) || 
                  (data.Sample_Details ? findValue(data.Sample_Details, ['Sample_Colour_Condition', 'sampleColor']) : ''),
      labSampleNo: findValue(data, ['labSampleNo', 'Lab_Sample_No']) || 
                  (data.Sample_Details ? findValue(data.Sample_Details, ['Lab_Sample_No', 'labSampleNo']) : ''),
      
      // IMPORTANT: Direct mapping for mechanical properties with multiple possible keys
      meltBatchNo: findValue(data, ['meltBatchNo', 'Melt_No_Batch_No']),
      uts: findValue(data, ['uts', 'UTS', 'UTS_MPa']), // Added UTS_MPa as a possible key
      ys: findValue(data, ['ys', 'YS', 'YS_MPa']),
      el: findValue(data, ['el', 'EL']),
      ra: findValue(data, ['ra', 'RA']),
      ps: findValue(data, ['ps', 'PS', 'PS_02_MPa']),
      hardness: findValue(data, ['hardness', 'Hardness']),
      impactStrength: findValue(data, ['impactStrength', 'Impact_Strength', 'Impact_Strength_Joules'])
    };
    
    // Log the mechanical properties for debugging
    console.log("Mechanical properties being set:", {
      meltBatchNo: newFormData.meltBatchNo,
      uts: newFormData.uts,
      ys: newFormData.ys,
      el: newFormData.el,
      ra: newFormData.ra,
      ps: newFormData.ps,
      hardness: newFormData.hardness,
      impactStrength: newFormData.impactStrength
    });
    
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
          console.log("Found report data in currentReport:", reportData);
          
          if (reportData) {
            populateFormData(reportData);
          } else {
            navigate('/mechanical-reports');
          }
        } catch (error) {
          console.error('Error parsing report data:', error);
          navigate('/mechanical-reports');
        }
      } else {
        // Next try to find the report by ID in the reports list
        const allReports = localStorage.getItem('mechanicalReports');
        
        if (allReports) {
          try {
            const reports = JSON.parse(allReports);
            const report = reports.find(r => r.id === id);
            
            if (report) {
              console.log("Found report by ID in mechanicalReports:", report);
              populateFormData(report);
            } else {
              navigate('/mechanical-reports');
            }
          } catch (error) {
            console.error('Error finding report by ID:', error);
            navigate('/mechanical-reports');
          }
        } else {
          navigate('/mechanical-reports');
        }
      }
    };
    
    fetchReportData();
  }, [id, navigate]);
  
  // Handle back button click - Updated to check navigation source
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
      navigate('/mechanical-reports');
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
      margin: '10px 0',
      fontSize: '10pt',
    },
    th: {
      border: '1px solid black',
      padding: '6px',
      textAlign: 'left',
      fontSize: '10pt',
      backgroundColor: '#f9f9f9',
      fontWeight: 'bold',
    },
    td: {
      border: '1px solid black',
      padding: '6px',
      textAlign: 'left',
      fontSize: '10pt',
    },
    formLabel: {
      width: '30%',
      fontWeight: '600',
      backgroundColor: '#f9f9f9',
    },
    envTable: {
      width: '100%',
      borderCollapse: 'collapse',
      fontSize: '10pt',
      margin: '10px 0',
    },
    envLabel: {
      border: '1px solid black',
      padding: '6px',
      fontWeight: '600',
      fontSize: '10pt',
    },
    envParam: {
      border: '1px solid black',
      padding: '6px',
      fontWeight: '600',
      fontSize: '10pt',
    },
    sectionTitle: {
      fontSize: '12pt',
      margin: '8px 0',
      fontWeight: 'bold',
    },
    paragraph: {
      margin: '5px 0',
      fontSize: '10pt',
    },
    subTest: {
      marginLeft: '15px',
      fontSize: '10pt',
      margin: '5px 0',
    },
    termsTable: {
      border: '1px solid black',
      margin: '15px 0',
      width: '100%',
      borderCollapse: 'collapse',
      fontSize: '10pt',
    },
    termsHeader: {
      textAlign: 'center',
      fontWeight: 'bold',
      border: '1px solid black',
      padding: '8px',
      backgroundColor: '#f9f9f9',
      fontSize: '11pt',
    },
    signatures: {
      display: 'flex',
      justifyContent: 'space-between',
      margin: '20px 0',
      padding: '15px 0',
      fontSize: '10pt',
    },
    footer: {
      display: 'flex',
      justifyContent: 'space-between',
      marginTop: '15px',
      borderTop: '1px solid #ccc',
      paddingTop: '8px',
      fontSize: '9pt',
    },
    endReport: {
      textAlign: 'center',
      margin: '15px 0',
      fontWeight: 'bold',
      fontSize: '11pt',
    },
    noField: {
      display: 'flex',
      justifyContent: 'space-between',
      marginBottom: '10px',
      fontSize: '10pt',
    },
    ulrGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(19, 1fr)',
      border: '0px',
      width: '100%',
      height: '35px',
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
    thCenter: {
      border: '1px solid black',
      padding: '6px',
      textAlign: 'center',
      fontSize: '10pt',
      backgroundColor: '#f9f9f9',
      fontWeight: 'bold',
    },
    tdCenter: {
      border: '1px solid black',
      padding: '6px',
      textAlign: 'center',
      fontSize: '10pt',
    },
    mechanicalTesting: {
      margin: '15px 0',
    },
  };

  return (
    <div style={styles.container}>
      {/* Navbar with back button */}
      <div style={styles.navbar}>
        <h2 style={styles.navTitle}>Mechanical Test Report</h2>
        <button style={styles.backButton} onClick={handleBack}>
          ← Back to Reports
        </button>
      </div>
      
      {/* Report Display */}
      <div style={styles.reportContainer}>
        <div style={styles.header}>
          <h2 style={styles.headerTitle}>METALLURGICAL LABORATORY<br/>TEST REPORT</h2>
        </div>
        <div style={styles.subHeader}>Format No. TR/ML/M/01 Rev.01, Date: 20.02.2024</div>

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

        <div style={styles.mechanicalTesting}>
          <h3 style={styles.sectionTitle}>I. Mechanical Testing</h3>
          <p style={styles.paragraph}>i. Metallography test</p>
          <p style={styles.subTest}>a. Ferrous Materials, alloys & products</p>
        </div>

        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.thCenter}>Customer Sample No.</th>
              <th style={styles.thCenter}>Sample Description/Size</th>
              <th style={styles.thCenter}>Sample colour / Condition</th>
              <th style={styles.thCenter}>Lab Sample No.</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={styles.tdCenter}>{formData.customerSampleNo}</td>
              <td style={styles.tdCenter}>{formData.sampleDescription}</td>
              <td style={styles.tdCenter}>{formData.sampleColor}</td>
              <td style={styles.tdCenter}>{formData.labSampleNo}</td>
            </tr>
          </tbody>
        </table>

        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.thCenter}>Melt No./ Batch No.</th>
              <th style={styles.thCenter}>UTS MPa</th>
              <th style={styles.thCenter}>YS MPa</th>
              <th style={styles.thCenter}>%EL</th>
              <th style={styles.thCenter}>%RA</th>
              <th style={styles.thCenter}>0.2%PS MPa</th>
              <th style={styles.thCenter}>Hardness</th>
              <th style={styles.thCenter}>Impact Strength Joules</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={styles.tdCenter}>{formData.meltBatchNo || ''}</td>
              <td style={styles.tdCenter}>{formData.uts || ''}</td>
              <td style={styles.tdCenter}>{formData.ys || ''}</td>
              <td style={styles.tdCenter}>{formData.el || ''}</td>
              <td style={styles.tdCenter}>{formData.ra || ''}</td>
              <td style={styles.tdCenter}>{formData.ps || ''}</td>
              <td style={styles.tdCenter}>{formData.hardness || ''}</td>
              <td style={styles.tdCenter}>{formData.impactStrength || ''}</td>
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

export default MechanicalReport;