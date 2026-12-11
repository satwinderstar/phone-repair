import { Cpu } from 'lucide-react';
import { voltageSectionsPunjabi } from '../data/punjabiData';
import VoltageCard from './VoltageCard';

export default function VoltageGuideSection() {
  return (
    <section className="py-10 px-4 bg-gradient-to-b from-gray-900 to-gray-950">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-2xl md:text-3xl font-black text-white flex items-center justify-center gap-3">
            <Cpu className="w-8 h-8 text-red-500" />
            ਵੋਲਟੇਜ ਰੀਡਿੰਗ ਗਾਈਡ
            <Cpu className="w-8 h-8 text-red-500" />
          </h2>
          <p className="text-gray-400 mt-2">
            ਮੋਬਾਈਲ ਫੋਨ ਦੇ ਹਰ ਸੈਕਸ਼ਨ ਦੀ ਪੂਰੀ ਜਾਣਕਾਰੀ
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {voltageSectionsPunjabi.map((section, index) => (
            <VoltageCard key={section.id} section={section} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
