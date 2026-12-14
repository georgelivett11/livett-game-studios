import { useState } from 'react';
import styles from './ArchitectureDiagram.module.css';

const TRANSPORTS = {
  local: {
    label: 'Local transport',
    tech: 'BroadcastChannel + localStorage',
    text: 'Connects browser tabs on one device with no server at all. Used for single-player and same-device play.',
    status: 'Fully tested',
    verified: true,
  },
  online: {
    label: 'Online transport',
    tech: 'Supabase Realtime + Postgres',
    text: 'Realtime broadcast and presence. Postgres server functions referee: server-clock answer stamps, membership and the six-seat limit, results only from room members.',
    status: 'Implemented · live verification pending',
    verified: false,
  },
} as const;

type Transport = keyof typeof TRANSPORTS;

const PLAYERS = ['P2', 'P3', 'P4', 'P5', 'P6'];

/** How one match stays in sync: the host runs the engine, everyone else sends actions. */
export function ArchitectureDiagram() {
  const [transport, setTransport] = useState<Transport>('local');
  const current = TRANSPORTS[transport];

  return (
    <figure className={styles.diagram}>
      <div className={styles.switch} role="group" aria-label="Choose a network transport">
        {(Object.keys(TRANSPORTS) as Transport[]).map((key) => (
          <button key={key} type="button" aria-pressed={transport === key} className={styles.switchButton} onClick={() => setTransport(key)}>
            {TRANSPORTS[key].label}
          </button>
        ))}
      </div>

      <div className={styles.flow}>
        <div className={styles.node} data-kind="host">
          <span className={styles.nodeLabel}>Host browser</span>
          <strong className={styles.nodeTitle}>Deterministic engine</strong>
          <span className={styles.nodeText}>State machine · seeded RNG · snapshots</span>
        </div>

        <div className={styles.lanes} aria-hidden="true">
          <div className={styles.lane} data-dir="out">
            <span className={styles.laneLabel}>Redacted state →</span>
            <span className={styles.packet} />
            <span className={styles.packet} style={{ animationDelay: '-1.1s' }} />
          </div>
          <div className={styles.lane} data-dir="in">
            <span className={styles.laneLabel}>← Actions only</span>
            <span className={styles.packet} />
            <span className={styles.packet} style={{ animationDelay: '-1.4s' }} />
          </div>
        </div>

        <div className={styles.node} data-kind="transport" key={transport}>
          <span className={styles.nodeLabel}>{current.label}</span>
          <strong className={styles.nodeTitle}>{current.tech}</strong>
          <span className={styles.nodeText}>{current.text}</span>
          <span className={styles.status} data-verified={current.verified || undefined}>
            {current.status}
          </span>
        </div>

        <div className={styles.lanes} aria-hidden="true">
          <div className={styles.lane} data-dir="out">
            <span className={styles.packet} />
            <span className={styles.packet} style={{ animationDelay: '-0.7s' }} />
          </div>
          <div className={styles.lane} data-dir="in">
            <span className={styles.packet} />
            <span className={styles.packet} style={{ animationDelay: '-1.6s' }} />
          </div>
        </div>

        <div className={styles.node} data-kind="players">
          <span className={styles.nodeLabel}>Other players</span>
          <span className={styles.avatars} aria-hidden="true">
            {PLAYERS.map((p) => (
              <span key={p}>{p}</span>
            ))}
          </span>
          <span className={styles.nodeText}>Send votes, answers, lifelines and wagers. Never scores.</span>
        </div>
      </div>

      <figcaption className={styles.caption}>
        The host’s browser runs the engine and broadcasts a redacted view: answers and secret wagers stay private until the reveal. Other
        players send actions only.
      </figcaption>
    </figure>
  );
}
