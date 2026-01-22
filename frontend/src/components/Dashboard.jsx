import React, { useEffect, useState } from 'react'
import AppLayout from '../layouts/layout'
import { useDispatch, useSelector } from 'react-redux'
import { getTasks, createTask, deleteTask, updateTask } from '../store/slices/taskSlice';

const Dashboard = () => {
  const dispatch = useDispatch();
  const tasks = useSelector(store => store.task.tasks);
  console.log("taskssss", tasks);

  const [showModal, setShowModal] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("");
  const [isUpdating , setIsUpdating] = useState(false);

  // Fetch all tasks
  const getAllTasks = async () => {
    await dispatch(getTasks());
  }

  useEffect(() => {
    getAllTasks();
  }, [])

  // Add new task
  const handleSubmit = async (e) => {
    e.preventDefault();
    if(isUpdating){
      await dispatch(updateTask({id:isUpdating ,title, description, status }));
    }else{
      await dispatch(createTask({ title, description }));
    }
    
    setShowModal(false);
    setTitle("");
    setDescription("");
    setIsUpdating(null);
    getAllTasks();
  }

  // Delete task
  const handleDelete = async (id) => {
    await dispatch(deleteTask(id));
    getAllTasks();
  }


  const handleUpdate = (data) => {
    setTitle(data?.title);
    setDescription(data?.description);
    setIsUpdating(data?._id);
    setStatus(data?.status);
    setShowModal(true);
  }

  return (
    <AppLayout>
      <div style={{ padding: "20px" }}>
        {/* Add Task Button */}
        <button onClick={() => setShowModal(true)} style={styles.addButton}>
          Add Task
        </button>

        {/* Task List */}
        <div style={{ marginTop: "20px" }}>
          {tasks?.length > 0 ? (
            tasks.map(task => (
              <div key={task._id} style={styles.card}>
                <div style={styles.header}>
                  <h4>{task.title}</h4>
                  {/* Delete button */}
                 <div className='flex gap-5'>
                 <span 
                    style={styles.delete}
                    onClick={() => handleDelete(task._id)}
                  >
                    ❌
                  </span>
                  <span 
                    style={styles.delete}
                    onClick={() => handleUpdate(task)}
                  >
                    update
                  </span>
                 </div>
                </div>

                <p>{task.description}</p>

                {/* Status badge */}
                <span 
                  style={{
                    ...styles.status,
                    background: task.status === "completed" ? "#4caf50" : "#ff9800"
                  }}
                >
                  {task.status}
                </span>
              </div>
            ))
          ) : (
            <p>No tasks available</p>
          )}
        </div>

        {/* Modal */}
        {showModal && (
          <div style={styles.overlay}>
            <div style={styles.modal}>
              <h3>Add Task</h3>
              <form onSubmit={handleSubmit}>
                <input
                  type="text"
                  placeholder="Title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                  style={styles.input}
                />
                <br />

                <textarea
                  placeholder="Description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  required
                  style={styles.textarea}
                />
                <br />
                
               {isUpdating && <select value={status} onChange={(e) => setStatus(e.target.value)}>
                  <option value="pending">Pending</option>
                  <option value="completed">Completed</option>
                </select>}
                <br/>

                <div style={{ marginTop: "10px" }}>
                  <button type="submit" style={styles.saveButton}>Save</button>
                  <button 
                    type="button" 
                    onClick={() => setShowModal(false)} 
                    style={styles.cancelButton}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  )
}

export default Dashboard;

// Inline styles
const styles = {
  addButton: {
    padding: "8px 16px",
    background: "#1976d2",
    color: "#fff",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer"
  },
  overlay: {
    position: "fixed",
    top: 0, left: 0, right: 0, bottom: 0,
    background: "rgba(0,0,0,0.5)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1000
  },
  modal: {
    background: "#fff",
    padding: "20px",
    width: "300px",
    borderRadius: "8px"
  },
  input: {
    width: "100%",
    padding: "8px",
    margin: "5px 0"
  },
  textarea: {
    width: "100%",
    padding: "8px",
    margin: "5px 0",
    resize: "vertical"
  },
  saveButton: {
    padding: "6px 12px",
    background: "#4caf50",
    color: "#fff",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
    marginRight: "10px"
  },
  cancelButton: {
    padding: "6px 12px",
    background: "#f44336",
    color: "#fff",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer"
  },
  card: {
    border: "1px solid #ddd",
    padding: "10px",
    marginBottom: "10px",
    borderRadius: "6px",
    position: "relative"
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  },
  delete: {
    cursor: "pointer",
    fontSize: "16px"
  },
  status: {
    padding: "3px 8px",
    color: "#fff",
    borderRadius: "4px",
    fontSize: "12px"
  }
};
