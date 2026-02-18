import "./TodayTask.css";

interface TodayTaskType {
  id: number;
  title: string;
  status?: string;
  date?: string;
  assignee: string;
}

const tasks: TodayTaskType[] = [
  {
    id: 1,
    title:
      "Wireframing the [Customer Service] Export customer feedback tickets function",
    status: "Overdue",
    date: "12/04/2022",
    assignee: "Katie Pham",
  },
  {
    id: 2,
    title:
      "Create a Data studio Dashboard to tracking mobile app events",
    status: "Due Today",
    date: "27/03/2022",
    assignee: "Me",
  },
  {
    id: 3,
    title: "Send monthly report to Product Director",
    date: "-",
    assignee: "Katie Pham",
  },
  {
    id: 4,
    title:
      "Create a Data studio Dashboard to tracking mobile app events",
    status: "Due Today",
    date: "-",
    assignee: "Katie Pham",
  },
  {
    id: 5,
    title:
      "Sprint 26 planning - Create local database for mobile app user and support export to xlsx",
    status: "Overdue",
    date: "28/03/2022",
    assignee: "Katie Pham",
  },
];

const TodayTask = () => {
  return (
    <div className="task">
      <h3 className="task-title">TODAY TASK</h3>
      <div className="add-task">+ Add a task</div>

      {tasks.map((task) => (
        <div key={task.id} className="task-row">
          <div className="left">
            <input type="checkbox" />
            <span className="task-text">{task.title}</span>
            {task.status && (
              <span className={`badge ${task.status.replace(" ", "")}`}>
                {task.status}
              </span>
            )}
          </div>

          <div className="right">
            <span className="date">{task.date || "-"}</span>
            <span className="assignee">{task.assignee}</span>
            <span className="star">⭐</span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TodayTask;