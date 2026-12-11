import { Crown, Hash } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-t from-black via-gray-950 to-gray-900 py-10 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-wrap items-center justify-center gap-3 mb-6">
          {['#ਰਾਇਲਮੋਬਾਈਲ', '#ਮੋਬਾਈਲਰਿਪੇਅਰ', '#ਵੋਲਟੇਜਗਾਈਡ', '#ਪੰਜਾਬੀਗਾਈਡ'].map((tag, i) => (
            <span
              key={i}
              className="flex items-center gap-1 bg-red-600/20 text-red-400 px-3 py-1.5 rounded-full text-sm font-bold border border-red-500/30"
            >
              <Hash className="w-3 h-3" />
              {tag.replace('#', '')}
            </span>
          ))}
        </div>

        <div className="h-px bg-gradient-to-r from-transparent via-red-500/50 to-transparent mb-6" />

        <div className="text-center space-y-3">
          <div className="flex items-center justify-center gap-2">
            <Crown className="w-6 h-6 text-yellow-500" />
            <span className="text-xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-yellow-500">
              ਰਾਇਲ ਮੋਬਾਈਲ
            </span>
          </div>
          <p className="text-gray-500 text-sm">
            ਰਾਇਲ ਮੋਬਾਈਲ ਵਜ਼ੀਰਾਬਾਦ — ਮੋਬਾਈਲ ਰਿਪੇਅਰ ਮਾਸਟਰ ਗਾਈਡ
          </p>
          <p className="text-gray-700 text-xs mt-4">
            © {new Date().getFullYear()} ਰਾਇਲ ਮੋਬਾਈਲ ਵਜ਼ੀਰਾਬਾਦ। ਸਾਰੇ ਹੱਕ ਰਾਖਵੇਂ ਹਨ।
          </p>
        </div>
      </div>
    </footer>
  );
}
