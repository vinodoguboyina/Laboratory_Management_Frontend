// import React, { useState, useEffect } from 'react';
// import { useParams, useNavigate } from 'react-router-dom';

// function MetallurgicalReport() {
//   const { id } = useParams();
//   const navigate = useNavigate();
  
//   const [formData, setFormData] = useState({
//     reportNumber: '',
//     nameAndAddress: '',
//     forwardingLetter: '',
//     specification: '',
//     receiptDate: '',
//     testDate: '',
//     testMethod: '',
//     environmentalConditions: {
//       temperature: '',
//       humidity: ''
//     },
//     ferrousMaterials: {
//       customerSampleNo: '',
//       sampleDescriptionSize: '',
//       sampleColourCondition: '',
//       labSampleNo: '',
//       sampleNo: '',
//       averageGrainSize: '',
//       depthOfDecarburization: '',
//       caseDepth: '',
//       structureAnalysis: {
//         micro: '',
//         macro: ''
//       }
//     }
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
      
//       // If not found at top level, check in ferrousMaterials
//       if (obj.ferrousMaterials) {
//         for (const key of possibleKeys) {
//           if (obj.ferrousMaterials[key] !== undefined && 
//               obj.ferrousMaterials[key] !== null && 
//               obj.ferrousMaterials[key] !== '') {
//             return obj.ferrousMaterials[key];
//           }
//         }
//       }
      
//       return '';
//     };
    
//     // Create a new form data object with direct access to properties
//     const newFormData = {
//       reportNumber: findValue(data, ['reportNumber', 'report_number', 'Report_No']),
//       nameAndAddress: findValue(data, ['nameAndAddress', 'name_and_address', 'Name_and_address']),
//       forwardingLetter: findValue(data, ['forwardingLetter', 'forwarding_letter', 'Sample_Forwarding_Letter']),
//       specification: findValue(data, ['specification', 'Specification_Grade']),
//       receiptDate: findValue(data, ['receiptDate', 'receipt_date', 'Date_of_Receipt']),
//       testDate: findValue(data, ['testDate', 'test_date', 'Test_Performed_on']),
//       testMethod: findValue(data, ['testMethod', 'test_method', 'Test_Method']),
//       environmentalConditions: {
//         temperature: findValue(data.environmentalConditions || data.environmental_conditions || {}, ['temperature', 'Temperature']),
//         humidity: findValue(data.environmentalConditions || data.environmental_conditions || {}, ['humidity', 'Relative_Humidity', 'relative_humidity'])
//       },
//       ferrousMaterials: {
//         customerSampleNo: findValue(data.ferrousMaterials || {}, ['customerSampleNo', 'customer_sample_no', 'Customer_Sample_No']),
//         sampleDescriptionSize: findValue(data.ferrousMaterials || {}, ['sampleDescriptionSize', 'sample_description_size', 'Sample_Description_Size']),
//         sampleColourCondition: findValue(data.ferrousMaterials || {}, ['sampleColourCondition', 'sample_colour_condition', 'Sample_Colour_Condition']),
//         labSampleNo: findValue(data.ferrousMaterials || {}, ['labSampleNo', 'lab_sample_no', 'Lab_Sample_No']),
//         sampleNo: findValue(data.ferrousMaterials || {}, ['sampleNo', 'sample_no', 'Sample_No']),
//         averageGrainSize: findValue(data.ferrousMaterials || {}, ['averageGrainSize', 'average_grain_size', 'Average_Grain_Size']),
//         depthOfDecarburization: findValue(data.ferrousMaterials || {}, ['depthOfDecarburization', 'depth_of_decarburization', 'Depth_Of_Decarburization']),
//         caseDepth: findValue(data.ferrousMaterials || {}, ['caseDepth', 'case_depth', 'Case_Depth']),
//         structureAnalysis: {
//           micro: findValue(data.ferrousMaterials?.structureAnalysis || data.ferrousMaterials?.structure_analysis || {}, ['micro', 'Micro']),
//           macro: findValue(data.ferrousMaterials?.structureAnalysis || data.ferrousMaterials?.structure_analysis || {}, ['macro', 'Macro'])
//         }
//       }
//     };
    
//     // Log the ferrous materials for debugging
//     console.log("Ferrous materials being set:", newFormData.ferrousMaterials);
    
//     setFormData(newFormData);
//   };

//   // Load report data from localStorage
//   useEffect(() => {
//     const fetchReportData = () => {
//       try {
//         // First try 'currentReport' which is set when clicking "View" in reports list
//         const currentReport = localStorage.getItem('currentReport');
        
