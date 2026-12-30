import React, { useState } from 'react';
import { X, Download, FileCode, CheckCircle2, FolderArchive, ArrowRight, ExternalLink } from 'lucide-react';
import JSZip from 'jszip';

interface ExportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const WordPressExportModal: React.FC<ExportModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [downloadingHtml, setDownloadingHtml] = useState(false);
  const [downloadingWp, setDownloadingWp] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  if (!isOpen) return null;

  const handleDownloadPrebuilt = (filename: string, label: string) => {
    const link = document.createElement('a');
    link.href = `/${filename}`;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setSuccessMessage(`${label} downloaded successfully!`);
    setTimeout(() => setSuccessMessage(''), 4000);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="relative bg-white w-full max-w-3xl rounded-2xl shadow-2xl border border-slate-100 overflow-hidden my-8">
        {/* Header */}
        <div className="bg-[#0056D2] text-white px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <FolderArchive className="w-6 h-6 text-blue-200" />
            <div>
              <h3 className="text-lg font-bold">WordPress & Source Code Export Center</h3>
              <p className="text-xs text-blue-100">
                Download ready-to-use WordPress theme files or standalone multi-page HTML
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-blue-100 hover:text-white p-1 rounded-md"
            aria-label="Close export dialog"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-6 max-h-[80vh] overflow-y-auto">
          {successMessage && (
            <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm p-3.5 rounded-lg flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              <span>{successMessage}</span>
            </div>
          )}

          {/* Quick Download Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* WordPress Theme ZIP */}
            <div className="p-5 border-2 border-blue-200 bg-blue-50/50 rounded-xl flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-blue-700 bg-blue-100 px-2 py-0.5 rounded">
                    Option 1 · Recommended
                  </span>
                  <FileCode className="w-5 h-5 text-blue-600" />
                </div>
                <h4 className="text-lg font-bold text-slate-900">
                  WordPress Theme Package (.zip)
                </h4>
                <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                  Ready to upload directly into WordPress Admin (<strong>Appearance → Themes → Add New → Upload Theme</strong>) or feed into any WordPress AI chatbot. Includes <code className="text-slate-800 bg-white px-1 py-0.5 rounded border">style.css</code> with WordPress theme headers, PHP templates, and assets.
                </p>
              </div>

              <button
                onClick={() => handleDownloadPrebuilt('dr-q-wordpress-theme.zip', 'WordPress Theme ZIP')}
                className="mt-4 w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 bg-[#0056D2] hover:bg-[#0043A8] text-white text-sm font-bold rounded-lg shadow-sm transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>Download dr-q-wordpress-theme.zip</span>
              </button>
            </div>

            {/* Standalone HTML/CSS/JS ZIP */}
            <div className="p-5 border border-slate-200 bg-slate-50/60 rounded-xl flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-600 bg-slate-200 px-2 py-0.5 rounded">
                    Option 2 · Static HTML5
                  </span>
                  <FolderArchive className="w-5 h-5 text-slate-600" />
                </div>
                <h4 className="text-lg font-bold text-slate-900">
                  Complete HTML5 Multi-Page ZIP
                </h4>
                <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                  Clean semantic HTML5, pure CSS3, and vanilla JavaScript. Includes all 11 pages (Home, About, Services, Residential, Commercial, Fumigation, Gallery, Contact, Quote) and local image assets.
                </p>
              </div>

              <button
                onClick={() => handleDownloadPrebuilt('dr-q-cleaning-website.zip', 'HTML5 Source ZIP')}
                className="mt-4 w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 bg-slate-800 hover:bg-slate-900 text-white text-sm font-bold rounded-lg shadow-sm transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>Download dr-q-cleaning-website.zip</span>
              </button>
            </div>
          </div>

          {/* WordPress AI Chatbot Prompt Guide */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-3">
            <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <span>🤖 How to Convert with a WordPress Chatbot or AI</span>
            </h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              If you are using an AI/chatbot to build or customize the WordPress site, attach <strong className="text-slate-800">dr-q-wordpress-theme.zip</strong> or <strong className="text-slate-800">dr-q-cleaning-website.zip</strong> and give it this exact prompt:
            </p>
            <div className="bg-slate-900 text-slate-200 p-3 rounded-lg text-xs font-mono select-all overflow-x-auto">
              "Here is the complete Dr. Q Cleaning & Fumigation Services website package in ZIP format. Please install or convert this into a WordPress theme for an Atomic WordPress.com site, activating the templates for Home, About, Services, Gallery, Contact, and Quote Request with the provided CSS and assets."
            </div>
          </div>

          {/* File Structure Breakdown */}
          <div>
            <h4 className="text-sm font-bold text-slate-900 mb-2">
              Included Project Structure
            </h4>
            <div className="bg-white border border-slate-200 rounded-lg p-3 text-xs font-mono text-slate-700 grid grid-cols-1 sm:grid-cols-2 gap-2">
              <div>
                <span className="font-bold text-blue-600">📄 Static Pages:</span>
                <ul className="list-disc list-inside mt-1 space-y-0.5 text-slate-500">
                  <li>index.html (Homepage)</li>
                  <li>about.html (About Dr. Q)</li>
                  <li>services.html (Services Directory)</li>
                  <li>residential-cleaning.html</li>
                  <li>commercial-cleaning.html</li>
                  <li>recurring-cleaning.html</li>
                  <li>fumigation.html</li>
                  <li>deep-cleaning.html</li>
                  <li>gallery.html & contact.html</li>
                  <li>quote.html (Calculator)</li>
                </ul>
              </div>

              <div>
                <span className="font-bold text-emerald-600">📂 WordPress Theme:</span>
                <ul className="list-disc list-inside mt-1 space-y-0.5 text-slate-500">
                  <li>style.css (WP Theme definition)</li>
                  <li>functions.php (Enqueues & setup)</li>
                  <li>header.php & footer.php</li>
                  <li>front-page.php (Home template)</li>
                  <li>page-services.php & page-about.php</li>
                  <li>page-contact.php & page-quote.php</li>
                  <li>assets/images/ (Real client photos)</li>
                  <li>README.md (WordPress guide)</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
