import React, { useState } from "react";
import styles from "./ClassSchedule.module.css";
import { weeklySchedule } from "../../data/teacherMockData";
import { ClassScheduleHeader } from "./ClassScheduleHeader";
import { ClassScheduleDayTabs } from "./ClassScheduleDayTabs";
import { ClassScheduleGrid } from "./ClassScheduleGrid";
import { ClassScheduleList } from "./ClassScheduleList";
import { getUTCWeekday } from "../../../../utils/dateTime";

const days = Object.keys(weeklySchedule);

export const ClassSchedule = () => {
  const todayName = getUTCWeekday();
  const [selectedDay, setSelectedDay] = useState(
    days.includes(todayName) ? todayName : "Monday",
  );
  const [view, setView] = useState("grid");
  const [completed, setCompleted] = useState({});

  const currentClasses = weeklySchedule[selectedDay];

  const toggleComplete = (id) => {
    setCompleted((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const completedCount = currentClasses.filter((c) => completed[c.id]).length;

  return (
    <div className={styles.container}>
      <ClassScheduleHeader
        completedCount={completedCount}
        total={currentClasses.length}
        view={view}
        onViewChange={setView}
      />
      <ClassScheduleDayTabs
        days={days}
        selectedDay={selectedDay}
        onDayChange={setSelectedDay}
      />
      {view === "grid" ? (
        <ClassScheduleGrid
          classes={currentClasses}
          completed={completed}
          onToggleComplete={toggleComplete}
        />
      ) : (
        <ClassScheduleList
          classes={currentClasses}
          completed={completed}
          onToggleComplete={toggleComplete}
        />
      )}
    </div>
  );
};

export default ClassSchedule;
