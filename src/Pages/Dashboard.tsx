import Navbar from "../components/Navbar/Navbar";
import Sidebar from "../components/Sidebar/Sidebar";
import TodayTask from "../components/TodayTask/TodayTask";
import OverDue from "../components/OverDue/OverDue";
import ProjectOverview from "../components/ProjectOverview/ProjectOverview";
import UpcomingTasks from "../components/UpcomingTask/UpcomingTask";
import "./Dashboard.css";



const Dashboard = () => {
  return (
    <>
      <Navbar />

      <div className="dashboard-grid">
        <Sidebar />

        <div className="dashboard-main">
          <TodayTask />
          <OverDue />
          <UpcomingTasks />
        </div>

        
          <ProjectOverview />
        </div>
      
    </>
  );
};

export default Dashboard;
