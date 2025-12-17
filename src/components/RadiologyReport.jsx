import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

function RadiologyReport() {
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
    customerSampleNo: '',
    sampleDescription: '',
    sampleColor: '',
    labSampleNo: '',
    testParameters: {
      noOfSamples: '',
      noOfExposures: '',
      thickness: '',
      testMethodTechnique: '',
      currentMA: '',
      source: '',
      penetrameterUsed: '',
      voltageKV: '',
      sensitivity: '',
      castingProcess: '',
      sfpd: '',
      acceptanceStd: ''
    },
    examinationResults: []
  });
  
  // Load report data from localStorage
  useEffect(() => {
    const currentReport = localStorage.getItem('currentReport');
    
    if (currentReport) {
      const reportData = JSON.parse(currentReport);
      
      if (reportData.formData) {
        populateFormData(reportData.formData);
      } else {
        navigate('/radiology-reports');
      }
    } else {
      const allReports = localStorage.getItem('radiologyReports');
      
      if (allReports) {
        const reports = JSON.parse(allReports);
        const report = reports.find(r => r.id === id);
        
        if (report && report.formData) {
          populateFormData(report.formData);
        } else {
          navigate('/radiology-reports');
        }
      } else {
        navigate('/radiology-reports');
      }
    }
  }, [id, navigate]);
  
  // Handle back button click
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
      navigate('/radiology-reports');
    }
  };
  
  // Populate form with data extracted from PDF
  const populateFormData = (data) => {
    // Safely process examination results
    let examinationResults = [];
    
    if (data.examination_results && Array.isArray(data.examination_results)) {
      examinationResults = data.examination_results;
    }
    
    setFormData({
      reportNo: data.ulr || '',
      customerName: data.name_and_address || '',
      forwardingLetter: data.forwarding_letter || '',
      specification: data.specification || '',
      receiptDate: data.receipt_date || '',
      testDate: data.test_date || '',
      testMethod: data.test_method || '',
      customerSampleNo: data.sample_details?.Customer_Sample_No || '',
      sampleDescription: data.sample_details?.Sample_Description_Size || '',
      sampleColor: data.sample_details?.Sample_Colour_Condition || '',
      labSampleNo: data.sample_details?.Lab_Sample_No || '',
      testParameters: {
        noOfSamples: data.test_parameters?.No_of_Samples || '',
        noOfExposures: data.test_parameters?.No_of_Exposures || '',
        thickness: data.test_parameters?.Thickness || '',
        testMethodTechnique: data.test_parameters?.Test_Method_Technique || '',
        currentMA: data.test_parameters?.Current_mA || '',
        source: data.test_parameters?.Source || '',
        penetrameterUsed: data.test_parameters?.Penetrameter_used || '',
        voltageKV: data.test_parameters?.Voltage_KV || '',
        sensitivity: data.test_parameters?.Sensitivity || '',
        castingProcess: data.test_parameters?.Casting_process || '',
        sfpd: data.test_parameters?.SFPD || '',
        acceptanceStd: data.test_parameters?.Acceptance_std || ''
      },
      examinationResults: examinationResults
    });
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
      maxWidth: '800px',
      margin: '20px auto',
      padding: '20px',
      border: '1px solid black',
      boxSizing: 'border-box',
      fontSize: '9pt',
      backgroundColor: 'white',
      boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
    },
    header: {
      textAlign: 'center',
      marginBottom: '15px',
    },
    headerTitle: {
      fontSize: '12pt',
      margin: '3px 0',
    },
    subHeader: {
      textAlign: 'right',
      fontSize: '7pt',
      marginBottom: '3px',
    },
    logo: {
      padding: '5px 15px',
      marginRight: '30px',
      fontWeight: 'bold',
    },
    table: {
      width: '100%',
      borderCollapse: 'collapse',
      margin: '5px 0 15px 0',
      fontSize: '8pt',
    },
    th: {
      border: '1px solid black',
      padding: '6px',
      textAlign: 'left',
      fontSize: '8pt',
      backgroundColor: '#f9f9f9',
    },
    td: {
      border: '1px solid black',
      padding: '6px',
      textAlign: 'left',
      fontSize: '8pt',
    },
    formLabel: {
      width: '30%',
      fontWeight: '600',
      backgroundColor: '#f9f9f9',
    },
    terms: {
      margin: '15px 0',
      border: '1px solid black',
      padding: '10px',
      fontSize: '8pt',
    },
    snoCol: {
      width: '5%',
    },
    descCol: {
      width: '20%',
    },
    dataCol: {
      width: '15%',
    },
    acceptanceHeader: {
      borderBottom: 'none',
    },
    acceptanceRow: {
      width: '50%',
      padding: '2px 4px',
    },
    emptyData: {
      backgroundColor: 'white',
    },
    ndtTesting: {
      margin: '5px 0',
    },
    sectionTitle: {
      fontSize: '10pt',
      margin: '3px 0',
    },
    paragraph: {
      margin: '2px 0',
      fontSize: '8pt',
    },
    subTest: {
      marginLeft: '15px',
      fontSize: '8pt',
      margin: '2px 0',
    },
    examinationHeader: {
      margin: '10px 0 3px 0',
      fontWeight: 'bold',
      fontSize: '9pt',
    },
    signatures: {
      display: 'flex',
      justifyContent: 'space-between',
      margin: '15px 0',
      padding: '15px 0',
      fontSize: '8pt',
    },
    endReport: {
      textAlign: 'center',
      margin: '15px 0',
      fontWeight: 'bold',
      fontSize: '8pt',
    },
    footer: {
      display: 'flex',
      justifyContent: 'space-between',
      marginTop: '15px',
      borderTop: '1px solid #ccc',
      paddingTop: '5px',
      fontSize: '7pt',
    },
    noField: {
      display: 'flex',
      justifyContent: 'space-between',
      marginBottom: '5px',
      fontSize: '8pt',
    },
    gridContainer: {
      display: 'grid',
      gridTemplateColumns: 'repeat(19, 1fr)',
      border: '0px',
      height: '30px',
    },
    gridItem: {
      borderRight: '1px solid black',
      height: '100%',
      fontSize: '7pt',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      textAlign: 'center',
      padding: '0 2px',
    },
    gridItemLast: {
      height: '100%',
      fontSize: '7pt',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      textAlign: 'center',
      padding: '0 2px',
    },
    termsTable: {
      border: '1px solid black',
      margin: '5px 0',
      width: '100%',
      borderCollapse: 'collapse',
      fontSize: '7pt',
    },
  };

  // Get current date in DD/MM/YYYY format
  const getCurrentDate = () => {
    const today = new Date();
    const day = String(today.getDate()).padStart(2, '0');
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const year = today.getFullYear();
    return `${day}/${month}/${year}`;
  };

  return (
    <div style={styles.container}>
      {/* Navbar with back button */}
      <div style={styles.navbar}>
        <h2 style={styles.navTitle}>Radiology Test Report</h2>
        <button style={styles.backButton} onClick={handleBack}>
          ← Back to Reports
        </button>
      </div>
      
      {/* Radiology Report Form */}
      <div style={styles.reportContainer}>
        <div style={styles.header}>
          <h2 style={styles.headerTitle}>METALLURGICAL LABORATORY<br/>TEST REPORT</h2>
        </div>
        <div style={styles.subHeader}>Format No. TR/ML/NDT/03 Rev. 01, Date: 20.02.2024</div>

        <div style={styles.noField}>
          <div>No: OFMK/ML-11/TR/20</div>
          <div>Date: {getCurrentDate()}</div>
        </div>

        <table style={styles.table}>
          <tbody>
            <tr>
              <td style={{...styles.td, ...styles.formLabel}}>Report No.</td>
              <td style={{...styles.td, padding: '0'}}>
                <div style={styles.gridContainer}>
                  <div style={styles.gridItem}>ULR</div>
                  <div style={styles.gridItem}>TC</div>
                  {[...Array(17)].map((_, index) => (
                    <div key={index} style={index === 16 ? styles.gridItemLast : styles.gridItem}>
                      {formData.reportNo && index < formData.reportNo.length ? formData.reportNo[index+2] : ''}
                    </div>
                  ))}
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

        <div style={styles.ndtTesting}>
          <h3 style={styles.sectionTitle}>I. Non Destructive Testing</h3>
          <p style={styles.paragraph}>i. Metals & Alloys</p>
          <p style={styles.subTest}>a. Radiographic testing</p>
        </div>

        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Customer Sample No.</th>
              <th style={styles.th}>Sample Description/Size</th>
              <th style={styles.th}>Sample colour / Condition</th>
              <th style={styles.th}>Lab. Sample No.</th>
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
          <tbody>
            <tr>
              <td style={{...styles.td, ...styles.snoCol}}>S.No</td>
              <td style={{...styles.td, ...styles.descCol}}></td>
              <td style={{...styles.td, ...styles.dataCol}}></td>
              <td style={{...styles.td, ...styles.snoCol}}>S.No</td>
              <td style={{...styles.td, ...styles.descCol}}></td>
              <td style={{...styles.td, ...styles.dataCol}}></td>
            </tr>
            <tr>
              <td style={styles.td}>01.</td>
              <td style={styles.td}>No. of Samples</td>
              <td style={{...styles.td, ...styles.emptyData}}>{formData.testParameters.noOfSamples}</td>
              <td style={styles.td}>02</td>
              <td style={styles.td}>No. of Exposures</td>
              <td style={{...styles.td, ...styles.emptyData}}>{formData.testParameters.noOfExposures}</td>
            </tr>
            <tr>
              <td style={styles.td}>03</td>
              <td style={styles.td}>Thickness</td>
              <td style={{...styles.td, ...styles.emptyData}}>{formData.testParameters.thickness}</td>
              <td style={styles.td}>04</td>
              <td style={styles.td}>Test Method & Technique</td>
              <td style={{...styles.td, ...styles.emptyData}}>{formData.testParameters.testMethodTechnique}</td>
            </tr>
            <tr>
              <td style={styles.td}>05</td>
              <td style={styles.td}>Current, mA</td>
              <td style={{...styles.td, ...styles.emptyData}}>{formData.testParameters.currentMA}</td>
              <td style={styles.td}>06</td>
              <td style={styles.td}>Source</td>
              <td style={{...styles.td, ...styles.emptyData}}>{formData.testParameters.source}</td>
            </tr>
            <tr>
              <td style={styles.td}>07</td>
              <td style={styles.td}>Penetrameter(s) used</td>
              <td style={{...styles.td, ...styles.emptyData}}>{formData.testParameters.penetrameterUsed}</td>
              <td style={styles.td}>08</td>
              <td style={styles.td}>Voltage, KV</td>
              <td style={{...styles.td, ...styles.emptyData}}>{formData.testParameters.voltageKV}</td>
            </tr>
            <tr>
              <td style={styles.td}>09</td>
              <td style={styles.td}>Sensitivity</td>
              <td style={{...styles.td, ...styles.emptyData}}>{formData.testParameters.sensitivity}</td>
              <td style={styles.td}>10</td>
              <td style={styles.td}>Type of Casting/Casting process</td>
              <td style={{...styles.td, ...styles.emptyData}}>{formData.testParameters.castingProcess}</td>
            </tr>
            <tr>
              <td style={styles.td}>11</td>
              <td style={styles.td}>SFPD</td>
              <td style={{...styles.td, ...styles.emptyData}}>{formData.testParameters.sfpd}</td>
              <td style={styles.td}>12</td>
              <td style={styles.td}>Acceptance std.</td>
              <td style={{...styles.td, ...styles.emptyData}}>{formData.testParameters.acceptanceStd}</td>
            </tr>
          </tbody>
        </table>

        {/* Acceptance Standards Table */}
        <table style={styles.table}>
          <tbody>
            <tr>
              <td colSpan="2" style={{...styles.td, ...styles.acceptanceHeader}}>Acceptance standard: Ref: CQA(Metals), Ichapur, 1/No:MQA-3/TS/C, Dtd: 05.04.1999</td>
            </tr>
            <tr>
              <td style={{...styles.td, ...styles.acceptanceRow}}>a. Linear Porosity - Grade-II</td>
              <td style={{...styles.td, ...styles.acceptanceRow}}>b. Clustered Porosity - Grade-II</td>
            </tr>
            <tr>
              <td style={{...styles.td, ...styles.acceptanceRow}}>c. Coarse Porosity - Grade-I</td>
              <td style={{...styles.td, ...styles.acceptanceRow}}>d. Fine Scattered Porosity - Grade-II</td>
            </tr>
            <tr>
              <td style={{...styles.td, ...styles.acceptanceRow}}>e. Tungsten Inclusion - Grade-II</td>
              <td style={{...styles.td, ...styles.acceptanceRow}}>f. Slag Inclusion - Grade-II</td>
            </tr>
            <tr>
              <td colSpan="2" style={styles.td}>g. Defects like Cracks, Lack of fusion, incomplete penetration - Not acceptable.</td>
            </tr>
          </tbody>
        </table>

        {/* Examination Results Table */}
        <div style={styles.examinationHeader}>EXAMINATION RESULTS*</div>

        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>S.No/Exposure no</th>
              <th style={styles.th}>Sample No</th>
              <th style={styles.th}>Segment No</th>
              <th style={styles.th}>Observation</th>
              <th style={styles.th}>Level</th>
              <th style={styles.th}>Remarks</th>
            </tr>
          </thead>
          <tbody>
            {formData.examinationResults && formData.examinationResults.length > 0 ? (
              formData.examinationResults.map((result, index) => (
                <tr key={index}>
                  <td style={styles.td}>{result.S_No}</td>
                  <td style={styles.td}>{result.Sample_No}</td>
                  <td style={styles.td}>{result.Segment_No}</td>
                  <td style={styles.td}>{result.Observation}</td>
                  <td style={styles.td}>{result.Level}</td>
                  <td style={styles.td}>{result.Remarks}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td style={styles.td}>&nbsp;</td>
                <td style={styles.td}>&nbsp;</td>
                <td style={styles.td}>&nbsp;</td>
                <td style={styles.td}>&nbsp;</td>
                <td style={styles.td}>&nbsp;</td>
                <td style={styles.td}>&nbsp;</td>
              </tr>
            )}
          </tbody>
        </table>

        {/* Terms and Conditions */}
        <table style={styles.termsTable}>
          <thead>
            <tr>
              <th colSpan="1" style={{textAlign: 'center', fontWeight: 'bold', border: '1px solid black', padding: '6px'}}>Terms & Conditions</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={styles.td}>1. Samples are tested as received at the Laboratory.</td>
            </tr>
            <tr>
              <td style={styles.td}>2. The above results relate to the test items as received at the Laboratory.</td>
            </tr>
            <tr>
              <td style={styles.td}>3. Sample will be retained for a period of six months from the date of receipt of the sample unless demanded by the customer.</td>
            </tr>
            <tr>
              <td style={styles.td}>4. This test report shall not be reproduced without written approval from the Laboratory except in full.</td>
            </tr>
            <tr>
              <td style={styles.td}>5. Date of test is between the date of receipt of indent & report.</td>
            </tr>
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
          <div>Fax: 08455 - 230974</div>
          <div>Email: _______</div>
        </div>
      </div>
    </div>
  );
}

export default RadiologyReport;