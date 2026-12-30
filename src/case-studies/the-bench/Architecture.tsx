import styles from './Architecture.module.css';

const BROWSER = [
  { name: 'Screens', detail: 'Lazy-loaded React chunks' },
  { name: 'Game store', detail: 'Zustand: career, cases, hearings, saves' },
  { name: 'Pure game engine', detail: 'Hearing state machine, evaluation, generator, appeals, press, career' },
  { name: 'Public case data', detail: '16 typed cases. Hidden answers kept in a separate module' },
  { name: 'Local saves', detail: 'localStorage slots, autosave, JSON export and import' },
];

const FLOWS = [
  { label: 'Cloud saves', from: 'Game store', to: 'PostgreSQL with Row Level Security' },
  { label: 'Judgment (server mode)', from: 'Pure game engine', to: 'evaluate-judgment' },
  { label: 'Free-text question', from: 'Screens', to: 'interview-ai' },
];

const SERVER = [
  { name: 'Auth', detail: 'Email and password accounts' },
  { name: 'PostgreSQL with Row Level Security', detail: 'Profiles, career saves and decisions, owner-only. Server-only tables for hidden answers and ledgers' },
  { name: 'evaluate-judgment', detail: 'Edge Function: marks judgments against hidden answers, with the same engine code as the browser' },
  { name: 'interview-ai', detail: 'Edge Function: optional in-character witness answers from a server-side language model. Falls back to authored dialogue' },
];

/** The browser game and its optional backend, from TECHNICAL-OVERVIEW.md. */
export function Architecture() {
  return (
    <figure className={styles.diagram}>
      <div className={styles.columns}>
        <section className={styles.column} aria-labelledby="arch-browser">
          <header className={styles.columnHead}>
            <h3 id="arch-browser">In the browser</h3>
            <span className={styles.status} data-tone="done">
              Complete and tested
            </span>
          </header>
          <ul className={styles.list}>
            {BROWSER.map((item) => (
              <li key={item.name}>
                <strong>{item.name}</strong>
                <span>{item.detail}</span>
              </li>
            ))}
          </ul>
        </section>

        <div className={styles.flows} aria-label="Connections">
          <ul>
            {FLOWS.map((flow) => (
              <li key={flow.label}>
                <span className={styles.flowLabel}>{flow.label}</span>
                <span className={styles.arrow} aria-hidden="true" />
                <span className="visually-hidden">
                  from {flow.from} to {flow.to}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <section className={`${styles.column} ${styles.server}`} aria-labelledby="arch-server">
          <header className={styles.columnHead}>
            <h3 id="arch-server">Supabase (optional)</h3>
            <span className={styles.status} data-tone="pending">
              Implemented · deployment pending
            </span>
          </header>
          <ul className={styles.list}>
            {SERVER.map((item) => (
              <li key={item.name}>
                <strong>{item.name}</strong>
                <span>{item.detail}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
      <figcaption className={styles.caption}>
        The browser game runs entirely on the player’s device. The backend is written, type-checked and smoke-tested locally, but has not yet been deployed
        to or tested against a live production Supabase project.
      </figcaption>
    </figure>
  );
}
