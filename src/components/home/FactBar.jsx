/**
 * Thin ivory band with four inventory facts. Numbers are inventory facts from the audit.
 */
export default function FactBar({ t }) {
  return (
    <section className="fact-bar" data-component="fact-bar" aria-label="Catalogue at a glance">
      <div className="container fact-bar__grid">
        {t.facts.map((fact) => (
          <div className="fact-bar__cell" key={fact.label}>
            <span className="fact-bar__value">{fact.value}</span>
            <span className="fact-bar__label">{fact.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
