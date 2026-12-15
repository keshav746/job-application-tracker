import React, { useEffect, useMemo, useState } from "react";
import { ArrowDown, ArrowUp, DoorOpen, Pause, Play, RotateCcw, Zap } from "lucide-react";

const FLOOR_COUNT = 6; // Ground floor (0) through 5
const FLOOR_LABELS = ["G", "1", "2", "3", "4", "5"];

export default function App() {
  const [currentFloor, setCurrentFloor] = useState(0);
  const [requests, setRequests] = useState([]);
  const [direction, setDirection] = useState("IDLE");
  const [door, setDoor] = useState("CLOSED");
  const [running, setRunning] = useState(false);
  const [message, setMessage] = useState("Select a floor to call the lift.");
  const [served, setServed] = useState(0);

  const nextStop = useMemo(() => {
    if (!requests.length) return null;
    if (direction === "UP") {
      const above = requests.filter(f => f > currentFloor).sort((a,b) => a-b);
      return above[0] ?? [...requests].sort((a,b) => a-b)[0];
    }
    if (direction === "DOWN") {
      const below = requests.filter(f => f < currentFloor).sort((a,b) => b-a);
      return below[0] ?? [...requests].sort((a,b) => b-a)[0];
    }
    return requests.slice().sort((a,b) => Math.abs(a-currentFloor)-Math.abs(b-currentFloor))[0];
  }, [requests, currentFloor, direction]);

  function callFloor(floor) {
    if (floor < 0 || floor >= FLOOR_COUNT) return;
    if (floor === currentFloor && door === "OPEN") {
      setMessage(`Lift is already at floor ${FLOOR_LABELS[floor]} with doors open.`);
      return;
    }
    setRequests(prev => prev.includes(floor) ? prev : [...prev, floor]);
    setMessage(`Floor ${FLOOR_LABELS[floor]} added to the request queue.`);
    setRunning(true);
  }

  function reset() {
    setCurrentFloor(0);
    setRequests([]);
    setDirection("IDLE");
    setDoor("CLOSED");
    setRunning(false);
    setMessage("Simulation reset. Lift is at Ground floor.");
    setServed(0);
  }

  useEffect(() => {
    if (!running || nextStop === null) {
      if (requests.length === 0 && door === "CLOSED") setDirection("IDLE");
      return;
    }

    let timer;
    if (door === "OPEN") {
      timer = setTimeout(() => {
        setDoor("CLOSED");
        setMessage(`Doors closed at floor ${FLOOR_LABELS[currentFloor]}.`);
      }, 1400);
    } else if (currentFloor === nextStop) {
      setDoor("OPEN");
      setRequests(prev => prev.filter(f => f !== currentFloor));
      setServed(prev => prev + 1);
      setMessage(`Arrived at floor ${FLOOR_LABELS[currentFloor]}. Doors opening.`);
    } else {
      const newDirection = nextStop > currentFloor ? "UP" : "DOWN";
      setDirection(newDirection);
      setMessage(`Moving ${newDirection.toLowerCase()} towards floor ${FLOOR_LABELS[nextStop]}...`);
      timer = setTimeout(() => {
        setCurrentFloor(f => f + (newDirection === "UP" ? 1 : -1));
      }, 900);
    }
    return () => clearTimeout(timer);
  }, [running, nextStop, currentFloor, door, requests.length]);

  useEffect(() => {
    if (running && requests.length === 0 && door === "CLOSED") {
      setRunning(false);
      setDirection("IDLE");
      setMessage("All requests completed. Lift is idle.");
    }
  }, [running, requests.length, door]);

  const cabinBottom = `${(currentFloor / (FLOOR_COUNT - 1)) * 100}%`;

  return (
    <main className="app-shell">
      <header className="topbar">
        <div className="brand"><div className="brand-icon">L</div><div><h1>Lift Simulator</h1><p>Interactive elevator control system</p></div></div>
        <div className="live-pill"><span /> SIMULATION LIVE</div>
      </header>

      <section className="intro">
        <div><p className="eyebrow">BUILDING CONTROL PANEL</p><h2>Six-floor lift simulation</h2><p className="intro-copy">Call the lift, choose destination floors, and watch the elevator process requests automatically.</p></div>
        <button className="reset-btn" onClick={reset}><RotateCcw size={16}/> Reset simulation</button>
      </section>

      <section className="dashboard">
        <div className="building-card panel">
          <div className="panel-heading"><div><h3>Building view</h3><p>Ground floor to Level 5</p></div><span className="building-tag">6 FLOORS</span></div>
          <div className="building">
            <div className="floor-labels">
              {FLOOR_LABELS.slice().reverse().map((label, idx) => <div className="floor-label" key={label}><b>{label}</b><span>{idx === 5 ? "GROUND" : `FLOOR ${label}`}</span></div>)}
            </div>
            <div className="shaft">
              {FLOOR_LABELS.slice().reverse().map((label, idx) => <div className="shaft-floor" key={label}><span className="floor-line"/><span className="floor-number">{label}</span></div>)}
              <div className="lift-cabin" style={{ bottom: cabinBottom }}>
                <div className={`cabin-door ${door === "OPEN" ? "doors-open" : ""}`}><div/><div/></div>
                <span className="cabin-label">LIFT</span>
              </div>
            </div>
            <div className="shaft-side"><div className="direction-display">{direction === "UP" ? <ArrowUp/> : direction === "DOWN" ? <ArrowDown/> : <span>—</span>}<b>{direction}</b></div><div className="floor-display"><small>CURRENT</small><strong>{FLOOR_LABELS[currentFloor]}</strong></div></div>
          </div>
          <div className="legend"><span><i className="legend-lift"/> Lift cabin</span><span><i className="legend-request"/> Requested floor</span><span><i className="legend-current"/> Current floor</span></div>
        </div>

        <div className="controls-column">
          <div className="panel control-card">
            <div className="panel-heading"><div><h3>Floor controls</h3><p>Tap a floor to request the lift</p></div><Zap size={19} className="accent-icon"/></div>
            <div className="floor-buttons">
              {FLOOR_LABELS.map((label, floor) => <button key={floor} onClick={() => callFloor(floor)} className={`floor-button ${currentFloor === floor ? "at-current" : ""} ${requests.includes(floor) ? "queued" : ""}`} aria-label={`Call floor ${label}`}><span>{label}</span><small>{floor === 0 ? "GROUND" : `FLOOR ${floor}`}</small>{requests.includes(floor) && <i/>}</button>)}
            </div>
            <div className="control-actions">
              <button className="action-btn" onClick={() => setRunning(true)} disabled={running || requests.length === 0}><Play size={15}/> Start</button>
              <button className="action-btn secondary" onClick={() => setRunning(false)} disabled={!running}><Pause size={15}/> Pause</button>
            </div>
          </div>

          <div className="panel status-card">
            <div className="panel-heading"><div><h3>Live status</h3><p>Current operation</p></div><span className={`status-dot ${running ? "active" : ""}`}/></div>
            <div className="status-grid">
              <div><small>Current floor</small><strong>{FLOOR_LABELS[currentFloor]}</strong></div>
              <div><small>Direction</small><strong>{direction}</strong></div>
              <div><small>Door status</small><strong>{door}</strong></div>
              <div><small>Stops served</small><strong>{served}</strong></div>
            </div>
            <div className="message-box"><span className="message-pulse"/>{message}</div>
          </div>

          <div className="panel queue-card">
            <div className="panel-heading"><div><h3>Request queue</h3><p>Pending destination floors</p></div><span className="queue-count">{requests.length}</span></div>
            {requests.length ? <div className="queue-list">{requests.map((floor, i) => <div className="queue-item" key={floor}><span>{i + 1}</span><b>Floor {FLOOR_LABELS[floor]}</b><small>{floor > currentFloor ? "UP" : floor < currentFloor ? "DOWN" : "ARRIVING"}</small></div>)}</div> : <div className="empty-queue"><DoorOpen size={20}/><span>No pending requests</span></div>}
          </div>
        </div>
      </section>
      <footer>Lift Simulator <span>•</span> Demo only — not connected to real elevator hardware.</footer>
    </main>
  );
}