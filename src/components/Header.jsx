export default function Header() {
  return (
    <header>
      <div className="header-inner">
        <div className="wrap" style={{ padding: 0 }}>
          <div className="brandbar">
            <svg className="mark" viewBox="0 0 40 40">
              <circle cx="20" cy="20" r="19" fill="none" stroke="#C8A24B" strokeWidth="2" />
              <path d="M20 8 C26 12 26 20 20 24 C14 20 14 12 20 8 Z" fill="#C8A24B" />
              <path d="M20 24 C24 26 24 31 20 33 C16 31 16 26 20 24 Z" fill="#E4C878" />
            </svg>
            <div>
              <div className="wordmark">JCORP<span> ANALYTICS</span></div>
              <div className="tagline">Membina and Membela</div>
            </div>
          </div>
          <div className="eyebrow">Intern Data Analytics Assignment</div>
          <h1>How do geopolitical developments in the Strait of Hormuz affect Malaysian industries?</h1>
          <div className="sub">Prepared by Alif Farhan Bin Mohd Faizrul Hisham. Data snapshot compiled 21 July 2026.</div>
        </div>
      </div>
      <div className="gold-rule" />
    </header>
  );
}
