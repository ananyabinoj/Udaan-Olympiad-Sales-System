"use client";

import React from 'react';
import api from '@/lib/api';

const AdminSchools: React.FC = () => {
  const [schools, setSchools] = React.useState<any[]>([]);
  const [employees, setEmployees] = React.useState<any[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [showModal, setShowModal] = React.useState(false);

  // Form state
  const [name, setName] = React.useState('');
  const [address, setAddress] = React.useState('');
  const [contactPerson, setContactPerson] = React.useState('');
  const [mobile, setMobile] = React.useState('');
  const [category, setCategory] = React.useState('K-12');
  const [assignedEmployee, setAssignedEmployee] = React.useState('');
  const [isEditing, setIsEditing] = React.useState(false);
  const [editingId, setEditingId] = React.useState<string | null>(null);

  const fetchData = async () => {
    try {
      const [schoolRes, empRes] = await Promise.all([
        api.get('/schools'),
        api.get('/admin/employees')
      ]);
      setSchools(schoolRes.data);
      setEmployees(empRes.data);
    } catch (err) {
      console.error('Failed to fetch data', err);
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    fetchData();
  }, []);

  const resetForm = () => {
    setName('');
    setAddress('');
    setContactPerson('');
    setMobile('');
    setCategory('K-12');
    setAssignedEmployee('');
    setIsEditing(false);
    setEditingId(null);
  };

  const handleEditClick = (school: any) => {
    setName(school.name);
    setAddress(school.address);
    setContactPerson(school.contactPerson);
    setMobile(school.mobile);
    setCategory(school.category);
    setAssignedEmployee(school.assignedEmployee);
    setIsEditing(true);
    setEditingId(school._id);
    setShowModal(true);
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this school?')) return;
    try {
      await api.delete(`/schools/${id}`);
      alert('School deleted successfully');
      fetchData();
    } catch (err) {
      alert('Failed to delete school');
    }
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const payload: any = {
        name,
        address,
        contactPerson,
        mobile,
        category,
      };
      
      if (assignedEmployee) {
        payload.assignedEmployee = assignedEmployee;
      }

      if (isEditing && editingId) {
        await api.put(`/schools/${editingId}`, payload);
        alert('School updated successfully!');
      } else {
        await api.post('/schools', payload);
        alert('School registered successfully!');
      }
      
      setShowModal(false);
      resetForm();
      fetchData();
    } catch (err) {
      alert(isEditing ? 'Failed to update school' : 'Failed to register school');
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
        <div>
          <h2 className="text-2xl font-black text-slate-800 tracking-tight">School Directory</h2>
          <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mt-1">Manage institutional network</p>
        </div>
        <button 
          onClick={() => { resetForm(); setShowModal(true); }}
          className="w-full sm:w-auto bg-brand-blue text-white px-6 py-3 rounded-xl font-black text-xs uppercase tracking-widest shadow-xl shadow-brand-blue/20 hover:scale-105 active:scale-95 transition-all text-center"
        >
          + Add New School
        </button>
      </div>

      <div className="bg-white rounded-[2rem] shadow-sm border border-slate-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-100">
            <thead className="bg-slate-50/50">
              <tr>
                <th className="px-8 py-5 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">Institution Info</th>
                <th className="px-8 py-5 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">Contact</th>
                <th className="px-8 py-5 text-center text-[10px] font-black text-slate-400 uppercase tracking-widest">Assigned To</th>
                <th className="px-8 py-5 text-right text-[10px] font-black text-slate-400 uppercase tracking-widest">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-slate-50">
              {loading ? (
                <tr><td colSpan={4} className="px-8 py-10 text-center font-bold text-slate-400">Loading directory...</td></tr>
              ) : schools.map((school) => (
                <tr key={school._id} className="hover:bg-slate-50/30 transition-colors">
                  <td className="px-8 py-6">
                    <div className="text-sm font-black text-slate-800">{school.name}</div>
                    <div className="text-[11px] text-slate-400 font-medium mt-0.5">{school.address}</div>
                    <div className="text-[9px] text-brand-gold mt-2 font-black uppercase tracking-widest">{school.category}</div>
                  </td>
                  <td className="px-8 py-6">
                    <div className="text-sm font-bold text-slate-700">{school.contactPerson}</div>
                    <div className="text-[11px] text-slate-400 mt-0.5">{school.mobile}</div>
                  </td>
                  <td className="px-8 py-6 text-center">
                     <span className="text-[10px] font-black text-brand-blue bg-blue-50 px-3 py-1 rounded-lg uppercase tracking-wider">
                       {employees.find(e => e._id === school.assignedEmployee)?.name || 'Open Access'}
                     </span>
                  </td>
                  <td className="px-8 py-6 whitespace-nowrap text-right">
                    <div className="flex justify-end gap-2">
                       <button 
                         onClick={() => handleEditClick(school)}
                         className="p-2 hover:bg-brand-blue/5 text-brand-blue rounded-xl transition-colors"
                         title="Edit School"
                       >
                         <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                           <path d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} />
                         </svg>
                       </button>
                       <button 
                         onClick={() => handleDelete(school._id)}
                         className="p-2 hover:bg-red-50 text-red-400 rounded-xl transition-colors"
                         title="Delete School"
                       >
                         <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                           <path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} />
                         </svg>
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
          <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl animate-in fade-in zoom-in duration-300 max-h-[90vh] overflow-y-auto">
            <h3 className="text-xl font-black text-slate-800 tracking-tight mb-2">
              {isEditing ? 'Edit School' : 'Register New School'}
            </h3>
            <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest mb-6 border-b pb-4">Institutional Details</p>
            
            <form onSubmit={handleCreate} className="space-y-4">
               <div>
                 <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">School Name</label>
                 <input value={name} onChange={(e) => setName(e.target.value)} required className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold outline-none focus:border-brand-blue" />
               </div>
               <div>
                 <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Address</label>
                 <input value={address} onChange={(e) => setAddress(e.target.value)} required className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold outline-none focus:border-brand-blue" />
               </div>
               <div className="grid grid-cols-2 gap-4">
                 <div>
                   <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Contact Person</label>
                   <input value={contactPerson} onChange={(e) => setContactPerson(e.target.value)} required className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold outline-none focus:border-brand-blue" />
                 </div>
                 <div>
                   <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Mobile</label>
                   <input value={mobile} onChange={(e) => setMobile(e.target.value)} required className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold outline-none focus:border-brand-blue" />
                 </div>
               </div>
               <div>
                 <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Category</label>
                 <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold outline-none focus:border-brand-blue appearance-none">
                    <option>K-12</option>
                    <option>Middle School</option>
                    <option>High School</option>
                    <option>Pre-K</option>
                 </select>
               </div>
               <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Assign Primary Contact (Optional)</label>
                  <select value={assignedEmployee} onChange={(e) => setAssignedEmployee(e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold outline-none focus:border-brand-blue appearance-none">
                     <option value="">Open to All Personnel</option>
                    {employees.map(emp => (
                      <option key={emp._id} value={emp._id}>{emp.name}</option>
                    ))}
                 </select>
               </div>

               <div className="flex gap-4 pt-4 text-center">
                 <button type="button" onClick={() => { setShowModal(false); resetForm(); }} className="flex-1 border border-slate-200 text-slate-400 font-black py-3 rounded-xl uppercase tracking-widest text-[10px]">Back</button>
                 <button type="submit" className="flex-1 bg-brand-blue text-white font-black py-3 rounded-xl uppercase tracking-widest text-[10px] shadow-lg shadow-brand-blue/20">
                   {isEditing ? 'Update' : 'Register'}
                 </button>
               </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminSchools;
