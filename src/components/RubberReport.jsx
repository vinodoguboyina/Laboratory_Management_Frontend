// import React, { useState, useEffect } from 'react';
// import { useParams, useNavigate } from 'react-router-dom';

// function RubberReport() {
//   const { id } = useParams();
//   const navigate = useNavigate();
  
//   const [formData, setFormData] = useState({
//     reportNo: '',
//     testRequisition: '',
//     itemDescription: '',
//     specification: '',
//     grade: '',
//     testMethod: '',
//     dateOfReceipt: '',
//     sampleNo: '',
//     testParameters: {
//       hardness: '',
//       ultimateTensileStrength: '',
//       percentageElongation: '',
//       relativeResidualElongation: '',
//       resistanceToAcceleratedAgeing: {
//         uts: '',
//         eb: ''
//       },
//       relativeResidualDeformation: '',
//       rigidityDuringCompression: {
//         fifty: '',
//         twentyFive: ''
//       },
//       ashContent: '',
//       polymerContent: '',
//       apparentDensity: '',
//       compressionSet: '',
//       ozoneResistance: '',
//       agingCoefficient: ''
//     }
//   });
  
//   // Populate form with data extracted from PDF
//   const populateFormData = (data) => {
//     console.log("Raw data received:", data);
    
//     // If data is a string, try to parse it
//     const parsedData = typeof data === 'string' ? JSON.parse(data) : data;
    
//     // Check if we're dealing with raw API response or processed report data
//     const reportData = parsedData.formData || parsedData;
    
//     const newFormData = {
//       reportNo: reportData.ReportNo || '',
//       testRequisition: reportData.Test_requisition?.['No_&Date'] || '',
//       itemDescription: reportData.Item_Description?.['Description_&_Qty'] || '',
//       specification: reportData.Specification || '',
//       grade: reportData.Grade || '',
//       testMethod: reportData.Test_Method || '',
//       dateOfReceipt: reportData.Date_of_Receipt || '',
//       sampleNo: reportData.Sample_No || '',
//       testParameters: {
//         hardness: reportData.Test_Parameters?.Hardness || '',
//         ultimateTensileStrength: reportData.Test_Parameters?.Ultimate_Tensile_Strength || '',
//         percentageElongation: reportData.Test_Parameters?.Percentage_Elongation || '',
//         relativeResidualElongation: reportData.Test_Parameters?.Relative_Residual_Elongation || '',
//         resistanceToAcceleratedAgeing: {
//           uts: reportData.Test_Parameters?.Resistance_to_Accelerated_Ageing?.UTS || '',
//           eb: reportData.Test_Parameters?.Resistance_to_Accelerated_Ageing?.['%EB'] || ''
//         },
//         relativeResidualDeformation: reportData.Test_Parameters?.Relative_Residual_Deformation || '',
//         rigidityDuringCompression: {
//           fifty: reportData.Test_Parameters?.Rigidity_during_Compression?.['50%'] || '',
//           twentyFive: reportData.Test_Parameters?.Rigidity_during_Compression?.['25%'] || ''
//         },
//         ashContent: reportData.Test_Parameters?.Ash_Content || '',
//         polymerContent: reportData.Test_Parameters?.Polymer_Content || '',
//         apparentDensity: reportData.Test_Parameters?.Apparent_Density || '',
//         compressionSet: reportData.Test_Parameters?.Compression_Set || '',
//         ozoneResistance: reportData.Test_Parameters?.Ozone_Resistance || '',
//         agingCoefficient: reportData.Test_Parameters?.Aging_Co_efficient || ''
//       }
//     };

//     console.log("Processed form data:", newFormData);
//     setFormData(newFormData);
//   };

//   // Load report data from localStorage
//   useEffect(() => {
//     const fetchReportData = () => {
//       // First try to get the current report data
//       const currentReport = localStorage.getItem('currentReport');
      
//       if (currentReport) {
//         try {
//           console.log("Found current report in localStorage");
//           populateFormData(currentReport);
//           return;
//         } catch (error) {
//           console.error('Error parsing current report:', error);
//         }
//       }

