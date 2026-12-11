import { Crown, Zap } from 'lucide-react';

export default function Header() {
  return (
    <header className="relative overflow-hidden bg-gradient-to-b from-black via-gray-950 to-gray-900">
      <div className="relative z-10 py-8 px-4">
        <div className="flex flex-col items-center gap-2">
          <Crown className="w-16 h-16 text-yellow-400 drop-shadow-lg" />
          
          <h1 className="text-4xl md:text-6xl font-black tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-yellow-400 to-yellow-600 drop-shadow-2xl">
            ਰਾਇਲ ਮੋਬਾਈਲ
          </h1>
          
          <div className="text-sm md:text-base font-bold tracking-[0.3em] text-yellow-500/80 uppercase">
            ਰਾਇਲ ਮੋਬਾਈਲ ਵਜ਼ੀਰਾਬਾਦ
          </div>

          <div className="mt-4 relative">
            <div className="bg-gradient-to-r from-red-700 via-red-600 to-red-700 px-8 py-3 rounded-lg shadow-2xl animate-pulse-glow">
              <span className="text-white text-lg md:text-2xl font-bold">
                ਮੋਬਾਈਲ ਰਿਪੇਅਰ ਦੀ{' '}
                <span className="text-yellow-300 text-xl md:text-3xl font-black">ਮਾਸਟਰ ਗਾਈਡ</span>
              </span>
            </div>
          </div>

          <div className="mt-4 flex items-center gap-3 bg-gradient-to-r from-green-900/50 to-green-800/50 border border-green-500/30 rounded-xl px-6 py-3">
            <Zap className="w-8 h-8 text-green-400" />
            <div className="text-green-400 font-mono text-3xl font-bold">3.80<span className="text-lg">V</span></div>
          </div>

          <div className="mt-6 max-w-2xl text-center">
            <p className="text-xl md:text-2xl font-bold text-red-400">
              ⚠️ ਇਹ ਵੋਲਟੇਜ ਸਾਰੀਆਂ ਥਾਵਾਂ 'ਤੇ 100% ਸਹੀ ਨਹੀਂ ਹਨ!
            </p>
            <p className="text-sm md:text-base text-gray-400 mt-2">
              ਕੁਝ ਸਹੀ ਹਨ, ਕੁਝ ਅੰਦਾਜ਼ਨ ਹਨ ਅਤੇ ਕੁਝ ਵਿੱਚ ਗਲਤੀ ਹੋ ਸਕਦੀ ਹੈ।
            </p>
          </div>
        </div>
      </div>
      <div className="h-1 bg-gradient-to-r from-transparent via-red-600 to-transparent" />
    </header>
  );
}
