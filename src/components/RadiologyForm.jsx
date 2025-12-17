import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function RadiologyForm() {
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

  // Check for edit report data in localStorage on component mount
  useEffect(() => {
    const editReportData = localStorage.getItem('editReport');
    if (editReportData) {
      const report = JSON.parse(editReportData);
      
      // If formData is available in the report, use it
      if (report.formData) {
        populateFormData(report.formData);
      }
    } else {
      // No edit data found, redirect back to reports page
      navigate('/radiology-reports');
    }
  }, [navigate]);

  // Populate form with data extracted from PDF
  const populateFormData = (data) => {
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
      examinationResults: data.examination_results?.map(result => ({
        S_No: result.sno || '',
        Sample_No: result.sampleNo || '',
        Segment_No: result.segmentNo || '',
        Observation: result.observation || '',
        Level: result.level || '',
        Remarks: result.remarks || ''
      })) || []
    });
  };

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  // Handle test parameter changes
  const handleParameterChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      testParameters: {
        ...formData.testParameters,
        [name]: value
      }
    });
  };

  // Handle examination result changes
  const handleResultChange = (index, field, value) => {
    const updatedResults = [...formData.examinationResults];
    updatedResults[index] = {
      ...updatedResults[index],
      [field]: value
    };
    setFormData({
      ...formData,
      examinationResults: updatedResults
    });
  };

  // Add a new examination result row
  const addExaminationResult = () => {
    setFormData({
      ...formData,
      examinationResults: [
        ...formData.examinationResults,
        {
          S_No: formData.examinationResults.length + 1,
          Sample_No: '',
          Segment_No: '',
          Observation: '',
          Level: '',
          Remarks: ''
        }
      ]
    });
  };

  // Remove an examination result row
  const removeExaminationResult = (index) => {
    const updatedResults = formData.examinationResults.filter((_, i) => i !== index);
    setFormData({
      ...formData,
      examinationResults: updatedResults
    });
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    
    // In a real application, you would send the updated form data to the server
    // For now, we'll just update the report in localStorage
    
    // Get the edit report data
    const editReportData = localStorage.getItem('editReport');
    if (editReportData) {
      const report = JSON.parse(editReportData);
      
      // Create updated data object in the format expected by the application
      const updatedData = {
        ulr: formData.reportNo,
        name_and_address: formData.customerName,
        forwarding_letter: formData.forwardingLetter,
        specification: formData.specification,
        receipt_date: formData.receiptDate,
        test_date: formData.testDate,
        test_method: formData.testMethod,
        sample_details: {
          Customer_Sample_No: formData.customerSampleNo,
          Sample_Description_Size: formData.sampleDescription,
          Sample_Colour_Condition: formData.sampleColor,
          Lab_Sample_No: formData.labSampleNo
        },
        test_parameters: {
          No_of_Samples: formData.testParameters.noOfSamples,
          No_of_Exposures: formData.testParameters.noOfExposures,
          Thickness: formData.testParameters.thickness,
          Test_Method_Technique: formData.testParameters.testMethodTechnique,
          Current_mA: formData.testParameters.currentMA,
          Source: formData.testParameters.source,
          Penetrameter_used: formData.testParameters.penetrameterUsed,
          Voltage_KV: formData.testParameters.voltageKV,
          Sensitivity: formData.testParameters.sensitivity,
          Casting_process: formData.testParameters.castingProcess,
          SFPD: formData.testParameters.sfpd,
          Acceptance_std: formData.testParameters.acceptanceStd
        },
        examination_results: formData.examinationResults.map(result => ({
          sno: result.S_No,
          sampleNo: result.Sample_No,
          segmentNo: result.Segment_No,
          observation: result.Observation,
          level: result.Level,
          remarks: result.Remarks
        }))
      };
      
      // Update the report's formData
      const updatedReport = {
        ...report,
        title: report.title, // Keep the original filename as title
        updateDate: new Date().toISOString().split('T')[0], // Update the date
        formData: updatedData // Store the updated form data
      };
      
      // Get all reports from localStorage
      const allReportsData = localStorage.getItem('radiologyReports');
      if (allReportsData) {
        const allReports = JSON.parse(allReportsData);
        
        // Find the index of the report to update
        const reportIndex = allReports.findIndex(r => r.id === report.id);
        
        if (reportIndex !== -1) {
          // Update the report in the array
          allReports[reportIndex] = updatedReport;
          
          // Save the updated reports array back to localStorage
          localStorage.setItem('radiologyReports', JSON.stringify(allReports));
        }
      }
      
      // Clear the edit report data
      localStorage.removeItem('editReport');
    }
    
    // Navigate back to the reports page
    navigate('/radiology-reports');
  };

  // Cancel editing and go back to reports
  const handleCancel = () => {
    // Clear the edit report data
    localStorage.removeItem('editReport');
    // Navigate back to the reports page
    navigate('/radiology-reports');
  };

  const styles = {
    container: {
      maxWidth: '800px',
      margin: '80px auto 20px',
      padding: '20px',
      backgroundColor: 'white',
      borderRadius: '10px',
      boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
    },
    header: {
      textAlign: 'center',
      margin: '0 0 20px',
      padding: '10px 0',
      borderBottom: '2px solid #4f46e5',
    },
    title: {
      color: '#4f46e5',
      margin: '0',
    },
    form: {
      width: '100%',
    },
    section: {
      marginBottom: '20px',
      padding: '15px',
      border: '1px solid #e5e7eb',
      borderRadius: '8px',
      backgroundColor: '#f9fafb',
    },
    sectionTitle: {
      margin: '0 0 15px',
      color: '#1f2937',
      fontSize: '1.2rem',
      fontWeight: '600',
    },
    formGroup: {
      marginBottom: '15px',
    },
    label: {
      display: 'block',
      marginBottom: '5px',
      fontWeight: '500',
      color: '#4b5563',
    },
    input: {
      width: '100%',
      padding: '8px 12px',
      border: '1px solid #d1d5db',
      borderRadius: '6px',
      fontSize: '0.9rem',
    },
    grid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(2, 1fr)',
      gap: '15px',
    },
    table: {
      width: '100%',
      borderCollapse: 'collapse',
      marginTop: '15px',
    },
    th: {
      backgroundColor: '#f3f4f6',
      padding: '10px',
      textAlign: 'left',
      fontSize: '0.9rem',
      fontWeight: '600',
      color: '#4b5563',
      border: '1px solid #d1d5db',
    },
    td: {
      padding: '10px',
      border: '1px solid #d1d5db',
      fontSize: '0.9rem',
    },
    tableInput: {
      width: '100%',
      padding: '6px 8px',
      border: '1px solid #d1d5db',
      borderRadius: '4px',
      fontSize: '0.9rem',
    },
    buttonGroup: {
      display: 'flex',
      justifyContent: 'space-between',
      marginTop: '20px',
    },
    button: {
      padding: '10px 20px',
      borderRadius: '6px',
      fontSize: '0.9rem',
      fontWeight: '500',
      cursor: 'pointer',
      border: 'none',
      transition: 'all 0.3s ease',
    },
    addButton: {
      backgroundColor: '#3b82f6',
      color: 'white',
      padding: '8px 15px',
      borderRadius: '6px',
      border: 'none',
      cursor: 'pointer',
      marginTop: '10px',
      transition: 'all 0.3s ease',
    },
    removeButton: {
      backgroundColor: '#ef4444',
      color: 'white',
      padding: '6px 10px',
      borderRadius: '4px',
      border: 'none',
      cursor: 'pointer',
      fontSize: '0.8rem',
      transition: 'all 0.3s ease',
    },
    submitButton: {
      backgroundColor: '#10b981',
      color: 'white',
    },
    cancelButton: {
      backgroundColor: '#6b7280',
      color: 'white',
    },
    navbar: {
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      height: '60px',
      background: 'linear-gradient(to right, #1e40af, #3b82f6, #1e40af)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 20px',
      boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
      zIndex: 10,
    },
    navTitle: {
      color: 'white',
      margin: 0,
      fontWeight: 'bold',
    },
  };

  return (
    <>
      {/* Navbar */}
      <div style={styles.navbar}>
        <h2 style={styles.navTitle}>Radiology Report Form</h2>
      </div>

      <div style={styles.container}>
        <div style={styles.header}>
          <h1 style={styles.title}>Edit Radiology Report</h1>
        </div>

        <form style={styles.form} onSubmit={handleSubmit}>
          {/* General Information Section */}
          <div style={styles.section}>
            <h2 style={styles.sectionTitle}>General Information</h2>
            <div style={styles.grid}>
              <div style={styles.formGroup}>
                <label style={styles.label}>Report No.</label>
                <input
                  type="text"
                  name="reportNo"
                  value={formData.reportNo}
                  onChange={handleInputChange}
                  style={styles.input}
                />
              </div>
              <div style={styles.formGroup}>
                <label style={styles.label}>Customer Name & Address</label>
                <input
                  type="text"
                  name="customerName"
                  value={formData.customerName}
                  onChange={handleInputChange}
                  style={styles.input}
                />
              </div>
              <div style={styles.formGroup}>
                <label style={styles.label}>Forwarding Letter No. & Date</label>
                <input
                  type="text"
                  name="forwardingLetter"
                  value={formData.forwardingLetter}
                  onChange={handleInputChange}
                  style={styles.input}
                />
              </div>
              <div style={styles.formGroup}>
                <label style={styles.label}>Specification / Grade</label>
                <input
                  type="text"
                  name="specification"
                  value={formData.specification}
                  onChange={handleInputChange}
                  style={styles.input}
                />
              </div>
              <div style={styles.formGroup}>
              <label style={styles.label}>Date of Receipt</label>
                <input
                  type="date"
                  name="receiptDate"
                  value={formData.receiptDate}
                  onChange={handleInputChange}
                  style={styles.input}
                />
              </div>
              <div style={styles.formGroup}>
                <label style={styles.label}>Test Performed on</label>
                <input
                  type="date"
                  name="testDate"
                  value={formData.testDate}
                  onChange={handleInputChange}
                  style={styles.input}
                />
              </div>
              <div style={styles.formGroup}>
                <label style={styles.label}>Test Method</label>
                <input
                  type="text"
                  name="testMethod"
                  value={formData.testMethod}
                  onChange={handleInputChange}
                  style={styles.input}
                />
              </div>
            </div>
          </div>

          {/* Sample Details Section */}
          <div style={styles.section}>
            <h2 style={styles.sectionTitle}>Sample Details</h2>
            <div style={styles.grid}>
              <div style={styles.formGroup}>
                <label style={styles.label}>Customer Sample No.</label>
                <input
                  type="text"
                  name="customerSampleNo"
                  value={formData.customerSampleNo}
                  onChange={handleInputChange}
                  style={styles.input}
                />
              </div>
              <div style={styles.formGroup}>
                <label style={styles.label}>Sample Description/Size</label>
                <input
                  type="text"
                  name="sampleDescription"
                  value={formData.sampleDescription}
                  onChange={handleInputChange}
                  style={styles.input}
                />
              </div>
              <div style={styles.formGroup}>
                <label style={styles.label}>Sample Colour / Condition</label>
                <input
                  type="text"
                  name="sampleColor"
                  value={formData.sampleColor}
                  onChange={handleInputChange}
                  style={styles.input}
                />
              </div>
              <div style={styles.formGroup}>
                <label style={styles.label}>Lab. Sample No.</label>
                <input
                  type="text"
                  name="labSampleNo"
                  value={formData.labSampleNo}
                  onChange={handleInputChange}
                  style={styles.input}
                />
              </div>
            </div>
          </div>

          {/* Test Parameters Section */}
          <div style={styles.section}>
            <h2 style={styles.sectionTitle}>Test Parameters</h2>
            <div style={styles.grid}>
              <div style={styles.formGroup}>
                <label style={styles.label}>No. of Samples</label>
                <input
                  type="text"
                  name="noOfSamples"
                  value={formData.testParameters.noOfSamples}
                  onChange={handleParameterChange}
                  style={styles.input}
                />
              </div>
              <div style={styles.formGroup}>
                <label style={styles.label}>No. of Exposures</label>
                <input
                  type="text"
                  name="noOfExposures"
                  value={formData.testParameters.noOfExposures}
                  onChange={handleParameterChange}
                  style={styles.input}
                />
              </div>
              <div style={styles.formGroup}>
                <label style={styles.label}>Thickness</label>
                <input
                  type="text"
                  name="thickness"
                  value={formData.testParameters.thickness}
                  onChange={handleParameterChange}
                  style={styles.input}
                />
              </div>
              <div style={styles.formGroup}>
                <label style={styles.label}>Test Method & Technique</label>
                <input
                  type="text"
                  name="testMethodTechnique"
                  value={formData.testParameters.testMethodTechnique}
                  onChange={handleParameterChange}
                  style={styles.input}
                />
              </div>
              <div style={styles.formGroup}>
                <label style={styles.label}>Current, mA</label>
                <input
                  type="text"
                  name="currentMA"
                  value={formData.testParameters.currentMA}
                  onChange={handleParameterChange}
                  style={styles.input}
                />
              </div>
              <div style={styles.formGroup}>
                <label style={styles.label}>Source</label>
                <input
                  type="text"
                  name="source"
                  value={formData.testParameters.source}
                  onChange={handleParameterChange}
                  style={styles.input}
                />
              </div>
              <div style={styles.formGroup}>
                <label style={styles.label}>Penetrameter(s) used</label>
                <input
                  type="text"
                  name="penetrameterUsed"
                  value={formData.testParameters.penetrameterUsed}
                  onChange={handleParameterChange}
                  style={styles.input}
                />
              </div>
              <div style={styles.formGroup}>
                <label style={styles.label}>Voltage, KV</label>
                <input
                  type="text"
                  name="voltageKV"
                  value={formData.testParameters.voltageKV}
                  onChange={handleParameterChange}
                  style={styles.input}
                />
              </div>
              <div style={styles.formGroup}>
                <label style={styles.label}>Sensitivity</label>
                <input
                  type="text"
                  name="sensitivity"
                  value={formData.testParameters.sensitivity}
                  onChange={handleParameterChange}
                  style={styles.input}
                />
              </div>
              <div style={styles.formGroup}>
                <label style={styles.label}>Casting Process</label>
                <input
                  type="text"
                  name="castingProcess"
                  value={formData.testParameters.castingProcess}
                  onChange={handleParameterChange}
                  style={styles.input}
                />
              </div>
              <div style={styles.formGroup}>
                <label style={styles.label}>SFPD</label>
                <input
                  type="text"
                  name="sfpd"
                  value={formData.testParameters.sfpd}
                  onChange={handleParameterChange}
                  style={styles.input}
                />
              </div>
              <div style={styles.formGroup}>
                <label style={styles.label}>Acceptance std.</label>
                <input
                  type="text"
                  name="acceptanceStd"
                  value={formData.testParameters.acceptanceStd}
                  onChange={handleParameterChange}
                  style={styles.input}
                />
              </div>
            </div>
          </div>

          {/* Examination Results Section */}
          <div style={styles.section}>
            <h2 style={styles.sectionTitle}>Examination Results</h2>
            
            <table style={styles.table}>
              <thead>
                <tr>
                  <th style={styles.th}>S.No/Exposure no</th>
                  <th style={styles.th}>Sample No</th>
                  <th style={styles.th}>Segment No</th>
                  <th style={styles.th}>Observation</th>
                  <th style={styles.th}>Level</th>
                  <th style={styles.th}>Remarks</th>
                  <th style={styles.th}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {formData.examinationResults.map((result, index) => (
                  <tr key={index}>
                    <td style={styles.td}>
                      <input
                        type="text"
                        value={result.S_No}
                        onChange={(e) => handleResultChange(index, 'S_No', e.target.value)}
                        style={styles.tableInput}
                      />
                    </td>
                    <td style={styles.td}>
                      <input
                        type="text"
                        value={result.Sample_No}
                        onChange={(e) => handleResultChange(index, 'Sample_No', e.target.value)}
                        style={styles.tableInput}
                      />
                    </td>
                    <td style={styles.td}>
                      <input
                        type="text"
                        value={result.Segment_No}
                        onChange={(e) => handleResultChange(index, 'Segment_No', e.target.value)}
                        style={styles.tableInput}
                      />
                    </td>
                    <td style={styles.td}>
                      <input
                        type="text"
                        value={result.Observation}
                        onChange={(e) => handleResultChange(index, 'Observation', e.target.value)}
                        style={styles.tableInput}
                      />
                    </td>
                    <td style={styles.td}>
                      <input
                        type="text"
                        value={result.Level}
                        onChange={(e) => handleResultChange(index, 'Level', e.target.value)}
                        style={styles.tableInput}
                      />
                    </td>
                    <td style={styles.td}>
                      <input
                        type="text"
                        value={result.Remarks}
                        onChange={(e) => handleResultChange(index, 'Remarks', e.target.value)}
                        style={styles.tableInput}
                      />
                    </td>
                    <td style={styles.td}>
                      <button
                        type="button"
                        onClick={() => removeExaminationResult(index)}
                        style={styles.removeButton}
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            
            <button
              type="button"
              onClick={addExaminationResult}
              style={styles.addButton}
            >
              Add Result Row
            </button>
          </div>

          {/* Form Buttons */}
          <div style={styles.buttonGroup}>
            <button
              type="button"
              onClick={handleCancel}
              style={{...styles.button, ...styles.cancelButton}}
            >
              Cancel
            </button>
            <button
              type="submit"
              style={{...styles.button, ...styles.submitButton}}
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </>
  );
}

export default RadiologyForm;