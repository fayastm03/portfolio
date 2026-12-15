import { useRef, type MouseEvent } from 'react'
import { projects, type Project } from '../data/portfolio'
import { Icon } from '../components/Icon'
import n8nLogo from '../../assets/n8n-logo.svg'

function WorkflowOverview() {
  return <figure className="workflow-overview">
    <figcaption>
      Workflow overview
      <img src={n8nLogo} width="110" height="22" alt="n8n" />
    </figcaption>
    <ol className="flow-stages">
      <li>Receive &amp; validate<span>Webhook</span></li>
      <li>Classify enquiry<span>Gemini</span></li>
      <li>Save record<span>Google Sheets</span></li>
      <li>Notify team<span>Slack</span></li>
    </ol>
    <p className="approval-path"><strong>Reply flow design</strong> A person reviews and approves the draft before sending.</p>
  </figure>
}

function ProjectCard({ project, compact = false }: { project: Project; compact?: boolean }) {
  const Heading = compact ? 'h4' : 'h3'
  const dialog = useRef<HTMLDialogElement>(null)
  function open(event: MouseEvent<HTMLButtonElement>) {
    event.currentTarget.focus({ preventScroll: true })
    dialog.current?.showModal()
  }

  return <article className={compact ? 'project project-row' : project.workflow ? 'project workflow-project' : 'project'}>
    {project.image && !compact && <button className="project-preview" onClick={open} aria-label={`View ${project.title} project details`} aria-haspopup="dialog">
      <img src={project.image} alt={project.alt} loading="lazy" />
      <span className="preview-icon"><span className="preview-label">Details</span><Icon name="northeast" /></span>
    </button>}
    {compact && project.image && <img className="list-thumbnail" src={project.image} alt={project.alt} loading="lazy" />}
    <div className="project-copy">
      <div className="project-meta">{project.category}</div>
      <Heading>{project.title}</Heading>
      <p>{project.summary}</p>
      {(compact || project.live) && <div className="project-actions">
        {compact && <button type="button" onClick={open} aria-haspopup="dialog" aria-label={`View ${project.title} project details`}>Project details</button>}
        {project.live && <a href={project.live} target="_blank" rel="noreferrer" aria-label={`Live demo of ${project.title}`}>Live demo <Icon name="northeast" /></a>}
      </div>}
      {project.workflow && <button className="button primary workflow-trigger" onClick={open} aria-haspopup="dialog">View workflow details <Icon name="northeast" /></button>}
    </div>
    {project.workflow && <WorkflowOverview />}
    <dialog ref={dialog} aria-label={`${project.title} project details`}
      onClick={e => { if (e.target === e.currentTarget) dialog.current?.close() }}>
      <div className="detail-content">
        <button autoFocus className="close-button" onClick={() => dialog.current?.close()} aria-label="Close project details"><Icon name="close" /></button>
        {project.image && <img className="detail-image" src={project.image} loading="lazy" alt={project.alt} />}
        <div className="detail-body">
          <div className="project-meta">{project.category}</div><h2>{project.title}</h2>
          <p>{project.summary}</p>
          <h3>What I built</h3><ul>{project.details.map(detail => <li key={detail}>{detail}</li>)}</ul>
          {project.workflow && <>
            <h3>Tested locally</h3><p>{project.workflow.tested}</p>
            <h3>Approval flow design</h3><p>{project.workflow.designed}</p>
          </>}
          <p className="stack">{project.stack.join('  /  ')}</p>
          {project.live && <a href={project.live} className="button primary" target="_blank" rel="noreferrer">Live demo <Icon name="northeast" /></a>}
        </div>
      </div>
    </dialog>
  </article>
}

export function Work() {
  return <section id="work" className="section work">
    <div className="section-heading"><h2>Selected work</h2></div>
    <div className="project-grid">{projects.filter(project => project.featured).map(project => <ProjectCard key={project.title} project={project} />)}</div>
    <div className="more-projects">
      <h3 className="more-heading">More projects</h3>
      {projects.filter(project => !project.featured).map(project => <ProjectCard key={project.title} project={project} compact />)}
      <article className="compact-project">
      <div>
        <h4>AI Exam Assistant</h4>
        <p>An online exam platform where teachers create tests and use AI to draft feedback. Students take exams and see their scores by topic, so they know what to study next.</p>
      </div>
      <a href="https://github.com/fayastm03/ai-exam-assistant" target="_blank" rel="noreferrer">Source code <Icon name="northeast" /></a>
      </article>
    </div>
  </section>
}