//       // If no current report, try to find by ID in rubberReports
//       const allReports = localStorage.getItem('rubberReports');
//       if (allReports) {
//         try {
//           const reports = JSON.parse(allReports);
//           const report = reports.find(r => r.id === id);
          
//           if (report) {
//             console.log("Found report by ID in rubberReports");
//             populateFormData(report);
//             return;
//           }
//         } catch (error) {
//           console.error('Error finding report by ID:', error);
//         }
//       }

//       console.warn('No report data found');
//       navigate('/rubber-reports');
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
//       navigate('/rubber-reports');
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
//       paddingBottom: '2rem',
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
//       marginBottom: '3rem',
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
//     header: {
//       textAlign: 'center',
//       fontWeight: 'bold',
//       fontSize: '18px',
//       textTransform: 'uppercase',
//       marginBottom: '10px',
//     },
//     subHeader: {
//       textAlign: 'right',
//       fontSize: '14px',
//       marginBottom: '5px',
//     },
//     noField: {
//       display: 'flex',
//       justifyContent: 'space-between',
//       marginBottom: '10px',
//     },
//     boldText: {
//       fontWeight: 'bold',
//     },
//     reportTable: {
//       width: '100%',
//       borderCollapse: 'collapse',
//       marginTop: '10px',
//     },
//     th: {
//       border: '1px solid black',
//       padding: '8px',
//       textAlign: 'left',
//       backgroundColor: '#f9f9f9',
//       fontWeight: 'bold',
//     },
//     td: {
//       border: '1px solid black',
//       padding: '8px',
//       textAlign: 'left',
//     },
//     formLabel: {
//       fontWeight: 'bold',
//       backgroundColor: '#f9f9f9',
//     },
//     thCenter: {
//       border: '1px solid black',
//       padding: '8px',
//       textAlign: 'center',
//       backgroundColor: '#f9f9f9',
//       fontWeight: 'bold',
//     },
//     tdCenter: {
//       border: '1px solid black',
//       padding: '8px',
//       textAlign: 'center',
//     },
//     nestedTable: {
//       width: '100%',
//       borderCollapse: 'collapse',
//     },
//     nestedTh: {
//       border: '1px solid black',
//       borderTop: 'none',
//       borderLeft: 'none',
//       padding: '4px',
//       textAlign: 'center',
//       width: '50%',
//     },
//     nestedTd: {
//       border: '1px solid black',
//       borderBottom: 'none',
//       borderLeft: 'none',
//       padding: '4px',
//       textAlign: 'center',
//       height: '25px',
//     },
//     splitCell: {
//       padding: '0',
//     },
//     subdivided: {
//       display: 'flex',
//       flexDirection: 'column',
//       height: '100%',
//     },
//     subdivisionTop: {
//       padding: '8px',
//       borderBottom: '1px solid black',
//       height: '25px',
//     },
//     subdivisionBottom: {
//       padding: '8px',
//       height: '25px',
//     },
//     paragraph: {
//       margin: '3px 0',
//     },
//     signatures: {
//       display: 'flex',
//       justifyContent: 'space-between',
//       marginTop: '20px',
//     },
//     endReport: {
//       textAlign: 'center',
//       margin: '20px 0',
//       fontWeight: 'bold',
//     },
//     footer: {
//       display: 'flex',
//       justifyContent: 'space-between',
//       marginTop: '20px',
//       borderTop: '1px solid #ccc',
//       paddingTop: '10px',
//     },
//     reportContainer: {
//       fontFamily: 'Arial, sans-serif',
//       width: '210mm',
//       height: 'auto',
//       margin: '3rem auto',
//       padding: '10mm',
//       border: '1px solid black',
//       boxSizing: 'border-box',
//       fontSize: '10pt',
//       backgroundColor: 'white',
//       position: 'relative',
//       boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
//     },
//   };

//   console.log("Form Data:", formData); // Log the entire formData

