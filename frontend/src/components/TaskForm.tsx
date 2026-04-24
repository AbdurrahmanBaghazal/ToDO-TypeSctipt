import { useState } from "react";
import { useTasksContext } from "../hooks/useTasksContext";
import type { Task, TaskFormData } from "../types/task";

const API = import.meta.env.VITE_API_URL;

interface ErrorResponse {
  error: string;
  emptyFields?: string[];
}

const TaskForm = () => {
  const { dispatch } = useTasksContext();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [start_date, setStartDate] = useState("");
  const [end_date, setEndDate] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [emptyFields, setEmptyFields] = useState<string[]>([]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const task: TaskFormData = { title, description, start_date, end_date };

    const response = await fetch(`${API}/api/tasks`, {
      method: "POST",
      body: JSON.stringify(task),
      headers: {
        "Content-Type": "application/json",
      },
    });

    const json: Task | ErrorResponse = await response.json();

    if (!response.ok) {
      setError((json as ErrorResponse).error ?? "Something went wrong");
      setEmptyFields((json as ErrorResponse).emptyFields ?? []);
      return;
    }

    setTitle("");
    setDescription("");
    setStartDate("");
    setEndDate("");
    setError(null);
    setEmptyFields([]);

    dispatch({ type: "CREATE_TASK", payload: json as Task });
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>Add a new Task</h3>

      <label>Task Title</label>
      <input
        type="text"
        onChange={(e) => setTitle(e.target.value)}
        value={title}
        className={emptyFields.includes("title") ? "error" : ""}
      />

      <label>Description</label>
      <input
        type="text"
        onChange={(e) => setDescription(e.target.value)}
        value={description}
        className={emptyFields.includes("description") ? "error" : ""}
      />

      <label>Start Date</label>
      <input
        type="date"
        onChange={(e) => setStartDate(e.target.value)}
        value={start_date}
        className={emptyFields.includes("start_date") ? "error" : ""}
      />

      <label>End Date</label>
      <input
        type="date"
        onChange={(e) => setEndDate(e.target.value)}
        value={end_date}
        className={emptyFields.includes("end_date") ? "error" : ""}
      />

      <button type="submit">Add Task</button>

      {error && <div className="error">{error}</div>}
    </form>
  );
};

export default TaskForm;
