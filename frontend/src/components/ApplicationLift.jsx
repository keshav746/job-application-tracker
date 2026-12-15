import { useMemo, useState } from "react";
import "./ApplicationLift.css";

const STATUS_ORDER = ["Applied", "Interview", "Selected"];
const STATUS_DETAILS = {
  Applied: {
    floor: 1,
    description: "Your application has been submitted.",
    next: "Waiting for the employer to review your application.",
  },
  Interview: {
    floor: 2,
    description: "You have reached the interview stage.",
    next: "Prepare for your interview and follow up with the employer.",
  },
  Selected: {
    floor: 3,
    description: "Congratulations! You have been selected.",
    next: "Review your offer and next steps.",
  },
  Rejected: {
    floor: null,
    description: "This application was not selected.",
    next: "You can keep applying to other opportunities.",
  },
};

export default function ApplicationLift({ jobs = [] }) {
  const [selectedId, setSelectedId] = useState(jobs[0]?._id || "");

  const selectedJob = useMemo(
    () => jobs.find((job) => job._id === selectedId) || jobs[0] || null,
    [jobs, selectedId]
  );

  const counts = useMemo(
    () => ({
      Applied: jobs.filter((job) => job.status === "Applied").length,
      Interview: jobs.filter((job) => job.status === "Interview").length,
      Selected: jobs.filter((job) => job.status === "Selected").length,
      Rejected: jobs.filter((job) => job.status === "Rejected").length,
    }),
    [jobs]
  );

  const status = selectedJob?.status || "Applied";
  const details = STATUS_DETAILS[status] || STATUS_DETAILS.Applied;
  const activeFloor = details.floor;

  return (
    <section className="application-lift-section" id="application-lift">
      <div className="application-lift-heading">
        <div>
          <p className="lift-eyebrow">YOUR CAREER JOURNEY</p>
          <h2>Application Lift</h2>
          <p>Choose one of your saved applications to see its current stage.</p>
        </div>
        <label className="lift-job-picker">
          <span>Select application</span>
          <select
            value={selectedJob?._id || ""}
            onChange={(event) => setSelectedId(event.target.value)}
            disabled={jobs.length === 0}
          >
            {jobs.length === 0 && <option value="">No applications yet</option>}
            {jobs.map((job) => (
              <option key={job._id} value={job._id}>
                {job.company} — {job.jobTitle}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="lift-summary-grid">
        {["Applied", "Interview", "Selected", "Rejected"].map((item) => (
          <div className={`lift-summary-card ${status === item ? "is-current" : ""}`} key={item}>
            <span>{item}</span>
            <strong>{counts[item]}</strong>
          </div>
        ))}
      </div>

      {selectedJob ? (
        <div className="career-lift-panel">
          <div className="career-lift-building">
            <div className="career-floor-labels">
              {[...STATUS_ORDER].reverse().map((item) => (
                <div className={`career-floor-label ${status === item ? "is-active" : ""}`} key={item}>
                  <strong>{item}</strong>
                  <small>FLOOR {STATUS_DETAILS[item].floor}</small>
                </div>
              ))}
              <div className={`career-floor-label rejected-floor ${status === "Rejected" ? "is-active" : ""}`}>
                <strong>Rejected</strong>
                <small>EXIT</small>
              </div>
            </div>

            <div className="career-lift-shaft">
              {STATUS_ORDER.slice().reverse().map((item) => (
                <div className={`career-shaft-floor ${status === item ? "is-active" : ""}`} key={item}>
                  <span />
                </div>
              ))}
              <div className={`career-lift-cabin ${status === "Rejected" ? "is-rejected" : ""}`}
                style={{ bottom: `${(Math.max(1, activeFloor || 1) - 1) * 33.333}%` }}>
                <span className="career-cabin-icon">↟</span>
                <strong>{status === "Rejected" ? "EXIT" : status.toUpperCase()}</strong>
              </div>
            </div>

            <div className="career-lift-side">
              <span className="career-lift-indicator">● LIVE STATUS</span>
              <strong className={status === "Rejected" ? "rejected-text" : "current-status-text"}>{status}</strong>
              <small>{status === "Rejected" ? "Application closed" : `Floor ${activeFloor}`}</small>
            </div>
          </div>

          <div className="career-lift-details">
            <span className={`career-status-pill status-${status.toLowerCase()}`}>{status}</span>
            <h3>{selectedJob.company}</h3>
            <p className="career-job-title">{selectedJob.jobTitle}</p>
            <p>{details.description}</p>
            <div className="career-next-step">
              <strong>Next step</strong>
              <span>{details.next}</span>
            </div>
            <p className="career-lift-note">
              To move the lift, edit this application in the tracker and update its status.
              The lift updates automatically when your saved application data refreshes.
            </p>
          </div>
        </div>
      ) : (
        <div className="career-lift-empty">
          <h3>No applications to display yet</h3>
          <p>Add an application in Job Application Tracker. It will appear here automatically.</p>
        </div>
      )}
    </section>
  );
}
