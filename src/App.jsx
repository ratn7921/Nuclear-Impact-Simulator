import React, { useState, useEffect, useCallback } from 'react';
import MatrixBackground from './components/MatrixBackground';
import MapInterface from './components/MapInterface';
import SimulationOverlay from './components/SimulationOverlay';
import { ARSENAL, NUCLEAR_POWERS, calculateBlastZones, calculateImpactStats, getSafetyProtocols } from './utils/physics';
import { Terminal as TerminalIcon, Shield, Wind, Activity, Zap, Info, RefreshCw, Clock, Radio, Users, Crosshair, Target } from 'lucide-react';
import gsap from 'gsap';
import './App.css';

const AtomicClock = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="atomic-clock font-mono">
      <div className="clock-label">CST_NIST_ATOMIC_TIME</div>
      <div className="clock-time">
        {time.toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' })}
      </div>
    </div>
  );
};

const RadiationMeter = ({ value }) => {
  const percentage = Math.min(100, (value / 500) * 100); // 500Sv as max for scale

  return (
    <div className="radiation-meter font-mono">
      <div className="meter-header">
        <span><Radio size={12} /> RAD_THREAT_LEVEL</span>
        <span>{value.toFixed(2)} Sv</span>
      </div>
      <div className="meter-bar-container">
        <div className="meter-fill" style={{ width: `${percentage}%` }}></div>
      </div>
    </div>
  );
};

const Terminal = ({ messages }) => {
  const [lines, setLines] = useState([
    'INITIALIZING SYSTEM...',
    'GEOSPATIAL DATA CONNECTED.',
    'READY FOR SIMULATION.'
  ]);

  useEffect(() => {
    if (messages.length > 0) {
      setLines(prev => [...prev, ...messages].slice(-10));
    }
  }, [messages]);

  return (
    <div className="terminal-container glass-panel font-mono">
      <div className="terminal-header">
        <TerminalIcon size={14} /> <span>SYSTEM_LOG</span>
      </div>
      <div className="terminal-body">
        {lines.map((line, i) => (
          <div key={i} className="terminal-line">
            <span className="prompt">{'>'}</span> {line}
          </div>
        ))}
        <div className="terminal-line">
          <span className="prompt">{'>'}</span> <span className="terminal-cursor"></span>
        </div>
      </div>
    </div>
  );
};

const SafetyPopup = ({ zones, onClose }) => {
  const protocols = getSafetyProtocols(0.5, zones); // Hypothetical 0.5km distance for the "region" check

  return (
    <div className="safety-overlay font-mono">
      <div className="safety-card glass-panel">
        <div className="safety-header">
          <Shield size={20} color="#ff3131" />
          <span>EMERGENCY_PROTOCOLS_V1</span>
        </div>
        <div className="safety-body">
          <p className="warning-text">LOCAL_REGION_EXPOSURE_DETECTED</p>
          <ul className="protocol-list">
            {protocols.map((p, i) => <li key={i}>{'>'} {p}</li>)}
          </ul>
        </div>
        <button className="close-safety-btn" onClick={onClose}>[ ACKNOWLEDGE ]</button>
      </div>
    </div>
  );
};

