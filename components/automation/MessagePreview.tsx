import { useState } from "react";
import { Check, Copy, MessageSquare } from "lucide-react";

interface MessagePreviewProps {
  title: string;
  channelLabel: string;
  recipientLabel: string;
  statusBadge: string;
  message: string;
  variant?: "whatsapp" | "chat";
}

export default function MessagePreview({
  title,
  channelLabel,
  recipientLabel,
  statusBadge,
  message,
  variant = "whatsapp",
}: MessagePreviewProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <div className="rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-sm h-full flex flex-col">
      <div className="px-5 py-3.5 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div
            className={`w-8 h-8 rounded-lg flex items-center justify-center ${
              variant === "whatsapp"
                ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                : "bg-blue-50 text-primary border border-blue-100"
            }`}
          >
            <MessageSquare className="w-4 h-4" aria-hidden="true" />
          </div>
          <div>
            <h4 className="text-sm font-heading font-bold text-[#0B1426]">{title}</h4>
            <p className="text-[11px] text-slate-500">
              {channelLabel} • To: {recipientLabel}
            </p>
          </div>
        </div>

        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-amber-100 text-amber-900 border border-amber-200">
          {statusBadge}
        </span>
      </div>

      <div
        className={`p-4 flex-1 flex flex-col justify-between ${
          variant === "whatsapp" ? "bg-[#EFEAE2]" : "bg-slate-100"
        }`}
      >
        <div className="rounded-xl rounded-tl-sm bg-white border border-slate-200 p-3.5 shadow-sm overflow-y-auto max-h-[260px]">
          <pre className="whitespace-pre-wrap font-sans text-xs text-slate-800 leading-relaxed">
            {message}
          </pre>
        </div>

        <div className="mt-2.5 flex items-center justify-between text-[11px] text-slate-600">
          <span className="font-medium">{statusBadge}</span>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1 text-primary hover:text-blue-700 font-semibold bg-white px-2.5 py-1 rounded-md border border-slate-200"
          >
            {copied ? (
              <>
                <Check className="w-3 h-3" aria-hidden="true" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3 h-3" aria-hidden="true" />
                <span>Copy Draft</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
