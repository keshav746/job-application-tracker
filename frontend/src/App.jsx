// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import heroImg from './assets/hero.png'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <section id="center">
//         <div className="hero">
//           <img src={heroImg} className="base" width="170" height="179" alt="" />
//           <img src={reactLogo} className="framework" alt="React logo" />
//           <img src={viteLogo} className="vite" alt="Vite logo" />
//         </div>
//         <div>
//           <h1>Get started</h1>
//           <p>
//             Edit <code>src/App.jsx</code> and save to test <code>HMR</code>
//           </p>
//         </div>
//         <button
//           type="button"
//           className="counter"
//           onClick={() => setCount((count) => count + 1)}
//         >
//           Count is {count}
//         </button>
//       </section>

//       <div className="ticks"></div>

//       <section id="next-steps">
//         <div id="docs">
//           <svg className="icon" role="presentation" aria-hidden="true">
//             <use href="/icons.svg#documentation-icon"></use>
//           </svg>
//           <h2>Documentation</h2>
//           <p>Your questions, answered</p>
//           <ul>
//             <li>
//               <a href="https://vite.dev/" target="_blank">
//                 <img className="logo" src={viteLogo} alt="" />
//                 Explore Vite
//               </a>
//             </li>
//             <li>
//               <a href="https://react.dev/" target="_blank">
//                 <img className="button-icon" src={reactLogo} alt="" />
//                 Learn more
//               </a>
//             </li>
//           </ul>
//         </div>
//         <div id="social">
//           <svg className="icon" role="presentation" aria-hidden="true">
//             <use href="/icons.svg#social-icon"></use>
//           </svg>
//           <h2>Connect with us</h2>
//           <p>Join the Vite community</p>
//           <ul>
//             <li>
//               <a href="https://github.com/vitejs/vite" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#github-icon"></use>
//                 </svg>
//                 GitHub
//               </a>
//             </li>
//             <li>
//               <a href="https://chat.vite.dev/" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#discord-icon"></use>
//                 </svg>
//                 Discord
//               </a>
//             </li>
//             <li>
//               <a href="https://x.com/vite_js" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#x-icon"></use>
//                 </svg>
//                 X.com
//               </a>
//             </li>
//             <li>
//               <a href="https://bsky.app/profile/vite.dev" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#bluesky-icon"></use>
//                 </svg>
//                 Bluesky
//               </a>
//             </li>
//           </ul>
//         </div>
//       </section>

//       <div className="ticks"></div>
//       <section id="spacer"></section>
//     </>
//   )
// }

// export default App


// import "./App.css";

// function App() {
//   return (
//     <div className="app">
//       <h1>Job Application Tracker</h1>

//       <p>Track your job applications in one place.</p>
//     </div>
//   );
// }

// export default App;


import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

import Login from "./pages/Login";
import Register from "./pages/Register";
import ApplicationLift from "./components/ApplicationLift";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const API_URL = import.meta.env.VITE_API_URL;

