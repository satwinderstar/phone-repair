import { Shield, AlertCircle, Lightbulb, ChevronRight } from 'lucide-react';
import { troubleshootPunjabi, importantNotePunjabi } from '../data/punjabiData';

export default function TroubleshootSection() {
  return (
    <section className="py-10 px-4 bg-gradient-to-b from-gray-900 to-black">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-2xl md:text-3xl font-black text-white flex items-center justify-center gap-3">
            <Shield className="w-8 h-8 text-red-500" />
            ਖ਼ਰਾਬੀ ਠੀਕ ਕਰਨ ਦਾ ਤਰੀਕਾ
            <Shield className="w-8 h-8 text-red-500" />
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {troubleshootPunjabi.map((step, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl border border-red-500/30 overflow-hidden"
            >
              <div className="bg-gradient-to-r from-red-700 to-red-600 px-5 py-3">
                <h3 className="text-white font-bold flex items-center gap-2">
                  <AlertCircle className="w-5 h-5 text-yellow-300" />
                  {step.title}
                </h3>
              </div>

              <div className="p-5 space-y-3">
                {step.steps.map((s, i) => (
                  <div key={i} className="flex items-center gap-3 text-gray-200">
                    <ChevronRight className="w-4 h-4 text-green-400" />
                    <span>{s}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-r from-yellow-500/10 via-yellow-500/5 to-yellow-500/10 border-2 border-yellow-500/40 rounded-xl p-6 mt-6">
          <div className="flex items-start gap-4">
            <div className="bg-yellow-500/20 p-3 rounded-full shrink-0">
              <Lightbulb className="w-8 h-8 text-yellow-400" />
            </div>
            <div>
              <h3 className="text-yellow-400 font-black text-xl mb-2">
                {importantNotePunjabi.title}
              </h3>
              <p className="text-yellow-200/80 text-base leading-relaxed">
                {importantNotePunjabi.text}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
