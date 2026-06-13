export default function ProjectVisual({ project, large = false }) {
  return (
    <div className={`project-visual ${large ? 'project-visual--large' : ''}`} style={{ '--accent': project.accent, '--secondary': project.secondary }}>
      <div className="project-visual__glow" />
      <div className="project-window">
        <div className="project-window__bar"><i /><i /><i /><span>{project.id}.product</span></div>
        <div className="project-window__body">
          <div className="project-window__sidebar">
            <b>{project.title.slice(0, 1)}</b>
            {[1, 2, 3, 4].map((item) => <i key={item} />)}
          </div>
          <div className="project-window__content">
            <div className="project-window__meta"><small>OVERVIEW</small><span>•••</span></div>
            <div className="project-window__stat">
              <small>ACTIVE SIGNAL</small>
              <strong>{project.index === '05' ? '+18.42%' : project.index === '02' ? '124' : '8,420'}</strong>
              <em>↗ 12.8%</em>
            </div>
            <div className="project-window__chart">
              {[28, 43, 35, 57, 48, 72, 64, 88, 79, 94].map((height, index) => <i key={index} style={{ height: `${height}%` }} />)}
            </div>
            <div className="project-window__rows"><i /><i /><i /></div>
          </div>
        </div>
      </div>
      <span className="project-visual__label font-mono">{project.metric}</span>
    </div>
  )
}
