import { Wrench, ChevronRight } from 'lucide-react';

interface FaultItem {
  problem: string;
  possibleCause: string;
  solution: string;
  voltageCheck: string;
}

const commonFaults: FaultItem[] = [
  {
    problem: "Phone Dead (No Power)",
    possibleCause: "PMIC failure, Battery connector, Fuse blown",
    solution: "Check VBAT → Fuse → PMIC Input → PMIC Output lines",
    voltageCheck: "VBAT: 3.7-4.4V, SYS: 3.7-4.4V",
  },
  {
    problem: "Phone Restarting / Boot Loop",
    possibleCause: "eMMC/UFS issue, CPU problem, Software corruption",
    solution: "Check eMMC voltages, CPU supply, Try software flash",
    voltageCheck: "UFS VCC: 2.8V, VDD_CPU: 0.90V",
  },
  {
    problem: "No Display",
    possibleCause: "Display IC, LCD connector, Display supply missing",
    solution: "Check LCD VDD, VDDIO, AVEE, VGH voltages",
    voltageCheck: "LCD VDD: 3.0V, VDDIO: 1.8V",
  },
  {
    problem: "No Charging",
    possibleCause: "Charging IC, USB connector, VBUS missing",
    solution: "Check USB VBUS → Charging IC input → SYS output",
    voltageCheck: "USB VBUS: 5.0V, CHG SYS: 4.2V",
  },
  {
    problem: "No Network / Signal",
    possibleCause: "RF IC, PA failure, Antenna switch",
    solution: "Check RF VDD, VDDIO, PA VBAT supply",
    voltageCheck: "RF VDD: 1.8V, PA VBAT: 3.7-4.4V",
  },
  {
    problem: "No Audio / Speaker",
    possibleCause: "Audio IC, Speaker amplifier, Codec issue",
    solution: "Check SPK AMP supply, Codec AVDD",
    voltageCheck: "SPK AMP VDD: 6.0V, CODEC: 1.2V",
  },
  {
    problem: "Camera Not Working",
    possibleCause: "Camera IC, Supply missing, Connector issue",
    solution: "Check CAM AVDD, DVDD, AF VDD supply lines",
    voltageCheck: "CAM AVDD: 2.8V, DVDD: 1.2V",
  },
  {
    problem: "Half Short on Board",
    possibleCause: "Capacitor short, IC internal short",
    solution: "Use DC machine, check ampere, remove suspected IC/capacitor",
    voltageCheck: "DC Machine: Direct Amper shows",
  },
];

export default function CommonFaults() {
  return (
    <section className="py-10 px-4 bg-gradient-to-b from-black to-gray-950">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-2xl md:text-3xl font-black text-white flex items-center justify-center gap-3">
            <Wrench className="w-8 h-8 text-yellow-400" />
            Common Faults & Solutions
          </h2>
          <p className="text-gray-400 mt-2 urdu-text" dir="rtl">
            عام خرابیاں اور ان کا حل
          </p>
        </div>

        <div className="space-y-4">
          {commonFaults.map((fault, index) => (
            <details
              key={index}
              className="group bg-gray-900 rounded-xl border border-gray-800 hover:border-red-500/40 transition-all overflow-hidden"
            >
              <summary className="cursor-pointer px-5 py-4 flex items-center justify-between list-none">
                <div className="flex items-center gap-3">
                  <span className="bg-red-600 text-white w-7 h-7 rounded-full flex items-center justify-center text-xs font-black shrink-0">
                    {index + 1}
                  </span>
                  <span className="text-white font-bold text-sm md:text-base">
                    {fault.problem}
                  </span>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-400 group-open:rotate-90 transition-transform duration-200 shrink-0" />
              </summary>

              <div className="px-5 pb-4 space-y-3 border-t border-gray-800 pt-4">
                <div className="flex items-start gap-2">
                  <span className="text-red-400 text-xs font-bold uppercase shrink-0 mt-0.5 w-24">Cause:</span>
                  <span className="text-gray-300 text-sm">{fault.possibleCause}</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-green-400 text-xs font-bold uppercase shrink-0 mt-0.5 w-24">Solution:</span>
                  <span className="text-gray-300 text-sm">{fault.solution}</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-yellow-400 text-xs font-bold uppercase shrink-0 mt-0.5 w-24">Voltage:</span>
                  <span className="text-yellow-200 text-sm font-mono bg-yellow-500/10 px-2 py-0.5 rounded">
                    {fault.voltageCheck}
                  </span>
                </div>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
