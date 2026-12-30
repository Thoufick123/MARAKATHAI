import React, { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { Save, Loader2 } from 'lucide-react';
import { cmsService } from '../../../api/cmsService';
import PreviewPanel from './PreviewPanel';

const DEFAULT_FORM = {
  isActive: true,
  text: '',
  linkText: '',
  linkUrl: '',
  backgroundColor: '#8B5E3C',
  textColor: '#FFFFFF',
  alignment: 'center',
  animationStyle: 'marquee',
  isMarquee: true,
};

const ANIMATION_OPTIONS = [
  {
    value: 'marquee',
    label: 'Slider / Marquee Animation (Auto-scroll multiple announcements)',
  },
  {
    value: 'static',
    label: 'Sticky Static Text (Fixed single or static announcements)',
  },
  {
    value: 'fade',
    label: 'Smooth Fade Animation (Transitions between announcements)',
  },
];

export default function TopNavAdmin({ canCreate = true, canEdit = true, onSaved }) {
  const [form, setForm] = useState(DEFAULT_FORM);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [previewMode, setPreviewMode] = useState('desktop');

  const canSave = canEdit || canCreate;

  useEffect(() => {
    let mounted = true;
    const fetchTopNav = async () => {
      try {
        const res = await cmsService.getTopNav();
        if (mounted && res?.success && res?.data) {
          const loadedStyle =
            res.data.animationStyle ||
            (res.data.isMarquee ? 'marquee' : 'static');
          setForm({
            isActive: res.data.isActive ?? true,
            text: res.data.text || '',
            linkText: res.data.linkText || '',
            linkUrl: res.data.linkUrl || '',
            backgroundColor: res.data.backgroundColor || '#8B5E3C',
            textColor: res.data.textColor || '#FFFFFF',
            alignment: res.data.alignment || 'center',
            animationStyle: loadedStyle,
            isMarquee: loadedStyle === 'marquee',
          });
        }
      } catch (err) {
        console.error('Failed to load TopNav config', err);
        toast.error('Failed to load TopNav settings');
      } finally {
        if (mounted) setLoading(false);
      }
    };
    fetchTopNav();
    return () => {
      mounted = false;
    };
  }, []);

  const handleChange = (field, value) => {
    setForm((prev) => {
      if (field === 'animationStyle') {
        return { ...prev, animationStyle: value, isMarquee: value === 'marquee' };
      }
      return { ...prev, [field]: value };
    });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!canSave) {
      toast.error('You do not have permission to update TopNav');
      return;
    }
    setSaving(true);
    try {
      const payload = {
        ...form,
        isActive: true,
        isMarquee: form.animationStyle === 'marquee',
      };
      const res = await cmsService.updateTopNav(payload);
      if (res?.success) {
        toast.success('TopNav saved! Redirecting to Layout Builder...');
        if (onSaved) {
          onSaved();
        }
      } else {
        toast.error(res?.message || 'Failed to save TopNav');
      }
    } catch (err) {
      console.error('Failed to save TopNav', err);
      toast.error(err?.message || 'Failed to save TopNav');
    } finally {
      setSaving(false);
    }
  };

  const alignClass =
    form.alignment === 'left'
      ? 'justify-start text-left'
      : form.alignment === 'right'
      ? 'justify-end text-right'
      : 'justify-center text-center';

  if (loading) {
    return (
      <div className="bg-white rounded-2xl border border-[#EAE0D5] p-8 flex items-center justify-center text-[#8C705F]">
        <Loader2 className="w-5 h-5 animate-spin mr-2" />
        Loading TopNav settings...
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <form
        onSubmit={handleSave}
        className="lg:col-span-5 bg-white rounded-2xl border border-[#EAE0D5] p-6 shadow-sm space-y-5"
      >
        <div className="flex items-center justify-between border-b border-[#F2EAE2] pb-4">
          <h2 className="text-lg font-bold text-[#3E2723]">TopNav Settings</h2>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#6E5341] mb-1.5">
            Announcement Text
          </label>
          <input
            type="text"
            value={form.text}
            onChange={(e) => handleChange('text', e.target.value)}
            placeholder="e.g., Free shipping on orders above ₹999!"
            className="w-full rounded-xl border border-[#DDD0C4] px-3.5 py-2.5 text-sm text-[#3E2723] focus:outline-none focus:ring-2 focus:ring-[#6A4B35]/30 focus:border-[#6A4B35]"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#6E5341] mb-1.5">
              Link Text (Optional)
            </label>
            <input
              type="text"
              value={form.linkText}
              onChange={(e) => handleChange('linkText', e.target.value)}
              placeholder="e.g., Shop Now"
              className="w-full rounded-xl border border-[#DDD0C4] px-3.5 py-2.5 text-sm text-[#3E2723] focus:outline-none focus:ring-2 focus:ring-[#6A4B35]/30 focus:border-[#6A4B35]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#6E5341] mb-1.5">
              Link URL (Optional)
            </label>
            <input
              type="text"
              value={form.linkUrl}
              onChange={(e) => handleChange('linkUrl', e.target.value)}
              placeholder="e.g., /products"
              className="w-full rounded-xl border border-[#DDD0C4] px-3.5 py-2.5 text-sm text-[#3E2723] focus:outline-none focus:ring-2 focus:ring-[#6A4B35]/30 focus:border-[#6A4B35]"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#6E5341] mb-1.5">
              Background Color
            </label>
            <div className="flex items-center gap-2">
              <input
                type="color"
                value={form.backgroundColor}
                onChange={(e) => handleChange('backgroundColor', e.target.value)}
                className="h-10 w-12 rounded-lg border border-[#DDD0C4] cursor-pointer p-0.5 bg-white"
              />
              <input
                type="text"
                value={form.backgroundColor}
                onChange={(e) => handleChange('backgroundColor', e.target.value)}
                className="flex-1 rounded-xl border border-[#DDD0C4] px-3 py-2 text-sm text-[#3E2723] font-mono"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#6E5341] mb-1.5">
              Text Color
            </label>
            <div className="flex items-center gap-2">
              <input
                type="color"
                value={form.textColor}
                onChange={(e) => handleChange('textColor', e.target.value)}
                className="h-10 w-12 rounded-lg border border-[#DDD0C4] cursor-pointer p-0.5 bg-white"
              />
              <input
                type="text"
                value={form.textColor}
                onChange={(e) => handleChange('textColor', e.target.value)}
                className="flex-1 rounded-xl border border-[#DDD0C4] px-3 py-2 text-sm text-[#3E2723] font-mono"
              />
            </div>
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#6E5341] mb-1.5">
            Alignment
          </label>
          <select
            value={form.alignment}
            onChange={(e) => handleChange('alignment', e.target.value)}
            className="w-full rounded-xl border border-[#DDD0C4] px-3.5 py-2.5 text-sm text-[#3E2723] bg-white focus:outline-none focus:ring-2 focus:ring-[#6A4B35]/30 focus:border-[#6A4B35]"
          >
            <option value="left">Left</option>
            <option value="center">Center</option>
            <option value="right">Right</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#6E5341] mb-1.5">
            BAR MODE / ANIMATION STYLE <span className="text-red-500">*</span>
          </label>
          <select
            value={form.animationStyle}
            onChange={(e) => handleChange('animationStyle', e.target.value)}
            className="w-full rounded-xl border border-[#DDD0C4] px-3.5 py-2.5 text-sm text-[#3E2723] bg-white focus:outline-none focus:ring-2 focus:ring-[#6A4B35]/30 focus:border-[#6A4B35]"
          >
            {ANIMATION_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <div className="pt-2 flex justify-end">
          <button
            type="submit"
            disabled={saving || !canSave}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#6A4B35] text-white text-sm font-semibold hover:bg-[#573C2A] disabled:opacity-50 transition-colors cursor-pointer"
          >
            {saving ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Save className="w-4 h-4" />
            )}
            {saving ? 'Saving...' : 'Save TopNav'}
          </button>
        </div>
      </form>

      <div className="lg:col-span-7 h-[460px]">
        <PreviewPanel mode={previewMode} setMode={setPreviewMode}>
          <div className="bg-white rounded-xl overflow-hidden border border-[#EAE0D5] shadow-sm">
            <div
              className={`px-4 py-2 text-xs sm:text-sm font-medium flex items-center gap-2 overflow-hidden ${alignClass}`}
              style={{
                backgroundColor: form.backgroundColor || '#8B5E3C',
                color: form.textColor || '#FFFFFF',
              }}
            >
              {form.animationStyle === 'marquee' ? (
                <div className="w-full overflow-hidden whitespace-nowrap">
                  <div className="animate-topnav-marquee">
                    <span>{form.text || 'Your TopNav announcement text will appear here'}</span>
                    {form.linkText && (
                      <span className="ml-2 underline font-semibold">
                        {form.linkText}
                      </span>
                    )}
                  </div>
                </div>
              ) : (
                <div
                  className={
                    form.animationStyle === 'fade'
                      ? 'animate-topnav-fade truncate'
                      : 'truncate'
                  }
                >
                  <span>{form.text || 'Your TopNav announcement text will appear here'}</span>
                  {form.linkText && (
                    <span className="ml-2 underline font-semibold">
                      {form.linkText}
                    </span>
                  )}
                </div>
              )}
            </div>
            <div className="px-6 py-4 bg-white border-t border-[#EAE0D5] flex items-center justify-between text-xs text-[#8C705F]">
              <span className="font-bold text-[#3E2723]">Marakathai Navbar</span>
              <div className="flex gap-4">
                <span>Home</span>
                <span>Products</span>
                <span>Categories</span>
              </div>
            </div>
          </div>
        </PreviewPanel>
      </div>
    </div>
  );
}
