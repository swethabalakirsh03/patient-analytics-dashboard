// BottomSection.tsx

import {
  AlertCircle,
  Plus,
  Check,
  TriangleAlert,
} from "lucide-react";

import "./BottomSection.scss";

const BottomSection = () => {
  const activity = [
    {
      icon: <AlertCircle size={14} />,
      title: "Critical alert",
      desc: "Pt. #A–3812 BP spike: 185/110",
      time: "2 minutes ago · ICU Ward 4",
      color: "red",
    },
    {
      icon: <Plus size={14} />,
      title: "New admission",
      desc: "Sarah Mitchell, 58F, Chest pain",
      time: "14 minutes ago · ER Intake",
      color: "green",
    },
    {
      icon: <Check size={14} />,
      title: "Discharged",
      desc: "Robert Jensen post hip replacement",
      time: "41 minutes ago · Orthopedics",
      color: "light",
    },
    {
      icon: <TriangleAlert size={14} />,
      title: "Lab flag",
      desc: "Pt. #B–2291 HbA1c: 9.2% (high)",
      time: "1 hour ago · Endocrinology",
      color: "yellow",
    },
  ];

  const schedule = [
    {
      time: "09:00",
      title: "Coronary bypass — OR 2",
      doctor: "Pt. Marcus Webb · Dr. Okonkwo",
      status: "On time",
      green: true,
    },
    {
      time: "11:30",
      title: "Knee arthroplasty — OR 5",
      doctor: "Pt. Linda Chow · Dr. Patel",
      status: "Delayed",
      yellow: true,
    },
    {
      time: "14:00",
      title: "Appendectomy — OR 1",
      doctor: "Pt. Arjun Mehta · Dr. Santos",
      status: "Prep",
      green: true,
    },
    {
      time: "16:30",
      title: "Cataract removal — OR 3",
      doctor: "Pt. Eleanor Fox · Dr. Nguyen",
      status: "Scheduled",
    },
  ];

  return (
    <div className="dashboard__bottom">

      {/* ACTIVITY */}
      <div className="bottom__card">

        <div className="bottom__header">
          <h3>Recent Activity</h3>
          <p>Live clinical events</p>
        </div>

        <div className="activity__list">

          {activity.map((item, index) => (
            <div className="activity__item" key={index}>

              <div className={`activity__icon ${item.color}`}>
                {item.icon}
              </div>

              <div className="activity__content">
                <h4>
                  <strong>{item.title}</strong> — {item.desc}
                </h4>

                <span>{item.time}</span>
              </div>

            </div>
          ))}

        </div>

      </div>

      {/* SCHEDULE */}
      <div className="bottom__card">

        <div className="bottom__header">
          <h3>Today's Schedule</h3>
          <p>Surgeries & procedures</p>
        </div>

        <div className="schedule__list">

          {schedule.map((item, index) => (
            <div className="schedule__item" key={index}>

              <div className="time">
                {item.time}
              </div>

              <div className="schedule__content">
                <h4>{item.title}</h4>
                <span>{item.doctor}</span>
              </div>

              <div
                className={`status 
                ${item.green ? "green" : ""} 
                ${item.yellow ? "yellow" : ""}`}
              >
                {item.status}
              </div>

            </div>
          ))}

        </div>

      </div>

    </div>
  );
};

export default BottomSection;