import { useEffect, useState } from "react";
import { supabase } from "./supabase-client";

interface Task {
  id: number;
  title: string;
  description: string;
  completed: boolean;
  created_at?: string; // Optional, if you want to track creation time
}
function App() {
  useEffect(() => {
    fetchTasks();
  }, []);

  const [tasks, setTasks] = useState<Task[]>([]);
  const [taskInput, setTaskInput] = useState("");
  const [taskDesc, setTaskDesc] = useState("");

  const fetchTasks = async () => {
    const { data, error } = await supabase.from("tasks").select("*").order("created_at", { ascending: false });
    if (error) {
      console.error("Error fetching tasks:", error);
      return;
    }
    console.log("Fetched tasks:", data);
    setTasks(data);
  };

  const handleAddTask = async (e: any) => {
    e.preventDefault();
    if (!taskInput.trim()) return;
    const newTask = {
      id: Date.now(),
      title: taskInput,
      description: taskDesc,
      completed: false,
    };
    const { error, data } = await supabase.from("tasks").insert(newTask).single();
    console.log("Data:", data);
    if (error) {
      console.error("Error adding task:", error);
      return;
    }
    setTasks([newTask, ...tasks]);
    setTaskInput("");
    setTaskDesc("");
  };

  const handleToggle = (id: number) => {
    console.log({ completed: !tasks.find((task) => task.id === id)?.completed })
    supabase
      .from("tasks")
      .update({ completed: !tasks.find((task) => task.id === id)?.completed })
      .eq("id", id)
      .then(({ error }) => {
        if (error) {
          console.error("Error toggling task:", error);
        } else {
          console.log("Task toggled successfully");
        }
      });
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const handleDelete = (id: number) => {
    supabase.from("tasks").delete().eq("id", id).then(({ error }) => {
      if (error) {
        console.error("Error deleting task:", error);
      } else {
        console.log("Task deleted successfully");
      }
    });
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const handleClearAll = () => {
    supabase.from("tasks").delete().neq("id", 0).then(({ error }) => {
      if (error) {
        console.error("Error clearing tasks:", error);
      } else {
        console.log("All tasks cleared successfully");
      }
    });
    setTasks([]);
  };

  return (
    <div className="min-h-screen bg-gray-100 text-gray-800 flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white p-6 rounded-xl shadow-xl border border-gray-200">
        <h1 className="text-3xl font-bold mb-6 text-center flex items-center justify-center gap-2 text-gray-700">
          📝 To-Do List
        </h1>

        <form onSubmit={handleAddTask} className="mb-4 gap-2 justify center flex flex-col">
          <input
            type="text"
            value={taskInput}
            onChange={(e) => setTaskInput(e.target.value)}
            placeholder="What's next?"
            className="flex-grow p-2 rounded-md border border-gray-300"
          /><br />
          <input
            type="text"
            value={taskDesc}
            onChange={(e) => setTaskDesc(e.target.value)}
            placeholder="What's description?"
            className="flex-grow p-2 rounded-md border border-gray-300"
          /><br />
          <button
            type="submit"
            className="bg-blue-600 text-white hover:bg-blue-700 px-4 py-2 rounded-md"
          >
            Add
          </button>
        </form>

        <button
          onClick={handleClearAll}
          className="text-sm mb-4 bg-red-500 text-white px-3 py-1 rounded-md hover:bg-red-600"
        >
          Clear All
        </button>

        <ul className="space-y-3 max-h-60 overflow-y-auto">
          {tasks.map((task) => (
            <li
              key={task.id}
              className="flex justify-between items-center bg-gray-50 p-3 rounded-md border border-gray-200"
            >
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => handleToggle(task.id)}
                  className="accent-blue-600"
                />
                <span
                  className={`${task.completed ? "line-through text-gray-400" : ""
                    }`}
                >
                  {task.title}
                </span>
              </div>
              <button
                onClick={() => handleDelete(task.id)}
                className="text-red-500 hover:text-red-700"
              >
                ✖
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;
