import React, { useState } from 'react';
import { UploadCloud, FileText, CheckCircle2, Trash2, Eye } from 'lucide-react';
import { readFileAsBase64 } from '../../utils/helpers';

interface DocUploaderProps {
  label: string;
  docType: string;
  allowedFormats?: string[];
  maxMB?: number;
  existingDocName?: string;
  existingDocData?: string;
  onDocChange: (doc: { name: string; fileData?: string; fileSize?: string }) => void;
  onRemoveDoc?: () => void;
}

export const DocUploader: React.FC<DocUploaderProps> = ({
  label,
  docType,
  allowedFormats = ['.pdf', '.png', '.jpg', '.docx'],
  maxMB = 5,
  existingDocName,
  existingDocData,
  onDocChange,
  onRemoveDoc
}) => {
  const [docName, setDocName] = useState(existingDocName || '');
  const [docData, setDocData] = useState(existingDocData || '');
  const [fileSizeStr, setFileSizeStr] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    setErrorMsg('');
    const file = e.target.files?.[0];
    if (!file) return;

    // Check size limit
    if (file.size > maxMB * 1024 * 1024) {
      setErrorMsg(`File size exceeds limit of ${maxMB} MB`);
      return;
    }

    // Format check
    const ext = '.' + file.name.split('.').pop()?.toLowerCase();
    if (!allowedFormats.includes(ext)) {
      setErrorMsg(`Format ${ext} not allowed. Allowed: ${allowedFormats.join(', ')}`);
      return;
    }

    try {
      setIsUploading(true);
      const base64 = await readFileAsBase64(file);
      const sizeStr = (file.size / (1024 * 1024)).toFixed(2) + ' MB';
      
      setDocName(file.name);
      setDocData(base64);
      setFileSizeStr(sizeStr);

      onDocChange({
        name: file.name,
        fileData: base64,
        fileSize: sizeStr
      });
    } catch (err) {
      setErrorMsg('Failed to process document file.');
    } finally {
      setIsUploading(false);
    }
  };

  const handleClear = () => {
    setDocName('');
    setDocData('');
    setFileSizeStr('');
    setErrorMsg('');
    if (onRemoveDoc) onRemoveDoc();
  };

  const handlePreview = () => {
    if (docData) {
      const win = window.open();
      if (win) {
        win.document.write(`<iframe src="${docData}" frameborder="0" style="border:0; top:0px; left:0px; bottom:0px; right:0px; width:100%; height:100%;" allowfullscreen></iframe>`);
      }
    } else {
      alert(`Previewing file metadata: ${docName}`);
    }
  };

  return (
    <div className="space-y-1.5">
      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
        {label} <span className="text-slate-400 font-normal">({allowedFormats.join(', ')} - Max {maxMB}MB)</span>
      </label>

      {docName ? (
        <div className="flex items-center justify-between p-3 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 rounded-xl text-xs">
          <div className="flex items-center space-x-2.5 overflow-hidden">
            <FileText className="w-5 h-5 text-emerald-600 dark:text-emerald-400 flex-shrink-0" />
            <div className="truncate">
              <p className="font-semibold text-emerald-900 dark:text-emerald-200 truncate">{docName}</p>
              <p className="text-[10px] text-emerald-600 dark:text-emerald-400">
                {fileSizeStr || 'Attached Document'} • <CheckCircle2 className="w-3 h-3 inline text-emerald-500" /> Uploaded
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-1.5 ml-2">
            <button
              type="button"
              onClick={handlePreview}
              className="p-1.5 rounded-lg bg-emerald-100 dark:bg-emerald-900 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-200 transition-colors"
              title="Preview / Open Document"
            >
              <Eye className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={handleClear}
              className="p-1.5 rounded-lg bg-rose-100 dark:bg-rose-900/60 text-rose-700 dark:text-rose-300 hover:bg-rose-200 transition-colors"
              title="Delete Document"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      ) : (
        <div className="relative border-2 border-dashed border-slate-300 dark:border-slate-700 hover:border-blue-500 dark:hover:border-blue-400 rounded-xl p-3 text-center transition-colors bg-slate-50/50 dark:bg-slate-800/50">
          <input
            type="file"
            onChange={handleFileSelect}
            accept={allowedFormats.join(',')}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          />
          <div className="flex flex-col items-center justify-center space-y-1">
            <UploadCloud className="w-6 h-6 text-slate-400 dark:text-slate-500" />
            <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">
              {isUploading ? 'Uploading file...' : `Click or Drag to Upload ${docType}`}
            </p>
          </div>
        </div>
      )}

      {errorMsg && (
        <p className="text-[11px] font-semibold text-rose-600 dark:text-rose-400">{errorMsg}</p>
      )}
    </div>
  );
};
