"use client";

import React from 'react';
import api from '@/lib/api';

const AdminEmployees: React.FC = () => {
  const [employees, setEmployees] = React.useState<any[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [showModal, setShowModal] = React.useState(false);
  
  // Form state
  const [name, setName] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [region, setRegion] = React.useState('');
  const [isEditing, setIsEditing] = React.useState(false);
  const [editingId, setEditingId] = React.useState<string | null>(null);

  const fetchEmployees = async () => {
    try {
      const res = await api.get('/admin/employees');
      setEmployees(res.data);
    } catch (err) {
      console.error('Failed to fetch employees', err);
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    fetchEmployees();
  }, []);

  const handleEdit = (emp: any) => {
    setName(emp.name);
    setEmail(emp.email);
    setRegion(emp.assignedRegion || '');
    setPassword(''); // Don't show old password
    setIsEditing(true);
    setEditingId(emp._id);
    setShowModal(true);
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Strategically remove this member from the deployment team? This action is permanent.')) return;
    try {
      await api.delete(`/admin/employees/${id}`);
      fetchEmployees();
    } catch (err) {
      alert('Failed to remove member');
    }
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const payload: any = { 
        name, 
        email, 
        assignedRegion: region,
        role: 'field_employee'
      };
      
      if (password) payload.password = password;

      if (isEditing && editingId) {
        await api.put(`/admin/employees/${editingId}`, payload);
        alert('Personnel profile updated successfully!');
      } else {
        await api.post('/admin/employees', payload);
        alert('Member onboarded successfully!');
      }
      
      setShowModal(false);
      resetForm();
      fetchEmployees();
    } catch (err) {
      alert(isEditing ? 'Failed to update profile' : 'Failed to onboard member');
    }
  };

  const resetForm = () => {
    setName('');
    setEmail('');
    setPassword('');
    setRegion('');
    setIsEditing(false);
    setEditingId(null);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
        <div>
          <h2 className="text-2xl font-black text-slate-800 tracking-tight">Deployment Team</h2>
          <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mt-1">Personnel management & tracking</p>
        </div>
        <button 
          onClick={() => { resetForm(); setShowModal(true); }}
          className="w-full sm:w-auto bg-brand-blue text-white px-6 py-3 rounded-xl font-black text-xs uppercase tracking-widest shadow-xl shadow-brand-blue/20 hover:scale-105 active:scale-95 transition-all text-center"
        >
          + Onboard Member
        </button>
      </div>

      <div className="bg-white rounded-[2rem] shadow-sm border border-slate-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-100">
            <thead className="bg-slate-50/50">
              <tr>
                <th className="px-8 py-5 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">Team Member</th>
                <th className="px-8 py-5 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">Duty Status</th>
                <th className="px-8 py-5 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">Current Intelligence Task</th>
                <th className="px-8 py-5 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">Geographical Fix</th>
                <th className="px-8 py-5 text-right text-[10px] font-black text-slate-400 uppercase tracking-widest">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-slate-50">
              {loading ? (
                <tr><td colSpan={5} className="px-8 py-10 text-center font-bold text-slate-400">Loading personnel intelligence...</td></tr>
              ) : employees.map((emp) => (
                <tr key={emp._id} className="hover:bg-slate-50/30 transition-colors group">
                  <td className="px-8 py-6 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="h-10 w-10 rounded-xl bg-brand-blue text-white flex items-center justify-center font-black text-xs shadow-lg shadow-brand-blue/10 relative">
                        {emp.name.split(' ').map((n: string) => n[0]).join('')}
                        {emp.realTime?.status === 'On Duty' && (
                           <span className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-500 rounded-full border-2 border-white animate-pulse" />
                        )}
                        {emp.realTime?.status === 'In Live Session' && (
                           <span className="absolute -top-1 -right-1 w-3 h-3 bg-brand-blue rounded-full border-2 border-white animate-ping" />
                        )}
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-black text-slate-800">{emp.name}</div>
                        <div className="text-[10px] text-brand-gold font-bold uppercase tracking-widest mt-0.5">{emp.assignedRegion || 'General'}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6 whitespace-nowrap">
                    <div className="flex flex-col">
                       <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest ${
                         emp.realTime?.status === 'On Duty' || emp.realTime?.status === 'In Live Session' ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' : 
                         emp.realTime?.status === 'Duty Ended' ? 'bg-blue-50 text-brand-blue border border-blue-100' :
                         'bg-slate-50 text-slate-400 border border-slate-100'
                       }`}>
                          {emp.realTime?.status}
                       </span>
                       {emp.realTime?.punchInTime && (
                         <span className="text-[9px] text-slate-400 font-bold mt-1 ml-1 lowercase">
                           {emp.realTime?.status === 'Duty Ended' ? 'Terminated at ' : 'Shift started: '} 
                           {new Date(emp.realTime?.status === 'Duty Ended' ? emp.realTime?.punchOutTime : emp.realTime?.punchInTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                         </span>
                       )}
                    </div>
                  </td>
                  <td className="px-8 py-6 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                       <div className={`h-1.5 w-1.5 rounded-full ${emp.realTime?.status === 'In Live Session' ? 'bg-brand-blue animate-pulse' : 'bg-slate-200'}`} />
                       <div className="text-xs font-black text-slate-700 tracking-tight">{emp.realTime?.currentTask}</div>
                    </div>
                  </td>
                  <td className="px-8 py-6 whitespace-nowrap">
                    {emp.realTime?.lastLocation ? (
                      <div className="flex flex-col">
                         <div className="text-[10px] font-black text-slate-500 font-mono tracking-tight">
                            {emp.realTime.lastLocation.latitude.toFixed(5)}, {emp.realTime.lastLocation.longitude.toFixed(5)}
                         </div>
                         <a 
                           href={`https://www.google.com/maps/search/?api=1&query=${emp.realTime.lastLocation.latitude},${emp.realTime.lastLocation.longitude}`} 
                           target="_blank"
                           className="text-[9px] font-black text-brand-blue uppercase tracking-widest mt-1 hover:underline flex items-center gap-1 group/link"
                         >
                           Open Live Fix
                           <svg className="w-2.5 h-2.5 group-hover/link:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M14 5l7 7m0 0l-7 7m7-7H3" strokeLinecap="round" strokeLinejoin="round" strokeWidth={3}/></svg>
                         </a>
                      </div>
                    ) : (
                      <span className="text-[9px] font-black text-slate-300 uppercase tracking-widest">No Signal</span>
                    )}
                  </td>
                  <td className="px-8 py-6 whitespace-nowrap text-right">
                    <div className="flex justify-end gap-3">
                      <button 
                        onClick={() => handleEdit(emp)}
                        className="h-8 w-8 bg-slate-50 text-brand-blue rounded-lg flex items-center justify-center hover:bg-brand-blue hover:text-white transition-all shadow-sm group/edit"
                        title="Update Profile"
                      >
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}/></svg>
                      </button>
                      <button 
                        onClick={() => handleDelete(emp._id)}
                        className="h-8 w-8 bg-slate-50 text-red-400 rounded-lg flex items-center justify-center hover:bg-red-500 hover:text-white transition-all shadow-sm"
                        title="Remove Member"
                      >
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}/></svg>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl animate-in fade-in zoom-in duration-300">
            <h3 className="text-xl font-black text-slate-800 tracking-tight mb-2">
              {isEditing ? 'Sync Personnel Profile' : 'Onboard New Member'}
            </h3>
            <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest mb-6 border-b pb-4">
              {isEditing ? 'Update Credentials & Zone' : 'Personnel Information'}
            </p>
            
            <form onSubmit={handleCreate} className="space-y-4">
               <div>
                 <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Full Name</label>
                 <input value={name} onChange={(e) => setName(e.target.value)} required className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold outline-none focus:border-brand-blue" />
               </div>
               <div>
                 <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Work Email</label>
                 <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold outline-none focus:border-brand-blue" />
               </div>
               <div>
                 <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
                   {isEditing ? 'New Security Key (Leave blank to keep current)' : 'Security Key'}
                 </label>
                 <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required={!isEditing} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold outline-none focus:border-brand-blue" />
               </div>
               <div>
                 <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Assigned Zone</label>
                 <input value={region} onChange={(e) => setRegion(e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold outline-none focus:border-brand-blue" placeholder="e.g. North Zone" />
               </div>
 
               <div className="flex gap-4 pt-4">
                 <button type="button" onClick={() => { setShowModal(false); resetForm(); }} className="flex-1 border border-slate-200 text-slate-400 font-black py-3 rounded-xl uppercase tracking-widest text-[10px]">Cancel</button>
                 <button type="submit" className="flex-1 bg-brand-blue text-white font-black py-3 rounded-xl uppercase tracking-widest text-[10px] shadow-lg shadow-brand-blue/20">
                   {isEditing ? 'Update Profile' : 'Onboard Now'}
                 </button>
               </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminEmployees;


