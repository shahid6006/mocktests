import { CheckCircle2, Download, HardDriveDownload, Smartphone, X } from 'lucide-react';
import { useState } from 'react';

interface InstallAppModalProps {
  open: boolean;
  canInstall: boolean;
  isInstalled: boolean;
  isIOS: boolean;
  onInstallPWA: () => Promise<'accepted' | 'dismissed' | 'unavailable'>;
  onDownloadOfflineHtml: () => void;
  onClose: () => void;
}

export function InstallAppModal({
  open,
  canInstall,
  isInstalled,
  isIOS,
  onInstallPWA,
  onDownloadOfflineHtml,
  onClose,
}: InstallAppModalProps) {
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  if (!open) return null;

  const handleInstallClick = async () => {
    const res = await onInstallPWA();
    if (res === 'accepted') {
      setStatusMsg('App installed to your home screen for 100% offline use.');
    } else if (res === 'dismissed') {
      setStatusMsg('Installation cancelled. You can install anytime from the top bar.');
    } else {
      setStatusMsg(
        isIOS
          ? 'In Safari, tap Share and choose "Add to Home Screen".'
          : 'Open browser menu (⋮) and choose "Add to Home screen" / "Install app".'
      );
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="install-modal-title"
    >
      <div className="w-full max-w-lg rounded-lg border border-[var(--rule-strong)] bg-[var(--card)] shadow-xl">
        <div className="flex items-start justify-between border-b border-[var(--rule)] px-5 py-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--crimson)]">
              100% Offline Mobile &amp; Desktop App
            </p>
            <h2
              id="install-modal-title"
              className="font-editorial mt-0.5 text-xl font-bold text-[var(--navy)]"
            >
              Download JKSSB Constable CBT to Your Phone
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close download dialog"
            className="flex h-10 w-10 items-center justify-center rounded border border-[var(--rule)] text-[var(--ink-soft)] hover:bg-[var(--paper-alt)]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-4 px-5 py-4 text-sm text-[var(--ink-soft)]">
          <p className="text-[var(--ink)]">
            All <strong>3,000 unique MCQs</strong> (30 tests × 100 Qs), timer, negative marking,
            post-test analytics, and your exam records work <strong>completely offline</strong> and
            auto-save locally on your device.
          </p>

          <div className="rounded-md border border-[var(--rule)] bg-[var(--paper)] p-4">
            <div className="flex items-start gap-3">
              <Smartphone className="mt-0.5 h-5 w-5 shrink-0 text-[var(--navy)]" />
              <div className="flex-1">
                <h3 className="font-semibold text-[var(--ink)]">
                  Option 1 — Install App on Phone Home Screen (Recommended)
                </h3>
                {isInstalled ? (
                  <p className="mt-1 flex items-center gap-1.5 font-medium text-[var(--emerald)]">
                    <CheckCircle2 className="h-4 w-4" />
                    Already running as an installed offline app.
                  </p>
                ) : canInstall ? (
                  <>
                    <p className="mt-1 text-xs text-[var(--ink-muted)]">
                      Installs like a native mobile app with zero internet needed after setup.
                    </p>
                    <button
                      type="button"
                      onClick={handleInstallClick}
                      className="mt-3 inline-flex min-h-[44px] items-center gap-2 rounded bg-[var(--navy)] px-4 py-2 font-semibold text-white hover:opacity-95"
                    >
                      <Download className="h-4 w-4" />
                      Install App Now
                    </button>
                  </>
                ) : isIOS ? (
                  <ol className="mt-2 list-decimal space-y-1 pl-4 text-xs text-[var(--ink-soft)]">
                    <li>Tap the <strong>Share</strong> icon in Safari&apos;s bottom toolbar.</li>
                    <li>Scroll down and tap <strong>Add to Home Screen</strong>.</li>
                    <li>Tap <strong>Add</strong> — opens full-screen offline anytime.</li>
                  </ol>
                ) : (
                  <ol className="mt-2 list-decimal space-y-1 pl-4 text-xs text-[var(--ink-soft)]">
                    <li>Tap the browser menu (<strong>⋮</strong>) at the top-right.</li>
                    <li>Select <strong>Install app</strong> or <strong>Add to Home screen</strong>.</li>
                    <li>Launch anytime from your phone home screen without internet.</li>
                  </ol>
                )}
              </div>
            </div>
          </div>

          <div className="rounded-md border border-[var(--rule)] bg-[var(--paper)] p-4">
            <div className="flex items-start gap-3">
              <HardDriveDownload className="mt-0.5 h-5 w-5 shrink-0 text-[var(--emerald)]" />
              <div className="flex-1">
                <h3 className="font-semibold text-[var(--ink)]">
                  Option 2 — Download Offline Single-File App (.HTML)
                </h3>
                <p className="mt-1 text-xs text-[var(--ink-muted)]">
                  Saves one self-contained HTML file containing all 3,000 MCQs &amp; CBT engine. Open
                  it directly in your phone browser from Downloads even with mobile data turned off.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    onDownloadOfflineHtml();
                    setStatusMsg(
                      'Offline file downloaded: JKSSB-Constable-CBT-Offline.html'
                    );
                  }}
                  className="mt-3 inline-flex min-h-[44px] items-center gap-2 rounded border border-[var(--emerald)] bg-[var(--emerald)] px-4 py-2 font-semibold text-white hover:opacity-95"
                >
                  <HardDriveDownload className="h-4 w-4" />
                  Download Offline .HTML App
                </button>
              </div>
            </div>
          </div>

          {statusMsg && (
            <p className="rounded border border-[var(--navy)] bg-[var(--navy-bg)] px-3 py-2 text-xs font-medium text-[var(--navy)]">
              {statusMsg}
            </p>
          )}
        </div>

        <div className="flex items-center justify-end gap-3 border-t border-[var(--rule)] px-5 py-3">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] rounded border border-[var(--rule-strong)] bg-white px-4 py-2 text-sm font-semibold text-[var(--ink)] hover:bg-[var(--paper-alt)]"
          >
            Continue to Mock Portal
          </button>
        </div>
      </div>
    </div>
  );
}