//         if (currentReport) {
//           const reportData = JSON.parse(currentReport);
//           console.log("Found report data in currentReport:", reportData);
          
//           if (reportData && Object.keys(reportData).length > 0) {
//             populateFormData(reportData);
//           } else {
//             console.error('Invalid report data format');
//             navigate('/metallurgical-reports');
//           }
//         } else {
//           // If no currentReport, try to find the report by ID in the reports list
//           const allReports = localStorage.getItem('metallurgicalReports');
          
//           if (allReports) {
//             const reports = JSON.parse(allReports);
//             const report = reports.find(r => r.id === id);
            
//             if (report && Object.keys(report).length > 0) {
//               console.log("Found report by ID in metallurgicalReports:", report);
//               populateFormData(report);
//             } else {
//               console.error('Report not found by ID');
//               navigate('/metallurgical-reports');
//             }
//           } else {
//             console.error('No reports found in localStorage');
//             navigate('/metallurgical-reports');
//           }
//         }
//       } catch (error) {
//         console.error('Error fetching report data:', error);
//         navigate('/metallurgical-reports');
//       }
//     };
    
//     fetchReportData();
//   }, [id, navigate]);
  
//   // Handle back button click - Updated to check navigation source
//   const handleBack = () => {
//     // Check if the user came from LabDetailsPage
//     const fromLabDetails = localStorage.getItem('fromLabDetails');
    
//     if (fromLabDetails) {
//       // If coming from LabDetailsPage, go back to it
//       localStorage.removeItem('fromLabDetails'); // Clear the flag
//       const [labId, labName] = fromLabDetails.split('/');
//       navigate(`/lab/${labId}/${labName}`);
//     } else {
//       // Default behavior - go to reports page
//       navigate('/metallurgical-reports');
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
//     metallurgicalTesting: {
//       margin: '15px 0',
//     },
//   };

//   return (
//     <div style={styles.container}>
//       {/* Navbar with back button */}
//       <div style={styles.navbar}>
//         <h2 style={styles.navTitle}>Metallurgical Test Report</h2>
//         <button style={styles.backButton} onClick={handleBack}>
//           ← Back to Reports
//         </button>
//       </div>
      
//       {/* Report Display */}
//       <div style={styles.reportContainer}>
//         <div style={styles.header}>
//           <h2 style={styles.headerTitle}>METALLURGICAL LABORATORY<br/>TEST REPORT</h2>
//         </div>
//         <div style={styles.subHeader}>Format No. TR/ML/C/06 Rev.01, Date: 20.02.2024</div>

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
//                     const char = formData.reportNumber && index < formData.reportNumber.length ? formData.reportNumber[index] : '';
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
//               <td style={styles.td}>{formData.nameAndAddress}</td>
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

//         <div style={styles.metallurgicalTesting}>
//           <h3 style={styles.sectionTitle}>I. Mechanical Testing</h3>
//           <p style={styles.paragraph}>1. Metallography test</p>
//           <p style={styles.subTest}>a. Ferrous Materials, alloys & products</p>
//         </div>

//         <table style={styles.table}>
//           <thead>
//             <tr>
//               <th style={styles.thCenter}>Customer Sample No.</th>
//               <th style={styles.thCenter}>Sample Description/Size</th>
//               <th style={styles.thCenter}>Sample Colour / Condition</th>
//               <th style={styles.thCenter}>Lab Sample No.</th>
//             </tr>
//           </thead>
//           <tbody>
//             <tr>
//               <td style={styles.tdCenter}>{formData.ferrousMaterials.customerSampleNo}</td>
//               <td style={styles.tdCenter}>{formData.ferrousMaterials.sampleDescriptionSize}</td>
//               <td style={styles.tdCenter}>{formData.ferrousMaterials.sampleColourCondition}</td>
//               <td style={styles.tdCenter}>{formData.ferrousMaterials.labSampleNo}</td>
//             </tr>
//           </tbody>
//         </table>

