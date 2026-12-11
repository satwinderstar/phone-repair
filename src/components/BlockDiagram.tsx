import { ArrowRight, Battery, Cpu, HardDrive, Monitor, Wifi, Volume2, Camera } from 'lucide-react';

interface Block {
  icon: React.ReactNode;
  label: string;
  voltage: string;
  color: string;
  bgColor: string;
}

const blocks: Block[] = [
  { icon: <Battery className="w-5 h-5" />, label: "Battery", voltage: "3.7-4.4V", color: "text-green-400", bgColor: "bg-green-500/10 border-green-500/30" },
  { icon: <Cpu className="w-5 h-5" />, label: "PMIC", voltage: "→ Regulates All", color: "text-red-400", bgColor: "bg-red-500/10 border-red-500/30" },
  { icon: <Cpu className="w-5 h-5" />, label: "CPU", voltage: "0.9V", color: "text-blue-400", bgColor: "bg-blue-500/10 border-blue-500/30" },
  { icon: <HardDrive className="w-5 h-5" />, label: "RAM", voltage: "0.85V", color: "text-purple-400", bgColor: "bg-purple-500/10 border-purple-500/30" },
  { icon: <HardDrive className="w-5 h-5" />, label: "eMMC/UFS", voltage: "2.8V", color: "text-yellow-400", bgColor: "bg-yellow-500/10 border-yellow-500/30" },
  { icon: <Monitor className="w-5 h-5" />, label: "Display", voltage: "3.0V", color: "text-cyan-400", bgColor: "bg-cyan-500/10 border-cyan-500/30" },
  { icon: <Wifi className="w-5 h-5" />, label: "RF/Network", voltage: "1.8V", color: "text-indigo-400", bgColor: "bg-indigo-500/10 border-indigo-500/30" },
  { icon: <Volume2 className="w-5 h-5" />, label: "Audio", voltage: "6.0V", color: "text-pink-400", bgColor: "bg-pink-500/10 border-pink-500/30" },
  { icon: <Camera className="w-5 h-5" />, label: "Camera", voltage: "2.8V", color: "text-teal-400", bgColor: "bg-teal-500/10 border-teal-500/30" },
];

export default function BlockDiagram() {
  return (
    <section className="py-10 px-4 bg-gradient-to-b from-gray-950 to-black">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-2xl md:text-3xl font-black text-white">
            ⚡ Power Flow Diagram
          </h2>
          <p className="text-gray-400 mt-2 urdu-text" dir="rtl">
            پاور فلو ڈایاگرام - بیٹری سے تمام اجزاء تک
          </p>
        </div>

        {/* Flow Diagram */}
        <div className="bg-gray-900/50 rounded-2xl border border-gray-800 p-6 md:p-8">
          {/* Battery to PMIC */}
          <div className="flex flex-col items-center gap-3">
            {/* Battery */}
            <div className={`${blocks[0].bgColor} border rounded-xl px-6 py-4 flex items-center gap-3 w-full max-w-xs`}>
              <span className={blocks[0].color}>{blocks[0].icon}</span>
              <div>
                <div className="text-white font-bold text-sm">{blocks[0].label}</div>
                <div className={`${blocks[0].color} text-xs font-mono font-bold`}>{blocks[0].voltage}</div>
              </div>
            </div>

            <ArrowRight className="w-5 h-5 text-gray-500 rotate-90" />

            {/* PMIC */}
            <div className={`${blocks[1].bgColor} border rounded-xl px-6 py-4 flex items-center gap-3 w-full max-w-xs`}>
              <span className={blocks[1].color}>{blocks[1].icon}</span>
              <div>
                <div className="text-white font-bold text-sm">{blocks[1].label}</div>
                <div className={`${blocks[1].color} text-xs font-bold`}>{blocks[1].voltage}</div>
              </div>
            </div>

            <ArrowRight className="w-5 h-5 text-gray-500 rotate-90" />

            {/* Grid of components powered by PMIC */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 w-full">
              {blocks.slice(2).map((block, i) => (
                <div
                  key={i}
                  className={`${block.bgColor} border rounded-xl px-4 py-3 flex flex-col items-center gap-1.5 hover:scale-105 transition-transform`}
                >
                  <span className={block.color}>{block.icon}</span>
                  <div className="text-white font-bold text-xs text-center">{block.label}</div>
                  <div className={`${block.color} text-xs font-mono font-bold`}>{block.voltage}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Legend */}
          <div className="mt-6 text-center">
            <p className="text-gray-500 text-xs">
              Battery → PMIC (Power Management IC) → All Component Supply Lines
            </p>
            <p className="text-gray-600 text-xs mt-1 urdu-text" dir="rtl">
              بیٹری سے PMIC اور پھر PMIC سے تمام اجزاء کو بجلی فراہم ہوتی ہے
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
