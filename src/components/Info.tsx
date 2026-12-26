import { useState } from 'react'
import {
  ArrowRight,
  BookOpen,
  ClipboardCopy,
  ExternalLink,
  Heart,
  Lightbulb,
  MessagesSquare,
  Presentation,
} from 'lucide-react'
import { repo, stripe } from '../content/chapters'
import { course } from '../content/catalogue'
import { useStudy } from '../study/Study'
import { Crumbs } from './Common'
import './info.css'

const rooms = [
  {
    slug: 'q-a',
    title: 'Ask a question',
    text: 'Link the lesson, show what you tried and point to the first step that stopped making sense.',
    button: 'Browse Q&A',
    icon: MessagesSquare,
  },
  {
    slug: 'show-and-tell',
    title: 'Show your work',
    text: 'Share a graph, notebook or simulation. Explain one result and a limitation others could investigate.',
    button: 'Show and tell',
    icon: Presentation,
  },
  {
    slug: 'ideas',
    title: 'Suggest an idea',
    text: 'Propose a missing concept or a new experiment. Say who would use it and what they should learn.',
    button: 'Explore ideas',
    icon: Lightbulb,
  },
]
const discussion = repo + '/discussions'
function Draft() {
  const { notify } = useStudy()
  const [chapter, select] = useState(course[0].id)
  const [kind, choose] = useState('q-a')
  const selected = course.find((c) => c.id === chapter)!
  const key = kind === 'show-and-tell' ? 'project/' : 'chapter/'
  const prompt =
    kind === 'q-a'
      ? ['I expected…', 'I tried…', 'The first step I could not explain was…', 'My question is…']
      : kind === 'ideas'
        ? ['The learner I have in mind is…', 'I would add…', 'A way to test whether it helps is…']
        : [
            'My question was…',
            'I used these data and assumptions…',
            'I checked the result by…',
            'One limitation is…',
            'I would welcome feedback on…',
          ]
  const template =
    '[' +
    selected.title +
    '](https://dmoliveira.github.io/chemistry-atlas/#/' +
    key +
    selected.id +
    ')\n\n' +
    prompt.join('\n\n')
  return (
    <section className="panel share-draft">
      <h2>Start a discussion</h2>
      <p>
        Choose a chapter and copy a starting outline. Edit it in GitHub before posting. This outline
        contains only public course information.
      </p>
      <div className="draft-select">
        <label className="field">
          Category
          <select value={kind} onChange={(e) => choose(e.target.value)}>
            {rooms.map((r) => (
              <option key={r.slug} value={r.slug}>
                {r.title}
              </option>
            ))}
          </select>
        </label>
        <label className="field">
          Chapter
          <select value={chapter} onChange={(e) => select(e.target.value)}>
            {course.map((c) => (
              <option value={c.id} key={c.id}>
                {c.title}
              </option>
            ))}
          </select>
        </label>
      </div>
      <pre>{template}</pre>
      <div className="actions">
        <button
          className="btn compact secondary"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(template)
              notify('Discussion outline copied')
            } catch {
              window.prompt('Copy the outline', template)
            }
          }}
        >
          <ClipboardCopy size={16} />
          Copy outline
        </button>
        <a
          className="btn compact"
          href={discussion + '/new?category=' + kind}
          target="_blank"
          rel="noreferrer"
        >
          Continue on GitHub <ExternalLink size={15} />
        </a>
      </div>
    </section>
  )
}
function Community() {
  return (
    <div className="inner page info">
      <Crumbs items={[['Community']]} />
      <header className="feature">
        <div>
          <span className="kicker">GitHub Discussions</span>
          <h1>Community</h1>
          <p>
            Compare predictions, ask for a second pair of eyes or share a project. Anyone can read the
            public discussions. A GitHub account is needed to post.
          </p>
          <a className="btn" href={discussion}>
            Visit the discussions <ExternalLink size={17} />
          </a>
        </div>
        <img className="plate-art" src="./art/14.webp" alt="" />
      </header>
      <div className="room-cards">
        {rooms.map(({ slug, title, text, button, icon: Icon }) => (
          <a key={slug} className="panel" href={discussion + '/categories/' + slug}>
            <Icon size={26} />
            <h2>{title}</h2>
            <p>{text}</p>
            <span className="text-link">
              {button} <ArrowRight size={16} />
            </span>
          </a>
        ))}
      </div>
      <div className="split">
        <Draft />
        <aside className="stack">
          <div className="panel">
            <h3>Keep it useful</h3>
            <p>
              Be specific and patient. Show units, cite sources and give others credit. Keep the
              experiments computational.
            </p>
            <p>
              Discussions and issues are public. Keep personal information, assessment records, study
              backups and credentials out of posts.
            </p>
            <a className="text-link" href={repo + '/blob/main/CODE_OF_CONDUCT.md'}>
              Community guidelines <ArrowRight size={16} />
            </a>
          </div>
          <div className="panel">
            <h3>Teach a class</h3>
            <p>
              Try a 20-minute coating investigation or a 50-minute sensor design challenge. Each has a
              worked answer and a peer review rubric.
            </p>
            <a className="text-link" href={repo + '/blob/main/docs/teaching.md'}>
              Teaching guide <ExternalLink size={15} />
            </a>
          </div>
          <div className="references">
            <h3>Improve the course</h3>
            <a href={repo + '/issues/new?template=correction.yml'}>
              Report a chemistry correction <ExternalLink size={14} />
            </a>
            <a href={repo + '/issues/new?template=bug.yml'}>
              Report a site problem <ExternalLink size={14} />
            </a>
            <a href={repo + '/blob/main/CONTRIBUTING.md'}>
              Contribute code or a lesson <ExternalLink size={14} />
            </a>
          </div>
        </aside>
      </div>
    </div>
  )
}
function About() {
  return (
    <div className="inner page info">
      <Crumbs items={[['About']]} />
      <header className="feature">
        <div>
          <span className="kicker">An open chemistry course</span>
          <h1>About the atlas</h1>
          <p>
            Chemistry Atlas is for people who want to connect atoms and reactions to code, materials and
            machines. Start with units and measurements, then follow the questions into devices,
            simulation and data analysis.
          </p>
          <a className="btn" href="#/paths">
            Choose a study plan <ArrowRight size={17} />
          </a>
        </div>
        <img className="plate-art" src="./art/atom.webp" alt="" />
      </header>
      <div className="split">
        <article className="prose information">
          <h2>How to use this course</h2>
          <p>
            Try the opening question before reading a lesson. Work through the calculation, predict what
            will happen in a lab, and test one variable at a time. Every lesson has two checks, a recall
            card and a linked lab.
          </p>
          <p>
            Each chapter ends with an investigation using small, illustrative data. The four-year plan is
            a suggested pace for self-study alongside another course. The atlas does not award credit or
            certify laboratory skills.
          </p>
          <h2>Where your work goes</h2>
          <p>
            Your bookmarks, notes, completed lessons, solved questions, project tasks and review dates are
            stored in this browser on this device. The course has no account system, analytics or progress
            server. Browsers share site storage across pages on the same origin. Keep confidential
            information out of your notes.
          </p>
          <p>
            Private browsing, storage limits and clearing site data can remove your work. Use{' '}
            <a href="#/progress">My progress</a> to export a JSON backup. Import it in another browser to
            merge your records. Conflicting notes are kept together. Save a separate copy before merging.
          </p>
          <p>
            GitHub hosts this website and handles public contributions. Like any web host it receives
            requests when pages load. Stripe handles optional donations. The course never receives card
            details. Links to external sites follow those sites’ privacy policies.
          </p>
          <h2>Offline reading and media</h2>
          <p>
            On a supported browser the course files, graphs, notebooks and transcripts are cached after
            the first full online load. Open the site once with a connection before travelling. Clearing
            the browser cache may remove offline access.
          </p>
          <p>
            On the <a href="#/films">films page</a>, save the full set for offline use or open a film to
            download individual files. Each video has English captions and a clickable transcript. Listen
            on a lesson uses your browser’s speech service. Voice availability, pronunciation and network
            use depend on your device.
          </p>
          <h2>Scope and sources</h2>
          <p>
            These are virtual investigations for education. The diagrams are simplified and some scales
            are exaggerated. Model results depend on the assumptions shown beside each lab. Use supervised
            instruction and approved procedures for physical laboratory work.
          </p>
          <p>
            The course was developed with AI assistance, including illustrations and recorded narration.
            The chapter reading lists link to textbooks, teaching materials and reference tables.
            Numerical checks test the implemented examples. A subject expert has not independently
            reviewed the entire course.
          </p>
          <p>
            Report a mistake through the <a href="#/community">community page</a> and include a source or
            worked counterexample when possible.
          </p>
        </article>
        <aside className="stack">
          <div className="panel">
            <span className="label">
              <Heart size={17} /> Optional support
            </span>
            <h3>Keep learning open</h3>
            <p>
              All lessons and tools are free. If the atlas helps you, an optional donation supports
              continued work on the course.
            </p>
            <a className="btn compact" href={stripe} rel="noreferrer">
              Support via Stripe <ExternalLink size={15} />
            </a>
          </div>
          <div className="references">
            <h3>Explore further</h3>
            <a href="#/reference/sources">
              <BookOpen size={17} />
              Reading list <ArrowRight size={16} />
            </a>
            <a href={repo}>
              Source code <ExternalLink size={15} />
            </a>
            <a href={repo + '/blob/main/LICENSE'}>
              MIT licence <ExternalLink size={15} />
            </a>
            <a href={repo + '/blob/main/docs/sources.md'}>
              Sources and credits <ExternalLink size={15} />
            </a>
            <a href="#/community">
              Share a correction <ArrowRight size={16} />
            </a>
          </div>
        </aside>
      </div>
    </div>
  )
}
export default function Info({ page }: { page: string }) {
  return page === 'community' ? <Community /> : <About />
}