//   return (
//     <div style={styles.container}>
//       {/* Navbar with back button */}
//       <div style={styles.navbar}>
//         <h2 style={styles.navTitle}>Rubber Test Report</h2>
//         <button style={styles.backButton} onClick={handleBack}>
//           ← Back to Reports
//         </button>
//       </div>
      
//       {/* Report Display */}
//       <div style={styles.reportContainer}>
//         <div style={styles.header}>
//           METALLURGICAL LABORATORY<br/>TEST REPORT
//         </div>
        
//         <div style={styles.subHeader}>Format No., Date: </div>
        
//         <div style={styles.noField}>
//           <div>No: OFMK/ML-11/TR/20</div>
//           <div>Date: {getCurrentDate()}</div>
//         </div>

//         <p style={styles.boldText}>Report No: {formData.reportNo}</p>

//         <table style={styles.reportTable}>
//           <tbody>
//             <tr>
//               <td style={{...styles.td, ...styles.formLabel}}>Test Requisition No & Date</td>
//               <td style={styles.td}>{formData.testRequisition}</td>
//               <td style={{...styles.td, ...styles.formLabel}}>Item Description & Qty</td>
//               <td style={styles.td}>{formData.itemDescription}</td>
//             </tr>
//             <tr>
//               <td style={{...styles.td, ...styles.formLabel}}>Specification</td>
//               <td style={styles.td}>{formData.specification}</td>
//               <td style={{...styles.td, ...styles.formLabel}}>Grade</td>
//               <td style={styles.td}>{formData.grade}</td>
//             </tr>
//             <tr>
//               <td style={{...styles.td, ...styles.formLabel}}>Test Method</td>
//               <td style={styles.td}>{formData.testMethod}</td>
//               <td style={{...styles.td, ...styles.formLabel}}>Date of Receipt</td>
//               <td style={styles.td}>{formData.dateOfReceipt}</td>
//             </tr>
//             <tr>
//               <td style={{...styles.td, ...styles.formLabel}}>Sample No</td>
//               <td style={styles.td}>{formData.sampleNo}</td>
//               <td style={{...styles.td, ...styles.formLabel}}></td>
//               <td style={styles.td}></td>
//             </tr>
//           </tbody>
//         </table>

//         <h3>Rubber Test Results</h3>