const StrategicAdvisor = ({ stats, isSimulating }) => {
  const [analysis, setAnalysis] = useState("");
  const [loading, setLoading] = useState(false);
  const [retryCount, setRetryCount] = useState(0);

  const performStrategicAnalysis = async (retries = 2) => {
    setLoading(true);
    setAnalysis("");

    // Simulate robust AI call with retry logic as per strategic protocol
    const simulateAiCall = () => new Promise((resolve, reject) => {
      setTimeout(() => {
        // 40% chance of "Capacity Exhausted" simulation for demonstration of robustness
        if (Math.random() < 0.4 && retries > 0) reject("MODEL_CAPACITY_EXHAUSTED");
        else resolve();
      }, 1000);
    });

    try {
      await simulateAiCall();

      let counsel = "";
      if (stats.defenseStatus.includes('INTERCEPTED')) {
        counsel = "CRITICAL: STRATEGIC_SHIELD_ACTIVE. ASSET_PRESERVATION_CONFIRMED. NO_TACTICAL_RETALIATION_REQUISITE_AT_THIS_COORD.";
      } else if (stats.populationImpact > 1000000) {
        counsel = "EXTREME_THRESHOLD_EXCEEDED. CATASTROPHIC_SOCIETAL_COLLAPSE_IMMINENT. REGIONAL_RECOVERY_PROJECTIONS: NULL_SET.";
      } else {
        counsel = "TACTICAL_STRIKE_CONFIRMED. INFRASTRUCTURE_DISRUPTION_CALCULATED. MONITORING_FALLOUT_TRAJECTORY_FOR_REMAINING_CIV_ASSETS.";
      }

      setAnalysis(counsel);
      setRetryCount(0);
    } catch (err) {
      if (retries > 0) {
        setRetryCount(prev => prev + 1);
        await new Promise(r => setTimeout(r, 1500 * (3 - retries))); // Exponential backoff simulation
        return performStrategicAnalysis(retries - 1);
      }
      setAnalysis("ERROR: STRATEGIC_INTEL_CAPACITY_OFFLINE. RETRY_LATER.");
    } finally {
      if (retries === 0 || !analysis.includes("ERROR")) setLoading(false);
    }
  };

  if (!stats) return null;

  return (
    <div className="ai-advisor-section glass-panel font-mono">
      <div className="ai-header">
        <Activity size={14} /> <span>STRATEGIC_AI_COUNSEL_V4</span>
      </div>
      <div className="ai-content">
        {loading ? (
          <div className="ai-status">
            {retryCount > 0 ? `CAPACITY_RETRY_${retryCount}...` : 'RETRIEVING_INTEL...'}
            <div className="ai-thinking-dots">
              <span></span><span></span><span></span>
            </div>
          </div>
        ) : (
          analysis || "[ AWAITING_STRATEGIC_COMMAND ]"
        )}
      </div>
      {!analysis && !loading && (
        <button
          className="analyze-btn"
          onClick={() => performStrategicAnalysis()}
          disabled={isSimulating}
        >
          [ RUN_STRATEGIC_ASSESSMENT ]
        </button>
      )}
    </div>
  );
};

