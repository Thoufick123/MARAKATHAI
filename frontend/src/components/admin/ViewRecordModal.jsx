import React from 'react';
import { X } from 'lucide-react';

export default function ViewRecordModal({ isOpen, onClose, title = 'Record Details', fields = [] }) {
  if (!isOpen) return null;

  return (
    <div
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs animate-fade-in"
    >
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl flex flex-col max-h-[90vh] overflow-hidden">
        <div className="flex items-center justify-between border-b border-[#E6DFD4] bg-[#F8F4EC] px-6 py-5">
          <h3 className="text-2xl font-serif font-bold text-[#141225] tracking-tight">{title}</h3>
          <button
            type="button"
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-red-700 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          <div className="bg-[#FAFAFA] border border-[#F0EAE2] rounded-2xl p-6 space-y-5">
            <h4 className="text-[17px] font-serif font-bold text-[#3E2723] flex items-center gap-2">
              <span className="w-6 h-6 flex items-center justify-center text-sm font-semibold text-gray-800">📋</span>
              Information
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {fields.map(({ label, value, type }, idx) => (
              <div key={idx}>
                <label className="block text-[15px] font-serif font-bold text-[#3E2723] mb-1.5">
                  {label}
                </label>
                {type === 'image' && value ? (
                  <div className="w-full px-4 py-2.5 border border-[#E6DFD4] rounded-xl bg-gray-50">
                    <img src={value} alt={label} className="w-20 h-20 object-cover rounded-xl border border-[#E6DFD4]" />
                  </div>
                ) : Array.isArray(value) ? (
                  <div className="w-full px-4 py-2.5 text-sm border border-[#E6DFD4] rounded-xl bg-gray-50 text-gray-700 min-h-[42px] flex items-center">
                    {value.length > 0 ? (
                      <div className="flex flex-wrap gap-1.5">
                        {value.map((item, i) => (
                          <span key={i} className="px-2.5 py-0.5 text-xs bg-[#FAF4EF] border border-[#E6DFD4] rounded-full text-[#5C2E0E]">
                            {typeof item === 'object' ? (item.label || item.name || item.value || JSON.stringify(item)) : String(item)}
                          </span>
                        ))}
                      </div>
                    ) : '—'}
                  </div>
                ) : typeof value === 'boolean' ? (
                  <div className="w-full px-4 py-2.5 text-sm border border-[#E6DFD4] rounded-xl bg-gray-50">
                    <span className={`px-2.5 py-0.5 text-xs font-bold rounded-full ${value ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-600'}`}>
                      {value ? 'Yes' : 'No'}
                    </span>
                  </div>
                ) : (
                  <div className="w-full px-4 py-2.5 text-sm border border-[#E6DFD4] rounded-xl bg-gray-50 text-gray-700 break-words">
                    {value !== undefined && value !== null && value !== '' ? String(value) : '—'}
                  </div>
                )}
              </div>
            ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
