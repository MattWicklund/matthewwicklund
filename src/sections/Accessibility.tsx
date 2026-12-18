import Container from '../components/Container/Container'
import '../styles/engineering.css'
import '../styles/accessibility.css'

const services = [
  {
    title: 'Source-code remediation',
    description:
      'Turn audit findings into lasting fixes in your React and TypeScript codebase.',
    icon: <path d="m8 7-5 5 5 5m8-10 5 5-5 5m-3-13-2 16" />,
  },
  {
    title: 'Accessible interfaces',
    description:
      'Build interfaces with semantic HTML, keyboard navigation, and screen reader support.',
    icon: (
      <>
        <circle cx="12" cy="4" r="2" />
        <path d="M12 6v8h6l3 6M12 10h5M8 10a6 6 0 1 0 7 9" />
      </>
    ),
  },
  {
    title: 'Regression testing',
    description:
      'Validate fixes and add tests that help keep accessibility improvements in place as your product evolves.',
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="m8 12 3 3 5-6" />
      </>
    ),
  },
  {
    title: 'Agency partnerships',
    description:
      'Partner with accessibility and digital agencies to take audit recommendations through implementation.',
    icon: (
      <>
        <path d="m3 7 4-3 5 2 5-2 4 3-2 9-4 4-3-1-2 1-7-6Z" />
        <path d="m12 6-4 5 3 2 3-3 5 6m-7 0 3 4m-7-6 4 5" />
      </>
    ),
  },
]

const process = [
  ['Review', 'Review your existing audit findings, application architecture, and accessibility objectives.'],
  ['Plan', 'Prioritize issues, define the scope of work, and establish clear deliverables.'],
  ['Remediate', 'Implement accessibility improvements directly in your codebase through documented pull requests.'],
  ['Validate', 'Verify improvements through manual testing and automated regression tests.'],
]

export default function Accessibility() {
  return (
    <section
      className="engineering accessibility"
      id="accessibility"
      aria-labelledby="accessibility-title"
    >
      <Container>
        <p className="engineering__label">Accessibility Engineering</p>

        <div className="engineering__intro">
          <h2 id="accessibility-title">
            I don’t just find accessibility issues. I fix them.
          </h2>
          <div className="accessibility__intro-copy">
            <p>
              I help companies transform accessibility audit findings into
              production-ready engineering solutions.
            </p>
            <p>
              Specialized in React, TypeScript, complex web applications, and WCAG
              accessibility remediation.
            </p>
            <div className="accessibility__cta">
              <p>
                Already have an accessibility audit? Need an experienced engineer
                to implement the findings?
              </p>
              <div className="accessibility__actions">
                <a
                  className="accessibility__button accessibility__button--primary"
                  href="mailto:mattwicklundlessons@gmail.com?subject=Accessibility%20engineering%20project"
                >
                  Discuss your project <span aria-hidden="true">↗</span>
                </a>
                <a
                  className="accessibility__button accessibility__button--secondary"
                  href="https://accessibility.matthewwicklund.com"
                >
                  Explore Accessibility Lab
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
              <p className="accessibility__cta-note">
                Available for project-based engagements and ongoing engineering support.
              </p>
            </div>
          </div>
        </div>

        <div className="accessibility__services">
          {services.map(({ title, description, icon }) => (
            <article className="engineering__card accessibility__service" key={title}>
              <svg
                className="accessibility__icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                focusable="false"
              >
                {icon}
              </svg>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>

        <article
          className="engineering__featured accessibility__experience"
          id="accessibility-experience"
          aria-labelledby="accessibility-experience-title"
        >
          <div>
            <p className="engineering__kicker">Experience in production</p>
            <h3 id="accessibility-experience-title">Real-world accessibility engineering</h3>
          </div>
          <div className="engineering__body">
            <p>
              Accessibility is an essential part of building reliable, inclusive software.
            </p>
            <p>
              With six years of professional software engineering experience at Ookla,
              I’ve translated third-party accessibility audit findings into
              production-ready improvements within complex enterprise applications.
            </p>
            <p>
              My approach combines practical software engineering, manual accessibility
              testing, and automated regression testing to deliver improvements that
              remain in place as your application evolves.
            </p>
          </div>
        </article>

        <section className="accessibility__process" aria-labelledby="accessibility-process-title">
          <div>
            <p className="engineering__kicker">Working together</p>
            <h3 id="accessibility-process-title">
              From audit to implementation.
            </h3>
            <p className="accessibility__process-description">
              Experience this process firsthand in my interactive
              Accessibility Lab.
            </p>
            <a
              className="accessibility__button accessibility__button--secondary"
              href="https://accessibility.matthewwicklund.com"
            >
              Explore Accessibility Lab
              <span aria-hidden="true">↗</span>
            </a>
          </div>
          <ol className="accessibility__steps">
            {process.map(([title, description]) => (
              <li key={title}>
                <h4>{title}</h4>
                <p>{description}</p>
              </li>
            ))}
          </ol>
        </section>

        <p className="accessibility__availability">
          Independent software engineer <span aria-hidden="true">·</span> Based in
          Europe <span aria-hidden="true">·</span> Available worldwide
        </p>
      </Container>
    </section>
  )
}
