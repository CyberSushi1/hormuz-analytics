export default function Methodology() {
  return (
    <div className="page active">
      <section>
        <h2>Research Question</h2>
        <p className="body-text">
          This study investigates how geopolitical developments involving the Strait of Hormuz affect
          Malaysian industries, with particular attention to oil and gas, aviation, and logistics and shipping.
        </p>
      </section>

      <section>
        <h2>Data Sources</h2>
        <p className="body-text">
          Geopolitical news was retrieved through a Python based extraction script querying Google News RSS,
          which aggregates reporting from Reuters, Bernama, The Star, CNBC, and other established outlets
          while preserving the original publisher for each article. Market data, including Brent crude oil
          prices, the USD to MYR exchange rate, and Bursa Malaysia listed company prices, were retrieved
          automatically through the Yahoo Finance data API using a separate Python script. Every data point
          recorded in this study includes its source name, type, date collected, data period, and a
          traceable link.
        </p>
      </section>

      <section>
        <h2>Data Cleaning and Analysis Approach</h2>
        <p className="body-text">
          Collected data were processed using Python and pandas to remove duplicate records, handle missing
          values, standardise date formats and currency units, validate data types, and combine multiple
          sources into a single dataset. Quantitative analysis was then computed on the combined dataset,
          covering trends over time, before and after comparisons around key events, industry level
          comparisons, and correlation between oil prices and company performance.
        </p>
      </section>

      <section>
        <h2>Technology Stack</h2>
        <p className="body-text">
          Data collection and analysis: Python, using requests, pandas, yfinance, and scipy. Dashboard: React,
          built with Vite. All source code and data files are version controlled and available in the project
          repository.
        </p>
      </section>
    </div>
  );
}
