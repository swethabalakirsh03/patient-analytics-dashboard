import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
  PieChart,
  Pie,
} from "recharts";

import "./AnalyticsCharts.scss";

const monthlyData = [
  { month: "May", value: 220 },
  { month: "Jun", value: 245 },
  { month: "Jul", value: 195 },
  { month: "Aug", value: 270 },
  { month: "Sep", value: 232 },
  { month: "Oct", value: 276 },
  { month: "Nov", value: 210 },
  { month: "Dec", value: 252 },
  { month: "Jan", value: 238 },
  { month: "Feb", value: 260 },
  { month: "Mar", value: 284 },
  { month: "Apr", value: 305 },
];

const departmentData = [
  { name: "Cardiology", value: 91, color: "#2d7b69" },
  { name: "Neurology", value: 84, color: "#2d7b69" },
  { name: "Oncology", value: 76, color: "#d97706" },
  { name: "Orthopedics", value: 95, color: "#2d7b69" },
  { name: "Pediatrics", value: 98, color: "#2d7b69" },
  { name: "Psychiatry", value: 72, color: "#2f4dbf" },
];

const occupancyData = [
  { value: 68, color: "#2d7b69" },
  { value: 32, color: "#e5dfd7" },
];

const riskData = [
  {
    title: "Low Risk",
    patients: "1,412 patients (57%)",
    width: "57%",
    color: "#16a34a",
  },
  {
    title: "Moderate Risk",
    patients: "743 patients (30%)",
    width: "30%",
    color: "#d97706",
  },
  {
    title: "High Risk",
    patients: "326 patients (13%)",
    width: "13%",
    color: "#dc2626",
  },
];

const AnalyticsCharts = () => {
  return (
    <div className="analytics">

      {/* TOP CHART */}
      <div className="analytics__card analytics__top">

        <div className="card__header">
          <div>
            <h3>Monthly Patient Volume Trend</h3>
            <p>
              12-month rolling — admissions, discharges, transfers
            </p>
          </div>
        </div>

     <ResponsiveContainer width="100%" height={180}>
  <BarChart
    data={monthlyData}
    barSize={42}
    margin={{
      top: 10,
      right: 10,
      left: -20,
      bottom: 0,
    }}
  >

    {/* GRID LINES */}
    <CartesianGrid
      strokeDasharray="3 3"
      vertical={false}
      stroke="#ebe6df"
    />

    {/* Y AXIS */}
    <YAxis
      axisLine={false}
      tickLine={false}
      tick={{ fontSize: 11, fill: "#9b938c" }}
    />

    {/* X AXIS */}
    <XAxis
      dataKey="month"
      axisLine={false}
      tickLine={false}
      tick={{ fontSize: 11, fill: "#9b938c" }}
    />

    <Tooltip />

    <Bar
      dataKey="value"
      radius={[5, 5, 0, 0]}
    >
      {monthlyData.map((entry, index) => (
        <Cell
          key={index}
          fill={
            index === monthlyData.length - 1
              ? "#184d3d"
              : "#4f8f7b"
          }
        />
      ))}
    </Bar>

  </BarChart>
</ResponsiveContainer>
      </div>

      {/* BOTTOM */}
      <div className="analytics__bottom">

        {/* LEFT */}
        <div className="analytics__card">

          <div className="card__header">
            <div>
              <h3>Outcome by Department</h3>
              <p>Recovery success rates</p>
            </div>
          </div>

          <div className="department">

            {departmentData.map((item, index) => (
              <div className="department__item" key={index}>

                <span className="label">{item.name}</span>

                <div className="progress">
                  <div
                    className="progress__fill"
                    style={{
                      width: `${item.value}%`,
                      background: item.color,
                    }}
                  ></div>
                </div>

                <strong>{item.value}%</strong>

              </div>
            ))}

          </div>

        </div>

        {/* RIGHT */}
        <div className="analytics__card">

          <div className="card__header">
            <div>
              <h3>Risk Distribution</h3>
              <p>Current patient cohort</p>
            </div>
          </div>

          <div className="risk">

            {riskData.map((item, index) => (
              <div className="risk__item" key={index}>

                <div className="risk__top">
                  <span>{item.title}</span>
                  <strong>{item.patients}</strong>
                </div>

                <div className="risk__bar">
                  <div
                    className="risk__fill"
                    style={{
                      width: item.width,
                      background: item.color,
                    }}
                  ></div>
                </div>

              </div>
            ))}

          </div>

          <div className="divider"></div>

          {/* OCCUPANCY */}
          <div className="occupancy">

            <div className="occupancy__header">
              <h3>Bed Occupancy</h3>
            </div>

            <div className="occupancy__content">

              <div className="occupancy__chart">

                <ResponsiveContainer width={90} height={90}>
                  <PieChart>
                    <Pie
                      data={occupancyData}
                      innerRadius={28}
                      outerRadius={40}
                      dataKey="value"
                    >
                      {occupancyData.map((item, index) => (
                        <Cell
                          key={index}
                          fill={item.color}
                        />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>

                <div className="occupancy__center">
                  68%
                </div>

              </div>

              <div className="occupancy__info">
                <h4>340 of 500 beds occupied</h4>

                <p>ICU: 92% · Ward: 64%</p>

                <p>ER: 78% · OR: 55%</p>
              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
};

export default AnalyticsCharts;