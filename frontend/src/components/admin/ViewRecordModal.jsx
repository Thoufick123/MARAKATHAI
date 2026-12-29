import React from 'react';
import { X } from 'lucide-react';

export default function ViewRecordModal({ isOpen, onClose, title = 'Record Details', fields = [] }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-white rounded-2xl border border-[#E6DFD4] shadow-xl w-full max-w-lg max-h-[85vh] flex flex-col overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#E6DFD4] bg-[#FAF8F5]">
          <h3 className="text-lg font-serif font-bold text-[#141225]">{title}</h3>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full text-gray-400 hover:text-gray-700 hover:bg-black/5 transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-3">
          {fields.map(({ label, value, type }, idx) => (
            <div key={idx} className="flex flex-col sm:flex-row sm:items-start justify-between gap-1 py-2 border-b border-[#F2EAE1] last:border-0">
              <span className="text-xs font-bold uppercase tracking-wider text-[#8B5E3C] shrink-0 sm:w-40">
                {label}
              </span>
              <div className="text-sm text-[#141225] font-medium sm:text-right break-words flex-1">
                {type === 'image' && value ? (
                  <img src={value} alt={label} className="w-16 h-16 object-cover rounded-xl border border-[#E6DFD4] sm:ml-auto" />
                ) : Array.isArray(value) ? (
                  value.length > 0 ? (
                    <div className="flex flex-wrap gap-1.5 sm:justify-end">
                      {value.map((item, i) => (
                        <span key={i} className="px-2 py-0.5 text-xs bg-[#FAF4EF] border border-[#E6DFD4] rounded-full text-[#5C2E0E]">
                          {typeof item === 'object' ? (item.label || item.name || item.value || JSON.stringify(item)) : String(item)}
                        </span>
                      ))}
                    </div>
                  ) : '—'
                ) : typeof value === 'boolean' ? (
                  <span className={`px-2.5 py-0.5 text-xs font-bold rounded-full ${value ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-600'}`}>
                    {value ? 'Yes' : 'No'}
                  </span>
                ) : (
                  value !== undefined && value !== null && value !== '' ? String(value) : '—'
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="px-6 py-4 border-t border-[#E6DFD4] bg-[#FAF8F5] flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 text-xs font-bold bg-[#8B5E3C] text-white rounded-full hover:bg-[#7a5234] transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