const Dashboard = ({
  onSimulate,
  isSimulating,
  zones,
  impactPoint,
  onClearTarget,
  impactStats,
  windSpeed,
  setWindSpeed,
  windDirection,
  setWindDirection
}) => {
  const hasTarget = !!impactPoint;
  const [selectedArsenal, setSelectedArsenal] = useState("MINUTEMAN_III");

  return (
    <aside className="dashboard glass-panel">
      <header>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h1 className="matrix-text" style={{ fontSize: '1.4rem' }}>Impact <span style={{ color: '#fff' }}>Awareness</span></h1>
          {hasTarget && !isSimulating && (
            <button
              onClick={onClearTarget}
              style={{ padding: '0.2rem 0.5rem', fontSize: '0.6rem', borderColor: '#ff3131', color: '#ff3131' }}
              className="font-mono"
            >
              [X]
            </button>
          )}
        </div>
        <p className="subtitle font-mono">EDUCATIONAL SIMULATOR V1.0</p>
      </header>

      <section className="controls">
        <div className="control-group">
          <label className="font-display">Strategic Arsenal</label>
          <select
            className="matrix-select font-mono"
            value={selectedArsenal}
            onChange={(e) => setSelectedArsenal(e.target.value)}
            disabled={isSimulating}
          >
            {Object.entries(ARSENAL).map(([key, item]) => (
              <option key={key} value={key}>{item.name} [{item.yield} MT]</option>
            ))}
          </select>
        </div>

        <div className="control-group">
          <label className="font-display">Atmosphere & Wind</label>
          <div className="wind-controls font-mono">
            <div className="slider-item">
              <span>SPEED: {windSpeed}km/h</span>
              <input
                type="range" min="0" max="200"
                value={windSpeed}
                onChange={(e) => setWindSpeed(parseInt(e.target.value))}
                disabled={isSimulating}
              />
            </div>
            <div className="slider-item">
              <span>DIR: {windDirection}°</span>
              <input
                type="range" min="0" max="360"
                value={windDirection}
                onChange={(e) => setWindDirection(parseInt(e.target.value))}
                disabled={isSimulating}
              />
            </div>
          </div>
        </div>

        <div className="control-group">
          <label className="font-display">Strategic Status</label>
          <div className="wind-icons">
            <Activity size={16} />
            <span className="font-mono" style={{ color: '#00ff41' }}>READY_FOR_LAUNCH</span>
          </div>
        </div>

        <button
          className={`simulate-btn ${isSimulating ? 'active' : ''} ${!hasTarget ? 'disabled' : ''}`}
          onClick={() => onSimulate(selectedArsenal)}
          disabled={isSimulating}
        >
          {isSimulating ? 'SIMULATING REENTRY...' : hasTarget ? 'INITIATE STRIKE' : 'ACQUIRE TARGET'}
        </button>
      </section>

      <section className="stats">
        {impactStats && (
          <div className={`defense-alert font-mono ${impactStats.defenseStatus.includes('INTERCEPTED') ? 'intercepted' : 'penetrated'}`}>
            <Shield size={14} />
            <div className="label">ABM_RESPONSE:</div>
            <div className="value">{impactStats.defenseStatus}</div>
          </div>
        )}

        <div className="stats-grid">
          <div className="stat-item-small">
            <span className="label">Yield (MT)</span>
            <span className="value">{zones ? zones.yieldMT.toFixed(2) : '--'}</span>
          </div>
          <div className="stat-item-small">
            <span className="label">Eco_Damage</span>
            <span className="value critical">{impactStats ? `$${(impactStats.economicImpact / 1e9).toFixed(2)}B` : '--'}</span>
          </div>
          <div className="stat-item-small">
            <span className="label">Casualties</span>
            <span className="value critical">{impactStats ? impactStats.populationImpact.toLocaleString() : '--'}</span>
          </div>
          <div className="stat-item-small">
            <span className="label">Territory</span>
            <span className="value strategic">{impactStats ? impactStats.territory : '--'}</span>
          </div>
        </div>

        {impactStats && <RadiationMeter value={impactStats.radiationSv} />}

        {impactStats && <StrategicAdvisor stats={impactStats} isSimulating={isSimulating} />}

        {impactStats && (
          <div className="env-alert font-mono">
            <div className="label">REGION_ANALYSIS</div>
            <div className="value">{impactStats.terrain.replace('_', ' ')}</div>
            <div className="sub-value">{impactStats.envNote}</div>
          </div>
        )}

        <div className="stat-card" style={{ gridColumn: 'span 2', marginTop: '1rem' }}>
          <Crosshair size={16} />
          <div className="stat-info">
            <span className="label font-display">Target Sector</span>
            <span className="value font-mono" style={{ fontSize: '0.8rem' }}>
              {impactPoint ? `${impactPoint.lat.toFixed(4)}N / ${impactPoint.lng.toFixed(4)}W` : 'AWAITING_COORDS'}
            </span>
          </div>
        </div>
      </section>

      <Terminal messages={isSimulating ? ['CALCULATING PHYSICS...', 'PROPAGATING BLAST WAVE...'] : []} />
    </aside >
  );
}