//         <table style={styles.table}>
//           <thead>
//             <tr>
//               <th style={styles.thCenter} rowSpan="2">Sample No.</th>
//               <th style={styles.thCenter} rowSpan="2">Average Grain Size</th>
//               <th style={styles.thCenter} rowSpan="2">Depth of Decarburization</th>
//               <th style={styles.thCenter} rowSpan="2">Case Depth</th>
//               <th style={styles.thCenter} colSpan="2">Structure Analysis</th>
//             </tr>
//             <tr>
//               <th style={styles.thCenter}>Micro</th>
//               <th style={styles.thCenter}>Macro</th>
//             </tr>
//           </thead>
//           <tbody>
//             <tr>
//               <td style={styles.tdCenter}>{formData.ferrousMaterials.sampleNo}</td>
//               <td style={styles.tdCenter}>{formData.ferrousMaterials.averageGrainSize}</td>
//               <td style={styles.tdCenter}>{formData.ferrousMaterials.depthOfDecarburization}</td>
//               <td style={styles.tdCenter}>{formData.ferrousMaterials.caseDepth}</td>
//               <td style={styles.tdCenter}>{formData.ferrousMaterials.structureAnalysis.micro}</td>
//               <td style={styles.tdCenter}>{formData.ferrousMaterials.structureAnalysis.macro}</td>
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

// export default MetallurgicalReport;































import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

