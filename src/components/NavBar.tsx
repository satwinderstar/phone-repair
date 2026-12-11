import { useState } from 'react';
import { Menu, X, Zap, Gauge, Shield, Crown } from 'lucide-react';

const navItems = [
  { label: 'ਵੋਲਟੇਜ ਗਾਈਡ', href: '#voltage-guide', icon: <Zap className="w-4 h-4" /> },
  { label: 'ਡੀ.ਸੀ. ਮਸ਼ੀਨ', href: '#dc-machine', icon: <Gauge className="w-4 h-4" /> },
  { label: 'ਖ਼ਰਾਬੀ ਠੀਕ ਕਰਨਾ', href: '#troubleshoot', icon: <Shield className="w-4 h-4" /> },
];

export default function NavBar() {
  const [isOpen, setIsOpen] = useState(false);

  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    setIsOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 bg-black/90 backdrop-blur-md border-b border-red-500/30">
      <div className="max-w-5xl mx-auto px-4">
        <div className="flex items-center justify-between h-14">
          <div className="flex items-center gap-2">
            <Crown className="w-5 h-5 text-yellow-400" />
            <span className="text-sm font-black text-yellow-400">ਰਾਇਲ ਮੋਬਾਈਲ</span>
          </div>

          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item, i) => (
              <button
                key={i}
                onClick={() => scrollTo(item.href)}
                className="flex items-center gap-1.5 px-3 py-2 text-sm text-gray-300 hover:text-white hover:bg-red-500/20 rounded-lg transition-all"
              >
                {item.icon}
                {item.label}
              </button>
            ))}
          </div>

          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-gray-300 p-2">
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden py-3 border-t border-gray-800 space-y-1">
            {navItems.map((item, i) => (
              <button
                key={i}
                onClick={() => scrollTo(item.href)}
                className="flex items-center gap-2 w-full px-3 py-2.5 text-sm text-gray-300 hover:text-white"
              >
                {item.icon}
                {item.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}
