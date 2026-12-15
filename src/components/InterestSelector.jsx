import { INTEREST_OPTIONS, usePersonalization } from '../context/PersonalizationContext.jsx'

export default function InterestSelector() {
  const { interests, toggleInterest } = usePersonalization()
  return (
    <section className="interest-section" aria-labelledby="interests-heading">
      <div className="page-container interest-section__inner">
        <div><p className="eyebrow eyebrow--dark">Make it yours</p><h2 id="interests-heading">What are you into<span>?</span></h2><p className="section-heading__description">Choose a few interests to tailor your event picks.</p></div>
        <div className="interest-options" role="group" aria-labelledby="interests-heading">
          {INTEREST_OPTIONS.map(({ label }) => {
            const selected = interests.includes(label)
            return <button key={label} type="button" className={`interest-chip${selected ? ' interest-chip--selected' : ''}`} aria-pressed={selected} onClick={() => toggleInterest(label)}>{selected && <span aria-hidden="true">✓ </span>}{label}</button>
          })}
        </div>
      </div>
    </section>
  )
}