function App() {
  const [isSimulating, setIsSimulating] = useState(false);
  const [zones, setZones] = useState(null);
  const [impactStats, setImpactStats] = useState(null);
  const [showSafety, setShowSafety] = useState(false);
  const [terminalMsgs, setTerminalMsgs] = useState([]);
  const [impactPoint, setImpactPoint] = useState(null);
  const [windSpeed, setWindSpeed] = useState(25);
  const [windDirection, setWindDirection] = useState(45);

  useEffect(() => {
    const tl = gsap.timeline();
    tl.from('.dashboard', { x: -100, opacity: 0, duration: 1, ease: 'power3.out' })
      .from('.main-content', { scale: 0.95, opacity: 0, duration: 1.5, ease: 'power2.out' }, "-=0.5")
      .from('.bottom-bar', { y: 50, opacity: 0, duration: 1, ease: 'power3.out' }, "-=1");
  }, []);

  const handleLocationSelect = useCallback((latLng) => {
    if (isSimulating) return;
    const lat = typeof latLng.lat === 'function' ? latLng.lat() : latLng.lat;
    const lng = typeof latLng.lng === 'function' ? latLng.lng() : latLng.lng;

    setImpactPoint({ lat, lng });
    setTerminalMsgs([`TARGET ACQUIRED: ${lat.toFixed(4)}, ${lng.toFixed(4)}`, 'AWAITING ENERGY PARAMETERS...']);
  }, [isSimulating]);

  const handleSimulate = (warheadKey) => {
    if (!impactPoint) {
      setTerminalMsgs(['ERROR: NO TARGET SELECTED', 'PLEASE CLICK ON MAP TO DROP HYPOTHETICAL PIN.']);
      return;
    }
    const warhead = ARSENAL[warheadKey];
    setIsSimulating(true);
    const newZones = calculateBlastZones(warhead.yield);
    const stats = calculateImpactStats(newZones, impactPoint, windSpeed, windDirection);
    setZones(newZones);
    setImpactStats(stats);
    setTerminalMsgs([
      `ALERT: ${warhead.name} DEPLOYED`,
      `TERRAIN_ANALYSIS: ${stats.terrain}`,
      `ENV_STATE: ${stats.envNote}`,
      `INTERCEPTION_PROBABILITY: ${stats.interceptRate.toFixed(1)}%`,
      'CALCULATING REENTRY BALLISTICS...'
    ]);
  };

  const handleSimComplete = useCallback(() => {
    setTerminalMsgs(['SIMULATION STABILIZED.', 'ZONE MAPPING COMPLETE.', 'READY FOR ANALYTICS.']);
    setTimeout(() => {
      setIsSimulating(false);
      setShowSafety(true);
    }, 3000);
  }, []);

  const clearTarget = () => {
    setImpactPoint(null);
    setZones(null);
    setImpactStats(null);
    setShowSafety(false);
    setTerminalMsgs(['TARGET CLEARED.', 'READY FOR NEW HYPOTHETICAL INPUT.']);
  };

  return (
    <main className="app-container">
      <MatrixBackground />
      <AtomicClock />
      <Dashboard
        onSimulate={handleSimulate}
        isSimulating={isSimulating}
        zones={zones}
        impactPoint={impactPoint}
        onClearTarget={clearTarget}
        impactStats={impactStats}
        windSpeed={windSpeed}
        setWindSpeed={setWindSpeed}
        windDirection={windDirection}
        setWindDirection={setWindDirection}
      />

      <div className={`main-content ${isSimulating ? 'locked' : ''}`}>
        <MapInterface
          onLocationSelect={handleLocationSelect}
          impactPoint={impactPoint}
          zones={zones}
          impactStats={impactStats}
        />
        <SimulationOverlay
          active={isSimulating}
          zones={zones}
          impactStats={impactStats}
          onComplete={handleSimComplete}
        />
      </div>

      {showSafety && <SafetyPopup zones={zones} onClose={() => setShowSafety(false)} />}

      <div className="bottom-bar glass-panel font-mono">
        <div className="status-item"><div className="status-led led-green"></div> SYSTEM ONLINE</div>
        <div className="status-item"><Info size={14} /> EDUCATIONAL USE ONLY</div>
        <div className="status-item"><Zap size={14} /> POWER: STABLE</div>
        {isSimulating && (
          <div className="status-item active-alert"><RefreshCw size={14} className="spin" /> SIMULATING EVENT</div>
        )}
      </div>

      <style>{`
        .simulate-btn.active {
            opacity: 0.5;
            cursor: not-allowed;
            border-style: dashed;
        }
        .simulate-btn.disabled {
            opacity: 0.3;
            cursor: not-allowed;
            border-color: #333;
        }
        .active-alert {
            color: #fff;
            text-shadow: 0 0 10px var(--neon-green);
        }
        .spin {
            animation: spin 2s linear infinite;
        }
        @keyframes spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
        }
      `}</style>
    </main>
  );
}

export default App;
