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
      // Ignore clipboard failures in restricted environments
    }
  };

  return (
    <div className="rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-sm">
      <div className="px-6 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div
            className={`w-9 h-9 rounded-lg flex items-center justify-center ${
              variant === "whatsapp"
                ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                : "bg-blue-50 text-primary border border-blue-100"
            }`}
          >
            <MessageSquare className="w-5 h-5" aria-hidden="true" />
          </div>
          <div>
            <h4 className="text-base font-heading font-bold text-[#0B1426]">{title}</h4>
            <p className="text-xs text-slate-500">
              {channelLabel} • To: {recipientLabel}
            </p>
          </div>
        </div>

        <span className="inline-flex items-center px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-amber-100 text-amber-900 border border-amber-200">
          {statusBadge}
        </span>
      </div>

      {/* Chat / WhatsApp style preview container */}
      <div
        className={`p-5 ${
          variant === "whatsapp" ? "bg-[#EFEAE2]" : "bg-slate-100"
        }`}
      >
        <div className="max-w-xl rounded-2xl rounded-tl-sm bg-white border border-slate-200 p-4 shadow-sm">
          <pre className="whitespace-pre-wrap font-sans text-sm text-slate-800 leading-relaxed">
            {message}
          </pre>
          <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
            <span>{statusBadge}</span>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1 text-primary hover:text-blue-700 font-semibold"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Copied Draft</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Copy Draft</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
