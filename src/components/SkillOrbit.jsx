const techIcons = {
  react: (
    <svg viewBox="-11.5 -10.23174 23 20.46348" className="h-5 w-5" aria-hidden="true">
      <circle r="2.05" fill="#00d8ff" />
      <g fill="none" stroke="#00d8ff" strokeWidth="1">
        <ellipse rx="11" ry="4.2" />
        <ellipse rx="11" ry="4.2" transform="rotate(60)" />
        <ellipse rx="11" ry="4.2" transform="rotate(120)" />
      </g>
    </svg>
  ),
  java: (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="#f87171" strokeWidth="1.8" aria-hidden="true">
      <path d="M11 3c2.8 2.2-2.2 3.2.2 5.3M15 3c2.8 2.2-2.2 3.2.2 5.3" strokeLinecap="round" />
      <path d="M6.5 11.5c3.8 1 7.5 1 11 0M7 15c3.5.9 6.9.9 10.2 0M8.2 18.5h7.6" strokeLinecap="round" />
    </svg>
  ),
  node: (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
      <path
        fill="#68d391"
        d="M12 2.5 3.9 7.2v9.6l8.1 4.7 8.1-4.7V7.2L12 2.5Zm0 2.2 6.2 3.6v7.4L12 19.3l-6.2-3.6V8.3L12 4.7Z"
      />
      <path fill="#68d391" d="M9.2 15.8V8.3h1.7l3.3 4.7V8.3h1.7v7.5h-1.7l-3.3-4.7v4.7H9.2Z" />
    </svg>
  ),
  sql: (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="#60a5fa" strokeWidth="1.8" aria-hidden="true">
      <ellipse cx="12" cy="5" rx="7.5" ry="2.8" />
      <path d="M4.5 5v10c0 1.6 3.4 3 7.5 3s7.5-1.4 7.5-3V5" />
      <path d="M4.5 10c0 1.6 3.4 3 7.5 3s7.5-1.4 7.5-3" />
    </svg>
  ),
  python: (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
      <path
        fill="#ffd166"
        d="M12.4 3.2c3.2 0 4.4.9 4.4 3.2v2.2H9.9c-2.1 0-3.7 1.6-3.7 3.7v1H4.8c-1.8 0-2.8-1.3-2.8-3.5 0-2.9 1.8-4 4.7-4h1.2V4.7c0-.9.7-1.5 1.6-1.5h2.9Z"
      />
      <path
        fill="#60a5fa"
        d="M11.6 20.8c-3.2 0-4.4-.9-4.4-3.2v-2.2h6.9c2.1 0 3.7-1.6 3.7-3.7v-1h1.4c1.8 0 2.8 1.3 2.8 3.5 0 2.9-1.8 4-4.7 4h-1.2v1.1c0 .9-.7 1.5-1.6 1.5h-2.9Z"
      />
      <circle cx="10" cy="5.9" r=".8" fill="#0f172a" />
      <circle cx="14" cy="18.1" r=".8" fill="#0f172a" />
    </svg>
  ),
  git: (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
      <path
        fill="#fb7185"
        d="m21.2 10.6-7.8-7.8a2 2 0 0 0-2.8 0L8.8 4.6l2 2A2.3 2.3 0 0 1 14 9.5l2.1 2.1a2.3 2.3 0 1 1-1.2 1.2l-2-2v5.1a2.3 2.3 0 1 1-1.7 0v-5.2a2.3 2.3 0 0 1-1.5-3L7.6 5.8l-4.8 4.8a2 2 0 0 0 0 2.8l7.8 7.8a2 2 0 0 0 2.8 0l7.8-7.8a2 2 0 0 0 0-2.8Z"
      />
    </svg>
  ),
};

function OrbitNode({ icon, label, position }) {
  return (
    <span className={`orbit-node ${position}`} title={label} aria-label={label}>
      {techIcons[icon]}
    </span>
  );
}

export default function SkillOrbit() {
  return (
    <div className="orbit-container float-soft" aria-label="Animated skill orbit">
      <div className="orbit-avatar">
        <div className="text-center">
          <div className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-amber-200">
            US
          </div>
          <div className="mt-1 text-[10px] font-bold uppercase text-slate-500">Dev profile</div>
        </div>
      </div>

      <div className="orbit-ring ring-one">
        <OrbitNode icon="react" label="React.js" position="node-top" />
        <OrbitNode icon="java" label="Java" position="node-bottom" />
      </div>

      <div className="orbit-ring ring-two">
        <OrbitNode icon="node" label="Node.js" position="node-left" />
        <OrbitNode icon="sql" label="SQL databases" position="node-right" />
      </div>

      <div className="orbit-ring ring-three">
        <OrbitNode icon="python" label="Python" position="node-nw" />
        <OrbitNode icon="git" label="Git" position="node-se" />
      </div>
    </div>
  );
}
