import { useState } from 'react';
import { Monitor } from 'lucide-react';

export function SafeImage({ src, alt, className = '', fallbackTitle = '' }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#041242] via-[#061A5C] to-[#0D2C92] text-blue-100 p-6 text-center ${className}`}
      >
        <div className="w-11 h-11 rounded-lg border border-red-400/35 bg-[#D61C1C]/20 flex items-center justify-center mb-3">
          <Monitor className="w-5 h-5 text-red-400" strokeWidth={1.75} />
        </div>
        <p className="text-sm font-medium text-white">{fallbackTitle || alt}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
