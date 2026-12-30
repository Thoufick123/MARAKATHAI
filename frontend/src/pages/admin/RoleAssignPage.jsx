import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Plus, SquarePen, Trash2, Eye, RefreshCw, Download } from 'lucide-react';
import { downloadExcelFile } from '../../utils/exportUtils';
import ViewRecordModal from '../../components/admin/ViewRecordModal';
import { StatusBadge } from '../../components/admin/CommonComponents';
import BulkActions from '../../components/admin/BulkActions';
import ConfirmDialog from '../../components/admin/ConfirmDialog';
import Pagination from '../../components/common/Pagination';
import toast from 'react-hot-toast';
import { staffAPI } from '../../api/staffService';
import { roleAPI } from '../../api/roleService';
import { ADMIN_MODULES } from '../../config/adminModules';

// Permission modules will be fetched from backend if available.
// Fall back to frontend config `ADMIN_MODULES` when backend call fails.

const ACTIONS = ['view', 'create', 'edit', 'delete'];

const canToggleAction = (moduleKey, action, currentUserPermissions = [], isAdmin = false) => {
  if (isAdmin) return true;
  const permission = (currentUserPermissions || []).find((entry) => entry.module === moduleKey);
  if (!permission) return false;
  if (action === 'view') return !!(permission.view || permission.create || permission.edit || permission.delete);
  return !!permission[action];
};

const getVisibleModules = (modules = [], currentUserPermissions = [], isAdmin = false) => {
  if (isAdmin) return modules;
  return (modules || []).filter((mod) => ACTIONS.some((action) => canToggleAction(mod.key || mod, action, currentUserPermissions, isAdmin)));
};

const initPerms = (modules) =>
  (modules || []).reduce((acc, mod) => {
    const key = mod.key || mod;
    acc[key] = { view: false, create: false, edit: false, delete: false };
    return acc;
  }, {});

const permsToMap = (permissionsArr, modules) => {
  const map = initPerms(modules);
  (permissionsArr || []).forEach(p => {
    if (map[p.module] !== undefined) {
      map[p.module] = { view: !!p.view, create: !!p.create, edit: !!p.edit, delete: !!p.delete };
    }
  });
  return map;
};

const mapToPerms = (map) =>
  Object.entries(map).map(([module, actions]) => ({ module, ...actions }));

