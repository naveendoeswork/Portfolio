import React, { useMemo, useRef, useState } from 'react';
import { Activity, Cpu, Crosshair, Network, RotateCcw } from 'lucide-react';

function CornerBrackets() {
  return (
    <div aria-hidden="true" className="pointer-events-none">
      <span className="absolute top-2 left-2 w-2.5 h-2.5 border-t border-l border-crimson-500/0 group-hover:border-crimson-500/75 transition-colors duration-200" />
      <span className="absolute top-2 right-2 w-2.5 h-2.5 border-t border-r border-crimson-500/0 group-hover:border-crimson-500/75 transition-colors duration-200" />
      <span className="absolute bottom-2 left-2 w-2.5 h-2.5 border-b border-l border-crimson-500/0 group-hover:border-crimson-500/75 transition-colors duration-200" />
      <span className="absolute bottom-2 right-2 w-2.5 h-2.5 border-b border-r border-crimson-500/0 group-hover:border-crimson-500/75 transition-colors duration-200" />
    </div>
  );
}

/**
 * Widget 1: PID Tuning Sandbox // Rover Control
 */
function PidSandboxWidget() {
  const [kp, setKp] = useState(0.42);
  const [ki, setKi] = useState(0.08);
  const [kd, setKd] = useState(0.12);

  const { pathPoints, areaPoints, finalError, responseLabel, badgeStyle } = useMemo(() => {
    const steps = 48;
    const width = 260;
    const height = 84;
    const midY = 44;

    // Discrete closed-loop tracking error simulation starting at +3.2 cm
    let error = 3.2;
    let velocity = 0;
    let integral = 0;
    let prevError = error;
    let signFlips = 0;
    let peakNeg = 0;

    const errors = [error];
    for (let i = 1; i < steps; i++) {
      integral = Math.max(-10, Math.min(10, integral + error * 0.14));
      const derivative = (error - prevError) / 0.14;
      const control = kp * error + ki * integral + kd * derivative;

      // Rover lateral plant dynamics
      velocity = velocity * 0.78 - control * 0.36;
      const nextErr = Math.max(-4.0, Math.min(4.5, error + velocity));

      if ((error > 0.03 && nextErr < -0.03) || (error < -0.03 && nextErr > 0.03)) {
        signFlips += 1;
      }
      if (nextErr < peakNeg) peakNeg = nextErr;

      prevError = error;
      error = nextErr;
      errors.push(error);
    }

    const scaleY = 10.5;
    const pts = errors.map((e, idx) => {
      const x = (idx / (steps - 1)) * width;
      const y = Math.max(4, Math.min(height - 4, midY - e * scaleY));
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    });

    const absFinal = Math.abs(errors[errors.length - 1]);
    let label = 'Damped';
    let style = 'bg-emerald-950/50 text-emerald-300 border-emerald-500/30';

    if (kp < 0.16 && absFinal > 0.45) {
      label = 'Overdamped';
      style = 'bg-amber-950/50 text-amber-300 border-amber-500/30';
    } else if (signFlips >= 3 || peakNeg < -0.55 || kd < 0.04 * kp * 5) {
      label = 'Underdamped';
      style = 'bg-crimson-950/60 text-crimson-300 border-crimson-500/40';
    } else if (kp > 0.72 && kd < 0.18) {
      label = 'Underdamped';
      style = 'bg-crimson-950/60 text-crimson-300 border-crimson-500/40';
    }

    return {
      pathPoints: pts.join(' '),
      areaPoints: `0,${midY} ${pts.join(' ')} ${width},${midY}`,
      finalError: absFinal.toFixed(3),
      responseLabel: label,
      badgeStyle: style,
    };
  }, [kp, ki, kd]);

  return (
    <div className="group relative rounded-2xl border border-white/10 bg-[#111114]/90 backdrop-blur-sm p-4 sm:p-5 text-left hover:border-crimson-500/40 transition-colors flex flex-col justify-between">
      <CornerBrackets />

      <div>
        <div className="flex items-center justify-between gap-2 pb-2.5 mb-3 border-b border-white/10">
          <div className="flex items-center gap-1.5 text-[11px] font-mono font-semibold text-zinc-200 uppercase tracking-wider">
            <Activity className="w-3.5 h-3.5 text-crimson-500 shrink-0" aria-hidden="true" />
            <span>PID TUNING SANDBOX // ROVER</span>
          </div>
          <button
            type="button"
            onClick={() => {
              setKp(0.42);
              setKi(0.08);
              setKd(0.12);
            }}
            aria-label="Reset PID parameters"
            title="Reset defaults"
            className="text-zinc-400 hover:text-white transition-colors p-1 rounded"
          >
            <RotateCcw className="w-3 h-3" aria-hidden="true" />
          </button>
        </div>

        {/* Live SVG Response Curve */}
        <div className="rounded-lg bg-[#08080a] border border-white/5 p-2.5 mb-3">
          <div className="flex items-center justify-between text-[10px] font-mono text-zinc-400 mb-1">
            <span>Tracking Error (cm)</span>
            <span className="text-zinc-500">Target: 0.00</span>
          </div>
          <svg
            viewBox="0 0 260 84"
            className="w-full h-20 overflow-visible"
            role="img"
            aria-label={`PID step response curve: ${responseLabel} with final error ${finalError}`}
          >
            {/* Setpoint zero line */}
            <line
              x1="0"
              y1="44"
              x2="260"
              y2="44"
              stroke="rgba(255,255,255,0.16)"
              strokeWidth="1"
              strokeDasharray="3 3"
            />
            <polygon points={areaPoints} fill="rgba(230, 57, 70, 0.12)" />
            <polyline
              fill="none"
              stroke="#E63946"
              strokeWidth="2"
              strokeLinejoin="round"
              strokeLinecap="round"
              points={pathPoints}
            />
          </svg>
        </div>

        {/* Kp / Ki / Kd Sliders */}
        <div className="space-y-2 text-[11px] font-mono">
          <label className="flex items-center gap-2.5">
            <span className="w-6 text-zinc-300 font-semibold">Kp</span>
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={kp}
              onChange={(e) => setKp(parseFloat(e.target.value))}
              className="crimson-slider flex-1"
              aria-label="Proportional gain Kp"
            />
            <span className="w-10 text-right text-zinc-200">{kp.toFixed(2)}</span>
          </label>

          <label className="flex items-center gap-2.5">
            <span className="w-6 text-zinc-300 font-semibold">Ki</span>
            <input
              type="range"
              min="0"
              max="0.5"
              step="0.01"
              value={ki}
              onChange={(e) => setKi(parseFloat(e.target.value))}
              className="crimson-slider flex-1"
              aria-label="Integral gain Ki"
            />
            <span className="w-10 text-right text-zinc-200">{ki.toFixed(2)}</span>
          </label>

          <label className="flex items-center gap-2.5">
            <span className="w-6 text-zinc-300 font-semibold">Kd</span>
            <input
              type="range"
              min="0"
              max="0.5"
              step="0.01"
              value={kd}
              onChange={(e) => setKd(parseFloat(e.target.value))}
              className="crimson-slider flex-1"
              aria-label="Derivative gain Kd"
            />
            <span className="w-10 text-right text-zinc-200">{kd.toFixed(2)}</span>
          </label>
        </div>
      </div>

      {/* Status Footer */}
      <div className="mt-3 pt-2.5 border-t border-white/10 flex items-center justify-between text-[11px] font-mono">
        <span className="text-zinc-300">
          Error: <strong className="text-white">{finalError}</strong>
        </span>
        <span className={`px-2 py-0.5 rounded-full border text-[10px] font-semibold ${badgeStyle}`}>
          Response: {responseLabel}
        </span>
      </div>
    </div>
  );
}

