import { QRCodeSVG } from 'qrcode.react';
import { Copy, ExternalLink, Check, Download } from 'lucide-react';
import { useState, useRef } from 'react';

export default function QRCodeDisplay({ assetCode, assetName, size = 180 }) {
  const [copied, setCopied] = useState(false);
  const qrRef = useRef(null);

  const publicUrl = `${window.location.origin}/asset/${assetCode}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(publicUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback
      const textarea = document.createElement('textarea');
      textarea.value = publicUrl;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleDownload = () => {
    if (!qrRef.current) return;
    const svg = qrRef.current.querySelector('svg');
    if (!svg) return;

    const svgData = new XMLSerializer().serializeToString(svg);
    const canvas = document.createElement('canvas');
    canvas.width = size * 2;
    canvas.height = size * 2;
    const ctx = canvas.getContext('2d');
    const img = new Image();
    img.onload = () => {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      const link = document.createElement('a');
      link.download = `QR-${assetCode}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    };
    img.src = 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(svgData)));
  };

  const handleOpenPublic = () => {
    window.open(`/asset/${assetCode}`, '_blank');
  };

  return (
    <div className="flex flex-col items-center gap-4">
      {/* QR Code */}
      <div
        ref={qrRef}
        className="bg-white p-4 rounded-2xl shadow-lg shadow-black/20"
      >
        <QRCodeSVG
          value={publicUrl}
          size={size}
          level="H"
          includeMargin={false}
          bgColor="#ffffff"
          fgColor="#0f172a"
        />
      </div>

      {/* Asset info */}
      <div className="text-center">
        <p className="text-sm font-semibold text-white">{assetName}</p>
        <p className="text-xs text-slate-500 font-mono mt-0.5">{assetCode}</p>
      </div>

      {/* URL display */}
      <div className="w-full bg-slate-800/60 border border-slate-700/30 rounded-xl px-3 py-2 flex items-center gap-2">
        <span className="text-xs text-slate-400 truncate flex-1 font-mono">{publicUrl}</span>
      </div>

      {/* Actions */}
      <div className="flex gap-2 w-full">
        <button
          onClick={handleCopy}
          className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 bg-slate-800/60 border border-slate-700/50 rounded-xl text-xs text-slate-300 hover:text-white hover:bg-slate-700/60 transition-all"
        >
          {copied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
          {copied ? 'Copied!' : 'Copy Link'}
        </button>
        <button
          onClick={handleDownload}
          className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 bg-slate-800/60 border border-slate-700/50 rounded-xl text-xs text-slate-300 hover:text-white hover:bg-slate-700/60 transition-all"
        >
          <Download size={14} />
          Download
        </button>
        <button
          onClick={handleOpenPublic}
          className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 bg-violet-600/80 border border-violet-500/30 rounded-xl text-xs text-white hover:bg-violet-500 transition-all"
        >
          <ExternalLink size={14} />
          Open Page
        </button>
      </div>
    </div>
  );
}
