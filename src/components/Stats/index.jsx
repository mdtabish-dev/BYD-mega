const stats = [
  { kicker: 'Up to', value: '800km', label: 'Combined Range' },
  { kicker: 'As fast as', value: '5.7 sec', label: '0 - 100 km/h' },
  { kicker: 'Power', value: '436 HP & 650 NM', label: 'Torque' },
]

function Stats() {
  return (
    <section className="stats-band" aria-label="BYD Shark performance highlights">
      {stats.map((item) => (
        <article className="stat" key={item.label}>
          <span>{item.kicker}</span>
          <strong>{item.value}</strong>
          <p>{item.label}</p>
        </article>
      ))}
    </section>
  )
}

export default Stats
