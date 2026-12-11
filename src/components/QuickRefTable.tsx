import { BookOpen, Battery, Cpu, HardDrive, Monitor, BatteryCharging, Volume2, Camera, Wifi, Activity, Power } from 'lucide-react';

interface QuickRef {
  section: string;
  icon: React.ReactNode;
  mainVoltage: string;
  range: string;
  color: string;
}

const quickRefs: QuickRef[] = [
  { section: "Battery/VBAT", icon: <Battery className="w-4 h-4" />, mainVoltage: "3.7-4.4V", range: "Normal", color: "text-green-400" },
  { section: "PMIC Output", icon: <Cpu className="w-4 h-4" />, mainVoltage: "0.80-0.95V", range: "Model Specific", color: "text-blue-400" },
  { section: "CPU/AP", icon: <Cpu className="w-4 h-4" />, mainVoltage: "0.90-1.05V", range: "Model Specific", color: "text-blue-400" },
  { section: "RAM (LPDDR)", icon: <HardDrive className="w-4 h-4" />, mainVoltage: "0.85-1.10V", range: "Normal", color: "text-green-400" },
  { section: "UFS/eMMC", icon: <HardDrive className="w-4 h-4" />, mainVoltage: "1.2-2.8V", range: "Check VCCQ2", color: "text-yellow-400" },
  { section: "Display", icon: <Monitor className="w-4 h-4" />, mainVoltage: "1.8-15V", range: "Wide Range", color: "text-purple-400" },
  { section: "Charging", icon: <BatteryCharging className="w-4 h-4" />, mainVoltage: "4.2-5.0V", range: "Normal", color: "text-green-400" },
  { section: "Audio", icon: <Volume2 className="w-4 h-4" />, mainVoltage: "1.2-7.0V", range: "Normal", color: "text-green-400" },
  { section: "Camera", icon: <Camera className="w-4 h-4" />, mainVoltage: "1.2-2.8V", range: "Model Specific", color: "text-blue-400" },
  { section: "Network/RF", icon: <Wifi className="w-4 h-4" />, mainVoltage: "1.8-4.4V", range: "Normal", color: "text-green-400" },
  { section: "Sensors", icon: <Activity className="w-4 h-4" />, mainVoltage: "1.80V", range: "Standard", color: "text-green-400" },
  { section: "Signals", icon: <Power className="w-4 h-4" />, mainVoltage: "1.80V", range: "Standard", color: "text-green-400" },
];

export default function QuickRefTable() {
  return (
    <section className="py-10 px-4 bg-black">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-2xl md:text-3xl font-black text-white flex items-center justify-center gap-3">
            <BookOpen className="w-8 h-8 text-yellow-400" />
            Quick Reference Table
          </h2>
          <p className="text-gray-400 mt-2 urdu-text" dir="rtl">
            فوری حوالہ ٹیبل
          </p>
        </div>

        <div className="overflow-x-auto rounded-xl border border-gray-800">
          <table className="w-full">
            <thead>
              <tr className="bg-gradient-to-r from-red-700 to-red-600">
                <th className="text-left text-white font-bold px-4 py-3 text-sm">#</th>
                <th className="text-left text-white font-bold px-4 py-3 text-sm">Section</th>
                <th className="text-left text-white font-bold px-4 py-3 text-sm">Voltage Range</th>
                <th className="text-left text-white font-bold px-4 py-3 text-sm">Status</th>
              </tr>
            </thead>
            <tbody>
              {quickRefs.map((ref, index) => (
                <tr
                  key={index}
                  className={`${index % 2 === 0 ? 'bg-gray-900' : 'bg-gray-900/50'} hover:bg-gray-800 transition-colors border-b border-gray-800/50`}
                >
                  <td className="px-4 py-3 text-gray-500 text-sm font-mono">{index + 1}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2 text-white text-sm font-medium">
                      <span className="text-red-400">{ref.icon}</span>
                      {ref.section}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className="font-mono font-bold text-white text-sm bg-gray-800 px-2 py-1 rounded">
                      {ref.mainVoltage}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`text-sm font-semibold ${ref.color}`}>
                      {ref.range}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
