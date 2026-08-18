export default function Conclusion() {
  return (
    <div className="page active">
      <section>
        <h2>Conclusion</h2>
        <div className="findings-grid">
          <div className="card">
            <h3>Main Findings</h3>
            <ul>
              <li>Brent crude rose approximately 15 percent in two weeks as the Iran and US ceasefire collapsed on 19 to 20 Jul 2026</li>
              <li>USD to MYR weakened alongside the oil price rise</li>
              <li>The Bursa Energy Index and refiners moved in step with Hormuz headlines</li>
            </ul>
          </div>
          <div className="card">
            <h3>Key Risks</h3>
            <ul>
              <li>Further escalation could push oil back toward the April 2026 peak of approximately $126 per barrel</li>
              <li>Sustained Ringgit weakness raises import costs across the economy</li>
              <li>Shipping and freight disruption risk if the strait experiences renewed closures</li>
            </ul>
          </div>
          <div className="card">
            <h3>Most Affected Industries</h3>
            <ul>
              <li>Oil and Gas, the highest exposure through direct price transmission</li>
              <li>Aviation, high exposure through jet fuel costs</li>
              <li>Logistics and Shipping, medium to high exposure through freight and insurance</li>
            </ul>
          </div>
          <div className="card">
            <h3>Suggested Actions</h3>
            <ul>
              <li>Hedge fuel costs where possible, particularly for airlines and logistics operators</li>
              <li>Diversify shipping routes and suppliers to reduce reliance on a single corridor</li>
              <li>Monitor USD to MYR exposure for import heavy manufacturers</li>
            </ul>
          </div>
        </div>
      </section>
      <section>
        <p className="note">
          This conclusion is based on the seed dataset described in the Methodology section. Once the
          automated fetch and analysis scripts have run over a sustained period, these findings should be
          revised to reflect the complete computed dataset.
        </p>
      </section>
    </div>
  );
}
