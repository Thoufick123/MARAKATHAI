import React, { useState, useEffect } from 'react';
import { MapPin, Edit3, Trash2, Plus, Check } from 'lucide-react';
import useAddressStore from '../store/useAddressStore';
import { authService } from '../api/authService';
import { stateDistricts } from '../utils/indiaStates';
import toast from 'react-hot-toast';

const emptyAddress = {
  label: 'Home',
  fullName: '',
  phone: '',
  address: '',
  city: '',
  customCity: '',
  state: '',
  customState: '',
  pinCode: '',
  landmark: '',
  isDefault: false,
};

const Field = ({ label, value, onChange, required, type = 'text', className = '', ...rest }) => (
  <div className={className}>
    <label className="mb-1 block text-sm font-bold text-[#141225]">
      {label} {required && <span className="text-red-500">*</span>}
    </label>
    <input
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full rounded-[8px] border border-[#E9DED3] px-4 py-2 text-sm text-[#141225] outline-none focus:border-[#D9B382]"
      required={required}
      {...rest}
    />
  </div>
);

export default function CustomerAddressManager() {
  const { addresses, loading, fetchAddresses, addAddress, updateAddress, deleteAddress } = useAddressStore();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyAddress);

  useEffect(() => {
    fetchAddresses();
    
    const handleOpen = () => handleOpenModal();
    document.addEventListener('open-address-modal', handleOpen);
    return () => document.removeEventListener('open-address-modal', handleOpen);
  }, [fetchAddresses]);

  const handleOpenModal = (address = null) => {
    if (address) {
      setEditingId(address._id);
      const hasKnownState = Boolean(address.state && stateDistricts[address.state]);
      const knownDistricts = hasKnownState ? stateDistricts[address.state] : [];
      const hasKnownCity = Boolean(address.city && knownDistricts.includes(address.city));
      setForm({
        ...emptyAddress,
        ...address,
        state: address.state ? (hasKnownState ? address.state : 'Other') : '',
        customState: address.state && !hasKnownState ? address.state : '',
        city: address.city ? (hasKnownState ? (hasKnownCity ? address.city : 'Other') : address.city) : '',
        customCity: hasKnownState && address.city && !hasKnownCity ? address.city : '',
      });
    } else {
      const currentUser = authService.getCurrentUser();
      setEditingId(null);
      setForm({ 
        ...emptyAddress, 
        fullName: currentUser?.name || '',
        phone: currentUser?.phone || '',
        isDefault: addresses.length === 0 
      });
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingId(null);
    setForm(emptyAddress);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!/^\d{10}$/.test(String(form.phone || '').trim())) {
      toast.error('Valid 10-digit phone number is required.');
      return;
    }
    if (!/^\d{6}$/.test(String(form.pinCode || '').trim())) {
      toast.error('Valid 6-digit PIN code is required.');
      return;
    }
    const finalState = form.state === 'Other' ? (form.customState || '').trim() : (form.state || '').trim();
    const finalCity = form.city === 'Other' ? (form.customCity || '').trim() : (form.city || '').trim();
    if (!finalState) {
      toast.error('State is required.');
      return;
    }
    if (!finalCity) {
      toast.error('City is required.');
      return;
    }
    const { customState, customCity, ...restForm } = form;
    const payload = { ...restForm, state: finalState, city: finalCity };

    let res;
    if (editingId) {
      res = await updateAddress(editingId, payload);
    } else {
      res = await addAddress(payload);
    }

    if (res.success) {
      toast.success(editingId ? 'Address updated' : 'Address added');
      handleCloseModal();
    } else {
      toast.error(res.error || 'Failed to save address');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this address?')) {
      const res = await deleteAddress(id);
      if (res.success) {
        toast.success('Address deleted');
      } else {
        toast.error(res.error || 'Failed to delete address');
      }
    }
  };

  return (
    <section className="px-5 py-7 lg:px-7">

      {loading && addresses.length === 0 ? (
        <p className="mt-4 text-sm text-gray-500">Loading addresses...</p>
      ) : addresses.length > 0 ? (
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {addresses.map((addr) => (
            <div key={addr._id} className="rounded-[14px] border border-[#E9DED3] bg-white p-5 relative">
              {addr.isDefault && (
                <span className="absolute top-4 right-4 bg-green-100 text-green-700 text-xs px-2 py-1 rounded font-bold flex items-center gap-1">
                  <Check className="w-3 h-3" /> Default
                </span>
              )}
              <p className="font-bold text-[#141225]">{addr.label}</p>
              <p className="mt-3 text-sm text-[#6D625C]">{addr.fullName} | {addr.phone}</p>
              <p className="mt-1 text-sm text-[#6D625C]">{addr.address}</p>
              <p className="mt-1 text-sm text-[#6D625C]">{addr.city}, {addr.state} - {addr.pinCode}</p>
              
              <div className="mt-4 flex items-center gap-3 border-t border-gray-100 pt-3">
                <button
                  type="button"
                  onClick={() => handleOpenModal(addr)}
                  className="text-sm font-bold text-[#9A6031] flex items-center gap-1 hover:underline"
                >
                  <Edit3 className="w-4 h-4" /> Edit
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(addr._id)}
                  className="text-sm font-bold text-red-500 flex items-center gap-1 hover:underline"
                >
                  <Trash2 className="w-4 h-4" /> Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="mt-8 text-center bg-gray-50 py-10 rounded-xl border border-dashed border-gray-300">
          <MapPin className="w-10 h-10 mx-auto text-gray-400 mb-3" />
          <h3 className="text-lg font-bold text-gray-700">No saved address</h3>
          <p className="text-sm text-gray-500 mb-4">Add a shipping address to use during checkout.</p>
          <button
            type="button"
            onClick={() => handleOpenModal()}
            className="rounded-[8px] bg-[#9A6031] px-4 py-2 text-sm font-bold text-white inline-flex items-center gap-2"
          >
            <Plus className="w-4 h-4" /> Add Address
          </button>
        </div>
      )}

      {isModalOpen && (
        <div className="fixed inset-0 z-[90] flex items-center justify-center bg-black/40 px-4 py-8 backdrop-blur-sm overflow-y-auto">
          <div className="relative w-full max-w-2xl rounded-[18px] bg-white p-6 shadow-2xl">
            <div className="mb-4 flex items-center justify-between border-b border-[#EFE6DD] pb-4">
              <h2 className="text-xl font-bold text-[#141225]">{editingId ? 'Edit Address' : 'Add New Address'}</h2>
              <button type="button" onClick={handleCloseModal} className="text-gray-400 hover:text-gray-700">
                <Plus className="w-6 h-6 rotate-45" />
              </button>
            </div>
            <form onSubmit={handleSave} className="grid gap-4 md:grid-cols-2">
              <Field label="Label (e.g. Home, Work)" value={form.label} onChange={(val) => setForm({ ...form, label: val })} required />
              <Field label="Full Name" value={form.fullName} onChange={(val) => setForm({ ...form, fullName: val })} required />
              <Field label="Phone" type="tel" value={form.phone} onChange={(val) => setForm({ ...form, phone: val.replace(/\D/g, '').slice(0, 10) })} inputMode="numeric" maxLength={10} pattern="\d{10}" placeholder="10-digit phone number" required />
              <Field label="Pincode" value={form.pinCode} onChange={(val) => setForm({ ...form, pinCode: val.replace(/\D/g, '').slice(0, 6) })} inputMode="numeric" maxLength={6} pattern="\d{6}" placeholder="6-digit pincode" required />
              <Field className="md:col-span-2" label="Address" value={form.address} onChange={(val) => setForm({ ...form, address: val })} required />
              <div>
                <label className="mb-1 block text-sm font-bold text-[#141225]">
                  State <span className="text-red-500">*</span>
                </label>
                <select
                  value={form.state}
                  onChange={(e) => setForm({ ...form, state: e.target.value, customState: '', city: '', customCity: '' })}
                  className="w-full rounded-[8px] border border-[#E9DED3] bg-white px-4 py-2 text-sm text-[#141225] outline-none focus:border-[#D9B382]"
                  required
                >
                  <option value="">Select State</option>
                  {Object.keys(stateDistricts).map((st) => (
                    <option key={st} value={st}>{st}</option>
                  ))}
                  <option value="Other">Other</option>
                </select>
                {form.state === 'Other' && (
                  <input
                    type="text"
                    value={form.customState || ''}
                    onChange={(e) => setForm({ ...form, customState: e.target.value })}
                    placeholder="Enter state"
                    className="mt-2 w-full rounded-[8px] border border-[#E9DED3] px-4 py-2 text-sm text-[#141225] outline-none focus:border-[#D9B382]"
                    required
                  />
                )}
              </div>
              <div>
                <label className="mb-1 block text-sm font-bold text-[#141225]">
                  City <span className="text-red-500">*</span>
                </label>
                {form.state === 'Other' ? (
                  <input
                    type="text"
                    value={form.city || ''}
                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                    placeholder="Enter city / district"
                    className="w-full rounded-[8px] border border-[#E9DED3] px-4 py-2 text-sm text-[#141225] outline-none focus:border-[#D9B382]"
                    required
                  />
                ) : (
                  <>
                    <select
                      value={form.city}
                      onChange={(e) => setForm({ ...form, city: e.target.value, customCity: '' })}
                      disabled={!form.state}
                      className="w-full rounded-[8px] border border-[#E9DED3] bg-white px-4 py-2 text-sm text-[#141225] outline-none focus:border-[#D9B382] disabled:bg-gray-100 disabled:text-gray-400"
                      required
                    >
                      <option value="">{form.state ? 'Select City / District' : 'Select state first'}</option>
                      {(stateDistricts[form.state] || []).map((dist) => (
                        <option key={dist} value={dist}>{dist}</option>
                      ))}
                      {form.state && <option value="Other">Other (Type manually)</option>}
                    </select>
                    {form.city === 'Other' && (
                      <input
                        type="text"
                        value={form.customCity || ''}
                        onChange={(e) => setForm({ ...form, customCity: e.target.value })}
                        placeholder="Enter city / district"
                        className="mt-2 w-full rounded-[8px] border border-[#E9DED3] px-4 py-2 text-sm text-[#141225] outline-none focus:border-[#D9B382]"
                        required
                      />
                    )}
                  </>
                )}
              </div>
              <Field className="md:col-span-2" label="Landmark (Optional)" value={form.landmark} onChange={(val) => setForm({ ...form, landmark: val })} />
              
              <div className="md:col-span-2 flex items-center gap-2 mt-2">
                <input
                  type="checkbox"
                  id="isDefault"
                  checked={form.isDefault}
                  onChange={(e) => setForm({ ...form, isDefault: e.target.checked })}
                  className="w-4 h-4 accent-[#9A6031]"
                />
                <label htmlFor="isDefault" className="text-sm font-medium text-gray-700">Set as default address</label>
              </div>

              <div className="md:col-span-2 mt-4 flex justify-end gap-3">
                <button type="button" onClick={handleCloseModal} className="rounded-[8px] border border-gray-300 px-5 py-2 text-sm font-bold text-gray-700">
                  Cancel
                </button>
                <button type="submit" disabled={loading} className="rounded-[8px] bg-[#9A6031] px-5 py-2 text-sm font-bold text-white disabled:opacity-50">
                  {loading ? 'Saving...' : 'Save Address'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
