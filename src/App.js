import logo from './logo.svg';
import './App.css';
import './index.css';
import { Route , Routes } from 'react-router-dom';
import HeaderIndex from './components/Header/HeaderIndex';
import 'bootstrap/dist/css/bootstrap.min.css';
import DashboardIndex from './Pages/Dashboard/DashboardIndex';
import Sidebar from './components/Sidebar/Sidebar';
import DonationIndex from './Pages/Donations/DonationIndex';
import AnalyticsIndex from './Pages/Analytics/AnalyticsIndex';
import EventsIndex from './Pages/Events/EventsIndex';


function App() {
  return (
    <div style={{ fontFamily: "Poppins, sans-serif"}} className='bg-[#101826]'>
    <HeaderIndex />
    <div className='main d-flex'>
      <div className='sidebarWrapper w-[18%] h-[100vh] bg-[#1a2526] position-fixed'>
        <Sidebar />
      </div>

      <div className='content'>

      
    </div>
     <Routes>
     <Route path="/" exact={true} element={<DashboardIndex />} />
     <Route path="/DashboardIndex" exact={true} element={<DashboardIndex />} />
      <Route path="/DonationIndex" exact={true} element={<DonationIndex />} />
      <Route path="/AnalyticsIndex" exact={true} element={<AnalyticsIndex />} />
      <Route path="/EventsIndex" exact={true} element={<EventsIndex />} />
      {/* Add more routes as needed */}


      
     </Routes>
     </div>
    </div>
  );
}

export default App;
