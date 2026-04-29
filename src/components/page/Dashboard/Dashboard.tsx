import DashboardLayout from "../layout/DashboardLayout";
import "./dashboard.scss";
import TopCards from "./Cards/TopCards";
import ChartsSection from "./Charts/ChartsSection";
import BottomSection from "./Bottom/BottomSection";

import {
  Users,
  Bell,
  TriangleAlert,
  BriefcaseMedical,
} from "lucide-react";


const Dashboard = () => {
    const cards = [
    {
      title: "Total Patients",
      value: "2,481",
      change: "▲ 4.2% this month",
      icon: <Users size={18} />,
      color: "green",
    },
    {
      title: "Active Admissions",
      value: "147",
      change: "▲ 12 since yesterday",
      icon: <Bell size={18} />,
      color: "blue",
    },
    {
      title: "Critical Alerts",
      value: "9",
      change: "▼ 3 resolved today",
      icon: <TriangleAlert size={18} />,
      color: "orange",
    },
    {
      title: "Surgeries Today",
      value: "23",
      change: "▲ 5 scheduled",
      icon: <BriefcaseMedical size={18} />,
      color: "purple",
    },
  ];
  return (
      <div className="dashboard">
     <TopCards cards={cards}/>
      <ChartsSection />
      <BottomSection />
      </div>
  );
};

export default Dashboard;