function MetallurgicalReport() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    reportNumber: '',
    nameAndAddress: '',
    forwardingLetter: '',
    specification: '',
    receiptDate: '',
    testDate: '',
    testMethod: '',
    environmentalConditions: {
      temperature: '',
      humidity: ''
    },
    ferrousMaterials: {
      customerSampleNo: '',
      sampleDescriptionSize: '',
      sampleColourCondition: '',
      labSampleNo: '',
      sampleNo: '',
      averageGrainSize: '',
      depthOfDecarburization: '',
      caseDepth: '',
      structureAnalysis: {
        micro: '',
        macro: ''
      }
    }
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
      
      // If not found at top level, check in ferrousMaterials
      if (obj.ferrousMaterials) {
        for (const key of possibleKeys) {
          if (obj.ferrousMaterials[key] !== undefined && 
              obj.ferrousMaterials[key] !== null && 
              obj.ferrousMaterials[key] !== '') {
            return obj.ferrousMaterials[key];
          }
        }
      }
      
      return '';
    };
    
    // Create a new form data object with direct access to properties
    const newFormData = {
      reportNumber: findValue(data, ['reportNumber', 'report_number', 'Report_No']),
      nameAndAddress: findValue(data, ['nameAndAddress', 'name_and_address', 'Name_and_address']),
      forwardingLetter: findValue(data, ['forwardingLetter', 'forwarding_letter', 'Sample_Forwarding_Letter']),
      specification: findValue(data, ['specification', 'Specification_Grade']),
      receiptDate: findValue(data, ['receiptDate', 'receipt_date', 'Date_of_Receipt']),
      testDate: findValue(data, ['testDate', 'test_date', 'Test_Performed_on']),
      testMethod: findValue(data, ['testMethod', 'test_method', 'Test_Method']),
      environmentalConditions: {
        temperature: findValue(data.environmentalConditions || data.environmental_conditions || {}, ['temperature', 'Temperature']),
        humidity: findValue(data.environmentalConditions || data.environmental_conditions || {}, ['humidity', 'Relative_Humidity', 'relative_humidity'])
      },
      ferrousMaterials: {
        customerSampleNo: findValue(data.ferrousMaterials || {}, ['customerSampleNo', 'customer_sample_no', 'Customer_Sample_No']),
        sampleDescriptionSize: findValue(data.ferrousMaterials || {}, ['sampleDescriptionSize', 'sample_description_size', 'Sample_Description_Size']),
        sampleColourCondition: findValue(data.ferrousMaterials || {}, ['sampleColourCondition', 'sample_colour_condition', 'Sample_Colour_Condition']),
        labSampleNo: findValue(data.ferrousMaterials || {}, ['labSampleNo', 'lab_sample_no', 'Lab_Sample_No']),
        sampleNo: findValue(data.ferrousMaterials || {}, ['sampleNo', 'sample_no', 'Sample_No']),
        averageGrainSize: findValue(data.ferrousMaterials || {}, ['averageGrainSize', 'average_grain_size', 'Average_Grain_Size']),
        depthOfDecarburization: findValue(data.ferrousMaterials || {}, ['depthOfDecarburization', 'depth_of_decarburization', 'Depth_Of_Decarburization']),
        caseDepth: findValue(data.ferrousMaterials || {}, ['caseDepth', 'case_depth', 'Case_Depth']),
        structureAnalysis: {
          micro: findValue(data.ferrousMaterials?.structureAnalysis || data.ferrousMaterials?.structure_analysis || {}, ['micro', 'Micro']),
          macro: findValue(data.ferrousMaterials?.structureAnalysis || data.ferrousMaterials?.structure_analysis || {}, ['macro', 'Macro'])
        }
      }
    };
    
    // Log the ferrous materials for debugging
    console.log("Ferrous materials being set:", newFormData.ferrousMaterials);
    
    setFormData(newFormData);
  };

  // Load report data from localStorage
  useEffect(() => {
    const fetchReportData = () => {
      try {
        // First try 'currentReport' which is set when clicking "View" in reports list
        const currentReport = localStorage.getItem('currentReport');
        
        if (currentReport) {
          const reportData = JSON.parse(currentReport);
          console.log("Found report data in currentReport:", reportData);
          
          if (reportData && Object.keys(reportData).length > 0) {
            populateFormData(reportData);
          } else {
            console.error('Invalid report data format');
            navigate('/metallurgical-reports');
          }
        } else {
          // If no currentReport, try to find the report by ID in the reports list
          const allReports = localStorage.getItem('metallurgicalReports');
          
          if (allReports) {
            const reports = JSON.parse(allReports);
            const report = reports.find(r => r.id === id);
            
            if (report && Object.keys(report).length > 0) {
              console.log("Found report by ID in metallurgicalReports:", report);
              populateFormData(report);
            } else {
              console.error('Report not found by ID');
              navigate('/metallurgical-reports');
            }
          } else {
            console.error('No reports found in localStorage');
            navigate('/metallurgical-reports');
          }
        }
      } catch (error) {
        console.error('Error fetching report data:', error);
        navigate('/metallurgical-reports');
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
      navigate('/metallurgical-reports');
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
    metallurgicalTesting: {
      margin: '15px 0',
    },
  };

  return (
    <div style={styles.container}>
      {/* Navbar with back button */}
      <div style={styles.navbar}>
        <h2 style={styles.navTitle}>Metallurgical Test Report</h2>
        <button style={styles.backButton} onClick={handleBack}>
          ← Back to Reports
        </button>
      </div>
      
      {/* Report Display */}
      <div style={styles.reportContainer}>
        <div style={styles.header}>
          <h2 style={styles.headerTitle}>METALLURGICAL LABORATORY<br/>TEST REPORT</h2>
        </div>
        <div style={styles.subHeader}>Format No. TR/ML/C/06 Rev.01, Date: 20.02.2024</div>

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
                    const char = formData.reportNumber && index < formData.reportNumber.length ? formData.reportNumber[index] : '';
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
              <td style={styles.td}>{formData.nameAndAddress}</td>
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

        <div style={styles.metallurgicalTesting}>
          <h3 style={styles.sectionTitle}>I. Mechanical Testing</h3>
          <p style={styles.paragraph}>1. Metallography test</p>
          <p style={styles.subTest}>a. Ferrous Materials, alloys & products</p>
        </div>

        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.thCenter}>Customer Sample No.</th>
              <th style={styles.thCenter}>Sample Description/Size</th>
              <th style={styles.thCenter}>Sample Colour / Condition</th>
              <th style={styles.thCenter}>Lab Sample No.</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={styles.tdCenter}>{formData.ferrousMaterials.customerSampleNo}</td>
              <td style={styles.tdCenter}>{formData.ferrousMaterials.sampleDescriptionSize}</td>
              <td style={styles.tdCenter}>{formData.ferrousMaterials.sampleColourCondition}</td>
              <td style={styles.tdCenter}>{formData.ferrousMaterials.labSampleNo}</td>
            </tr>
          </tbody>
        </table>

        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.thCenter} rowSpan="2">Sample No.</th>
              <th style={styles.thCenter} rowSpan="2">Average Grain Size</th>
              <th style={styles.thCenter} rowSpan="2">Depth of Decarburization</th>
              <th style={styles.thCenter} rowSpan="2">Case Depth</th>
              <th style={styles.thCenter} colSpan="2">Structure Analysis</th>
            </tr>
            <tr>
              <th style={styles.thCenter}>Micro</th>
              <th style={styles.thCenter}>Macro</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={styles.tdCenter}>{formData.ferrousMaterials.sampleNo}</td>
              <td style={styles.tdCenter}>{formData.ferrousMaterials.averageGrainSize}</td>
              <td style={styles.tdCenter}>{formData.ferrousMaterials.depthOfDecarburization}</td>
              <td style={styles.tdCenter}>{formData.ferrousMaterials.caseDepth}</td>
              <td style={styles.tdCenter}>{formData.ferrousMaterials.structureAnalysis.micro}</td>
              <td style={styles.tdCenter}>{formData.ferrousMaterials.structureAnalysis.macro}</td>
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

export default MetallurgicalReport;