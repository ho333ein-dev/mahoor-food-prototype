/**
 * Internal annotation for unverified values. Never a customer-facing fact.
 */
export default function InternalChip({ dark = false, label = 'NEEDS CLIENT CONFIRMATION' }) {
  return <span className={`chip-internal${dark ? ' chip-internal--dark' : ''}`}>{label}</span>;
}
