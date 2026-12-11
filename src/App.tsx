import Header from './components/Header';
import NavBar from './components/NavBar';
import VoltageGuideSection from './components/VoltageGuideSection';
import DCMachineSection from './components/DCMachineSection';
import TroubleshootSection from './components/TroubleshootSection';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';

export default function App() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Header />
      <NavBar />
      
      <main>
        <div id="voltage-guide">
          <VoltageGuideSection />
        </div>
        
        <div id="dc-machine">
          <DCMachineSection />
        </div>
        
        <div id="troubleshoot">
          <TroubleshootSection />
        </div>
      </main>
      
      <Footer />
      <ScrollToTop />
    </div>
  );
}
