
// import React from 'react';
// import { BrowserRouter, Routes, Route } from 'react-router-dom';
// // Import components
// import SupervisorDashboard from './components/SupervisorDashboard';
// import LabDetailsPage from './components/LabDetailsPage';
// import RegisterPage from './components/RegisterPage';
// import MetallurgicalDashboard from './components/MetallurgicalDashboard';
// import OperatorDashboard from './components/OperatorDashboard';
// import MetallurgicalReport from './components/MetallurgicalReport';
// import MetallurgicalReports from './components/MetallurgicalReports';
// import ChemicalFoundryDashboard from './components/ChemicalFoundryDashboard';
// import ChemicalFoundryReports from './components/ChemicalFoundryReports';
// import ChemicalFoundryReport from './components/ChemicalFoundryReport';
// import RubberDashboard from './components/RubberDashboard';
// import RubberReports from './components/RubberReports';
// import RubberReport from './components/RubberReport';
// import RadiologyDashboard from './components/RadiologyDashboard';
// import RadiologyReports from './components/RadiologyReports';
// import RadiologyReport from './components/RadiologyReport';
// import MechanicalDashboard from './components/MechanicalDashboard';
// import MechanicalReports from './components/MechanicalReports';
// import MechanicalReport from './components/MechanicalReport';
// import ChemicalAluminiumDashboard from './components/ChemicalAluminiumDashboard';
// import ChemicalAluminiumReports from './components/ChemicalAluminiumReports';
// import ChemicalAluminiumReport from './components/ChemicalAluminiumReport';
// import ChemicalSteelDashboard from './components/ChemicalSteelDashboard';
// import ChemicalSteelReports from './components/ChemicalSteelReports';
// import ChemicalSteelReport from './components/ChemicalSteelReport';

// function App() {
//   return (
//     <BrowserRouter>
//       <Routes>
//         {/* Main Routes */}
//         <Route path="/" element={<SupervisorDashboard />} />
//         <Route path="/lab/:labId/:labName" element={<LabDetailsPage />} />
//         <Route path="/login" element={<RegisterPage />} />
//         <Route path="/registerdetails" element={<RegisterPage />} />
//         <Route path="/operator-dashboard" element={<OperatorDashboard />} />

//         {/* Metallurgical Routes */}
//         <Route path="/metallurgical-dashboard" element={<MetallurgicalDashboard />} />
//         <Route path="/metallurgical-reports" element={<MetallurgicalReports />} />
//         <Route path="/metallurgical-report/:id" element={<MetallurgicalReport />} />
       

//         {/* Chemical Foundry Routes */}
//         <Route path="/chemical-foundry-dashboard" element={<ChemicalFoundryDashboard />} />
//         <Route path="/chemical-reports" element={<ChemicalFoundryReports />} />
//         <Route path="/chemical-foundry-report/:id" element={<ChemicalFoundryReport />} />

//         {/* Rubber Routes */}
//         <Route path="/rubber-dashboard" element={<RubberDashboard />} />
//         <Route path="/rubber-reports" element={<RubberReports />} />
//         <Route path="/rubber-report/:id" element={<RubberReport />} />

//         {/* Radiology Routes */}
//         <Route path="/radiology-dashboard" element={<RadiologyDashboard />} />
//         <Route path="/radiology-reports" element={<RadiologyReports />} />
//         <Route path="/radiology-report/:id" element={<RadiologyReport />} />

//         {/* Mechanical Routes */}
//         <Route path="/mechanical-dashboard" element={<MechanicalDashboard />} />
//         <Route path="/mechanical-reports" element={<MechanicalReports />} />
//         <Route path="/mechanical-report/:id" element={<MechanicalReport />} />

//         {/* Chemical Aluminium Routes */}
//         <Route path="/chemical-aluminium-dashboard" element={<ChemicalAluminiumDashboard />} />
//         <Route path="/chemical-aluminium-reports" element={<ChemicalAluminiumReports />} />
//         <Route path="/chemical-aluminium-report/:id" element={<ChemicalAluminiumReport />} />

//         {/* Chemical Steel Routes */}
//         <Route path="/chemical-steel-dashboard" element={<ChemicalSteelDashboard />} />
//         <Route path="/chemical-steel-reports" element={<ChemicalSteelReports />} />
//         <Route path="/chemical-steel-report/:id" element={<ChemicalSteelReport />} />
//       </Routes>
//     </BrowserRouter>
//   );
// }

