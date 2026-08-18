import LineChart from './LineChart.jsx';
import marketData from '../data/marketData.json';

function badgeClass(level) {
  return level === 'high' ? 'high' : level === 'med' ? 'med' : 'low';
}
function badgeLabel(level) {
  return level === 'high' ? 'High' : level === 'med' ? 'Medium' : 'Low';
}

export default function IndustryImpact() {
  const { energySeries, companies, industryRisk } = marketData;

  return (
    <div className="page active">
      <section>
        <h2>Sector Performance: Bursa Malaysia Energy Index</h2>
        <div className="chart-box">
          <div className="chart-title">Bursa Malaysia Energy Index in points</div>
          <LineChart series={energySeries} color="#B23A2E" />
        </div>
      </section>

      <section>
        <h2>Selected Company Performance</h2>
        <table>
          <thead>
            <tr><th>Company</th><th>Sector</th><th>Price Movement</th><th>Note</th></tr>
          </thead>
          <tbody>
            {companies.map((c, i) => (
              <tr key={i}>
                <td>{c.name}</td>
                <td>{c.sector}</td>
                <td><span style={{ color: c.direction === 'up' ? 'var(--low)' : 'var(--high)' }}>{c.move}</span></td>
                <td>{c.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="note">
          Only four companies have confirmed data points at this stage. Additional companies from Aviation,
          such as AirAsia, and Logistics, such as Westports and MISC, should be added from the automated
          fetch script output to strengthen this page.
        </p>
      </section>

      <section>
        <h2>Industry Risk Level and Highest Exposure</h2>
        <table>
          <thead>
            <tr><th>Industry</th><th>Risk Level</th><th>Basis</th></tr>
          </thead>
          <tbody>
            {industryRisk.map((row, i) => (
              <tr key={i}>
                <td>{row.industry}</td>
                <td><span className={`badge ${badgeClass(row.level)}`}>{badgeLabel(row.level)}</span></td>
                <td>{row.basis}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}
