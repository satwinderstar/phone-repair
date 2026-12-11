import { Gauge, ArrowRight } from 'lucide-react';
import { dcReadingsPunjabi } from '../data/punjabiData';

const colorMap: any = {
  red: { bg: 'bg-red-500/10', border: 'border-red-500/40', text: 'text-red-400' },
  orange: { bg: 'bg-orange-500/10', border: 'border-orange-500/40', text: 'text-orange-400' },
  blue: { bg: 'bg-blue-500/10', border: 'border-blue-500/40', text: 'text-blue-400' },
  green: { bg: 'bg-green-500/10', border: 'border-green-500/40', text: 'text-green-400' },
  purple: { bg: 'bg-purple-500/10', border: 'border-purple-500/40', text: 'text-purple-400' },
};

export default function DCMachineSection() {
  return (
    <section className="py-10 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-8">
          <div className="inline-block relative">
            <div className="relative bg-gradient-to-r from-red-700 via-red-600 to-red-700 px-8 py-3 rounded-xl">
              <h2 className="text-3xl md:text-4xl font-black text-white tracking-wide flex items-center gap-3 justify-center">
                <Gauge className="w-8 h-8 text-yellow-300" />
                ਡੀ.ਸੀ. ਮਸ਼ੀਨ
              </h2>
            </div>
          </div>
          <div className="mt-3 bg-gradient-to-r from-yellow-500 to-yellow-400 text-black font-black text-xl md:text-2xl px-6 py-2 rounded-lg inline-block">
            ਰੀਡਿੰਗ ਵੈਲਿਊਜ਼
          </div>
        </div>

        <div className="space-y-4">
          {dcReadingsPunjabi.map((item, index) => {
            const colors = colorMap[item.color];
            return (
              <div
                key={index}
                className={`flex flex-col md:flex-row items-stretch md:items-center rounded-xl overflow-hidden border ${colors.border} ${colors.bg}`}
              >
                <div className="md:w-1/3 bg-gradient-to-r from-yellow-500 to-yellow-400 px-6 py-4 flex items-center justify-center">
                  <span className="text-black font-black text-lg md:text-xl text-center">
                    {item.issue}
                  </span>
                </div>

                <div className="md:w-2/3 px-6 py-4 flex flex-col gap-1">
                  <div className="flex items-center gap-2">
                    <span className={`font-black text-lg md:text-xl ${colors.text}`}>
                      {item.amp}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-300">
                    <ArrowRight className={`w-4 h-4 ${colors.text} shrink-0`} />
                    {item.desc}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
