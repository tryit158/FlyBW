import { useState, useEffect } from 'react';
import { ExternalLink, X } from 'lucide-react';

export default function InAppBrowserBanner() {
  const [isInApp, setIsInApp] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const ua = navigator.userAgent || navigator.vendor || (window as any).opera;
    const isLine = /Line/i.test(ua);
    const isFB = /FBAN|FBAV/i.test(ua);
    const isIG = /Instagram/i.test(ua);
    const isThreads = /Barcelona/i.test(ua);

    if (isLine || isFB || isIG || isThreads) {
      setIsInApp(true);
    }
  }, []);

  if (!isInApp || dismissed) return null;

  return (
    <div className="w-full bg-amber-50 border-b-2 border-black text-gray-900 px-3 py-2 print:hidden">
      <div className="max-w-5xl mx-auto flex items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-2 min-w-0">
          <ExternalLink className="w-3.5 h-3.5 shrink-0 text-amber-800" />
          <p className="leading-snug truncate sm:whitespace-normal">
            小提醒：點右上角「⋯」選擇 <span className="font-bold underline">以瀏覽器開啟</span>（Chrome / Safari），比價與訂票更順暢！
          </p>
        </div>
        <button
          onClick={() => setDismissed(true)}
          className="p-1 shrink-0 hover:bg-amber-200/70 rounded transition-colors cursor-pointer"
          aria-label="關閉提醒"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