//         <table style={styles.reportTable}>
//           <tbody>
//             <tr>
//               <th style={styles.thCenter}>Sl. No.</th>
//               <th style={styles.thCenter}>Parameters Checked</th>
//               <th style={styles.thCenter}>Results</th>
//             </tr>
//             <tr>
//               <td style={styles.tdCenter}>01</td>
//               <td style={styles.tdCenter}>Hardness (Shore - A)</td>
//               <td style={styles.tdCenter}>{formData.testParameters.hardness?.toString() || 'N/A'}</td>
//             </tr>
//             <tr>
//               <td style={styles.tdCenter}>02</td>
//               <td style={styles.tdCenter}>Ultimate Tensile Strength (Kgf/cm²)</td>
//               <td style={styles.tdCenter}>{formData.testParameters.ultimateTensileStrength?.toString() || 'N/A'}</td>
//             </tr>
//             <tr>
//               <td style={styles.tdCenter}>03</td>
//               <td style={styles.tdCenter}>Percentage Elongation at Break (Eb)</td>
//               <td style={styles.tdCenter}>{formData.testParameters.percentageElongation?.toString() || 'N/A'}</td>
//             </tr>
//             <tr>
//               <td style={styles.tdCenter}>04</td>
//               <td style={styles.tdCenter}>Relative Residual Elongation %</td>
//               <td style={styles.tdCenter}>{formData.testParameters.relativeResidualElongation?.toString() || 'N/A'}</td>
//             </tr>
//             <tr>
//               <td style={styles.tdCenter}>05</td>
//               <td style={styles.tdCenter}>Resistance to accelerated ageing 100°C +1for 24Hrs Change in</td>
//               <td style={{...styles.tdCenter, ...styles.splitCell}}>
//                 <table style={styles.nestedTable}>
//                   <thead>
//                     <tr>
//                       <th style={styles.nestedTh}>UTS</th>
//                       <th style={{...styles.nestedTh, borderRight: 'none'}}>%Eb</th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     <tr>
//                       <td style={styles.nestedTd}>
//                         {formData.testParameters.resistanceToAcceleratedAgeing?.uts?.toString() || 'N/A'}
//                       </td>
//                       <td style={{...styles.nestedTd, borderRight: 'none'}}>
//                         {formData.testParameters.resistanceToAcceleratedAgeing?.eb?.toString() || 'N/A'}
//                       </td>
//                     </tr>
//                   </tbody>
//                 </table>
//               </td>
//             </tr>
//             <tr>
//               <td style={styles.tdCenter}>06</td>
//               <td style={styles.tdCenter}>Relative Residual Deformation after 50% compression in normal condition in Max</td>
//               <td style={styles.tdCenter}>{formData.testParameters.relativeResidualDeformation?.toString() || 'N/A'}</td>
//             </tr>
//             <tr>
//               <td style={styles.tdCenter}>07</td>
//               <td style={styles.tdCenter}>
//                 <div style={{textAlign: 'center', marginBottom: '8px'}}>Rigidity during Compression by</div>
//                 <div style={{textAlign: 'right', marginTop: '-24px'}}>(i)50% (kg/cm²)</div>
//                 <div style={{textAlign: 'right', marginTop: '16px'}}>(ii)25% (kg/cm²)</div>
//               </td>
//               <td style={{...styles.tdCenter, ...styles.splitCell}}>
//                 <div style={styles.subdivided}>
//                   <div style={styles.subdivisionTop}>
//                     {formData.testParameters.rigidityDuringCompression?.fifty?.toString() || 'N/A'}
//                   </div>
//                   <div style={styles.subdivisionBottom}>
//                     {formData.testParameters.rigidityDuringCompression?.twentyFive?.toString() || 'N/A'}
//                   </div>
//                 </div>
//               </td>
//             </tr>
//             <tr>
//               <td style={styles.tdCenter}>08</td>
//               <td style={styles.tdCenter}>Ash Content</td>
//               <td style={styles.tdCenter}>{formData.testParameters.ashContent?.toString() || 'N/A'}</td>
//             </tr>
//             <tr>
//               <td style={styles.tdCenter}>09</td>
//               <td style={styles.tdCenter}>Polymer Content</td>
//               <td style={styles.tdCenter}>{formData.testParameters.polymerContent?.toString() || 'N/A'}</td>
//             </tr>
//             <tr>
//               <td style={styles.tdCenter}>10</td>
//               <td style={styles.tdCenter}>Apparent Density (gm/cc)</td>
//               <td style={styles.tdCenter}>{formData.testParameters.apparentDensity?.toString() || 'N/A'}</td>
//             </tr>
//             <tr>
//               <td style={styles.tdCenter}>11</td>
//               <td style={styles.tdCenter}>% Compression set at 70°C for 24Hrs</td>
//               <td style={styles.tdCenter}>{formData.testParameters.compressionSet?.toString() || 'N/A'}</td>
//             </tr>
//             <tr>
//               <td style={styles.tdCenter}>12</td>
//               <td style={styles.tdCenter}>Ozone Resistance at 50pphm, 20% stretch, 40°C, 48Hrs</td>
//               <td style={styles.tdCenter}>{formData.testParameters.ozoneResistance?.toString() || 'N/A'}</td>
//             </tr>
//             <tr>
//               <td style={styles.tdCenter}>13</td>
//               <td style={styles.tdCenter}>Aging Co-efficient @ 70°C for 144Hrs</td>
//               <td style={styles.tdCenter}>{formData.testParameters.agingCoefficient?.toString() || 'N/A'}</td>
//             </tr>
//           </tbody>
//         </table>

