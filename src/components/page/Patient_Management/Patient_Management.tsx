import { useState } from "react";
import { LayoutGrid, List, Plus } from "lucide-react";

import "./PatientManagement.scss";

const patients = [
  {
    name: "Sarah Mitchell",
    id: "#MC-2481",
    age: "58 / F",
    department: "Cardiology",
    status: "Critical",
    risk: 88,
    admitted: "Apr 29",
    physician: "Dr. Okonkwo",
  },

  {
    name: "Marcus Webb",
    id: "#MC-2390",
    age: "44 / M",
    department: "Cardiology",
    status: "Monitoring",
    risk: 52,
    admitted: "Apr 27",
    physician: "Dr. Okonkwo",
  },

  {
    name: "Linda Chow",
    id: "#MC-2367",
    age: "62 / F",
    department: "Orthopedics",
    status: "Stable",
    risk: 22,
    admitted: "Apr 26",
    physician: "Dr. Patel",
  },

  {
    name: "Arjun Mehta",
    id: "#MC-2301",
    age: "31 / M",
    department: "General Surgery",
    status: "Stable",
    risk: 18,
    admitted: "Apr 29",
    physician: "Dr. Santos",
  },

  {
    name: "Eleanor Fox",
    id: "#MC-2288",
    age: "74 / F",
    department: "Ophthalmology",
    status: "Stable",
    risk: 28,
    admitted: "Apr 28",
    physician: "Dr. Nguyen",
  },

  {
    name: "Robert Jensen",
    id: "#MC-2190",
    age: "69 / M",
    department: "Orthopedics",
    status: "Discharged",
    risk: 15,
    admitted: "Apr 24",
    physician: "Dr. Patel",
  },

 
];
const Patient_Management = () => {
  const [view, setView] = useState<"list" | "grid">("list");

  return (
    <div className="patients">

      {/* TOPBAR */}
      <div className="patients__top">

        <div className="patients__filters">

          <button className="filter active">
            All Patients
          </button>

          <button className="filter">Critical</button>

          <button className="filter">Admitted Today</button>

        </div>

        <div className="patients__actions">

          {/* VIEW TOGGLE */}
          <div className="viewToggle">

            <button
              className={view === "list" ? "active" : ""}
              onClick={() => setView("list")}
            >
              <List size={16} />
              List
            </button>

            <button
              className={view === "grid" ? "active" : ""}
              onClick={() => setView("grid")}
            >
              <LayoutGrid size={16} />
              Grid
            </button>

          </div>

          <button className="addBtn">
            <Plus size={16} />
            Add Patient
          </button>

        </div>

      </div>

      {/* LIST VIEW */}
      {view === "list" ? (

        <div className="patients__table">

          <table>

            <thead>
              <tr>
                <th>Patient</th>
                <th>Age / Sex</th>
                <th>Department</th>
                <th>Status</th>
                <th>Risk</th>
                <th>Admitted</th>
                <th>Physician</th>
              </tr>
            </thead>

            <tbody>

              {patients.map((patient, index) => (
                <tr key={index}>

                  <td>
                    <div className="patient">
                      <strong>{patient.name}</strong>
                      <span>{patient.id}</span>
                    </div>
                  </td>

                  <td>{patient.age}</td>

                  <td>{patient.department}</td>

                  <td>
                    <div className={`status ${patient.status.toLowerCase()}`}>
                      {patient.status}
                    </div>
                  </td>

                  <td>
                    <div className="risk">
                      <div className="risk__bar">
                        <div
                          className="risk__fill"
                          style={{
                            width: `${patient.risk}%`,
                          }}
                        />
                      </div>

                      <span>{patient.risk}</span>
                    </div>
                  </td>

                  <td>{patient.admitted}</td>

                  <td>{patient.physician}</td>

                </tr>
              ))}

            </tbody>

          </table>

        </div>

      ) : (

        /* GRID VIEW */
<div className="patients__grid">

  {patients.map((patient, index) => (

    <div className="patientCard" key={index}>

      <div className="patientCard__top">

        <div
          className={`patientCard__avatar ${patient.status.toLowerCase()}`}
        >
          {patient.name
            .split(" ")
            .map((n) => n[0])
            .join("")}
        </div>

        <div className="patientCard__header">

          <h3>{patient.name}</h3>

          <span>{patient.id}</span>

          <div
            className={`status ${patient.status.toLowerCase()}`}
          >
            {patient.status}
          </div>

        </div>

      </div>

      <div className="patientCard__info">

        <div className="info__item">
          <label>Age / Sex</label>
          <strong>{patient.age}</strong>
        </div>

        <div className="info__item">
          <label>Department</label>
          <strong>{patient.department}</strong>
        </div>

        <div className="info__item">
          <label>Admitted</label>
          <strong>{patient.admitted}</strong>
        </div>

        <div className="info__item">
          <label>Physician</label>
          <strong>{patient.physician}</strong>
        </div>

      </div>

      <div className="patientCard__footer">

        <div className="risk">

          <div className="risk__bar">
            <div
              className="risk__fill"
              style={{
                width: `${patient.risk}%`,
                background:
                  patient.risk > 70
                    ? "#dc2626"
                    : patient.risk > 40
                    ? "#d97706"
                    : "#16a34a",
              }}
            />
          </div>

          <span>Risk {patient.risk}</span>

        </div>

        <a href="/" className="viewBtn">
          View →
        </a>

      </div>

    </div>
  ))}

</div>

      )}

    </div>
  );
};
export default Patient_Management;
