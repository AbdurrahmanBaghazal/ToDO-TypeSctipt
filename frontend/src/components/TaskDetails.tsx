import formatDistanceToNow from "date-fns/formatDistanceToNow";
import isToday from "date-fns/isToday";
import isTomorrow from "date-fns/isTomorrow";
import format from "date-fns/format";
import { useTasksContext } from "../hooks/useTasksContext";
import type { Task } from "../types/task";

const API = import.meta.env.VITE_API_URL;

const TaskDetails = ({ task }: { task: Task }) => {
  const { dispatch } = useTasksContext();

  const handleDelete = async () => {
    const response = await fetch(`${API}/api/tasks/${task._id}`, {
      method: "DELETE",
    });

    const json: Task | { error: string } = await response.json();

    if (response.ok) {
      dispatch({ type: "DELETE_TASK", payload: json as Task });
    }
  };

  const handleToggleCompleted = async () => {
    const response = await fetch(`${API}/api/tasks/${task._id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ completed: !task.completed }),
    });

    const json: Task | { error: string } = await response.json();

    if (response.ok) {
      dispatch({ type: "UPDATE_TASK", payload: json as Task });
    }
  };

  const startDate = task.start_date ? new Date(task.start_date) : null;
  const endDate = task.end_date ? new Date(task.end_date) : null;

  const formatStartDate = () => {
    if (!startDate) return "N/A";
    if (isToday(startDate)) return "Today";
    return format(startDate, "dd MMM yyyy");
  };

  const formatEndDate = () => {
    if (!endDate) return "N/A";
    if (isTomorrow(endDate)) return "Tomorrow";
    return format(endDate, "dd MMM yyyy");
  };

  return (
    <div className={`task-details ${task.completed ? "completed" : ""}`}>
      <h4>{task.title}</h4>
      <p>Description: {task.description}</p>
      <p>Start Date: {formatStartDate()}</p>
      <p>End Date: {formatEndDate()}</p>
      <small>{formatDistanceToNow(new Date(task.createdAt), { addSuffix: true })}</small>

      <div className="task-actions">
        <button className="ghost-button" onClick={handleToggleCompleted}>
          {task.completed ? "Undo" : "Done"}
        </button>
        <button className="delete-button" onClick={handleDelete}>
          Delete
        </button>
      </div>
    </div>
  );
};

export default TaskDetails;
