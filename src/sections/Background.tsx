import { ExperienceRoute } from '../components/ExperienceRoute'

const capabilities = [
  ['Mobile development', 'Flutter · Dart · Provider', 'Cross-platform interfaces for real-time conversations, shopping carts, and mobile checkout.'],
  ['Frontend development', 'React · Next.js', 'Responsive storefronts that connect product discovery, ordering, and inventory management.'],
  ['Backend integration', 'Node.js · MongoDB · Socket.IO', 'REST APIs for accounts and orders, with persistent message history and real-time delivery.'],
  ['Workflow automation & AI integration', 'n8n · Gemini', 'Webhook intake and Gemini classification feed an OAuth-connected Google Sheet and notify the team in Slack.'],
]

export function Background() {
  return <>
    <section id="services" className="band"><div className="section split" id="toolkit">
      <h2>Capabilities</h2><div className="rows">{capabilities.map(([title, stack, desc]) => <article className="row" key={title}>
        <h3>{title}</h3><p>{desc}</p><small>{stack}</small>
      </article>)}</div>
    </div></section>
    <section id="experience" className="section split experience"><h2>Experience<br /> &amp; education</h2>
      <ExperienceRoute />
    </section>
  </>
}