/**
 * Widget 2: ArUco 3D Pose Sandbox (DICT_4X4_100 + solvePnP)
 */
function ArucoPoseWidget() {
  const [offsetX, setOffsetX] = useState(0.12);
  const [yawDeg, setYawDeg] = useState(8);
  const viewportRef = useRef(null);
  const draggingRef = useRef(false);

  // Derived tvec coordinates
  const tvecX = offsetX;
  const tvecY = -(Math.abs(offsetX) * 0.14 + 0.02);
  const tvecZ = 1.15 + Math.abs(offsetX) * 0.35;

  const updateFromPointer = (clientX) => {
    const rect = viewportRef.current?.getBoundingClientRect();
    if (!rect) return;
    const norm = Math.max(-1, Math.min(1, ((clientX - rect.left) / rect.width) * 2 - 1));
    setOffsetX(Number((norm * 0.35).toFixed(2)));
    setYawDeg(Math.round(norm * 24));
  };

  return (
    <div className="group relative rounded-2xl border border-white/10 bg-[#111114]/90 backdrop-blur-sm p-4 sm:p-5 text-left hover:border-crimson-500/40 transition-colors flex flex-col justify-between">
      <CornerBrackets />

      <div>
        <div className="flex items-center justify-between gap-2 pb-2.5 mb-3 border-b border-white/10">
          <div className="flex items-center gap-1.5 text-[11px] font-mono font-semibold text-zinc-200 uppercase tracking-wider">
            <Crosshair className="w-3.5 h-3.5 text-crimson-500 shrink-0" aria-hidden="true" />
            <span>ARUCO 3D POSE SANDBOX</span>
          </div>
          <span className="text-[10px] font-mono text-emerald-300 bg-emerald-950/40 border border-emerald-500/25 px-2 py-0.5 rounded-full">
            solvePnP: Active
          </span>
        </div>

        {/* Simulated Camera Viewport */}
        <div
          ref={viewportRef}
          onPointerDown={(e) => {
            draggingRef.current = true;
            updateFromPointer(e.clientX);
          }}
          onPointerMove={(e) => {
            if (draggingRef.current) updateFromPointer(e.clientX);
          }}
          onPointerUp={() => {
            draggingRef.current = false;
          }}
          onPointerLeave={() => {
            draggingRef.current = false;
          }}
          title="Drag horizontally or use slider below to shift marker"
          className="relative h-28 rounded-lg bg-[#08080a] border border-white/10 overflow-hidden flex items-center justify-center mb-3 cursor-ew-resize select-none"
        >
          {/* Subtle camera grid & center crosshair */}
          <div className="absolute inset-0 bg-coordinate-grid opacity-[0.06] pointer-events-none" />
          <div className="absolute inset-y-0 left-1/2 w-[1px] bg-white/10 pointer-events-none" />
          <div className="absolute inset-x-0 top-1/2 h-[1px] bg-white/10 pointer-events-none" />

          <span className="absolute top-1.5 left-2 text-[9px] font-mono text-zinc-400">
            DICT_4X4_100 • ID:14
          </span>
          <span className="absolute top-1.5 right-2 text-[9px] font-mono text-zinc-500">
            Drag / Slide
          </span>

          {/* Shifted & Tilted ArUco Marker with Green Bounding Box + RGB 3D Axes */}
          <div
            className="relative transition-transform duration-75"
            style={{
              transform: `translateX(${offsetX * 145}px) perspective(240px) rotateY(${yawDeg}deg)`,
            }}
          >
            {/* Green OpenCV Bounding Box */}
            <div className="p-1.5 border-2 border-emerald-400/90 rounded-sm bg-emerald-400/5 relative">
              <svg viewBox="0 0 40 40" className="w-11 h-11 bg-white p-0.5" aria-hidden="true">
                <rect width="40" height="40" fill="#09090b" />
                <rect x="6" y="6" width="8" height="8" fill="#ffffff" />
                <rect x="26" y="6" width="8" height="8" fill="#ffffff" />
                <rect x="16" y="16" width="8" height="8" fill="#ffffff" />
                <rect x="6" y="26" width="8" height="8" fill="#ffffff" />
                <rect x="24" y="26" width="10" height="8" fill="#ffffff" />
              </svg>

              {/* RGB 3D Pose Axes (X=Red, Y=Blue, Z=Green) */}
              <svg
                viewBox="-24 -24 48 48"
                className="w-12 h-12 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none overflow-visible"
                aria-hidden="true"
              >
                {/* X axis (Red) */}
                <line x1="0" y1="0" x2="20" y2="2" stroke="#E63946" strokeWidth="2.2" strokeLinecap="round" />
                {/* Y axis (Blue) */}
                <line x1="0" y1="0" x2="-2" y2="20" stroke="#3b82f6" strokeWidth="2.2" strokeLinecap="round" />
                {/* Z axis (Green) */}
                <line
                  x1="0"
                  y1="0"
                  x2={yawDeg * 0.45}
                  y2="-18"
                  stroke="#10b981"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                <circle cx="0" cy="0" r="2.2" fill="#ffffff" />
              </svg>
            </div>
          </div>
        </div>

        {/* Offset Control Slider */}
        <label className="flex items-center gap-2.5 text-[11px] font-mono mb-2">
          <span className="text-zinc-300 font-semibold shrink-0">Lateral</span>
          <input
            type="range"
            min="-0.35"
            max="0.35"
            step="0.01"
            value={offsetX}
            onChange={(e) => {
              const val = parseFloat(e.target.value);
              setOffsetX(val);
              setYawDeg(Math.round((val / 0.35) * 24));
            }}
            className="crimson-slider flex-1"
            aria-label="ArUco horizontal offset X"
          />
          <span className="text-zinc-300 w-12 text-right">
            {offsetX >= 0 ? `+${offsetX.toFixed(2)}` : offsetX.toFixed(2)}m
          </span>
        </label>
      </div>

      {/* Real-Time tvec & Yaw Readout */}
      <div className="pt-2.5 border-t border-white/10 font-mono text-[10px] sm:text-[11px] flex flex-wrap items-center justify-between gap-1.5 text-zinc-200">
        <span>
          <span className="text-crimson-500 font-bold">X:</span> {tvecX.toFixed(2)}m
        </span>
        <span>
          <span className="text-blue-400 font-bold">Y:</span> {tvecY.toFixed(2)}m
        </span>
        <span>
          <span className="text-emerald-400 font-bold">Z:</span> {tvecZ.toFixed(2)}m
        </span>
        <span>
          <span className="text-zinc-400">Yaw:</span> {yawDeg}°
        </span>
      </div>
    </div>
  );
}

