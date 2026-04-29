import { useState } from "react";
import { showNotification } from "../../utlis/notifications";
import "./notification.scss";

const notifications = [
  {
    title: "Critical BP Alert — Patient #MC-2481",
    desc: "Sarah Mitchell's blood pressure has spiked to 185/110 mmHg. Immediate review required. ICU Ward 4.",
    time: "2 minutes ago",
    type: "Critical",
  },
  {
    title: "Lab Result Flagged — Patient #MC-2291",
    desc: "HbA1c result returned at 9.2% (above threshold of 7.0%). Review endocrinology consult request.",
    time: "1 hour ago",
    type: "Warning",
  },
  {
    title: "New Admission — Sarah Mitchell, 58F",
    desc: "Admitted via ER with chief complaint: acute chest pain. Assigned to Cardiology under Dr. Okonkwo.",
    time: "2 hours ago",
    type: "Info",
  },
  {
    title: "Surgery Rescheduled — OR 5 Delay",
    desc: "Knee arthroplasty for Linda Chow pushed back 45 minutes. OR 5 team notified.",
    time: "3 hours ago",
    type: "Warning",
  },
];

const Notifications = () => {

    
const handleNotify = async () => {
  await showNotification(
    "Critical Alert",
    "Patient requires immediate review"
  );
};

  return (
    <div className="notificationsPage">
      <div className="topBar">
        <div>
          <h1>Notifications</h1>
          <p>5 unread alerts and updates</p>
        </div>

        <div className="topActions">
          <button className="outlineBtn" onClick={handleNotify}>
            Test Push
          </button>

          <button className="outlineBtn">Mark all read</button>
        </div>
      </div>

      <div className="notificationWrapper">
        <div className="tabs">
          <button className="tab active">All</button>
          <button className="tab">Alerts</button>
          <button className="tab">Lab Results</button>
          <button className="tab">Admissions</button>
          <button className="tab">System</button>
        </div>

        <div className="notificationList">
          {notifications.map((item, index) => (
            <div className="notificationCard" key={index}>
              <div className="left">
                <div className="dot" />

                <div className="content">
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                  <span>{item.time}</span>
                </div>
              </div>

              <div className={`badge ${item.type.toLowerCase()}`}>
                {item.type}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Notifications;