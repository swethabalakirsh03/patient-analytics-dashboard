// ChartsSection.tsx

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from "recharts";

import "./ChartsSection.scss";

const admissionData = [
  { name: "Mar 3", inpatient: 32, outpatient: 18 },
  { name: "Mar 10", inpatient: 40, outpatient: 22 },
  { name: "Mar 17", inpatient: 35, outpatient: 20 },
  { name: "Mar 24", inpatient: 48, outpatient: 24 },
  { name: "Mar 31", inpatient: 44, outpatient: 26 },
  { name: "Apr 7", inpatient: 52, outpatient: 28 },
  { name: "Apr 14", inpatient: 46, outpatient: 25 },
  { name: "Apr 21", inpatient: 55, outpatient: 30 },
];

const departmentData = [
  { name: "Cardiology", value: 49, color: "#25634d" },
  { name: "Neurology", value: 37, color: "#2d7b69" },
  { name: "Oncology", value: 30, color: "#2f4dbf" },
  { name: "Orthopedics", value: 20, color: "#b35a00" },
  { name: "Other", value: 11, color: "#d8d2cb" },
];

const ChartsSection = () => {
  return (
    <div className="dashboard__charts">

      {/* LEFT CHART */}
      <div className="chart chart--large">

        <div className="chart__header">
          <div>
            <h3>Weekly Admissions</h3>
            <p>Inpatient vs outpatient — last 8 weeks</p>
          </div>

          <div className="legend">
            <span>
              <div className="dot green"></div>
              Inpatient
            </span>

            <span>
              <div className="dot light"></div>
              Outpatient
            </span>
          </div>
        </div>

        <ResponsiveContainer width="100%" height={260}>
          <AreaChart data={admissionData}>
            <XAxis
              dataKey="name"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12, fill: "#9b938c" }}
            />

            <Tooltip />

            <Area
              type="monotone"
              dataKey="inpatient"
              stroke="#25634d"
              fill="#dcebe4"
              strokeWidth={3}
            />

            <Area
              type="monotone"
              dataKey="outpatient"
              stroke="#9ec9b2"
              fill="#edf5f1"
              strokeWidth={3}
            />
          </AreaChart>
        </ResponsiveContainer>

      </div>

      {/* RIGHT CHART */}
      <div className="chart chart--small">

        <div className="chart__header">
          <div>
            <h3>Department Load</h3>
            <p>Current patient distribution</p>
          </div>
        </div>

        <div className="department">

          <div className="pie__wrapper">

            <ResponsiveContainer width={150} height={150}>
              <PieChart>
                <Pie
                  data={departmentData}
                  innerRadius={45}
                  outerRadius={65}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {departmentData.map((entry, index) => (
                    <Cell
                      key={index}
                      fill={entry.color}
                    />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>

            <div className="pie__center">
              <h4>147</h4>
              <span>patients</span>
            </div>

          </div>

          <div className="department__list">

            {departmentData.map((item, index) => (
              <div className="item" key={index}>

                <div className="left">
                  <div
                    className="dot"
                    style={{ background: item.color }}
                  ></div>

                  {item.name}
                </div>

                <strong>{item.value}</strong>

              </div>
            ))}

          </div>

        </div>

      </div>

    </div>
  );
};

export default ChartsSection;