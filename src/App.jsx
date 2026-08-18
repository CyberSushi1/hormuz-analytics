import { useState } from 'react';
import Header from './components/Header.jsx';
import Nav from './components/Nav.jsx';
import Methodology from './components/Methodology.jsx';
import Overview from './components/Overview.jsx';
import EventTimeline from './components/EventTimeline.jsx';
import IndustryImpact from './components/IndustryImpact.jsx';
import Conclusion from './components/Conclusion.jsx';
import Footer from './components/Footer.jsx';

const PAGE_COMPONENTS = {
  methodology: Methodology,
  overview: Overview,
  timeline: EventTimeline,
  industry: IndustryImpact,
  conclusion: Conclusion,
};

export default function App() {
  const [activePage, setActivePage] = useState('methodology');
  const PageComponent = PAGE_COMPONENTS[activePage];

  return (
    <>
      <Header />
      <Nav active={activePage} onChange={setActivePage} />
      <div className="wrap">
        <PageComponent />
      </div>
      <Footer />
    </>
  );
}