function App() {
  // =========================
  // Authentication
  // =========================

  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("user");

    return savedUser ? JSON.parse(savedUser) : null;
  });

  const [showRegister, setShowRegister] = useState(false);

  // =========================
  // Jobs
  // =========================

  const [jobs, setJobs] = useState([]);

  const [formData, setFormData] = useState({
    company: "",
    jobTitle: "",
    status: "Applied",
    location: "",
    jobUrl: "",
    salary: "",
    applicationDate: "",
    notes: "",
  });

  const [editingJobId, setEditingJobId] = useState(null);

  // =========================
  // Search / Filter / Sort
  // =========================

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [sortOrder, setSortOrder] = useState("newest");

  // =========================
  // Loading / Error
  // =========================

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // =========================
  // Authentication Functions
  // =========================

  const handleLogin = (loggedInUser) => {
    setUser(loggedInUser);
    setShowRegister(false);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setUser(null);
    setJobs([]);
  };

  // =========================
  // Fetch Jobs
  // =========================

  const fetchJobs = async () => {
    try {
      setLoading(true);
      setError("");

      const token = localStorage.getItem("token");

      const response = await axios.get(`${API_URL}/api/jobs`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setJobs(response.data);
    } catch (error) {
      console.error("Error fetching jobs:", error);

      setError(
        error.response?.data?.message ||
          "Failed to load applications"
      );
    } finally {
      setLoading(false);
    }
  };

  // =========================
  // Fetch Jobs After Login
  // =========================

  useEffect(() => {
    if (user) {
      fetchJobs();
    }
  }, [user]);

  // =========================
  // Handle Form Input
  // =========================

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // =========================
  // Add / Update Job
  // =========================

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");

    // Frontend validation
    if (!formData.company.trim()) {
      setError("Company name is required");
      return;
    }

    if (!formData.jobTitle.trim()) {
      setError("Job title is required");
      return;
    }

    try {
      setLoading(true);

      const token = localStorage.getItem("token");

      if (editingJobId) {
        // Update existing job
        await axios.put(
          `${API_URL}/api/jobs/${editingJobId}`,
          formData,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
      } else {
        // Create new job
        await axios.post(
          `${API_URL}/api/jobs`,
          formData,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
      }

      // Reset form
      setFormData({
        company: "",
        jobTitle: "",
        status: "Applied",
        location: "",
        jobUrl: "",
        salary: "",
        applicationDate: "",
        notes: "",
      });

      setEditingJobId(null);

      // Refresh jobs
      await fetchJobs();
    } catch (error) {
      console.error("Save job error:", error);

      setError(
        error.response?.data?.message ||
          "Failed to save application"
      );
    } finally {
      setLoading(false);
    }
  };

  // =========================
  // Edit Job
  // =========================

  const handleEdit = (job) => {
    setEditingJobId(job._id);

    setFormData({
      company: job.company || "",
      jobTitle: job.jobTitle || "",
      status: job.status || "Applied",
      location: job.location || "",
      jobUrl: job.jobUrl || "",
      salary: job.salary || "",
      applicationDate: job.applicationDate
        ? job.applicationDate.split("T")[0]
        : "",
      notes: job.notes || "",
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // =========================
  // Cancel Edit
  // =========================

  const handleCancelEdit = () => {
    setEditingJobId(null);

    setFormData({
      company: "",
      jobTitle: "",
      status: "Applied",
      location: "",
      jobUrl: "",
      salary: "",
      applicationDate: "",
      notes: "",
    });

    setError("");
  };

  // =========================
  // Delete Job
  // =========================

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this application?"
    );

    if (!confirmDelete) {
      return;
    }

    try {
      setLoading(true);
      setError("");

      const token = localStorage.getItem("token");

      await axios.delete(
        `${API_URL}/api/jobs/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      await fetchJobs();
    } catch (error) {
      console.error("Delete job error:", error);

      setError(
        error.response?.data?.message ||
          "Failed to delete application"
      );
    } finally {
      setLoading(false);
    }
  };

  // =========================
  // Search / Filter / Sort
  // =========================

  const filteredJobs = jobs
    .filter((job) => {
      const search = searchTerm.toLowerCase();

      return (
        job.company.toLowerCase().includes(search) ||
        job.jobTitle.toLowerCase().includes(search)
      );
    })
    .filter((job) => {
      if (statusFilter === "All") {
        return true;
      }

      return job.status === statusFilter;
    })
    .sort((a, b) => {
      const dateA = new Date(a.applicationDate);
      const dateB = new Date(b.applicationDate);

      if (sortOrder === "newest") {
        return dateB - dateA;
      }

      return dateA - dateB;
    });

  // =========================
  // Dashboard Statistics
  // =========================

  const totalApplications = jobs.length;

  const appliedCount = jobs.filter(
    (job) => job.status === "Applied"
  ).length;

  const interviewCount = jobs.filter(
    (job) => job.status === "Interview"
  ).length;

  const selectedCount = jobs.filter(
    (job) => job.status === "Selected"
  ).length;

  const rejectedCount = jobs.filter(
    (job) => job.status === "Rejected"
  ).length;

  // =========================
  // Chart Data
  // =========================

  const chartData = [
    {
      status: "Applied",
      count: appliedCount,
    },
    {
      status: "Interview",
      count: interviewCount,
    },
    {
      status: "Selected",
      count: selectedCount,
    },
    {
      status: "Rejected",
      count: rejectedCount,
    },
  ];

  // =========================
  // Login / Register Screen
  // =========================

  if (!user) {
    if (showRegister) {
      return (
        <Register
          onShowLogin={() => setShowRegister(false)}
        />
      );
    }

    return (
      <Login
        onLogin={handleLogin}
        onShowRegister={() => setShowRegister(true)}
      />
    );
  }

  // =========================
  // Main Application
  // =========================

  return (
    <div className="app">

      {/* =========================
          Header
      ========================= */}

      <header>
        <div className="header-content">
          <h1>Job Application Tracker</h1>

          <p>
            Welcome, {user.name}
          </p>
        </div>

        <div className="header-actions">
          <button
            className="lift-nav-button"
            onClick={() =>
              document.getElementById("application-lift")?.scrollIntoView({
                behavior: "smooth",
                block: "start",
              })
            }
          >
            Application Lift ↓
          </button>
          <button onClick={handleLogout}>
            Logout
          </button>
        </div>
      </header>

      {/* =========================
          Error Message
      ========================= */}

      {error && (
        <p className="error-message">
          {error}
        </p>
      )}

      {/* =========================
          Dashboard
      ========================= */}

      <div className="dashboard">

        <div className="stat-card">
          <h3>Total Applications</h3>
          <p>{totalApplications}</p>
        </div>

        <div className="stat-card">
          <h3>Applied</h3>
          <p>{appliedCount}</p>
        </div>

        <div className="stat-card">
          <h3>Interview</h3>
          <p>{interviewCount}</p>
        </div>

        <div className="stat-card">
          <h3>Selected</h3>
          <p>{selectedCount}</p>
        </div>

        <div className="stat-card">
          <h3>Rejected</h3>
          <p>{rejectedCount}</p>
        </div>

      </div>

      {/* =========================
          Analytics Chart
      ========================= */}

      <div className="chart-section">

        <h2>Application Analytics</h2>

        <ResponsiveContainer
          width="100%"
          height={350}
        >
          <BarChart data={chartData}>

            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="status" />

            <YAxis allowDecimals={false} />

            <Tooltip />

            <Bar dataKey="count" />

          </BarChart>
        </ResponsiveContainer>

      </div>

      {/* =========================
          Application Lift
      ========================= */}

      <ApplicationLift jobs={jobs} />

      {/* =========================
          Add / Edit Application
      ========================= */}

      <section className="form-section">

        <h2>
          {editingJobId
            ? "Edit Application"
            : "Add Application"}
        </h2>

        <form
          className="job-form"
          onSubmit={handleSubmit}
        >

          <input
            type="text"
            name="company"
            placeholder="Company"
            value={formData.company}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="jobTitle"
            placeholder="Job Title"
            value={formData.jobTitle}
            onChange={handleChange}
            required
          />

          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
          >
            <option value="Applied">
              Applied
            </option>

            <option value="Interview">
              Interview
            </option>

            <option value="Selected">
              Selected
            </option>

            <option value="Rejected">
              Rejected
            </option>
          </select>

          <input
            type="text"
            name="location"
            placeholder="Location"
            value={formData.location}
            onChange={handleChange}
          />

          <input
            type="url"
            name="jobUrl"
            placeholder="Job URL"
            value={formData.jobUrl}
            onChange={handleChange}
          />

          <input
            type="text"
            name="salary"
            placeholder="Salary"
            value={formData.salary}
            onChange={handleChange}
          />

          <input
            type="date"
            name="applicationDate"
            value={formData.applicationDate}
            onChange={handleChange}
          />

          <textarea
            name="notes"
            placeholder="Notes"
            rows="4"
            value={formData.notes}
            onChange={handleChange}
          />

          <button
            type="submit"
            disabled={loading}
          >
            {loading
              ? "Saving..."
              : editingJobId
              ? "Update Application"
              : "Add Application"}
          </button>

          {editingJobId && (
            <button
              type="button"
              className="cancel-button"
              onClick={handleCancelEdit}
            >
              Cancel
            </button>
          )}

        </form>

      </section>

      {/* =========================
          Applications
      ========================= */}

      <section className="jobs-section">

        <h2>My Applications</h2>

        {/* Search / Filter / Sort */}

        <div className="filters">

          <input
            type="text"
            placeholder="Search company or job title..."
            value={searchTerm}
            onChange={(e) =>
              setSearchTerm(e.target.value)
            }
          />

          <select
            value={statusFilter}
            onChange={(e) =>
              setStatusFilter(e.target.value)
            }
          >
            <option value="All">
              All Statuses
            </option>

            <option value="Applied">
              Applied
            </option>

            <option value="Interview">
              Interview
            </option>

            <option value="Selected">
              Selected
            </option>

            <option value="Rejected">
              Rejected
            </option>
          </select>

          <select
            value={sortOrder}
            onChange={(e) =>
              setSortOrder(e.target.value)
            }
          >
            <option value="newest">
              Newest First
            </option>

            <option value="oldest">
              Oldest First
            </option>
          </select>

        </div>

        {/* Loading */}

        {loading && (
          <p className="loading-message">
            Loading applications...
          </p>
        )}

        {/* Jobs */}

        {!loading &&
          filteredJobs.length === 0 && (
            <p>
              No matching applications found.
            </p>
          )}

        <div className="jobs-list">

          {filteredJobs.map((job) => (

            <div
              className="job-card"
              key={job._id}
            >

              <h3>
                {job.company}
              </h3>

              <p>
                <strong>Job Title:</strong>{" "}
                {job.jobTitle}
              </p>

              <p>
                <strong>Status:</strong>{" "}
                {job.status}
              </p>

              {job.location && (
                <p>
                  <strong>Location:</strong>{" "}
                  {job.location}
                </p>
              )}

              {job.salary && (
                <p>
                  <strong>Salary:</strong>{" "}
                  {job.salary}
                </p>
              )}

              {job.applicationDate && (
                <p>
                  <strong>Applied:</strong>{" "}
                  {new Date(
                    job.applicationDate
                  ).toLocaleDateString()}
                </p>
              )}

              {job.jobUrl && (
                <p>
                  <a
                    href={job.jobUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    View Job
                  </a>
                </p>
              )}

              {job.notes && (
                <p>
                  <strong>Notes:</strong>{" "}
                  {job.notes}
                </p>
              )}

              <div className="job-actions">

                <button
                  onClick={() =>
                    handleEdit(job)
                  }
                >
                  Edit
                </button>

                <button
                  onClick={() =>
                    handleDelete(job._id)
                  }
                >
                  Delete
                </button>

              </div>

            </div>

          ))}

        </div>

      </section>

    </div>
  );
}

export default App;