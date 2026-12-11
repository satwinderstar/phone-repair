import { CheckCircle } from 'lucide-react';
import type { VoltageSection } from '../data/punjabiData';

interface Props {
  section: VoltageSection;
  index: number;
}

export default function VoltageCard({ section, index }: Props) {
  return (
    <div
      className="animate-fadeInUp group"
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      <div className="bg-gray-900 rounded-xl overflow-hidden border border-gray-800 hover:border-red-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-red-500/10 h-full">
        <div className="bg-gradient-to-r from-red-700 to-red-600 px-4 py-3 flex items-center justify-between">
          <h3 className="text-white font-bold text-sm md:text-base flex items-center gap-2">
            <span className="bg-white text-red-700 w-7 h-7 rounded-full flex items-center justify-center text-xs font-black shrink-0">
              {section.id}
            </span>
            {section.title}
          </h3>
        </div>

        <div className="p-4">
          <div className="space-y-2.5">
            {section.items.map((item, i) => (
              <div
                key={i}
                className="flex items-center justify-between bg-gray-800/50 rounded-lg px-3 py-2"
              >
                <span className="text-gray-300 text-sm font-medium">
                  <span className="text-red-400 mr-1">•</span>
                  {item.label}:
                </span>
                <span className="text-white font-bold text-sm font-mono bg-gray-700/50 px-2 py-0.5 rounded">
                  {item.value}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-4 flex items-center gap-2 rounded-lg px-3 py-2 border bg-green-500/10 border-green-500/30">
            <CheckCircle className="w-5 h-5 text-green-400 shrink-0" />
            <span className="text-gray-200 text-xs font-bold">
              {section.status}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
