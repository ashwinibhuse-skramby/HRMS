import React from "react";
import "./style.css";
 
interface StatCardProps {
  icon: string;
  title: string;
  value: string;
  change: string;
  trend: "up" | "down";
  updated: string;
  onClick?: () => void;
}
 
interface StatsCardsProps {
  onEmployeeCardClick?: () => void;
}
 
const StatCard: React.FC<StatCardProps> = ({
  icon,
  title,
  value,
  change,
  trend,
  updated,
  onClick,
}) => (
  <div
    className="statCard"
    onClick={onClick}
    style={{ cursor: onClick ? "pointer" : "default" }}
  >
    <div className="statCardHeader">
      <div className="statCardLeft">
        <span className="statIcon">{icon}</span>
        <span className="statTitle">{title}</span>
      </div>
      <span className={`trendIcon ${trend === "up" ? "trendUp" : "trendDown"}`}>
        {trend === "up" ? "↗" : "↘"}
      </span>
    </div>
    <div className="statValue">{value}</div>
    <div className="statFooter">
      <span
        className={`statBadge ${
          trend === "up" ? "statBadgeUp" : "statBadgeDown"
        }`}
      >
        {change}
      </span>
      <span className="statUpdate">{updated}</span>
    </div>
  </div>
);
 
const StatsCards: React.FC<StatsCardsProps> = ({ onEmployeeCardClick }) => {
  return (
    <div className="statsGrid">
      <div className="row flex-wrap mx-auto justify-content-evenly">
        <div className="col-md-6 mt-2">
          <StatCard
            icon="👥"
            title="Total Employee"
            value="560"
            change="+3%"
            trend="up"
            updated="Update July 16, 2025"
            onClick={onEmployeeCardClick}
          />
        </div>
 
        <div className="col-md-6 mt-2">
          <StatCard
            icon="📋"
            title="Total Applicant"
            value="1050"
            change="+5%"
            trend="up"
            updated="Update July 16, 2025"
          />
        </div>
 
        <div className="col-md-6 mt-3">
          <StatCard
            icon="📅"
            title="Today Attendance"
            value="470"
            change="+3%"
            trend="down"
            updated="Update July 16, 2025"
          />
        </div>
        <div className="col-md-6 mt-3">
          <StatCard
            icon="💼"
            title="Total Projects"
            value="250"
            change="+10%"
            trend="up"
            updated="Update July 16, 2025"
          />
        </div>
      </div>
    </div>
  );
};
 
export default StatsCards;
 