const PermissionTable = ({ modules, permissions, onToggle, onToggleRow, onToggleColumn, onSelectAll, onClearAll, canToggleAction: canToggleActionForModule = () => true }) => {
  const visibleModules = (modules || []).filter((mod) => ACTIONS.some((action) => canToggleActionForModule(mod.key || mod, action)));

  return (
    <div className="overflow-x-auto">
      <div className="flex justify-end gap-2 mb-3">
        <button onClick={onSelectAll} className="px-3 py-1.5 text-xs font-semibold border border-[#E6DFD4] rounded-full hover:bg-[#F8F4EC] text-gray-600 transition-colors">Select All</button>
        <button onClick={onClearAll} className="px-3 py-1.5 text-xs font-semibold border border-[#E6DFD4] rounded-full hover:bg-[#F8F4EC] text-gray-600 transition-colors">Clear All</button>
      </div>
      <table className="w-full text-sm border border-[#E6DFD4] rounded-xl overflow-hidden">
        <thead className="sticky top-0 bg-[#F8F4EC] border-b border-[#E6DFD4]">
          <tr>
            <th className="px-6 py-3.5 text-[14px] font-bold uppercase tracking-widest text-[#8B5E3C] whitespace-nowrap text-left w-48">Module</th>
            {ACTIONS.map(action => {
              const allowedModules = visibleModules.filter((m) => canToggleActionForModule(m.key || m, action));
              const allChecked = allowedModules.length > 0 && allowedModules.every(mod => permissions[mod.key || mod]?.[action]);
              return (
                <th key={action} className="px-6 py-3.5 text-[14px] font-bold uppercase tracking-widest text-[#8B5E3C] whitespace-nowrap text-center">
                  <div className="flex items-center justify-center gap-2 cursor-pointer" onClick={() => onToggleColumn(action)}>
                    <input 
                      type="checkbox" 
                      checked={allChecked} 
                      readOnly
                      className="w-4 h-4 accent-[#8B5E3C] rounded cursor-pointer pointer-events-none"
                    />
                    <span className="capitalize hover:text-[#8B5E3C] transition-colors">{action}</span>
                  </div>
                </th>
              );
            })}
            <th className="px-6 py-3.5 text-[14px] font-bold uppercase tracking-widest text-[#8B5E3C] whitespace-nowrap text-center">
              <div className="flex items-center justify-center gap-2 cursor-pointer" onClick={(e) => {
                const allChecked = visibleModules.length > 0 && visibleModules.every(mod => ACTIONS.every(a => permissions[mod.key || mod]?.[a]));
                allChecked ? onClearAll() : onSelectAll();
              }}>
                <input 
                  type="checkbox" 
                  checked={visibleModules.length > 0 && visibleModules.every(mod => ACTIONS.every(a => permissions[mod.key || mod]?.[a]))} 
                  readOnly
                  className="w-4 h-4 accent-[#8B5E3C] rounded cursor-pointer pointer-events-none"
                />
                <span className="hover:text-[#8B5E3C] transition-colors">All</span>
              </div>
            </th>
          </tr>
        </thead>
        <tbody>
          {visibleModules.map((mod, idx) => {
            const moduleKey = mod.key || mod;
            const perm = permissions[moduleKey] || {};
            const allOn = ACTIONS.every(a => perm[a]);
            const canToggleRowForModule = ACTIONS.some((action) => canToggleActionForModule(moduleKey, action));
            return (
              <tr key={moduleKey} className={`border-b border-[#F0EAE2] transition-colors hover:bg-[#FDF9F5] ${idx % 2 === 0 ? 'bg-white' : 'bg-[#FAFAFA]'}`}>
                <td className="px-6 py-4 whitespace-nowrap font-bold text-[16px] text-gray-800">
                  <span className="mr-2">{mod.icon}</span>{mod.label}
                </td>
                {ACTIONS.map(action => (
                  <td key={action} className="px-6 py-4 text-center text-[16px]">
                    <input
                      type="checkbox"
                      checked={!!perm[action]}
                      disabled={!canToggleActionForModule(moduleKey, action)}
                      onChange={() => onToggle(moduleKey, action)}
                      className="w-4 h-4 accent-[#8B5E3C] rounded cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
                    />
                  </td>
                ))}
                <td className="px-6 py-4 whitespace-nowrap text-center text-[16px]">
                  <input
                    type="checkbox"
                    checked={allOn}
                    disabled={!canToggleRowForModule}
                    onChange={() => onToggleRow(moduleKey)}
                    className="w-4 h-4 accent-[#8B5E3C] rounded cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
                  />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default function RoleAssignPage({ onBack, targetStaff, currentUserPermissions = [], isAdmin = false }) {
  const [staffList, setStaffList] = useState([]);
  const [viewingRole, setViewingRole] = useState(null);
  const [selectedStaff, setSelectedStaff] = useState(targetStaff || null);
  const [permissionModules, setPermissionModules] = useState(ADMIN_MODULES);
  const [staffPerms, setStaffPerms] = useState(initPerms(ADMIN_MODULES));
  const [loadingPerms, setLoadingPerms] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const visiblePermissionModules = getVisibleModules(permissionModules, currentUserPermissions, isAdmin);

  // Roles List + Create/Edit Role state
  const [roles, setRoles] = useState([]);
  const [loadingRoles, setLoadingRoles] = useState(false);
  const [showRoleForm, setShowRoleForm] = useState(false);
  const [editingRole, setEditingRole] = useState(null);
  const [roleName, setRoleName] = useState('');
  const [rolePerms, setRolePerms] = useState(initPerms(ADMIN_MODULES));
  const [creatingRole, setCreatingRole] = useState(false);
  const [roleCreated, setRoleCreated] = useState('');
  const [roleError, setRoleError] = useState('');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [selectedIds, setSelectedIds] = useState([]);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const autoOpenedRoleForStaffRef = useRef(null);

  const fetchRoles = useCallback(async () => {
    setLoadingRoles(true);
    try {
      const data = await roleAPI.getAll();
      setRoles(Array.isArray(data) ? data : (data?.roles || []));
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingRoles(false);
    }
  }, []);

  const fetchStaffList = useCallback(async () => {
    try {
      const data = await staffAPI.getAll({ limit: 100 });
      setStaffList(data.staff || []);
    } catch (err) {
      console.error(err);
    }
  }, []);

  useEffect(() => {
    fetchStaffList();
    fetchRoles();
  }, [fetchStaffList, fetchRoles]);

  useEffect(() => {
    if (!targetStaff || roles.length === 0) return;
    if (autoOpenedRoleForStaffRef.current === targetStaff._id) return;

    const targetRoleName = (targetStaff.role || '').trim().toLowerCase();
    const matchedRole = roles.find(r => (r.name || '').trim().toLowerCase() === targetRoleName);
    if (matchedRole) {
      autoOpenedRoleForStaffRef.current = targetStaff._id;
      setEditingRole(matchedRole);
      setRoleName(matchedRole.name || '');
      setRolePerms(permsToMap(matchedRole.permissions || [], permissionModules));
      setRoleError('');
      setRoleCreated('');
      setShowRoleForm(true);
    }
  }, [targetStaff, roles, permissionModules]);

  // Fetch permission modules from backend (if available)
  useEffect(() => {
    let mounted = true;
    staffAPI.getModules()
      .then(res => {
        if (!mounted) return;
        if (res && Array.isArray(res.modules) && res.modules.length > 0) {
          const filtered = res.modules.filter(m => m.key !== 'users' && m.key !== 'brands' && m.key !== 'reports' && m.key !== 'settings' && m.key !== 'categories');
          // enrich with icons from the frontend ADMIN_MODULES config (backend may not store icons)
          const enriched = filtered.map(m => {
            const local = ADMIN_MODULES.find(a => a.key === m.key);
            return { ...m, icon: local?.icon || m.icon || '' };
          });
          // Ensure all local frontend modules are also present
          ADMIN_MODULES.forEach(localMod => {
            if (!enriched.some(e => e.key === localMod.key)) {
              enriched.push(localMod);
            }
          });
          setPermissionModules(enriched);
          setRolePerms(initPerms(enriched));
          setStaffPerms(initPerms(enriched));
        }
      })
      .catch(() => {
        // ignore and keep fallback
      });
    return () => { mounted = false; };
  }, []);

  useEffect(() => {
    if (selectedStaff) {
      setLoadingPerms(true);
      staffAPI.getById(selectedStaff._id)
        .then(data => {
          setStaffPerms(permsToMap(data.staff?.permissions || [], permissionModules));
        })
        .catch(console.error)
        .finally(() => setLoadingPerms(false));
    }
  }, [selectedStaff, permissionModules]);

  // Role permission helpers
  const toggleRolePerm = (moduleKey, action) => {
    setRolePerms(prev => ({ ...prev, [moduleKey]: { ...prev[moduleKey], [action]: !prev[moduleKey][action] } }));
  };
  const toggleRoleRow = (moduleKey) => {
    const allOn = ACTIONS.every(a => rolePerms[moduleKey][a]);
    setRolePerms(prev => ({ ...prev, [moduleKey]: { view: !allOn, create: !allOn, edit: !allOn, delete: !allOn } }));
  };
  const toggleRoleColumn = (action) => {
    const allowedModules = visiblePermissionModules.filter((m) => canToggleAction(m.key, action, currentUserPermissions, isAdmin));
    if (allowedModules.length === 0) return;
    const allOn = allowedModules.every(m => rolePerms[m.key][action]);
    setRolePerms(prev => {
      const next = { ...prev };
      allowedModules.forEach(m => { next[m.key] = { ...next[m.key], [action]: !allOn }; });
      return next;
    });
  };
  const roleSelectAll = () => {
    const map = {};
    visiblePermissionModules.forEach(m => { map[m.key] = { view: true, create: true, edit: true, delete: true }; });
    setRolePerms(prev => ({ ...prev, ...map }));
  };
  const roleClearAll = () => setRolePerms(prev => ({ ...prev, ...Object.fromEntries(visiblePermissionModules.map(m => [m.key, { view: false, create: false, edit: false, delete: false }])) }));

  const openAddRoleForm = () => {
    setEditingRole(null);
    setRoleName('');
    setRolePerms(initPerms(permissionModules));
    setRoleError('');
    setRoleCreated('');
    setShowRoleForm(true);
  };

  const openEditRoleForm = (role) => {
    setEditingRole(role);
    setRoleName(role.name || '');
    setRolePerms(permsToMap(role.permissions || [], permissionModules));
    setRoleError('');
    setRoleCreated('');
    setShowRoleForm(true);
  };

  const handleDeleteRole = async (role) => {
    if (!window.confirm(`Are you sure you want to delete role "${role.name}"?`)) return;
    setRoleError('');
    setRoleCreated('');
    try {
      await roleAPI.delete(role._id);
      setRoleCreated(`Role "${role.name}" deleted successfully!`);
      await fetchRoles();
    } catch (err) {
      setRoleError(err.message || 'Error deleting role');
    }
  };

  const handleCreateRole = async () => {
    if (!roleName.trim()) return;
    setCreatingRole(true);
    setRoleError('');
    setRoleCreated('');
    try {
      if (editingRole) {
        await roleAPI.update(editingRole._id, { name: roleName.trim(), permissions: mapToPerms(rolePerms) });
        setRoleCreated(`Role "${roleName.trim()}" updated successfully!`);
      } else {
        await roleAPI.create({ name: roleName.trim(), permissions: mapToPerms(rolePerms) });
        setRoleCreated(`Role "${roleName.trim()}" created successfully!`);
      }
      setRoleName('');
      setEditingRole(null);
      setRolePerms(initPerms(permissionModules));
      setShowRoleForm(false);
      await fetchRoles();
      await fetchStaffList();
    } catch (err) {
      setRoleError(err.message || `Error ${editingRole ? 'updating' : 'creating'} role`);
    } finally {
      setCreatingRole(false);
    }
  };

  // Staff permission helpers
  const toggleStaffPerm = (moduleKey, action) => {
    setStaffPerms(prev => ({ ...prev, [moduleKey]: { ...prev[moduleKey], [action]: !prev[moduleKey][action] } }));
    setSaved(false);
  };
  const toggleStaffRow = (moduleKey) => {
    const allOn = ACTIONS.every(a => staffPerms[moduleKey][a]);
    setStaffPerms(prev => ({ ...prev, [moduleKey]: { view: !allOn, create: !allOn, edit: !allOn, delete: !allOn } }));
    setSaved(false);
  };
  const toggleStaffColumn = (action) => {
    const allowedModules = visiblePermissionModules.filter((m) => canToggleAction(m.key, action, currentUserPermissions, isAdmin));
    if (allowedModules.length === 0) return;
    const allOn = allowedModules.every(m => staffPerms[m.key][action]);
    setStaffPerms(prev => {
      const next = { ...prev };
      allowedModules.forEach(m => { next[m.key] = { ...next[m.key], [action]: !allOn }; });
      return next;
    });
    setSaved(false);
  };
  const staffSelectAll = () => {
    const map = {};
    visiblePermissionModules.forEach(m => { map[m.key] = { view: true, create: true, edit: true, delete: true }; });
    setStaffPerms(prev => ({ ...prev, ...map }));
    setSaved(false);
  };
  const staffClearAll = () => { setStaffPerms(prev => ({ ...prev, ...Object.fromEntries(visiblePermissionModules.map(m => [m.key, { view: false, create: false, edit: false, delete: false }])) })); setSaved(false); };

  const handleSave = async () => {
    if (!selectedStaff) return;
    setSaving(true);
    try {
      await staffAPI.updatePermissions(selectedStaff._id, mapToPerms(staffPerms));
      setSaved(true);
    } catch (err) {
      alert(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleRefresh = () => {
    setSearch('');
    setPage(1);
    setSelectedIds([]);
    fetchRoles();
  };

  const exportRolesExcel = () => {
    const header = ['Role Name', 'Modules Enabled', 'Status', 'Created Date'];
    const rows = filteredRoles.map((role) => {
      const enabledCount = (role.permissions || []).filter(p => p.view || p.create || p.edit || p.delete).length;
      return [
        role.name || '',
        enabledCount,
        role.isActive !== false ? 'Active' : 'Inactive',
        role.createdAt ? new Date(role.createdAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }) : '-',
      ];
    });
    downloadExcelFile('roles', header, rows);
  };

  const confirmDeleteRole = async () => {
    if (!deleteTarget) return;
    setRoleError('');
    setRoleCreated('');
    try {
      await roleAPI.delete(deleteTarget._id);
      setRoles(prev => prev.filter(r => r._id !== deleteTarget._id));
      setSelectedIds(prev => prev.filter(id => id !== deleteTarget._id));
      toast.success(`Role "${deleteTarget.name}" deleted`);
      setDeleteTarget(null);
    } catch (err) {
      toast.error(err.message || 'Failed to delete role');
    }
  };

  const handleBulkDelete = async () => {
    try {
      await Promise.all(selectedIds.map(id => roleAPI.delete(id)));
      setRoles(prev => prev.filter(r => !selectedIds.includes(r._id)));
      setSelectedIds([]);
      toast.success('Selected roles deleted');
    } catch (err) {
      toast.error(err.message || 'Failed to delete some roles');
      fetchRoles();
    }
  };

  const handleToggleStatus = async (role) => {
    const nextStatus = role.isActive === false;
    try {
      const updated = await roleAPI.update(role._id, { name: role.name, isActive: nextStatus });
      setRoles(prev => prev.map(r => r._id === role._id ? { ...r, isActive: updated?.isActive ?? nextStatus } : r));
      toast.success(`Role "${role.name}" set to ${nextStatus ? 'Active' : 'Inactive'}`);
    } catch (err) {
      toast.error(err.message || 'Failed to update role status');
    }
  };

  const handleBulkStatusChange = async (isActive) => {
    try {
      await Promise.all(
        selectedIds.map(id => {
          const role = roles.find(r => r._id === id);
          if (!role) return Promise.resolve();
          return roleAPI.update(id, { name: role.name, isActive });
        })
      );
      setRoles(prev => prev.map(r => selectedIds.includes(r._id) ? { ...r, isActive } : r));
      setSelectedIds([]);
      toast.success(`Selected roles set to ${isActive ? 'Active' : 'Inactive'}`);
    } catch (err) {
      toast.error(err.message || 'Failed to update some roles');
      fetchRoles();
    }
  };

  const filteredRoles = roles.filter(role =>
    !search.trim() || (role.name || '').toLowerCase().includes(search.trim().toLowerCase())
  );
  const perPage = 10;
  const totalPages = Math.max(1, Math.ceil(filteredRoles.length / perPage));
  const paginatedRoles = filteredRoles.slice((page - 1) * perPage, page * perPage);

  const handleSelectAll = (checked) => {
    if (checked) {
      setSelectedIds(paginatedRoles.map(r => r._id));
    } else {
      setSelectedIds([]);
    }
  };

  const handleSelectRow = (id, checked) => {
    if (checked) {
      setSelectedIds(prev => [...prev, id]);
    } else {
      setSelectedIds(prev => prev.filter(item => item !== id));
    }
  };

  return (
    <div className="flex-1 overflow-y-auto p-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-4">
        <div>
          <p className="text-[13px] md:text-sm font-serif text-white mb-1">
            Dashboard &rsaquo; Staff Management &rsaquo; <span className="font-semibold text-[#8B5E3C]">Role Assign</span>
          </p>
          <h1 className="text-4xl md:text-[42px] font-serif font-bold text-[#141225] leading-tight tracking-tight">Role Assign &amp; Permissions</h1>
        </div>
        <div className="flex items-center gap-3">
          {showRoleForm ? (
            <button onClick={() => { setShowRoleForm(false); setEditingRole(null); setRoleError(''); }} className="admin-secondary-btn">
              ← Back to Roles
            </button>
          ) : (
            <>
              <button onClick={handleRefresh} className="admin-secondary-btn">
                <RefreshCw size={16} /> Refresh
              </button>
              <button onClick={exportRolesExcel} className="admin-export-btn">
                <Download size={16} /> Export Excel
              </button>
              <button onClick={openAddRoleForm} className="admin-btn shadow-sm">
                <Plus size={16} /> Add Role
              </button>
            </>
          )}
        </div>
      </div>

      {showRoleForm ? (
        /* ── Create / Edit Role Card ── */
        <div className="bg-white rounded-[20px] border border-[#E6DFD4] shadow-sm p-8 md:p-10 space-y-6 mb-6">
          <div className="flex items-center gap-3 pb-4 border-b border-[#F0EAE2]">
            <div className="w-9 h-9 bg-[#F8F4EC] rounded-lg flex items-center justify-center text-[#8B5E3C]">
              {editingRole ? <SquarePen size={18} /> : <Plus size={18} />}
            </div>
            <h2 className="text-xl font-serif font-bold text-[#141225]">
              {editingRole ? `Edit Role: ${editingRole.name}` : 'Create Role'}
            </h2>
          </div>

          {/* Role Name Field */}
          <div>
            <label className="block text-[15px] font-serif font-bold text-[#3E2723] mb-1.5">
              Role Name <span className="text-red-500 text-lg ml-1">*</span>
            </label>
            <input
              type="text"
              value={roleName}
              onChange={e => { setRoleName(e.target.value); setRoleCreated(''); setRoleError(''); }}
              placeholder="Enter Role Name"
              className="w-full md:w-96 px-4 py-2.5 text-sm border border-[#E6DFD4] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#8B5E3C]/30 focus:border-[#8B5E3C] transition-colors bg-white"
            />
          </div>

          {/* Permission Matrix for Create/Edit Role */}
          <div>
            <h3 className="text-[15px] font-serif font-bold text-[#3E2723] mb-3">Permission Matrix</h3>
            <PermissionTable
              modules={visiblePermissionModules}
              permissions={rolePerms}
              onToggle={toggleRolePerm}
              onToggleRow={toggleRoleRow}
              onToggleColumn={toggleRoleColumn}
              onSelectAll={roleSelectAll}
              onClearAll={roleClearAll}
              canToggleAction={(moduleKey, action) => canToggleAction(moduleKey, action, currentUserPermissions, isAdmin)}
            />
          </div>

          {roleError && <p className="p-1.5 text-red-500 text-sm font-medium">{roleError}</p>}

          {/* Save / Update & Cancel Buttons */}
          <div className="flex items-center justify-between gap-4 pt-4">
            <button
              type="button"
              onClick={() => { setShowRoleForm(false); setEditingRole(null); setRoleError(''); }}
              className="admin-cancel-btn"
            >
              CANCEL
            </button>
            <button
              onClick={handleCreateRole}
              disabled={creatingRole || !roleName.trim()}
              className="flex items-center gap-2 bg-[#8B5E3C] hover:bg-[#7a5234] disabled:opacity-50 text-white px-8 py-3 rounded-full text-[15px] font-bold transition-colors shadow-sm uppercase tracking-wide"
            >
              {creatingRole ? (editingRole ? 'UPDATING...' : 'SAVING...') : (editingRole ? 'UPDATE ROLE' : 'SAVE ROLE')}
            </button>
          </div>
        </div>
      ) : (
        <>
          {/* Filter Panel */}
          <div className="bg-white rounded-2xl border border-[#E6DFD4] shadow-sm p-4 flex flex-wrap gap-3 items-center">
            <div className="relative flex-1 min-w-[180px]">
              <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
              <input
                type="text"
                placeholder="Search roles..."
                value={search}
                onChange={(e) => { setSearch(e.target.value); setPage(1); }}
                className="w-full pl-9 pr-4 py-2.5 text-sm border border-[#E6DFD4] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#8B5E3C]/30"
              />
            </div>
          </div>

          <BulkActions
            selectedIds={selectedIds}
            onBulkDelete={handleBulkDelete}
            onBulkStatusChange={handleBulkStatusChange}
            onClear={() => setSelectedIds([])}
          />

          {/* Data Table */}
          <div className="bg-white rounded-2xl border border-[#E6DFD4] shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="sticky top-0 bg-[#F8F4EC] border-b border-[#E6DFD4]">
                  <tr>
                    <th className="px-6 py-3.5 w-10 text-center">
                      <input
                        type="checkbox"
                        checked={paginatedRoles.length > 0 && selectedIds.length === paginatedRoles.length}
                        onChange={e => handleSelectAll(e.target.checked)}
                        className="w-4 h-4 accent-[#8B5E3C] rounded cursor-pointer mx-auto block"
                      />
                    </th>
                    {['Role Name', 'Modules Enabled', 'Status', 'Created Date', 'Actions'].map(h => (
                      <th key={h} className="px-6 py-3.5 text-[14px] font-bold uppercase tracking-widest text-[#8B5E3C] whitespace-nowrap text-center">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-[#E9DED3]">
                  {loadingRoles ? (
                    <tr><td colSpan={6} className="px-6 py-4 text-center text-gray-400 text-[16px]">
                      <div className="flex items-center justify-center gap-2">
                        <div className="w-4 h-4 border-2 border-[#8B5E3C] border-t-transparent rounded-full animate-spin" />
                        Loading roles...
                      </div>
                    </td></tr>
                  ) : paginatedRoles.length === 0 ? (
                    <tr><td colSpan={6} className="px-6 py-4 text-center text-gray-400 text-[16px]">
                      <div className="flex flex-col items-center gap-3">
                        <div className="w-12 h-12 bg-[#F8F4EC] rounded-full flex items-center justify-center text-2xl">🛡️</div>
                        <p className="font-medium">No roles matched criteria.</p>
                      </div>
                    </td></tr>
                  ) : (
                    paginatedRoles.map((role, idx) => {
                      const enabledCount = (role.permissions || []).filter(p => p.view || p.create || p.edit || p.delete).length;
                      return (
                        <tr
                          key={role._id}
                          className={`border-b border-[#F0EAE2] transition-colors hover:bg-[#FDF9F5] ${idx % 2 === 0 ? 'bg-white' : 'bg-[#FAFAFA]'}`}
                        >
                          <td className="px-6 py-4 whitespace-nowrap text-center text-[16px]">
                            <input
                              type="checkbox"
                              checked={selectedIds.includes(role._id)}
                              onChange={(e) => handleSelectRow(role._id, e.target.checked)}
                              className="w-4 h-4 accent-[#8B5E3C] rounded cursor-pointer mx-auto block"
                            />
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap font-bold text-[16px] text-gray-800 text-center">{role.name}</td>
                          <td className="px-6 py-4 whitespace-nowrap text-center text-[16px]">
                            <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold bg-[#F8F4EC] text-[#8B5E3C]">
                              {enabledCount} {enabledCount === 1 ? 'Module' : 'Modules'}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-center text-[16px]">
                            <button type="button" onClick={() => handleToggleStatus(role)} title="Click to toggle">
                              <StatusBadge status={role.isActive !== false ? 'Active' : 'Inactive'} size={16} />
                            </button>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-[16px] font-semibold text-[#8B5E3C] text-center">
                            {role.createdAt ? new Date(role.createdAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }) : '-'}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-center text-[16px]">
                            <div className="flex gap-2 justify-center">
                              <button
                                type="button"
                                onClick={() => setViewingRole(role)}
                                className="p-1.5 rounded-lg text-emerald-600 hover:bg-emerald-50 transition-colors"
                                title="View"
                              >
                                <Eye size={16} />
                              </button>
                              <button
                                type="button"
                                onClick={() => openEditRoleForm(role)}
                                className="p-1.5 rounded-lg text-blue-600 hover:bg-blue-50 transition-colors"
                                title="Edit"
                              >
                                <SquarePen size={16} />
                              </button>
                              <button
                                type="button"
                                onClick={() => setDeleteTarget(role)}
                                className="p-1.5 rounded-lg text-red-500 hover:bg-red-50 transition-colors"
                                title="Delete"
                              >
                                <Trash2 size={16} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>

            {/* Paging */}
            <div className="px-5 py-6 border-t border-[#E6DFD4] flex justify-center bg-white">
              <Pagination
                currentPage={page}
                totalPages={totalPages}
                onPageChange={setPage}
              />
            </div>
          </div>

          {/* ── Assign Staff Permissions Card ── */}
          <div className="hidden bg-white rounded-2xl border border-[#E6DFD4] shadow-sm p-6 mb-6">
            <h2 className="font-bold text-gray-800 text-base mb-5 flex items-center gap-2">
              <span className="w-7 h-7 flex items-center justify-center text-sm font-bold text-gray-800">👤</span>
              Assign Staff Permissions
            </h2>

            {/* Staff Selector */}
            <div className="mb-5">
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Select Staff Member <span className="text-red-500">*</span></label>
              <select
                value={selectedStaff?._id || ''}
                onChange={e => {
                  const staff = staffList.find(s => s._id === e.target.value) || null;
                  setSelectedStaff(staff);
                  setSaved(false);
                }}
                className="w-full md:w-96 px-4 py-2.5 text-sm border border-[#E6DFD4] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#8B5E3C]/30 focus:border-[#8B5E3C]"
              >
                <option value="">Select staff...</option>
                {staffList.map(s => (
                  <option key={s._id} value={s._id}>{s.fullName} ({s.role || 'No Role'})</option>
                ))}
              </select>
            </div>

            {/* Permission Matrix for Staff */}
            {selectedStaff && (
              <div className="mb-5">
                <h3 className="text-sm font-semibold text-gray-700 mb-3">Permission Matrix</h3>
                {loadingPerms ? (
                  <div className="text-center py-6 text-gray-400">Loading permissions...</div>
                ) : (
                  <PermissionTable
                    modules={visiblePermissionModules}
                    permissions={staffPerms}
                    onToggle={toggleStaffPerm}
                    onToggleRow={toggleStaffRow}
                    onToggleColumn={toggleStaffColumn}
                    onSelectAll={staffSelectAll}
                    onClearAll={staffClearAll}
                    canToggleAction={(moduleKey, action) => canToggleAction(moduleKey, action, currentUserPermissions, isAdmin)}
                  />
                )}
              </div>
            )}

            {/* Save feedback */}
            {saved && (
              <p className="flex items-center gap-1.5 text-sm text-green-600 font-semibold mb-3">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                Permissions saved successfully!
              </p>
            )}

            {/* Save Button */}
            {selectedStaff && (
              <div className="flex justify-end">
                <button
                  onClick={handleSave}
                  disabled={saving}
                  className="flex items-center gap-2 bg-[#8B5E3C] hover:bg-[#7a5234] disabled:opacity-50 text-white px-6 py-2.5 rounded-full text-sm font-semibold transition-colors"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                  {saving ? 'Saving...' : 'Save Permissions'}
                </button>
              </div>
            )}
          </div>
        </>
      )}

      <ViewRecordModal
        isOpen={!!viewingRole}
        onClose={() => setViewingRole(null)}
        title="Role Details"
        fields={viewingRole ? [
          { label: 'Role Name', value: viewingRole.name },
          { label: 'Enabled Modules', value: (viewingRole.permissions || []).filter(p => p.view || p.create || p.edit || p.delete).map(p => p.module) },
          { label: 'Created At', value: viewingRole.createdAt ? new Date(viewingRole.createdAt).toLocaleString('en-IN') : '' },
        ] : []}
      />
      <ConfirmDialog
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={confirmDeleteRole}
        title="Delete Role"
        message={deleteTarget ? `Are you sure you want to delete role "${deleteTarget.name}"? This action cannot be undone.` : ''}
        confirmText="DELETE"
        cancelText="CANCEL"
        variant="danger"
      />
    </div>
  );
}