/**
 * Widget 3: ROS 2 Network Topology // Interactive Node Graph
 */
const ROS_NODES = [
  {
    id: 'camera',
    name: '/camera_node',
    topicOut: '/image_raw',
    logs: [
      '[ROS2] Node /camera_node active | Publishing /image_raw @ 30Hz (640x480 RGB8)',
      '[CALIB] Applied camera_calibration.npz intrinsics -> frame undistorted',
    ],
  },
  {
    id: 'vision',
    name: '/vision_core_node',
    topicOut: '/target_pose',
    logs: [
      '[ROS2] Node /vision_core_node active | Publishing /target_pose @ 30Hz',
      '[CV] ArUco DICT_4X4_100 + solvePnP -> tvec(x, y, z) | HSV fallback ready',
    ],
  },
  {
    id: 'pid',
    name: '/pid_controller',
    topicOut: '/cmd_vel',
    logs: [
      '[ROS2] Node /pid_controller active | Subscribed /target_pose -> /cmd_vel',
      '[CTRL] Closed-loop PID angular/linear correction computed (Kp=0.42, Kd=0.12)',
    ],
  },
  {
    id: 'motor',
    name: '/motor_actuation_node',
    topicOut: null,
    logs: [
      '[ROS2] Node /motor_actuation_node active | Subscribed /cmd_vel',
      '[SERIAL] PySerial send: M:L142:R128 -> Arduino Uno (L298N PWM active)',
    ],
  },
];

