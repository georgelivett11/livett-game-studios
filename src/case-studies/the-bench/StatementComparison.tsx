import { useState } from 'react';
import { STATEMENT_ACCOUNTS, STATEMENT_NOTE, STATEMENT_ROWS, type AccountId } from './content';
import styles from './StatementComparison.module.css';

/**
 * Interactive version of the game's automatic statement comparison
 * (screenshot 07), using the witness's genuine words from The Midnight
 * Witness. Visitors choose which accounts to lay side by side.
 */
export function StatementComparison() {
  const [shown, setShown] = useState<Record<AccountId, boolean>>({ first: true, second: true, court: true });
  const visible = STATEMENT_ACCOUNTS.filter((account) => shown[account.id]);

  const toggle = (id: AccountId) =>
    setShown((current) => {
      const next = { ...current, [id]: !current[id] };
      // Keep at least one account on the table.
      return Object.values(next).some(Boolean) ? next : current;
    });

  return (
    <div className={styles.wrap}>
      <div className={styles.controls} role="group" aria-label="Accounts to compare">
        {STATEMENT_ACCOUNTS.map((account) => (
          <button key={account.id} type="button" className={styles.toggle} aria-pressed={shown[account.id]} onClick={() => toggle(account.id)}>
            <span className={styles.tick} aria-hidden="true" />
            {account.label}
          </button>
        ))}
      </div>

      <table className={styles.table} data-columns={visible.length}>
        <caption className={styles.caption}>
          Statement comparison: Martin Gage, <cite>The Midnight Witness</cite>
        </caption>
        <thead>
          <tr>
            <th scope="col">Topic</th>
            {visible.map((account) => (
              <th scope="col" key={account.id}>
                {account.label}
                <span className={styles.detail}>{account.detail}</span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {STATEMENT_ROWS.map((row) => (
            <tr key={row.topic} data-differs={row.differs || undefined}>
              <th scope="row">
                {row.topic}
                {row.differs && <span className={styles.flag}>Accounts differ</span>}
              </th>
              {visible.map((account) => {
                const answer = row.answers[account.id];
                return (
                  <td key={account.id} data-label={account.label}>
                    {answer ? <q>{answer}</q> : <span className={styles.none}>Not addressed</span>}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
      <p className={styles.note}>{STATEMENT_NOTE}</p>
    </div>
  );
}