// export default App;


















import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
// Import components
import SupervisorDashboard from './components/SupervisorDashboard';
import LabDetailsPage from './components/LabDetailsPage';
import RegisterPage from './components/RegisterPage';
import MetallurgicalDashboard from './components/MetallurgicalDashboard';
import OperatorDashboard from './components/OperatorDashboard';
import MetallurgicalReport from './components/MetallurgicalReport';
import MetallurgicalReports from './components/MetallurgicalReports';
import ChemicalFoundryDashboard from './components/ChemicalFoundryDashboard';
import ChemicalFoundryReports from './components/ChemicalFoundryReports';
import ChemicalFoundryReport from './components/ChemicalFoundryReport';
import RubberDashboard from './components/RubberDashboard';
import RubberReports from './components/RubberReports';
import RubberReport from './components/RubberReport';
import RadiologyDashboard from './components/RadiologyDashboard';
import RadiologyReports from './components/RadiologyReports';
import RadiologyReport from './components/RadiologyReport';
import MechanicalDashboard from './components/MechanicalDashboard';
import MechanicalReports from './components/MechanicalReports';
import MechanicalReport from './components/MechanicalReport';
import ChemicalAluminiumDashboard from './components/ChemicalAluminiumDashboard';
import ChemicalAluminiumReports from './components/ChemicalAluminiumReports';
import ChemicalAluminiumReport from './components/ChemicalAluminiumReport';
import ChemicalSteelDashboard from './components/ChemicalSteelDashboard';
import ChemicalSteelReports from './components/ChemicalSteelReports';
import ChemicalSteelReport from './components/ChemicalSteelReport';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Redirect root path to login if not authenticated */}
        <Route path="/" element={<Navigate to="/login" replace />} />
        
        {/* Auth Routes */}
        <Route path="/login" element={<RegisterPage />} />
        <Route path="/registerdetails" element={<RegisterPage />} />

        {/* Protected Dashboard Routes */}
        <Route path="/supervisor-dashboard" element={<SupervisorDashboard />} />
        <Route path="/operator-dashboard" element={<OperatorDashboard />} />

        {/* Metallurgical Routes */}
        <Route path="/metallurgical-dashboard" element={<MetallurgicalDashboard />} />
        <Route path="/metallurgical-reports" element={<MetallurgicalReports />} />
        <Route path="/metallurgical-report/:id" element={<MetallurgicalReport />} />

        {/* Chemical Foundry Routes */}
        <Route path="/chemical-foundry-dashboard" element={<ChemicalFoundryDashboard />} />
        <Route path="/chemical-reports" element={<ChemicalFoundryReports />} />
        <Route path="/chemical-foundry-report/:id" element={<ChemicalFoundryReport />} />

        {/* Rubber Routes */}
        <Route path="/rubber-dashboard" element={<RubberDashboard />} />
        <Route path="/rubber-reports" element={<RubberReports />} />
        <Route path="/rubber-report/:id" element={<RubberReport />} />

        {/* Radiology Routes */}
        <Route path="/radiology-dashboard" element={<RadiologyDashboard />} />
        <Route path="/radiology-reports" element={<RadiologyReports />} />
        <Route path="/radiology-report/:id" element={<RadiologyReport />} />

        {/* Mechanical Routes */}
        <Route path="/mechanical-dashboard" element={<MechanicalDashboard />} />
        <Route path="/mechanical-reports" element={<MechanicalReports />} />
        <Route path="/mechanical-report/:id" element={<MechanicalReport />} />

        {/* Chemical Aluminium Routes */}
        <Route path="/chemical-aluminium-dashboard" element={<ChemicalAluminiumDashboard />} />
        <Route path="/chemical-aluminium-reports" element={<ChemicalAluminiumReports />} />
        <Route path="/chemical-aluminium-report/:id" element={<ChemicalAluminiumReport />} />

        {/* Chemical Steel Routes */}
        <Route path="/chemical-steel-dashboard" element={<ChemicalSteelDashboard />} />
        <Route path="/chemical-steel-reports" element={<ChemicalSteelReports />} />
        <Route path="/chemical-steel-report/:id" element={<ChemicalSteelReport />} />

        {/* Lab Details Route */}
        <Route path="/lab/:labId/:labName" element={<LabDetailsPage />} />

        {/* Catch all route - redirect to login */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
