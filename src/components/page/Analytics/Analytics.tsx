import React from 'react'
import DashboardLayout from "../layout/DashboardLayout";
import TopCards from '../Dashboard/Cards/TopCards';
import {
  HeartPulse,
  BedDouble,
  RotateCcw,
  SmilePlus,
} from "lucide-react"
import AnalyticsCharts from './AnalyticsCharts/AnalyticsCharts';

const Analytics = () => {
    const cards = [
  {
    title: "Avg. Recovery Rate",
    value: "87.4%",
    change: "▲ 2.1% vs last quarter",
    icon: <HeartPulse size={18} />,
    color: "green",
  },
  {
    title: "Avg. Stay Duration",
    value: "4.2d",
    change: "▼ 0.3d improvement",
    icon: <BedDouble size={18} />,
    color: "blue",
  },
  {
    title: "Readmission Rate",
    value: "3.8%",
    change: "▲ 0.4% vs target",
    icon: <RotateCcw size={18} />,
    color: "orange",
  },
  {
    title: "Patient Satisfaction",
    value: "4.6/5",
    change: "▲ 0.2 this month",
    icon: <SmilePlus size={18} />,
    color: "purple",
  },
];
  return (

    <div>
        <TopCards cards={cards}/>

      <AnalyticsCharts/>
    </div>

  )
}

export default Analytics
