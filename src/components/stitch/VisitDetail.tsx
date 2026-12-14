"use client";

import React, { useState, useRef, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import api from '@/lib/api';

const VisitDetailForm = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initSchoolId = searchParams?.get('schoolId') || '';
  const [initType] = useState(searchParams?.get('type') === 'followup' ? 'Follow-up' : 'New Product Pitch');

  const [schools, setSchools] = useState<any[]>([]);
  const [schoolId, setSchoolId] = useState(initSchoolId);
  const [visitType, setVisitType] = useState(initType);
  const [notes, setNotes] = useState('');
  const [contactPerson, setContactPerson] = useState('');
  const [feedback, setFeedback] = useState('');
  const [nextStep, setNextStep] = useState('');
  const [outcome, setOutcome] = useState('Interested');

  const [loading, setLoading] = useState(false);
  const [location, setLocation] = useState<{lat: number, lng: number} | null>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [photoData, setPhotoData] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [cameraActive, setCameraActive] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [step, setStep] = useState<'START' | 'AUDIT' | 'ACTIONS'>('START');
  const [activeVisitId, setActiveVisitId] = useState<string | null>(null);
  const [facingMode, setFacingMode] = useState<'user' | 'environment'>('user');

  useEffect(() => {
    const fetchSchoolsAndStats = async () => {
      try {
        const empCode = localStorage.getItem('employeeDetails');
        const employeeId = empCode ? JSON.parse(empCode).id : '';
        if (employeeId) {
          const statsRes = await api.get('/employee/stats', { params: { employeeId } });
          const isPunchedIn = statsRes.data.today.attendanceStatus === 'Punched In';
          if (!isPunchedIn) {
            alert('Duty Inactive: Please Punch In from the Dashboard before starting a visit.');
            router.push('/dashboard');
            return;
          }
          const res = await api.get('/schools', { params: { employeeId } });
          setSchools(res.data);
        }
      } catch (err) {
        console.error('Failed to fetch schools/stats', err);
      }
    };
    fetchSchoolsAndStats();
    getLocation();
  }, []);

  const getLocation = () => {
    if (navigator.geolocation) {
      const options = {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0
      };
      
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
        },
        (error) => {
          const msg = error.code === 1 ? 'Permission Denied' : 'Satellite signal weak';
          showToast(`Location Sync failed: ${msg}. Move to open area.`);
        },
        options
      );
    }
  };

  const startCamera = async (mode = facingMode) => {
    try {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
      const s = await navigator.mediaDevices.getUserMedia({ video: { facingMode: mode } });
      setStream(s);
      setCameraActive(true);
    } catch (err) {
      showToast("Camera access denied.");
    }
  };

  const switchCamera = () => {
    const newMode = facingMode === 'user' ? 'environment' : 'user';
    setFacingMode(newMode);
    startCamera(newMode);
  };

  useEffect(() => {
    if (cameraActive && stream && videoRef.current) {
      videoRef.current.srcObject = stream;
      videoRef.current.play().catch(e => console.error("Video play failed", e));
    }
  }, [cameraActive, stream]);

  const takePhoto = () => {
    if (videoRef.current && stream) {
      const canvas = document.createElement('canvas');
      canvas.width = videoRef.current.videoWidth;
      canvas.height = videoRef.current.videoHeight;
      const ctx = canvas.getContext('2d');
        if (ctx) {
          if (facingMode === 'user') {
            ctx.translate(canvas.width, 0);
            ctx.scale(-1, 1);
          }
          ctx.drawImage(videoRef.current, 0, 0);
          const dataUrl = canvas.toDataURL('image/jpeg');
          setPhotoData(dataUrl);
        stream.getTracks().forEach(track => track.stop());
        setStream(null);
        setCameraActive(false);
      }
    }
  };

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleStartVisit = async () => {
    if (!schoolId) return showToast('Please select a school.');
    if (!photoData) return showToast('Photo verification is required to start.');
    if (!location || (location.lat === 0 && location.lng === 0)) {
       getLocation();
       return showToast('Satellite signal missing. Please move to open area and wait.');
    }
    setLoading(true);
    try {
      const empCode = localStorage.getItem('employeeDetails');
      const employeeId = empCode ? JSON.parse(empCode).id : '';
      const res = await api.post('/visits/start', {
        schoolId,
        employeeId,
        visitType,
        latitude: location?.lat || 0,
        longitude: location?.lng || 0,
        photo: photoData || ''
      });
      setActiveVisitId(res.data._id);
      setStep('AUDIT');
      showToast('Visit Started Successfully');
    } catch (err) {
      showToast('Failed to start visit.');
    } finally {
      setLoading(false);
    }
  };

  const handleAuditSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (outcome === 'Interested') {
      setStep('ACTIONS');
    } else {
      finalizeVisit();
    }
  };

  const finalizeVisit = async () => {
    setLoading(true);
    try {
      await api.post('/visits/end', {
        visitId: activeVisitId,
        notes,
        contactPerson,
        feedback,
        nextStep,
        outcome
      });
      showToast('Session Finalized!');
      setTimeout(() => router.push('/dashboard'), 2000);
    } catch (err) {
      showToast('Failed to finalize session.');
    } finally {
      setLoading(false);
    }
  };

  const renderStart = () => (
    <div className="space-y-6">
      <div className="relative">
        <select 
          value={schoolId}
          onChange={(e) => setSchoolId(e.target.value)}
          className="peer w-full border-2 border-slate-100 bg-white rounded-2xl px-4 py-4 text-sm font-black focus:border-brand-blue outline-none transition-all appearance-none"
        >
          <option value="">Target Institution...</option>
          {schools.map(s => <option key={s._id} value={s._id}>{s.name}</option>)}
        </select>
        <div className="absolute right-4 top-4.5 pointer-events-none text-slate-400">
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg>
        </div>
      </div>

      <div className="relative">
        <select 
          value={visitType}
          onChange={(e) => setVisitType(e.target.value)}
          className="peer w-full border-2 border-slate-100 bg-white rounded-2xl px-4 py-4 text-sm font-black focus:border-brand-blue outline-none transition-all appearance-none"
        >
          <option value="New Product Pitch">Initial Consultation</option>
          <option value="Follow-up">Strategic Follow-up</option>
          <option value="Demo Session">Expert Demonstration</option>
        </select>
        <div className="absolute right-4 top-4.5 pointer-events-none text-slate-400">
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg>
        </div>
      </div>

      <div className="bg-white border-2 border-slate-100 rounded-[2rem] p-6 space-y-4">
        <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">Visual Verification</h3>
        <div className="h-48 bg-slate-50 rounded-2xl overflow-hidden flex items-center justify-center relative border border-dashed border-slate-200">
          {cameraActive ? (
            <>
              <video 
                ref={videoRef} 
                autoPlay 
                playsInline 
                className="w-full h-full object-cover" 
                style={{ transform: facingMode === 'user' ? 'scaleX(-1)' : 'none' }} 
              />
              <button 
                onClick={switchCamera}
                className="absolute top-4 right-4 h-10 w-10 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg active:scale-90 text-slate-700 z-10"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path d="M4 4h5l.582 1.358A1 1 0 0010.5 6h3a1 1 0 00.918-.642L15 4h5a1 1 0 011 1v12a1 1 0 01-1 1h-5l-.582 1.358A1 1 0 0113.5 19h-3a1 1 0 01-.918-.642L9 17H4a1 1 0 01-1-1V5a1 1 0 011-1z" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}/>
                  <path d="M12 13a2 2 0 100-4 2 2 0 000 4z" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}/>
                  <path d="M12 11a1 1 0 100 2 1 1 0 000-2z" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}/>
                </svg>
              </button>
            </>
          ) : photoData ? (
            <div className="relative w-full h-full group">
              <img src={photoData} className="w-full h-full object-cover" alt="Verification" />
              {location && (
                <div className="absolute bottom-3 left-3 bg-white/80 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white shadow-sm flex items-center gap-2 animate-in slide-in-from-left-4 duration-500">
                  <svg className="w-3 h-3 text-brand-blue" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 010-5 2.5 2.5 0 010 5z"/>
                  </svg>
                  <span className="text-[9px] font-black text-slate-800 tracking-tight">
                    Lat: {location.lat.toFixed(5)}, Long: {location.lng.toFixed(5)}
                  </span>
                </div>
              )}
              <button 
                onClick={() => { setPhotoData(null); startCamera(); }}
                className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm p-2 rounded-xl shadow-lg active:scale-90 transition-all text-slate-700 opacity-0 group-hover:opacity-100"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path d="M4 4h5l.582 1.358A1 1 0 0010.5 6h3a1 1 0 00.918-.642L15 4h5a1 1 0 011 1v12a1 1 0 01-1 1h-5l-.582 1.358A1 1 0 0113.5 19h-3a1 1 0 01-.918-.642L9 17H4a1 1 0 01-1-1V5a1 1 0 011-1z" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}/>
                </svg>
              </button>
            </div>
          ) : (
            <div className="text-center group" onClick={() => startCamera()}>
               <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center mx-auto text-slate-300 group-active:scale-95 transition-all">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}/><path d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}/></svg>
               </div>
               <p className="text-[9px] font-black text-slate-300 uppercase tracking-widest mt-2">Initialize Scanner</p>
            </div>
          )}
          {cameraActive && (
            <button onClick={takePhoto} className="absolute bottom-4 h-12 w-12 bg-white rounded-full flex items-center justify-center shadow-lg active:scale-90 text-brand-blue">
               <div className="h-8 w-8 border-4 border-brand-blue rounded-full" />
            </button>
          )}
        </div>
      </div>

      <button 
        onClick={handleStartVisit}
        disabled={loading}
        className="w-full bg-brand-blue text-white font-black py-5 rounded-[1.5rem] shadow-xl shadow-brand-blue/20 flex items-center justify-center gap-3 active:scale-95 transition-all uppercase tracking-[0.2em] text-xs"
      >
        {loading ? 'Processing...' : 'Authenticate & Start'}
      </button>
    </div>
  );

  const renderAudit = () => (
    <form onSubmit={handleAuditSubmit} className="space-y-6">
      <div className="space-y-4">
        <div className="relative">
          <input value={contactPerson} onChange={(e) => setContactPerson(e.target.value)} required placeholder="Person Met" className="w-full border-2 border-slate-100 rounded-2xl px-4 py-4 text-sm font-black focus:border-brand-blue outline-none" />
        </div>
        <div className="relative">
          <select value={outcome} onChange={(e) => setOutcome(e.target.value)} className="w-full border-2 border-slate-100 rounded-2xl px-4 py-4 text-sm font-black focus:border-brand-blue outline-none appearance-none">
            <option>Interested</option>
            <option>Follow-up Required</option>
            <option>Not Interested</option>
            <option>Decision Pending</option>
          </select>
        </div>
        <textarea value={feedback} onChange={(e) => setFeedback(e.target.value)} required placeholder="Work Done Summary" rows={3} className="w-full border-2 border-slate-100 rounded-2xl px-4 py-4 text-sm font-black focus:border-brand-blue outline-none resize-none" />
        <input value={nextStep} onChange={(e) => setNextStep(e.target.value)} placeholder="Next Strategic Step" className="w-full border-2 border-slate-100 rounded-2xl px-4 py-4 text-sm font-black focus:border-brand-blue outline-none" />
      </div>

      <button type="submit" className="w-full bg-brand-blue text-white font-black py-5 rounded-[2rem] shadow-xl shadow-brand-blue/20 active:scale-95 transition-all uppercase tracking-widest text-xs">
        {outcome === 'Interested' ? 'Proceed to Actions' : 'Finalize Session'}
      </button>
    </form>
  );

  const renderActions = () => (
    <div className="space-y-6">
       <div className="bg-emerald-50 border-2 border-emerald-100 rounded-[2.5rem] p-8 text-center shadow-sm">
         <div className="flex items-center justify-center gap-2 text-emerald-600 mb-2">
           <span className="h-2 w-2 bg-emerald-600 rounded-full animate-ping" />
           <span className="text-[10px] font-black uppercase tracking-widest">Post-Decision Action Hub</span>
         </div>
         <h2 className="text-xl font-black text-emerald-800">{schools.find(s => s._id === schoolId)?.name}</h2>
         <div className="mt-3 inline-block px-4 py-1 bg-white/50 backdrop-blur-sm rounded-full">
            <p className="text-[10px] font-black text-brand-blue uppercase tracking-widest">Status: {outcome}</p>
         </div>
       </div>

       <div className="grid grid-cols-2 gap-4">
         <button onClick={() => router.push(`/orders/new?schoolId=${schoolId}`)} className="bg-white border-2 border-slate-100 p-8 rounded-[3rem] flex flex-col items-center gap-4 active:scale-95 transition-all text-center group shadow-sm hover:border-brand-blue/30">
           <div className="p-4 bg-blue-50 text-brand-blue rounded-[1.5rem] group-hover:bg-brand-blue group-hover:text-white transition-all">
              <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 4v16m8-8H4" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5}/></svg>
           </div>
           <span className="text-[11px] font-black text-slate-400 uppercase tracking-widest">Add Order</span>
         </button>
         <button onClick={() => router.push(`/payments/collect?schoolId=${schoolId}`)} className="bg-white border-2 border-slate-100 p-8 rounded-[3rem] flex flex-col items-center gap-4 active:scale-95 transition-all text-center group shadow-sm hover:border-emerald-600/30">
           <div className="p-4 bg-emerald-50 text-emerald-600 rounded-[1.5rem] group-hover:bg-emerald-600 group-hover:text-white transition-all">
              <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5}/></svg>
           </div>
           <span className="text-[11px] font-black text-slate-400 uppercase tracking-widest">Collect Payment</span>
         </button>
       </div>

       <button onClick={() => finalizeVisit()} className="w-full bg-slate-900 text-white font-black py-6 rounded-[2.5rem] flex items-center justify-center gap-3 active:scale-95 transition-all uppercase tracking-[0.2em] text-xs shadow-2xl">
         Terminate Session
       </button>
    </div>
  );


  return (
    <div className="bg-[#fafafa] min-h-screen text-slate-800 font-sans flex flex-col relative">
      <header className="bg-brand-blue text-white px-6 py-8 flex items-center sticky top-0 z-50 rounded-b-[3rem] shadow-lg" style={{ height: '124px' }}>
        <button onClick={() => router.back()} className="mr-6 p-2 bg-white/10 rounded-xl active:scale-90 transition-all">
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/></svg>
        </button>
        <div>
           <h1 className="text-xl font-black tracking-tight">{step === 'START' ? 'Deployment Auth' : step === 'AUDIT' ? 'Post-Session Audit' : 'Action Hub'}</h1>
           <p className="text-blue-100 text-[9px] font-bold uppercase tracking-[0.2em] mt-1">Field Intelligence Unit</p>
        </div>
      </header>
      
      <main className="flex-1 p-6 pb-24">
        {step === 'START' && renderStart()}
        {step === 'AUDIT' && renderAudit()}
        {step === 'ACTIONS' && renderActions()}
      </main>

      {toastMessage && (
        <div className="fixed bottom-10 left-6 right-6 bg-slate-900 text-white px-6 py-4 rounded-3xl z-[100] animate-in fade-in slide-in-from-bottom-4 shadow-2xl">
          <p className="text-xs font-black uppercase tracking-widest text-center">{toastMessage}</p>
        </div>
      )}
    </div>
  );
};

const VisitDetail: React.FC = () => {
  return (
    <Suspense fallback={<div>Loading Visit Form...</div>}>
      <VisitDetailForm />
    </Suspense>
  );
};

export default VisitDetail;
