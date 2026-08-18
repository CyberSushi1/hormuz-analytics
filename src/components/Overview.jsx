import LineChart from './LineChart.jsx';
import marketData from '../data/marketData.json';
import timelineData from '../data/timelineData.json';

function badgeClass(level) {
  return level === 'high' ? 'high' : level === 'med' ? 'med' : 'low';
}
function badgeLabel(level) {
  return level === 'high' ? 'High' : level === 'med' ? 'Medium' : 'Low';
}

export default function Overview() {
  const { kpis, oilSeries, fxSeries, industryExposure } = marketData;

  return (
    <div className="page active">
      <div className="kpis">
        <div className="kpi">
          <div className="label">Brent Crude</div>
          <div className="val">{kpis.brentCrude.value}</div>
          <div className={`delta ${kpis.brentCrude.direction}`}>{kpis.brentCrude.delta}</div>
        </div>
        <div className="kpi">
          <div className="label">USD to MYR</div>
          <div className="val">{kpis.usdMyr.value}</div>
          <div className={`delta ${kpis.usdMyr.direction}`}>{kpis.usdMyr.delta}</div>
        </div>
        <div className="kpi">
          <div className="label">Bursa Energy Index</div>
          <div className="val">{kpis.energyIndex.value}</div>
          <div className={`delta ${kpis.energyIndex.direction}`}>{kpis.energyIndex.delta}</div>
        </div>
        <div className="kpi">
          <div className="label">Crisis Duration</div>
          <div className="val">{kpis.crisisDuration.value}</div>
          <div className="delta" style={{ color: 'var(--muted)' }}>{kpis.crisisDuration.delta}</div>
        </div>
      </div>

      <section>
        <h2>Main Geopolitical Events</h2>
        <div className="timeline">
          {timelineData.map((t, i) => (
            <div className="tl-item" key={i}>
              <div className="tl-date">{t.date}</div>
              <div className="tl-title">{t.title}</div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2>Oil Price and USD to MYR Movement</h2>
        <div className="grid2">
          <div className="chart-box">
            <div className="chart-title">Brent Crude Oil in USD per barrel</div>
            <LineChart series={oilSeries} color="#0A2A4D" />
          </div>
          <div className="chart-box">
            <div className="chart-title">USD to MYR Exchange Rate</div>
            <LineChart series={fxSeries} color="#C8892E" />
          </div>
        </div>
      </section>

      <section>
        <h2>Most Affected Industries: Initial Assessment</h2>
        <table>
          <thead>
            <tr><th>Industry</th><th>Exposure</th><th>Rationale</th></tr>
          </thead>
          <tbody>
            {industryExposure.map((row, i) => (
              <tr key={i}>
                <td>{row.industry}</td>
                <td><span className={`badge ${badgeClass(row.level)}`}>{badgeLabel(row.level)}</span></td>
                <td>{row.rationale}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section>
        <h2>Summary of Findings</h2>
        <p className="note">
          Since the 2026 Strait of Hormuz crisis escalated in July, Brent crude has risen by roughly 15
          percent within two weeks, the Ringgit has weakened against the US Dollar, and the Bursa Malaysia
          Energy Index has risen in step, led by refiners Petron Malaysia and Hengyuan. This points to oil
          and gas and aviation as the most immediately exposed Malaysian industries, with logistics and
          manufacturing affected indirectly through higher shipping and import costs.
        </p>
      </section>
    </div>
  );
}
