
import { useEffect, useState } from "react";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import {
  getTasks,
  addTask,
  updateTask,
  deleteTask,
  loginUser,
  registerUser
} from "./services/taskService";
import "./App.css";

function App() {
  const [token, setToken] = useState(
    () => localStorage.getItem("taskmateToken")
  );

  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("taskmateUser")) || null;
    } catch {
      return null;
    }
  });

  const [authPage, setAuthPage] = useState("login");

  const [authData, setAuthData] = useState({
    name: "",
    email: "",
    password: ""
  });

  const [authError, setAuthError] = useState("");
  const [authLoading, setAuthLoading] = useState(false);

  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const [profile, setProfile] = useState({
    name: user?.name || "",
    email: user?.email || ""
  });

  const loadTasks = async () => {
    try {
      setError("");
      const data = await getTasks();
      setTasks(Array.isArray(data) ? data : data.tasks || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token && user) {
      loadTasks();
    } else {
      setTasks([]);
      setLoading(false);
    }
  }, [token, user]);

  const handleAuthChange = (e) => {
    setAuthData({
      ...authData,
      [e.target.name]: e.target.value
    });
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!authData.email.trim() || !authData.password.trim()) {
      setAuthError("Please fill all the fields");
      return;
    }

    try {
      setAuthLoading(true);
      setAuthError("");

      const data = await loginUser({
        email: authData.email.trim(),
        password: authData.password
      });

      localStorage.setItem("taskmateToken", data.token);
      localStorage.setItem("taskmateUser", JSON.stringify(data.user));

      setToken(data.token);
      setUser(data.user);

      setProfile({
        name: data.user.name,
        email: data.user.email
      });

      setAuthData({
        name: "",
        email: "",
        password: ""
      });
    } catch (err) {
      setAuthError(err.message);
    } finally {
      setAuthLoading(false);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    if (
      !authData.name.trim() ||
      !authData.email.trim() ||
      !authData.password.trim()
    ) {
      setAuthError("Please fill all the fields");
      return;
    }

    if (authData.password.length < 8) {
      setAuthError("Password must contain at least 8 characters");
      return;
    }

    try {
      setAuthLoading(true);
      setAuthError("");

      await registerUser({
        name: authData.name.trim(),
        email: authData.email.trim(),
        password: authData.password
      });

      setAuthPage("login");

      setAuthData({
        name: "",
        email: "",
        password: ""
      });

      alert("Registration successful! Please log in.");
    } catch (err) {
      setAuthError(err.message);
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("taskmateToken");
    localStorage.removeItem("taskmateUser");

    setToken(null);
    setUser(null);
    setTasks([]);
    setAuthPage("login");
    setLoading(false);
    setError("");

    setProfile({
      name: "",
      email: ""
    });
  };

  const handleAdd = async (task) => {
    try {
      setError("");
      await addTask(task);
      await loadTasks();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleToggle = async (id) => {
    try {
      setError("");
      await updateTask(id);
      await loadTasks();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async (id) => {
    try {
      setError("");
      await deleteTask(id);
      await loadTasks();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleProfileSave = (e) => {
    e.preventDefault();

    if (!profile.name.trim()) {
      alert("Please enter your name");
      return;
    }

    const updatedProfile = {
      name: profile.name.trim(),
      email: profile.email.trim()
    };

    setProfile(updatedProfile);

    const updatedUser = {
      ...user,
      name: updatedProfile.name,
      email: updatedProfile.email
    };

    setUser(updatedUser);
    localStorage.setItem("taskmateUser", JSON.stringify(updatedUser));

    alert("Profile updated successfully!");
  };

  const completed = tasks.filter((task) => task.completed).length;
  const pending = tasks.length - completed;

  const progress = tasks.length
    ? Math.round((completed / tasks.length) * 100)
    : 0;

  const filteredTasks = tasks.filter((task) => {
    const matchesFilter =
      filter === "All" ||
      (filter === "Pending" && !task.completed) ||
      (filter === "Completed" && task.completed);

    const matchesSearch =
      task.title.toLowerCase().includes(search.toLowerCase()) ||
      (task.description || "").toLowerCase().includes(search.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric"
  });

  const studentInitial = profile.name.trim()
    ? profile.name.trim().charAt(0).toUpperCase()
    : "S";

  if (!token || !user) {
    return (
      <div className="auth-page">
        <div className="auth-brand">
          <div className="brand-icon">T</div>
          <h1>TaskMate</h1>
          <p>Your personal student productivity workspace.</p>
        </div>

        <div className="auth-card">
          <div className="auth-symbol">✦</div>

          <h2>
            {authPage === "login"
              ? "Welcome Back!"
              : "Create Your Account"}
          </h2>

          <p className="auth-subtitle">
            {authPage === "login"
              ? "Log in to manage your daily tasks."
              : "Register to start organizing your tasks."}
          </p>

          <form
            onSubmit={
              authPage === "login"
                ? handleLogin
                : handleRegister
            }
          >
            {authPage === "register" && (
              <>
                <label>Full Name</label>
                <input
                  type="text"
                  name="name"
                  placeholder="Enter your full name"
                  value={authData.name}
                  onChange={handleAuthChange}
                  required
                  maxLength="60"
                />
              </>
            )}

            <label>Email Address</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={authData.email}
              onChange={handleAuthChange}
              required
            />

            <label>Password</label>
            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              value={authData.password}
              onChange={handleAuthChange}
              required
              minLength="8"
            />

            {authError && <p className="error">{authError}</p>}

            <button
              className="auth-submit"
              type="submit"
              disabled={authLoading}
            >
              {authLoading
                ? "Please wait..."
                : authPage === "login"
                  ? "Login"
                  : "Create Account"}
            </button>
          </form>

          <p className="auth-switch">
            {authPage === "login"
              ? "Don't have an account?"
              : "Already have an account?"}

            <button
              type="button"
              onClick={() => {
                setAuthPage(
                  authPage === "login" ? "register" : "login"
                );
                setAuthError("");
                setAuthData({
                  name: "",
                  email: "",
                  password: ""
                });
              }}
            >
              {authPage === "login" ? "Register" : "Login"}
            </button>
          </p>

          <p className="auth-footer">TaskMate © 2026</p>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-layout">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">T</div>
          <span>TaskMate</span>
        </div>

        <p className="nav-label">WORKSPACE</p>

        <nav className="sidebar-nav">
          <a href="#dashboard" className="nav-link active">
            <span>▦</span> Dashboard
          </a>

          <a href="#tasks" className="nav-link">
            <span>☷</span> My Tasks
          </a>

          <a href="#profile" className="nav-link">
            <span>♙</span> My Profile
          </a>
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-help">
            <div className="help-icon">✦</div>
            <h4>Stay productive!</h4>
            <p>Small steps lead to big achievements.</p>
          </div>

          <p className="sidebar-footer">TaskMate © 2026</p>
        </div>
      </aside>

      <main className="main-content" id="dashboard">
        <div className="topbar">
          <div>
            <p className="top-date">{today}</p>
            <h2>My Dashboard</h2>
          </div>

          <div className="profile-chip">
            <div className="avatar">{studentInitial}</div>

            <div className="profile-details">
              <strong>{profile.name}</strong>
              <span>Student</span>
            </div>

            <button className="logout-btn" onClick={handleLogout}>
              Logout
            </button>
          </div>
        </div>

        <section className="welcome-banner">
          <div>
            <span className="welcome-tag">YOUR PERSONAL WORKSPACE</span>
            <h1>Welcome back, {profile.name}! 👋</h1>
            <p>
              Stay organized, manage your tasks and achieve your goals.
            </p>
          </div>

          <div className="welcome-decoration">✦</div>
        </section>

        <section className="stats">
          <div className="stat-card">
            <div className="stat-top">
              <span>Total Tasks</span>
              <div className="stat-icon purple-icon">☷</div>
            </div>
            <h2>{tasks.length}</h2>
            <p>Tasks in your workspace</p>
          </div>

          <div className="stat-card">
            <div className="stat-top">
              <span>Pending Tasks</span>
              <div className="stat-icon orange-icon">◷</div>
            </div>
            <h2>{pending}</h2>
            <p>Tasks waiting for you</p>
          </div>

          <div className="stat-card">
            <div className="stat-top">
              <span>Completed Tasks</span>
              <div className="stat-icon green-icon">✓</div>
            </div>
            <h2>{completed}</h2>
            <p>Tasks successfully finished</p>
          </div>
        </section>

        <section className="progress-panel">
          <div className="progress-heading">
            <div>
              <h3>Your Progress</h3>
              <p>Keep going! Every completed task counts.</p>
            </div>
            <strong>{progress}%</strong>
          </div>

          <div className="progress-track">
            <div
              className="progress-fill"
              style={{ width: `${progress}%` }}
            ></div>
          </div>

          <div className="progress-caption">
            <span>{completed} completed</span>
            <span>{tasks.length} total tasks</span>
          </div>
        </section>

        <section className="content-grid">
          <div className="panel add-panel">
            <div className="section-heading">
              <div className="section-icon">＋</div>
              <div>
                <h3>Create a Task</h3>
                <p>Add something you want to accomplish.</p>
              </div>
            </div>

            <TaskForm onAdd={handleAdd} />
          </div>

          <div className="panel task-panel" id="tasks">
            <div className="task-heading">
              <div>
                <h3>My Tasks</h3>
                <p>Manage your daily activities.</p>
              </div>
              <span className="task-count">
                {filteredTasks.length} tasks
              </span>
            </div>

            <input
              className="task-search"
              type="search"
              placeholder="Search tasks by title or description..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <div className="filters">
              {["All", "Pending", "Completed"].map((item) => (
                <button
                  key={item}
                  className={filter === item ? "active" : ""}
                  onClick={() => setFilter(item)}
                >
                  {item}
                </button>
              ))}
            </div>

            {error && <p className="error">{error}</p>}

            {loading ? (
              <p className="loading-text">Loading your tasks...</p>
            ) : (
              <TaskList
                tasks={filteredTasks}
                onToggle={handleToggle}
                onDelete={handleDelete}
              />
            )}
          </div>
        </section>

        <section className="panel profile-panel" id="profile">
          <div className="section-heading">
            <div className="section-icon">♙</div>
            <div>
              <h3>My Profile</h3>
              <p>Manage your student information.</p>
            </div>
          </div>

          <div className="profile-preview">
            <div className="profile-large-avatar">{studentInitial}</div>
            <div>
              <h3>{profile.name}</h3>
              <p>TaskMate Student</p>
            </div>
          </div>

          <form className="profile-form" onSubmit={handleProfileSave}>
            <label>Full Name</label>
            <input
              type="text"
              value={profile.name}
              onChange={(e) =>
                setProfile({ ...profile, name: e.target.value })
              }
              placeholder="Enter your full name"
              required
              maxLength="60"
            />

            <label>Email Address</label>
            <input
              type="email"
              value={profile.email}
              onChange={(e) =>
                setProfile({ ...profile, email: e.target.value })
              }
              placeholder="Enter your email address"
              required
            />

            <button type="submit">Save Profile</button>
          </form>
        </section>

        <footer className="main-footer">
          Made with care for productive students.
          <span> ♥ </span>
          TaskMate
        </footer>
      </main>
    </div>
  );
}

export default App;
