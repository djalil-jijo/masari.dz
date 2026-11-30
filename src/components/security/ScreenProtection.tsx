"use client";

import React, { useEffect, useState } from "react";
import { ShieldAlert, Lock } from "lucide-react";

export default function ScreenProtection({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isObscured, setIsObscured] = useState(false);
  const [warningText, setWarningText] = useState<string | null>(null);
  const [watermarkLabel, setWatermarkLabel] = useState("Masari.dz • محتوى محمي");

  useEffect(() => {
    try {
      const raw = localStorage.getItem("currentUser");
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed?.email || parsed?.name) {
          setWatermarkLabel(`Masari.dz • ${parsed.name || ""} (${parsed.email || ""})`);
        }
      }
    } catch {
      // Ignore storage errors
    }

    let timeoutId: ReturnType<typeof setTimeout> | null = null;

    const triggerTemporaryLock = (message: string, durationMs = 3000) => {
      setWarningText(message);
      setIsObscured(true);
      if (timeoutId) clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        setIsObscured(false);
        setWarningText(null);
      }, durationMs);
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      const key = e.key?.toLowerCase();

      // PrintScreen
      if (e.key === "PrintScreen") {
        e.preventDefault();
        navigator.clipboard?.writeText("").catch(() => {});
        triggerTemporaryLock("تم حظر التقاط لقطة شاشة لحماية سرية المقاييس والبيانات.");
        return;
      }

      // Windows Snipping Tool (Win+Shift+S) / macOS (Cmd+Shift+3/4/5)
      if (e.metaKey && e.shiftKey && ["s", "3", "4", "5"].includes(key)) {
        e.preventDefault();
        navigator.clipboard?.writeText("").catch(() => {});
        triggerTemporaryLock("التقاط الشاشة غير مسموح به داخل المنصة.");
        return;
      }

      // Ctrl/Cmd + P (Print), S (Save), U (Source)
      if ((e.ctrlKey || e.metaKey) && ["p", "s", "u"].includes(key)) {
        e.preventDefault();
        triggerTemporaryLock("الطباعة وحفظ الصفحة غير مسموح بهما لحماية سرية المقاييس.");
        return;
      }

      // DevTools shortcuts: F12, Ctrl+Shift+I/J/C
      if (
        e.key === "F12" ||
        ((e.ctrlKey || e.metaKey) && e.shiftKey && ["i", "j", "c"].includes(key))
      ) {
        e.preventDefault();
        triggerTemporaryLock("تم تقييد أدوات المطور لحماية المحتوى العلمي.");
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      if (e.key === "PrintScreen") {
        navigator.clipboard?.writeText("").catch(() => {});
        triggerTemporaryLock("تم حظر التقاط لقطة شاشة لحماية سرية المقاييس والبيانات.");
      }
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        setWarningText("تم إخفاء الشاشة تلقائياً عند مغادرة النافذة لحماية السرية.");
        setIsObscured(true);
      } else {
        setIsObscured(false);
        setWarningText(null);
      }
    };

    const handleWindowBlur = () => {
      setWarningText("تم إخفاء المحتوى تلقائياً لحمايته أثناء فقدان تركيز النافذة.");
      setIsObscured(true);
    };

    const handleWindowFocus = () => {
      setIsObscured(false);
      setWarningText(null);
    };

    const isEditable = (target: EventTarget | null) => {
      if (!(target instanceof HTMLElement)) return false;
      const tag = target.tagName;
      return tag === "INPUT" || tag === "TEXTAREA" || target.isContentEditable;
    };

    const handleContextMenu = (e: MouseEvent) => {
      if (!isEditable(e.target)) {
        e.preventDefault();
      }
    };

    const handleCopyOrCut = (e: ClipboardEvent) => {
      if (!isEditable(e.target)) {
        e.preventDefault();
      }
    };

    const handleDragStart = (e: DragEvent) => {
      if (!isEditable(e.target)) {
        e.preventDefault();
      }
    };

    // Block browser Screen Capture API (getDisplayMedia)
    if (navigator.mediaDevices && navigator.mediaDevices.getDisplayMedia) {
      navigator.mediaDevices.getDisplayMedia = async () => {
        triggerTemporaryLock("تسجيل أو مشاركة الشاشة غير مسموح به داخل المنصة.");
        throw new DOMException("Screen capture is disabled on this platform.", "NotAllowedError");
      };
    }

    window.addEventListener("keydown", handleKeyDown, true);
    window.addEventListener("keyup", handleKeyUp, true);
    window.addEventListener("blur", handleWindowBlur);
    window.addEventListener("focus", handleWindowFocus);
    document.addEventListener("visibilitychange", handleVisibilityChange);
    document.addEventListener("contextmenu", handleContextMenu);
    document.addEventListener("copy", handleCopyOrCut);
    document.addEventListener("cut", handleCopyOrCut);
    document.addEventListener("dragstart", handleDragStart);

    return () => {
      if (timeoutId) clearTimeout(timeoutId);
      window.removeEventListener("keydown", handleKeyDown, true);
      window.removeEventListener("keyup", handleKeyUp, true);
      window.removeEventListener("blur", handleWindowBlur);
      window.removeEventListener("focus", handleWindowFocus);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      document.removeEventListener("contextmenu", handleContextMenu);
      document.removeEventListener("copy", handleCopyOrCut);
      document.removeEventListener("cut", handleCopyOrCut);
      document.removeEventListener("dragstart", handleDragStart);
    };
  }, []);

  return (
    <div className="protected-surface relative min-h-screen flex flex-col">
      {/* Main App Content */}
      <div className={isObscured ? "blur-2xl opacity-10 pointer-events-none select-none transition-all duration-150" : "transition-all duration-150"}>
        {children}
      </div>

      {/* Dynamic Deterrent Watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-40 overflow-hidden select-none opacity-[0.04]"
      >
        <div className="grid grid-cols-3 gap-16 -rotate-24 scale-125 py-12">
          {Array.from({ length: 12 }).map((_, idx) => (
            <div
              key={idx}
              className="text-xs sm:text-sm font-black text-[#2e1d68] whitespace-nowrap text-center"
            >
              {watermarkLabel}
            </div>
          ))}
        </div>
      </div>

      {/* Privacy Curtain Overlay */}
      {isObscured && (
        <div
          dir="rtl"
          className="fixed inset-0 z-[9999] bg-[#140d2b]/95 backdrop-blur-2xl flex flex-col items-center justify-center p-6 text-center text-white select-none"
        >
          <div className="w-16 h-16 rounded-2xl bg-purple-500/20 border border-purple-400/30 flex items-center justify-center mb-4">
            <Lock className="w-8 h-8 text-purple-200" />
          </div>
          <h2 className="text-xl sm:text-2xl font-black mb-2 flex items-center gap-2">
            <ShieldAlert className="w-6 h-6 text-amber-400" />
            <span>المحتوى محمي ضد التصوير والنسخ</span>
          </h2>
          <p className="text-sm text-purple-200 font-bold max-w-md leading-relaxed">
            {warningText || "تم إخفاء شاشة المنصة مؤقتاً لحماية سرية المقاييس والملفات النفسية."}
          </p>
        </div>
      )}
    </div>
  );
}