function RosTopologyWidget() {
  const [activeNodeId, setActiveNodeId] = useState('vision');
  const activeNode = ROS_NODES.find((n) => n.id === activeNodeId) || ROS_NODES[1];

  return (
    <div className="group relative md:col-span-2 rounded-2xl border border-white/10 bg-[#111114]/90 backdrop-blur-sm p-4 sm:p-5 text-left hover:border-crimson-500/40 transition-colors">
      <CornerBrackets />

      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-3.5 border-b border-white/10">
        <div className="flex items-center gap-1.5 text-[11px] font-mono font-semibold text-zinc-200 uppercase tracking-wider">
          <Network className="w-3.5 h-3.5 text-crimson-500 shrink-0" aria-hidden="true" />
          <span>ROS 2 NETWORK TOPOLOGY // INTERACTIVE NODE GRAPH</span>
        </div>
        <span className="text-[10px] font-mono text-zinc-400">
          Click a node to inspect telemetry
        </span>
      </div>

      {/* Horizontal / Responsive Node Pipeline */}
      <div className="flex flex-wrap lg:flex-nowrap items-center justify-between gap-2 mb-3.5">
        {ROS_NODES.map((node, idx) => {
          const isSelected = node.id === activeNodeId;
          return (
            <React.Fragment key={node.id}>
              <button
                type="button"
                onClick={() => setActiveNodeId(node.id)}
                aria-pressed={isSelected}
                className={`px-2.5 py-2 rounded-lg border font-mono text-[11px] transition-all text-left flex items-center gap-1.5 shrink-0 ${
                  isSelected
                    ? 'bg-crimson-500/20 border-crimson-500 text-white shadow-[0_0_16px_rgba(230,57,70,0.22)] font-semibold'
                    : 'bg-[#08080a] border-white/10 text-zinc-300 hover:border-white/25 hover:text-white'
                }`}
              >
                <Cpu
                  className={`w-3 h-3 shrink-0 ${
                    isSelected ? 'text-crimson-500' : 'text-zinc-500'
                  }`}
                  aria-hidden="true"
                />
                <span>{node.name}</span>
              </button>

              {node.topicOut && (
                <div
                  aria-hidden="true"
                  className="hidden sm:flex flex-col items-center justify-center flex-1 min-w-[44px] px-1"
                >
                  <span className="text-[9px] font-mono text-zinc-400 mb-1 whitespace-nowrap">
                    {node.topicOut}
                  </span>
                  <div className="relative w-full h-[2px] bg-white/15 overflow-hidden rounded-full">
                    <span className="absolute top-1/2 -translate-y-1/2 w-2.5 h-[2px] bg-crimson-500 rounded-full animate-ros-pulse" />
                  </div>
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Live Terminal Log Box */}
      <div
        role="status"
        aria-live="polite"
        className="rounded-xl bg-[#070709] border border-white/10 px-3.5 py-2.5 font-mono text-[11px] space-y-1 text-zinc-300 overflow-x-auto"
      >
        {activeNode.logs.map((line, idx) => (
          <div key={idx} className="flex items-start gap-2 whitespace-nowrap sm:whitespace-normal">
            <span className="text-crimson-500 font-bold shrink-0">&gt;</span>
            <span className={idx === 0 ? 'text-white' : 'text-zinc-400'}>{line}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function HeroBento() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <PidSandboxWidget />
      <ArucoPoseWidget />
      <RosTopologyWidget />
    </div>
  );
}