//         <h3>Remarks:</h3>
//         <ol>
//           <li style={styles.paragraph}>Above results relate to samples received at lab.</li>
//           <li style={styles.paragraph}>Samples will be retained for a period of six months from the date of issue of this report unless demanded back by the client.</li>
//           <li style={styles.paragraph}>This report shall not be reproduced without written approval from the Laboratory except in full.</li>
//           <li style={styles.paragraph}>Date of test is between the date of receipt of indent & report.</li>
//         </ol>

//         <div style={styles.signatures}>
//           <div>HOS / _______</div>
//           <div>Reviewed By: _______</div>
//           <div>Authorized Signatory: _______</div>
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

// export default RubberReport;

























import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

function RubberReport() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    reportNo: '',
    testRequisition: '',
    itemDescription: '',
    specification: '',
    grade: '',
    testMethod: '',
    dateOfReceipt: '',
    sampleNo: '',
    testParameters: {
      hardness: '',
      ultimateTensileStrength: '',
      percentageElongation: '',
      relativeResidualElongation: '',
      resistanceToAcceleratedAgeing: {
        uts: '',
        eb: ''
      },
      relativeResidualDeformation: '',
      rigidityDuringCompression: {
        fifty: '',
        twentyFive: ''
      },
      ashContent: '',
      polymerContent: '',
      apparentDensity: '',
      compressionSet: '',
      ozoneResistance: '',
      agingCoefficient: ''
    }
  });
  
  // Populate form with data extracted from PDF
  const populateFormData = (data) => {
    console.log("Raw data received:", data);
    
    // If data is a string, try to parse it
    const parsedData = typeof data === 'string' ? JSON.parse(data) : data;
    
    // Check if we're dealing with raw API response or processed report data
    const reportData = parsedData.formData || parsedData;
    
    const newFormData = {
      reportNo: reportData.ReportNo || '',
      testRequisition: reportData.Test_requisition?.['No_&Date'] || '',
      itemDescription: reportData.Item_Description?.['Description_&_Qty'] || '',
      specification: reportData.Specification || '',
      grade: reportData.Grade || '',
      testMethod: reportData.Test_Method || '',
      dateOfReceipt: reportData.Date_of_Receipt || '',
      sampleNo: reportData.Sample_No || '',
      testParameters: {
        hardness: reportData.Test_Parameters?.Hardness || '',
        ultimateTensileStrength: reportData.Test_Parameters?.Ultimate_Tensile_Strength || '',
        percentageElongation: reportData.Test_Parameters?.Percentage_Elongation || '',
        relativeResidualElongation: reportData.Test_Parameters?.Relative_Residual_Elongation || '',
        resistanceToAcceleratedAgeing: {
          uts: reportData.Test_Parameters?.Resistance_to_Accelerated_Ageing?.UTS || '',
          eb: reportData.Test_Parameters?.Resistance_to_Accelerated_Ageing?.['%EB'] || ''
        },
        relativeResidualDeformation: reportData.Test_Parameters?.Relative_Residual_Deformation || '',
        rigidityDuringCompression: {
          fifty: reportData.Test_Parameters?.Rigidity_during_Compression?.['50%'] || '',
          twentyFive: reportData.Test_Parameters?.Rigidity_during_Compression?.['25%'] || ''
        },
        ashContent: reportData.Test_Parameters?.Ash_Content || '',
        polymerContent: reportData.Test_Parameters?.Polymer_Content || '',
        apparentDensity: reportData.Test_Parameters?.Apparent_Density || '',
        compressionSet: reportData.Test_Parameters?.Compression_Set || '',
        ozoneResistance: reportData.Test_Parameters?.Ozone_Resistance || '',
        agingCoefficient: reportData.Test_Parameters?.Aging_Co_efficient || ''
      }
    };

    console.log("Processed form data:", newFormData);
    setFormData(newFormData);
  };

  // Load report data from localStorage
  useEffect(() => {
    const fetchReportData = () => {
      // First try to get the current report data
      const currentReport = localStorage.getItem('currentReport');
      
      if (currentReport) {
        try {
          console.log("Found current report in localStorage");
          populateFormData(currentReport);
          return;
        } catch (error) {
          console.error('Error parsing current report:', error);
        }
      }

      // If no current report, try to find by ID in rubberReports
      const allReports = localStorage.getItem('rubberReports');
      if (allReports) {
        try {
          const reports = JSON.parse(allReports);
          const report = reports.find(r => r.id === id);
          
          if (report) {
            console.log("Found report by ID in rubberReports");
            populateFormData(report);
            return;
          }
        } catch (error) {
          console.error('Error finding report by ID:', error);
        }
      }

      console.warn('No report data found');
      navigate('/rubber-reports');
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
      navigate('/rubber-reports');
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
      paddingBottom: '2rem',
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
      marginBottom: '3rem',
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
    header: {
      textAlign: 'center',
      fontWeight: 'bold',
      fontSize: '18px',
      textTransform: 'uppercase',
      marginBottom: '10px',
    },
    subHeader: {
      textAlign: 'right',
      fontSize: '14px',
      marginBottom: '5px',
    },
    noField: {
      display: 'flex',
      justifyContent: 'space-between',
      marginBottom: '10px',
    },
    boldText: {
      fontWeight: 'bold',
    },
    reportTable: {
      width: '100%',
      borderCollapse: 'collapse',
      marginTop: '10px',
    },
    th: {
      border: '1px solid black',
      padding: '8px',
      textAlign: 'left',
      backgroundColor: '#f9f9f9',
      fontWeight: 'bold',
    },
    td: {
      border: '1px solid black',
      padding: '8px',
      textAlign: 'left',
    },
    formLabel: {
      fontWeight: 'bold',
      backgroundColor: '#f9f9f9',
    },
    thCenter: {
      border: '1px solid black',
      padding: '8px',
      textAlign: 'center',
      backgroundColor: '#f9f9f9',
      fontWeight: 'bold',
    },
    tdCenter: {
      border: '1px solid black',
      padding: '8px',
      textAlign: 'center',
    },
    nestedTable: {
      width: '100%',
      borderCollapse: 'collapse',
    },
    nestedTh: {
      border: '1px solid black',
      borderTop: 'none',
      borderLeft: 'none',
      padding: '4px',
      textAlign: 'center',
      width: '50%',
    },
    nestedTd: {
      border: '1px solid black',
      borderBottom: 'none',
      borderLeft: 'none',
      padding: '4px',
      textAlign: 'center',
      height: '25px',
    },
    splitCell: {
      padding: '0',
    },
    subdivided: {
      display: 'flex',
      flexDirection: 'column',
      height: '100%',
    },
    subdivisionTop: {
      padding: '8px',
      borderBottom: '1px solid black',
      height: '25px',
    },
    subdivisionBottom: {
      padding: '8px',
      height: '25px',
    },
    paragraph: {
      margin: '3px 0',
    },
    signatures: {
      display: 'flex',
      justifyContent: 'space-between',
      marginTop: '20px',
    },
    endReport: {
      textAlign: 'center',
      margin: '20px 0',
      fontWeight: 'bold',
    },
    footer: {
      display: 'flex',
      justifyContent: 'space-between',
      marginTop: '20px',
      borderTop: '1px solid #ccc',
      paddingTop: '10px',
    },
    reportContainer: {
      fontFamily: 'Arial, sans-serif',
      width: '210mm',
      height: 'auto',
      margin: '3rem auto',
      padding: '10mm',
      border: '1px solid black',
      boxSizing: 'border-box',
      fontSize: '10pt',
      backgroundColor: 'white',
      position: 'relative',
      boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
    },
  };

  console.log("Form Data:", formData); // Log the entire formData

  return (
    <div style={styles.container}>
      {/* Navbar with back button */}
      <div style={styles.navbar}>
        <h2 style={styles.navTitle}>Rubber Test Report</h2>
        <button style={styles.backButton} onClick={handleBack}>
          ← Back to Reports
        </button>
      </div>
      
      {/* Report Display */}
      <div style={styles.reportContainer}>
        <div style={styles.header}>
          METALLURGICAL LABORATORY<br/>TEST REPORT
        </div>
        
        <div style={styles.subHeader}>Format No., Date: </div>
        
        <div style={styles.noField}>
          <div>No: OFMK/ML-11/TR/20</div>
          <div>Date: {getCurrentDate()}</div>
        </div>

        <p style={styles.boldText}>Report No: {formData.reportNo}</p>

        <table style={styles.reportTable}>
          <tbody>
            <tr>
              <td style={{...styles.td, ...styles.formLabel}}>Test Requisition No & Date</td>
              <td style={styles.td}>{formData.testRequisition}</td>
              <td style={{...styles.td, ...styles.formLabel}}>Item Description & Qty</td>
              <td style={styles.td}>{formData.itemDescription}</td>
            </tr>
            <tr>
              <td style={{...styles.td, ...styles.formLabel}}>Specification</td>
              <td style={styles.td}>{formData.specification}</td>
              <td style={{...styles.td, ...styles.formLabel}}>Grade</td>
              <td style={styles.td}>{formData.grade}</td>
            </tr>
            <tr>
              <td style={{...styles.td, ...styles.formLabel}}>Test Method</td>
              <td style={styles.td}>{formData.testMethod}</td>
              <td style={{...styles.td, ...styles.formLabel}}>Date of Receipt</td>
              <td style={styles.td}>{formData.dateOfReceipt}</td>
            </tr>
            <tr>
              <td style={{...styles.td, ...styles.formLabel}}>Sample No</td>
              <td style={styles.td}>{formData.sampleNo}</td>
              <td style={{...styles.td, ...styles.formLabel}}></td>
              <td style={styles.td}></td>
            </tr>
          </tbody>
        </table>

        <h3>Rubber Test Results</h3>

        <table style={styles.reportTable}>
          <tbody>
            <tr>
              <th style={styles.thCenter}>Sl. No.</th>
              <th style={styles.thCenter}>Parameters Checked</th>
              <th style={styles.thCenter}>Results</th>
            </tr>
            <tr>
              <td style={styles.tdCenter}>01</td>
              <td style={styles.tdCenter}>Hardness (Shore - A)</td>
              <td style={styles.tdCenter}>{formData.testParameters.hardness?.toString() || 'N/A'}</td>
            </tr>
            <tr>
              <td style={styles.tdCenter}>02</td>
              <td style={styles.tdCenter}>Ultimate Tensile Strength (Kgf/cm²)</td>
              <td style={styles.tdCenter}>{formData.testParameters.ultimateTensileStrength?.toString() || 'N/A'}</td>
            </tr>
            <tr>
              <td style={styles.tdCenter}>03</td>
              <td style={styles.tdCenter}>Percentage Elongation at Break (Eb)</td>
              <td style={styles.tdCenter}>{formData.testParameters.percentageElongation?.toString() || 'N/A'}</td>
            </tr>
            <tr>
              <td style={styles.tdCenter}>04</td>
              <td style={styles.tdCenter}>Relative Residual Elongation %</td>
              <td style={styles.tdCenter}>{formData.testParameters.relativeResidualElongation?.toString() || 'N/A'}</td>
            </tr>
            <tr>
              <td style={styles.tdCenter}>05</td>
              <td style={styles.tdCenter}>Resistance to accelerated ageing 100°C +1for 24Hrs Change in</td>
              <td style={{...styles.tdCenter, ...styles.splitCell}}>
                <table style={styles.nestedTable}>
                  <thead>
                    <tr>
                      <th style={styles.nestedTh}>UTS</th>
                      <th style={{...styles.nestedTh, borderRight: 'none'}}>%Eb</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td style={styles.nestedTd}>
                        {formData.testParameters.resistanceToAcceleratedAgeing?.uts?.toString() || 'N/A'}
                      </td>
                      <td style={{...styles.nestedTd, borderRight: 'none'}}>
                        {formData.testParameters.resistanceToAcceleratedAgeing?.eb?.toString() || 'N/A'}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </td>
            </tr>
            <tr>
              <td style={styles.tdCenter}>06</td>
              <td style={styles.tdCenter}>Relative Residual Deformation after 50% compression in normal condition in Max</td>
              <td style={styles.tdCenter}>{formData.testParameters.relativeResidualDeformation?.toString() || 'N/A'}</td>
            </tr>
            <tr>
              <td style={styles.tdCenter}>07</td>
              <td style={styles.tdCenter}>
                <div style={{textAlign: 'center', marginBottom: '8px'}}>Rigidity during Compression by</div>
                <div style={{textAlign: 'right', marginTop: '-24px'}}>(i)50% (kg/cm²)</div>
                <div style={{textAlign: 'right', marginTop: '16px'}}>(ii)25% (kg/cm²)</div>
              </td>
              <td style={{...styles.tdCenter, ...styles.splitCell}}>
                <div style={styles.subdivided}>
                  <div style={styles.subdivisionTop}>
                    {formData.testParameters.rigidityDuringCompression?.fifty?.toString() || 'N/A'}
                  </div>
                  <div style={styles.subdivisionBottom}>
                    {formData.testParameters.rigidityDuringCompression?.twentyFive?.toString() || 'N/A'}
                  </div>
                </div>
              </td>
            </tr>
            <tr>
              <td style={styles.tdCenter}>08</td>
              <td style={styles.tdCenter}>Ash Content</td>
              <td style={styles.tdCenter}>{formData.testParameters.ashContent?.toString() || 'N/A'}</td>
            </tr>
            <tr>
              <td style={styles.tdCenter}>09</td>
              <td style={styles.tdCenter}>Polymer Content</td>
              <td style={styles.tdCenter}>{formData.testParameters.polymerContent?.toString() || 'N/A'}</td>
            </tr>
            <tr>
              <td style={styles.tdCenter}>10</td>
              <td style={styles.tdCenter}>Apparent Density (gm/cc)</td>
              <td style={styles.tdCenter}>{formData.testParameters.apparentDensity?.toString() || 'N/A'}</td>
            </tr>
            <tr>
              <td style={styles.tdCenter}>11</td>
              <td style={styles.tdCenter}>% Compression set at 70°C for 24Hrs</td>
              <td style={styles.tdCenter}>{formData.testParameters.compressionSet?.toString() || 'N/A'}</td>
            </tr>
            <tr>
              <td style={styles.tdCenter}>12</td>
              <td style={styles.tdCenter}>Ozone Resistance at 50pphm, 20% stretch, 40°C, 48Hrs</td>
              <td style={styles.tdCenter}>{formData.testParameters.ozoneResistance?.toString() || 'N/A'}</td>
            </tr>
            <tr>
              <td style={styles.tdCenter}>13</td>
              <td style={styles.tdCenter}>Aging Co-efficient @ 70°C for 144Hrs</td>
              <td style={styles.tdCenter}>{formData.testParameters.agingCoefficient?.toString() || 'N/A'}</td>
            </tr>
          </tbody>
        </table>

        <h3>Remarks:</h3>
        <ol>
          <li style={styles.paragraph}>Above results relate to samples received at lab.</li>
          <li style={styles.paragraph}>Samples will be retained for a period of six months from the date of issue of this report unless demanded back by the client.</li>
          <li style={styles.paragraph}>This report shall not be reproduced without written approval from the Laboratory except in full.</li>
          <li style={styles.paragraph}>Date of test is between the date of receipt of indent & report.</li>
        </ol>

        <div style={styles.signatures}>
          <div>HOS / _______</div>
          <div>Reviewed By: _______</div>
          <div>Authorized Signatory: _______</div>
        </div>

        <div style={styles.endReport}>***** END OF THE REPORT *****</div>
        
        <div style={styles.footer}>
          <div>Tel: 040-23283425, 23283635</div>
          <div>Fax: 08455 - 230974</div>
          <div>Email: _______</div>
        </div>
      </div>
    </div>
  );
}

export default RubberReport;