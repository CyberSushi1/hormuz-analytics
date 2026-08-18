import timelineData from '../data/timelineData.json';

function badgeClass(level) {
  return level === 'high' ? 'high' : level === 'med' ? 'med' : 'low';
}
function badgeLabel(level) {
  return level === 'high' ? 'High' : level === 'med' ? 'Medium' : 'Low';
}

export default function EventTimeline() {
  return (
    <div className="page active">
      <section>
        <h2>Event Timeline: Date, Description, Impact Level, Oil Price Movement</h2>
        <table>
          <thead>
            <tr><th>Date</th><th>Event</th><th>Impact Level</th><th>Oil Price Movement</th></tr>
          </thead>
          <tbody>
            {timelineData.map((t, i) => (
              <tr key={i}>
                <td>{t.date}</td>
                <td>{t.title}</td>
                <td><span className={`badge ${badgeClass(t.impact)}`}>{badgeLabel(t.impact)}</span></td>
                <td>{t.oil}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section>
        <h2>Detailed Timeline</h2>
        <div className="timeline">
          {timelineData.map((t, i) => (
            <div className="tl-item" key={i}>
              <div className="tl-date">{t.date}</div>
              <div className="tl-title">{t.title}</div>
              <div className="tl-meta">
                Impact level <span className={`badge ${badgeClass(t.impact)}`}>{badgeLabel(t.impact)}</span>. Oil {t.oil}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
