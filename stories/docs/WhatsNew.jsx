import blue from '../../src/colors/blue';
import white from '../../src/colors/white';

/** Highlighted box for the top of a docs page: what changed in the given version. */
const WhatsNew = ({ version, children }) => (
  <aside
    aria-label={`New in ${version}`}
    style={{
      margin: '20px 0 28px',
      padding: '16px 20px 4px',
      background: blue.m50,
      borderLeft: `5px solid ${blue.m700}`,
      borderRadius: 8,
    }}
  >
    <span
      style={{
        display: 'inline-block',
        padding: '3px 10px',
        borderRadius: 12,
        background: blue.m700,
        color: white,
        fontSize: 13,
        fontWeight: 700,
      }}
    >
      New in {version}
    </span>
    {children}
  </aside>
);

export default WhatsNew;
