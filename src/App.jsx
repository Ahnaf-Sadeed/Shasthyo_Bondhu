import React, { useEffect, useMemo, useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import {
  Activity, AlertTriangle, ArrowRight, AudioLines, BadgeCheck, Bell, BookOpen,
  Check, CheckCircle2, ChevronDown, ClipboardList, Clock3, FileImage, FileText,
  HeartPulse, History, Hospital, Languages, LockKeyhole, LogOut, Menu, Pill,
  Plus, QrCode, ScanLine, Search, Shield, ShieldCheck, Sparkles, Stethoscope,
  Syringe, UserRound, Users, Volume2, X
} from "lucide-react";

const seedPatients = [
  {
    id: "BD-HLTH-2026-0419", name: "Ahnaf Rahman", age: 34, sex: "Male", blood: "B+",
    allergy: "Penicillin (mild rash)", pin: "1234", initials: "AR",
    meds: [
      { brand: "Losectil 20mg", generic: "Omeprazole", purpose: "Reduces stomach acid", dose: "1 capsule before breakfast", duration: "14 days", doctor: "Dr. Mahmud Hasan", hospital: "Dhaka Medical College Hospital", date: "14 days ago", source: "Hospital EMR", status: "Active" },
      { brand: "Napa 500mg", generic: "Paracetamol", purpose: "Fever and pain relief", dose: "1 tablet when prescribed", duration: "As directed", doctor: "Dr. Rajesh", hospital: "Public Hospital OPD", date: "Today", source: "Digital Rx", status: "Active" },
      { brand: "Ferrous Sulfate 200mg", generic: "Ferrous Sulfate", purpose: "Iron supplementation", dose: "As prescribed", duration: "30 days", doctor: "Dr. Rajesh", hospital: "Public Hospital OPD", date: "Today", source: "Digital Rx", status: "Active" }
    ],
    labs: [{ name: "Hemoglobin", value: "8.8", unit: "g/dL", date: "Latest visit", previous: "11.2", flag: "Low" }],
    pending: "CBC (Complete Blood Count) · Lab Counter 4",
    appointmentDate: "2027-01-05", appointmentReason: "Review CBC result and response to treatment",
    labReason: "CBC is commonly used to assess haemoglobin and blood-cell levels. The ordering clinician should confirm the exact reason for this patient.",
    visits: ["Public Hospital OPD · Today", "Dhaka Medical College Hospital · 14 days ago"]
  },
  {
    id: "BD-HLTH-2026-0822", name: "Fatima Begum", age: 58, sex: "Female", blood: "O+",
    allergy: "No recorded allergy", pin: "1234", initials: "FB",
    meds: [{ brand: "Napa 500mg", generic: "Paracetamol", purpose: "Fever and pain relief", dose: "As prescribed", duration: "3 days", doctor: "Dr. Rajesh", hospital: "Public Hospital OPD", date: "Yesterday", source: "Digital Rx", status: "Active" }],
    labs: [{ name: "Fasting glucose", value: "6.1", unit: "mmol/L", date: "Latest visit", previous: "5.8", flag: "Review" }],
    pending: "No pending lab orders",
    appointmentDate: "2027-01-02", appointmentReason: "Routine follow-up", labReason: "No pending test order is recorded in this demo.",
    visits: ["Public Hospital OPD · Yesterday"]
  },
  {
    id: "BD-HLTH-2026-1037", name: "Karim Uddin", age: 46, sex: "Male", blood: "A+",
    allergy: "No recorded allergy", pin: "1234", initials: "KU",
    meds: [{ brand: "Amlodipine 5mg", generic: "Amlodipine", purpose: "Blood pressure management", dose: "As prescribed", duration: "Ongoing", doctor: "Dr. Nusrat Jahan", hospital: "District General Hospital", date: "3 days ago", source: "Hospital EMR", status: "Active" }],
    labs: [{ name: "Blood pressure", value: "138/88", unit: "mmHg", date: "Latest visit", previous: "145/92", flag: "Review" }],
    pending: "No pending lab orders",
    appointmentDate: "2027-01-10", appointmentReason: "Blood pressure review", labReason: "No pending test order is recorded in this demo.",
    visits: ["District General Hospital · 3 days ago"]
  }
];

const doctors = [
  { name: "Dr. Rajesh", specialty: "General Medicine", hospital: "Public Hospital OPD", id: "BMDC-A-48219", pin: "1234" },
  { name: "Dr. Mahmud Hasan", specialty: "Medicine", hospital: "Dhaka Medical College Hospital", id: "BMDC-A-59104", pin: "1234" },
  { name: "Dr. Nusrat Jahan", specialty: "Family Medicine", hospital: "District General Hospital", id: "BMDC-A-31782", pin: "1234" }
];

const brandMap = {
  "seclo": { generic: "Omeprazole", purpose: "Reduces stomach acid" },
  "losectil": { generic: "Omeprazole", purpose: "Reduces stomach acid" },
  "maxpro": { generic: "Esomeprazole", purpose: "Reduces stomach acid" },
  "sergel": { generic: "Esomeprazole", purpose: "Reduces stomach acid" },
  "napa": { generic: "Paracetamol", purpose: "Fever and pain relief" },
  "ace": { generic: "Paracetamol", purpose: "Fever and pain relief" },
  "alatrol": { generic: "Cetirizine", purpose: "Allergy symptom relief" },
  "amodis": { generic: "Metronidazole", purpose: "Antimicrobial medicine" }
};

function IconButton({ children, onClick, className = "", title }) {
  return <button title={title} className={`icon-button ${className}`} onClick={onClick}>{children}</button>;
}
function PillTag({ children, tone = "teal" }) { return <span className={`tag ${tone}`}>{children}</span>; }
function SectionTitle({ eyebrow, title, action }) {
  return <div className="section-title"><div><div className="eyebrow">{eyebrow}</div><h2>{title}</h2></div>{action}</div>;
}
function EmptyState({ icon: Icon = FileText, title, text }) {
  return <div className="empty-state"><Icon size={24}/><b>{title}</b><span>{text}</span></div>;
}

export default function App() {
  const [patients, setPatients] = useState(() => {
    try { const saved = localStorage.getItem("shusthosetu-patients"); return saved ? JSON.parse(saved).map(p => ({ ...(seedPatients.find(seed => seed.id === p.id) || {}), ...p, appointmentDate: p.appointmentDate || seedPatients.find(seed => seed.id === p.id)?.appointmentDate, appointmentReason: p.appointmentReason || seedPatients.find(seed => seed.id === p.id)?.appointmentReason, labReason: p.labReason || seedPatients.find(seed => seed.id === p.id)?.labReason })) : seedPatients; }
    catch { return seedPatients; }
  });
  const [patientId, setPatientId] = useState("BD-HLTH-2026-0419");
  const [activeTab, setActiveTab] = useState("doctor");
  const [lang, setLang] = useState("EN");
  const [doctor, setDoctor] = useState(null);
  const [doctorLogin, setDoctorLogin] = useState(false);
  const [doctorId, setDoctorId] = useState("BMDC-A-48219");
  const [doctorPin, setDoctorPin] = useState("1234");
  const [loginError, setLoginError] = useState("");
  const [query, setQuery] = useState("");
  const [medName, setMedName] = useState("");
  const [dose, setDose] = useState("1 tablet once daily");
  const [duration, setDuration] = useState("7 days");
  const [meal, setMeal] = useState("After meal");
  const [appointmentDraft, setAppointmentDraft] = useState("");
  const [completedDays, setCompletedDays] = useState({});
  const [diagnosis, setDiagnosis] = useState("");
  const [modal, setModal] = useState(null);
  const [pendingMed, setPendingMed] = useState(null);
  const [audit, setAudit] = useState([{ actor: "Dr. Rajesh", id: "BMDC-A-48219", place: "Public Hospital OPD", time: "Today, 10:15 AM", type: "Doctor profile access" }]);
  const [kioskStage, setKioskStage] = useState("idle");
  const [kioskPin, setKioskPin] = useState("");
  const [kioskPatient, setKioskPatient] = useState(null);
  const [kioskMask, setKioskMask] = useState(false);
  const [seconds, setSeconds] = useState(45);
  const [kioskError, setKioskError] = useState("");
  const [attempts, setAttempts] = useState(0);
  const [ocrFile, setOcrFile] = useState("");
  const [ocrResult, setOcrResult] = useState(false);
  const [portalPin, setPortalPin] = useState("1234");
  const [portalOpen, setPortalOpen] = useState(false);
  const [showEaster, setShowEaster] = useState(false);
  const [logoClicks, setLogoClicks] = useState(0);
  const [mobileNav, setMobileNav] = useState(false);

  const patient = patients.find(p => p.id === patientId) || patients[0];
  const selectedDoctor = doctors.find(d => d.id === doctorId);
  const filteredPatients = patients.filter(p => `${p.name} ${p.id}`.toLowerCase().includes(query.toLowerCase()));

  useEffect(() => { localStorage.setItem("shusthosetu-patients", JSON.stringify(patients)); }, [patients]);
  useEffect(() => {
    if (kioskStage !== "unlocked") return;
    const timer = setInterval(() => setSeconds(s => {
      if (s <= 1) { setKioskStage("idle"); setKioskPatient(null); setKioskPin(""); setKioskError("Your session was cleared for privacy."); return 45; }
      return s - 1;
    }), 1000);
    return () => clearInterval(timer);
  }, [kioskStage]);
  useEffect(() => {
    if (logoClicks >= 5) { setShowEaster(true); setLogoClicks(0); }
  }, [logoClicks]);

  const addAudit = (actor, id, place, type) => setAudit(a => [{ actor, id, place, type, time: new Date().toLocaleString() }, ...a].slice(0, 20));
  const resetDemo = () => {
    setPatients(seedPatients); setPatientId(seedPatients[0].id); setDoctor(null); setDoctorLogin(false);
    setKioskStage("idle"); setKioskPatient(null); setPortalOpen(false); setModal(null);
    setAudit([]); setOcrResult(false); setOcrFile(""); setQuery("");
  };

  const doDoctorLogin = () => {
    const match = doctors.find(d => d.id === doctorId && d.pin === doctorPin);
    if (!match) { setLoginError("BM&DC ID or PIN is not recognised in this demo."); return; }
    setDoctor(match); setDoctorLogin(false); setLoginError("");
    addAudit(match.name, match.id, match.hospital, "Doctor authenticated");
  };

  const checkPrescription = () => {
    if (!medName.trim()) return;
    const key = medName.toLowerCase().split(" ")[0];
    const match = brandMap[key] || { generic: medName, purpose: "Purpose should be confirmed by the prescribing clinician" };
    const duplicate = patient.meds.find(m => m.generic.toLowerCase() === match.generic.toLowerCase());
    const sameClass = match.generic === "Esomeprazole" && patient.meds.some(m => m.generic === "Omeprazole");
    const item = { brand: medName, generic: match.generic, purpose: match.purpose, dose, duration, meal, reason: diagnosis || match.purpose, doctor: doctor?.name || "Demo clinician", hospital: doctor?.hospital || "Demo OPD", date: "Today", source: "Digital Rx", status: "Active" };
    if (duplicate) { setPendingMed(item); setModal({ type: "duplicate", existing: duplicate, incoming: item }); return; }
    if (sameClass) { setPendingMed(item); setModal({ type: "caution", incoming: item }); return; }
    commitMedication(item);
  };
  const commitMedication = (item) => {
    setPatients(prev => prev.map(p => p.id === patientId ? { ...p, meds: [...p.meds, item] } : p));
    addAudit(doctor?.name || "Demo clinician", doctor?.id || "DEMO", doctor?.hospital || "Demo OPD", `Prescription added: ${item.brand}`);
    setMedName(""); setDiagnosis(""); setModal(null); setPendingMed(null);
  };
  const replaceMedication = () => {
    const old = modal?.existing;
    const incoming = modal?.incoming;
    if (!old || !incoming) return;
    setPatients(prev => prev.map(p => p.id === patientId ? { ...p, meds: [...p.meds.filter(m => m !== old), incoming] } : p));
    addAudit(doctor?.name || "Demo clinician", doctor?.id || "DEMO", doctor?.hospital || "Demo OPD", "Medication replacement recorded");
    setModal(null); setPendingMed(null); setMedName("");
  };
  const startKioskScan = () => {
    setKioskPatient(patient); setKioskStage("locked"); setKioskPin(""); setKioskError(""); setAttempts(0);
    addAudit("Kiosk terminal", "KIOSK-01", "OPD Waiting Area", "QR token scanned — no health data displayed");
  };
  const unlockKiosk = () => {
    if (attempts >= 2) { setKioskError("Too many attempts. Demo kiosk locked; reset the demo to try again."); return; }
    if (kioskPin === (kioskPatient?.pin || "1234")) {
      setKioskStage("unlocked"); setSeconds(45); setKioskError("");
      addAudit(kioskPatient.name, kioskPatient.id, "OPD Smart Kiosk", "Patient authenticated");
    } else { setAttempts(a => a + 1); setKioskError("Incorrect PIN. Please try again."); setKioskPin(""); }
  };
  const clearKiosk = () => { setKioskStage("idle"); setKioskPatient(null); setKioskPin(""); setKioskError(""); setSeconds(45); };
  const speak = (text) => {
    if (!("speechSynthesis" in window)) { alert("Speech playback is not supported by this browser."); return; }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang === "বাংলা" ? "bn-BD" : "en-US";
    window.speechSynthesis.speak(utterance);
  };
  const runOCR = () => { setOcrResult(false); setTimeout(() => setOcrResult(true), 900); };
  const navItems = [
    ["doctor", "Doctor Dashboard", Stethoscope],
    ["ocr", "AI OCR Bridge", FileImage],
    ["kiosk", "Smart Kiosk", QrCode],
    ["portal", "Patient Portal", UserRound]
  ];

  if (activeTab === "kiosk") {
    return <div className="kiosk-page">
      <header className="kiosk-top"><div className="brand compact"><div className="brand-mark logo-frame"><img src="/assets/logo.webp" alt="স্বাস্থ্য বন্ধু logo"/></div><div><b>স্বাস্থ্য বন্ধু</b><small>Connected Care Terminal</small></div></div><div className="kiosk-top-right"><PillTag tone="green"><span className="live-dot"/> Privacy mode active</PillTag><button className="outline-button" onClick={() => { clearKiosk(); setActiveTab("doctor"); }}>Exit kiosk</button></div></header>
      <div className="kiosk-layout">
        <div className="kiosk-device">
          <div className="kiosk-screen">
            {kioskStage === "idle" && <div className="kiosk-content">
              <div className="kiosk-logo logo-frame"><img src="/assets/logo.webp" alt="স্বাস্থ্য বন্ধু"/></div><PillTag tone="green">PRIVATE HEALTH ACCESS</PillTag>
              <h1>Your care,<br/><span>made clearer.</span></h1>
              <p>Scan your prescription or Health QR card to securely view your care plan.</p>
              <div className="scan-graphic"><ScanLine size={42}/><span>Ready to scan</span></div>
              <button className="primary-button kiosk-button" onClick={startKioskScan}><QrCode size={20}/> Simulate QR Scan</button>
              <div className="privacy-line"><LockKeyhole size={15}/> Your medical records stay private until you unlock them.</div>
            </div>}
            {kioskStage === "locked" && <div className="kiosk-content">
              <div className="kiosk-logo logo-frame"><img src="/assets/logo.webp" alt="স্বাস্থ্য বন্ধু"/></div><PillTag tone="green">IDENTITY CHECK</PillTag>
              <h1>Hello, {kioskMask ? "A***f" : (kioskPatient?.name.split(" ")[0] || "Patient")}</h1>
              <p>Your QR was recognised. Enter your personal PIN to continue.</p>
              <div className="pin-dots">{[0,1,2,3].map(i => <span key={i} className={kioskPin.length > i ? "filled" : ""}/>)}</div>
              <div className="keypad">{["1","2","3","4","5","6","7","8","9","⌫","0","↵"].map(k => <button key={k} onClick={() => k === "⌫" ? setKioskPin(p => p.slice(0,-1)) : k === "↵" ? unlockKiosk() : setKioskPin(p => p.length < 4 ? p+k : p)}>{k}</button>)}</div>
              {kioskError && <div className="error-text">{kioskError}</div>}
              <button className="primary-button kiosk-button" onClick={unlockKiosk}>Unlock my care plan <ArrowRight size={18}/></button>
              <button className="text-button" onClick={clearKiosk}>Cancel and clear</button>
            </div>}
            {kioskStage === "unlocked" && <div className="kiosk-content unlocked-content">
              <div className="kiosk-unlocked-head"><PillTag tone="green"><CheckCircle2 size={13}/> VERIFIED SESSION</PillTag><span className="countdown"><Clock3 size={14}/> {seconds}s</span></div>
              <h1>Your care<br/><span>summary.</span></h1>
              <p className="kiosk-patient-name">{kioskPatient?.name} · {kioskPatient?.id}</p>
              <div className="care-card"><div className="care-card-head"><Activity size={18}/> CARE NOTE</div><b>Recent health review</b><p>{kioskPatient?.labs?.[0]?.name}: {kioskPatient?.labs?.[0]?.value} {kioskPatient?.labs?.[0]?.unit}. Please follow the clinician's advice and complete any pending tests.</p></div>
              <div className="care-card"><div className="care-card-head"><Pill size={18}/> ACTIVE MEDICINES</div>{kioskPatient?.meds.slice(0,3).map((m,i)=><div className="kiosk-med" key={i}><b>{m.brand}</b><span>{m.purpose}</span></div>)}</div>
              <div className="care-card"><div className="care-card-head"><BookOpen size={18}/> YOUR MEDICINE GUIDE</div>
                {kioskPatient?.meds.map((m,i)=><div className="medicine-explain" key={i}><b>{m.brand} · {m.generic}</b><p><strong>Why it may be prescribed:</strong> {m.purpose}. {m.reason && m.reason !== m.purpose ? `Doctor's recorded reason: ${m.reason}.` : "Follow the reason and instructions recorded by your clinician."}</p><p><strong>How to take:</strong> {m.dose}. <strong>Meal instruction:</strong> {m.meal || "Follow the prescription label"}.</p><p><strong>Duration:</strong> {m.duration}. Do not change the dose or stop early without asking your prescriber.</p></div>)}
              </div>
              <div className="care-card printable-timetable"><div className="care-card-head"><ClipboardList size={18}/> MEDICINE TIME TABLE</div>
                <p>Illustrative schedule based on the saved prescription instructions. Confirm exact times with your prescription or pharmacist.</p>
                <div className="table-scroll"><table className="medicine-table"><thead><tr><th>Medicine</th><th>Breakfast</th><th>Lunch</th><th>Dinner</th><th>Meal instruction</th></tr></thead><tbody>{kioskPatient?.meds.map((m,i)=>{const t=(m.meal||"").toLowerCase();return <tr key={i}><td><b>{m.brand}</b><small>{m.dose}</small></td><td>{t.includes("breakfast")||t.includes("once daily")?"As prescribed":"—"}</td><td>{t.includes("twice")?"As prescribed":"—"}</td><td>{t.includes("dinner")||t.includes("twice")?"As prescribed":"—"}</td><td>{m.meal||"See prescription"}</td></tr>})}</tbody></table></div>
                <button className="secondary-button print-button" onClick={()=>window.print()}><FileText size={16}/> Print medicine timetable</button>
              </div>
              <div className="care-card"><div className="care-card-head"><Activity size={18}/> LAB TEST EXPLANATION</div><b>{kioskPatient?.pending}</b><p>{kioskPatient?.labReason || "The test name alone cannot establish a diagnosis. Ask the ordering clinician for the patient-specific reason."}</p><p><strong>Important:</strong> A test order does not mean you have a particular disease. The result must be interpreted by your clinician alongside symptoms and examination.</p></div>
              <div className="care-card amber-card"><div className="care-card-head"><ClipboardList size={18}/> NEXT STEP</div><b>{kioskPatient?.pending}</b><p>Ask your doctor or hospital pharmacist if you have questions about your medicines.</p></div>
              <button className="secondary-button kiosk-button" onClick={() => speak(`Hello ${kioskPatient?.name}. Your care summary is ready. ${kioskPatient?.pending}. Please consult your doctor or pharmacist for medicine questions.`)}><Volume2 size={18}/> Read summary aloud</button>
              <button className="danger-button kiosk-button" onClick={clearKiosk}><LogOut size={18}/> Log out & clear screen</button>
            </div>}
          </div>
          <div className="kiosk-device-neck"/><div className="kiosk-device-base"/>
        </div>
        <aside className="kiosk-side">
          <PillTag tone="teal">9:16 PORTRAIT EXPERIENCE</PillTag>
          <h2>A safer way to access care in busy hospitals.</h2>
          <p>The public display reveals no medical information before patient authentication. A scanned QR token only identifies the account to the demo session.</p>
          <div className="privacy-steps"><div><span>01</span><b>Scan</b><small>Opaque QR token only</small></div><div><span>02</span><b>Verify</b><small>Patient enters private PIN</small></div><div><span>03</span><b>View & clear</b><small>45-second inactivity wipe</small></div></div>
          <div className="demo-note"><ShieldCheck size={18}/><span><b>Demo credentials</b><br/>Patient PIN: 1234</span></div>
          <div className="small-muted">Prototype simulation only. Production authentication and session expiry must be enforced server-side.</div>
        </aside>
      </div>
      <footer className="footer kiosk-footer">Made by <b>Ahnaf Sadeed</b> · © 2026 All rights reserved to Ahnaf Sadeed</footer>
    </div>;
  }

  return <div className="app-shell">
    <header className="topbar">
      <div className="brand" onClick={() => setLogoClicks(c => c+1)} title="A little something is hidden here">
        <div className="brand-mark logo-frame"><img src="/assets/logo.webp" alt="স্বাস্থ্য বন্ধু logo"/></div><div><b>স্বাস্থ্য বন্ধু <span>Connected Care</span></b><small>One Identity. Connected Care.</small></div>
      </div>
      <button className="mobile-menu" onClick={() => setMobileNav(!mobileNav)}><Menu/></button>
      <nav className={mobileNav ? "nav-tabs show" : "nav-tabs"}>
        {navItems.map(([id,label,Icon])=><button key={id} className={activeTab===id?"nav-tab active":"nav-tab"} onClick={()=>{setActiveTab(id);setMobileNav(false);}}><Icon size={16}/>{label}</button>)}
      </nav>
      <div className="top-actions">
        <button className="language-button" onClick={()=>setLang(l=>l==="EN"?"বাংলা":"EN")}><Languages size={16}/>{lang}</button>
        <button className="kiosk-switch" onClick={()=>{clearKiosk();setActiveTab("kiosk");}}><span className="switch-icon"><QrCode size={16}/></span><span><b>Kiosk mode</b><small>9:16 display</small></span><span className="switch-track"><i/></span></button>
        <IconButton title="Reset demo" onClick={resetDemo}><History size={17}/></IconButton>
      </div>
    </header>

    <main className="main-wrap">
      <div className="welcome-row"><div><div className="eyebrow">BANGLADESH DIGITAL HEALTH ECOSYSTEM</div><h1>{activeTab==="doctor"?"Doctor workspace":activeTab==="ocr"?"Legacy prescription bridge":"Patient health portal"}</h1><p>Secure, portable health information across care providers.</p></div><div className="demo-status"><span className="live-dot"/> Interactive prototype <span className="status-divider"/> <Shield size={15}/> Privacy-first design</div></div>

      {activeTab==="doctor" && <div className="dashboard">
        {!doctor ? <div className="login-panel">
          <div className="login-icon"><Stethoscope size={26}/></div><div className="eyebrow">CLINICIAN ACCESS</div><h2>Doctor authentication</h2><p>Sign in with a registered BM&DC demo identity to access the unified patient record.</p>
          <label>BM&DC registration ID</label><select value={doctorId} onChange={e=>setDoctorId(e.target.value)}>{doctors.map(d=><option value={d.id} key={d.id}>{d.id} · {d.name}</option>)}</select>
          <label>Demo PIN</label><input value={doctorPin} onChange={e=>setDoctorPin(e.target.value)} type="password" />
          {loginError && <div className="error-text">{loginError}</div>}
          <button className="primary-button full" onClick={doDoctorLogin}>Authenticate securely <ArrowRight size={17}/></button>
          <div className="demo-credential"><LockKeyhole size={15}/> Demo PIN: 1234 · BM&DC verification is simulated</div>
        </div> : <>
          <div className="doctor-banner"><div className="doctor-avatar"><Stethoscope/></div><div><PillTag tone="green"><BadgeCheck size={13}/> DEMO DOCTOR VERIFIED</PillTag><h2>{doctor.name}</h2><p>{doctor.specialty} · {doctor.hospital}</p></div><div className="doctor-meta"><b>{doctor.id}</b><span>Authenticated session</span></div><button className="outline-button" onClick={()=>setDoctor(null)}><LogOut size={15}/> Sign out</button></div>
          <div className="search-row"><div className="searchbox"><Search size={19}/><input placeholder="Search by Health ID or patient name..." value={query} onChange={e=>setQuery(e.target.value)}/></div><div className="patient-chips">{filteredPatients.map(p=><button className={p.id===patientId?"patient-chip selected":"patient-chip"} key={p.id} onClick={()=>setPatientId(p.id)}>{p.initials} {p.name.split(" ")[0]}</button>)}</div></div>
          <div className="patient-summary"><div className="patient-avatar">{patient.initials}</div><div className="patient-main"><h2>{patient.name}</h2><div className="summary-tags"><PillTag>{patient.id}</PillTag><PillTag tone="slate">{patient.age}y · {patient.sex} · {patient.blood}</PillTag><PillTag tone="amber"><AlertTriangle size={12}/>{patient.allergy}</PillTag></div></div><div className="summary-metric"><span>HEMOGLOBIN</span><b className="red-text">{patient.labs[0].value} <small>{patient.labs[0].unit}</small></b><small>Previous: {patient.labs[0].previous}</small></div><button className="outline-button" onClick={()=>setModal({type:"qr"})}><QrCode size={16}/> Health QR</button></div>
          <div className="doctor-grid">
            <div className="left-column">
              <section className="panel"><SectionTitle eyebrow="CROSS-HOSPITAL RECORD" title="Active medications" action={<PillTag tone="green">{patient.meds.length} active</PillTag>}/>{patient.meds.length===0?<EmptyState icon={Pill} title="No active medicines" text="New prescriptions will appear here."/>:patient.meds.map((m,i)=><div className="med-row" key={i}><div className="med-icon"><Pill size={18}/></div><div className="med-info"><b>{m.brand}</b><span>{m.generic} · {m.purpose}</span><small>{m.dose} · {m.duration}</small><small>{m.doctor} · {m.hospital}</small></div><div className="med-side"><PillTag>{m.source}</PillTag><small>{m.date}</small></div></div>)}</section>
              <section className="panel"><SectionTitle eyebrow="FOLLOW-UP" title="Pending lab orders"/><div className="pending-lab"><div className="lab-icon"><Activity/></div><div><b>{patient.pending}</b><small>Follow the ordering clinician's instructions.</small></div><PillTag tone={patient.pending.startsWith("No")?"green":"amber"}>{patient.pending.startsWith("No")?"Clear":"Pending"}</PillTag></div></section>
              <section className="panel"><SectionTitle eyebrow="LONGITUDINAL RECORD" title="Recent visits & access log"/><div className="timeline">{patient.visits.map((v,i)=><div className="timeline-item" key={i}><span className="timeline-dot"/><div><b>{v}</b><small>Visit record available in demo</small></div></div>)}</div><div className="audit-list">{audit.slice(0,4).map((a,i)=><div className="audit-row" key={i}><div><b>{a.actor}</b><small>{a.id} · {a.place}</small></div><span>{a.type}</span></div>)}</div></section>
            </div>
            <div className="right-column">
              <section className="panel"><SectionTitle eyebrow="FOLLOW-UP PLANNING" title="Next appointment"/><p className="muted">Set the patient's next review date. It will appear in their portal as a countdown.</p><label>Appointment date</label><input type="date" value={appointmentDraft || patient.appointmentDate || ""} onChange={e=>setAppointmentDraft(e.target.value)}/><label>Reason for follow-up</label><input id="appointment-reason" defaultValue={patient.appointmentReason || ""} placeholder="e.g. Review CBC result"/><button className="secondary-button full" onClick={()=>{const reason=document.getElementById("appointment-reason")?.value||"Follow-up review";setPatients(prev=>prev.map(p=>p.id===patientId?{...p,appointmentDate:appointmentDraft||p.appointmentDate,appointmentReason:reason}:p));setAppointmentDraft("");}}>Save follow-up appointment</button><div className="small-muted">Current date: {patient.appointmentDate || "Not scheduled"}</div></section>
              <section className="panel composer"><SectionTitle eyebrow="CLINICAL WORKFLOW" title="Create digital prescription"/><div className="quick-chips">{["+ Seclo 20mg","Maxpro 20mg","Napa 500mg","Alatrol 10mg"].map((m,i)=><button key={m} onClick={()=>setMedName(m.replace("+ ",""))}>{m}</button>)}</div><label>Medicine / brand name</label><input placeholder="e.g. Napa 500mg" value={medName} onChange={e=>setMedName(e.target.value)}/><div className="form-two"><div><label>Dosage & frequency</label><select value={dose} onChange={e=>setDose(e.target.value)}><option>1 tablet once daily</option><option>1 tablet twice daily</option><option>1 capsule before breakfast</option><option>As directed by clinician</option></select></div><div><label>Duration</label><select value={duration} onChange={e=>setDuration(e.target.value)}><option>3 days</option><option>5 days</option><option>7 days</option><option>14 days</option><option>30 days</option><option>As directed</option></select></div></div><label>Meal timing</label><select value={meal} onChange={e=>setMeal(e.target.value)}><option>After meal</option><option>Before meal</option><option>With meal</option><option>No meal instruction</option></select><label>Clinical reason / diagnosis (demo)</label><input placeholder="Optional note" value={diagnosis} onChange={e=>setDiagnosis(e.target.value)}/><button className="primary-button full" onClick={checkPrescription}><Plus size={17}/> Add & run safety check</button><div className="composer-note"><ShieldCheck size={15}/> Exact generic duplicates are flagged before saving.</div></section>
              <section className="panel"><SectionTitle eyebrow="PATIENT ACCESS" title="Share health identity"/><div className="share-card"><div className="share-copy"><b>Opaque QR token</b><p>QR contains a random-looking demo identifier, not readable medical details.</p><button className="text-button" onClick={()=>setModal({type:"qr"})}>Show QR card <ArrowRight size={15}/></button></div><div className="mini-qr"><QRCodeSVG value={`SHUSTHOSETU|${patient.id}|DEMO-TOKEN`} size={76}/></div></div></section>
            </div>
          </div>
        </>}
      </div>}

      {activeTab==="ocr" && <div className="module-grid">
        <section className="panel ocr-main"><SectionTitle eyebrow="PAPER-TO-DIGITAL BRIDGE" title="AI prescription OCR"/><p className="muted">Bring legacy handwritten or printed prescriptions into a structured patient record. Uncertain text must be verified by a qualified professional.</p><div className="upload-zone"><FileImage size={34}/><b>{ocrFile || "Upload a prescription image"}</b><span>JPG, PNG or WEBP · Demo processing only</span><label className="upload-button">Choose image<input type="file" accept="image/*" onChange={e=>{setOcrFile(e.target.files?.[0]?.name||"");setOcrResult(false);}} hidden/></label></div><div className="preset-row"><span>Try a demo sample:</span><button onClick={()=>{setOcrFile("Handwritten OPD slip · demo sample");setOcrResult(false);}}>Handwritten OPD slip</button><button onClick={()=>{setOcrFile("Printed clinic follow-up · demo sample");setOcrResult(false);}}>Printed follow-up</button></div><button className="primary-button" disabled={!ocrFile} onClick={runOCR}><Sparkles size={17}/> Process prescription</button>{ocrResult&&<div className="ocr-result"><div className="result-head"><CheckCircle2/><div><b>Demo extraction complete</b><small>Illustrative OCR output · clinician verification required</small></div><PillTag tone="amber">Review needed</PillTag></div><div className="ocr-extracted"><div><small>DETECTED MEDICINE</small><b>Seclo 20mg</b></div><div><small>GENERIC MATCH</small><b>Omeprazole</b></div><div><small>CONFIDENCE</small><b>82% · Demo value</b></div></div><div className="warning-box"><AlertTriangle size={17}/> Handwriting recognition and confidence are simulated. Do not use this extraction for actual treatment.</div><button className="secondary-button" onClick={()=>{setActiveTab("doctor");setMedName("Seclo 20mg");}}>Check against patient medicines</button></div>}</section>
        <aside className="panel"><SectionTitle eyebrow="PROCESS" title="Four-step workflow"/><div className="process-list">{["Image intake & quality check","Text and medicine recognition","Brand-to-generic matching","Clinician / pharmacist verification"].map((s,i)=><div className="process-step" key={s}><span>{String(i+1).padStart(2,"0")}</span><div><b>{s}</b><small>{["Image is selected locally in this demo.","Illustrative extraction pipeline.","Checks a small curated demo mapping.","No uncertain medicine is auto-approved."][i]}</small></div></div>)}</div><div className="info-box"><ShieldCheck size={18}/> OCR is a digitisation aid, not a prescriber. A human professional must verify the result.</div></aside>
      </div>}

      {activeTab==="portal" && <div className="portal-wrap">{!portalOpen?<section className="login-panel portal-login"><div className="login-icon"><HeartPulse size={26}/></div><div className="eyebrow">PERSONAL HEALTH SPACE</div><h2>Welcome to your health portal</h2><p>Access your medicines, lab trends and health identity in one place.</p><label>Health ID</label><select value={patientId} onChange={e=>setPatientId(e.target.value)}>{patients.map(p=><option key={p.id} value={p.id}>{p.name} · {p.id}</option>)}</select><label>Patient PIN</label><input type="password" value={portalPin} onChange={e=>setPortalPin(e.target.value)}/><button className="primary-button full" onClick={()=>{if(portalPin===patient.pin){setPortalOpen(true);addAudit(patient.name,patient.id,"Patient Portal","Patient signed in");}else alert("Incorrect demo PIN. Use 1234.");}}>Open my health portal <ArrowRight size={17}/></button><div className="demo-credential">Demo PIN: 1234</div></section>:<><div className="portal-head"><div><PillTag tone="green"><CheckCircle2 size={13}/> PRIVATE PATIENT PORTAL</PillTag><h2>Hello, {patient.name.split(" ")[0]}</h2><p>Your health information, organised in one place.</p></div><button className="outline-button" onClick={()=>setPortalOpen(false)}><LogOut size={15}/> Sign out</button></div><div className="followup-banner"><div><span className="eyebrow">NEXT APPOINTMENT</span><h3>{patient.appointmentDate ? new Date(`${patient.appointmentDate}T00:00:00`).toLocaleDateString(undefined,{day:"numeric",month:"long",year:"numeric"}) : "Not scheduled"}</h3><p>{patient.appointmentReason || "Please contact your clinic to confirm."}</p></div><div className="followup-count"><b>{patient.appointmentDate ? Math.max(0,Math.ceil((new Date(`${patient.appointmentDate}T00:00:00`).getTime()-new Date(new Date().toDateString()).getTime())/86400000)) : "—"}</b><span>days left</span></div></div>
      <div className="panel medicine-plan"><SectionTitle eyebrow="DAILY CARE PLAN" title="Your medicine timetable" action={<button className="secondary-button" onClick={()=>window.print()}><FileText size={15}/> Print</button>}/><p className="muted">Use the instructions on your actual prescription. This demo schedule does not replace pharmacist or doctor guidance.</p>
      <div className="table-scroll"><table className="medicine-table"><thead><tr><th>Medicine</th><th>Breakfast</th><th>Lunch</th><th>Dinner</th><th>Before / after meal</th><th>Duration</th></tr></thead><tbody>{patient.meds.map((m,i)=><tr key={i}><td><b>{m.brand}</b><small>{m.generic} · {m.dose}</small></td><td>{(m.meal||"").toLowerCase().includes("breakfast")?"✓":"—"}</td><td>{(m.dose||"").toLowerCase().includes("twice")?"✓":"—"}</td><td>{(m.meal||"").toLowerCase().includes("dinner")?"✓":"—"}</td><td>{m.meal||"As written"}</td><td>{m.duration}</td></tr>)}</tbody></table></div>
      <div className="day-tally"><b>Daily treatment tracker</b><p>Mark a day as completed after following your prescribed plan. This is a reminder only, not a dose tracker.</p><div className="day-tally-grid">{Array.from({length:14},(_,i)=><label key={i}><input type="checkbox" checked={!!completedDays[`${patient.id}-${i+1}`]} onChange={e=>setCompletedDays(v=>({...v,[`${patient.id}-${i+1}`]:e.target.checked}))}/><span>Day {i+1}</span></label>)}</div></div></div>
      <div className="portal-cards"><section className="panel"><SectionTitle eyebrow="HEALTH IDENTITY" title="Your digital health card"/><div className="health-card"><div className="health-card-top"><img src="/assets/logo.webp" alt="" className="health-logo"/><b>স্বাস্থ্য বন্ধু</b><span>HEALTH ID</span></div><h2>{patient.name}</h2><p>{patient.id}</p><div className="health-card-bottom"><span>{patient.age} years · {patient.sex}</span><span>{patient.blood}</span></div></div><button className="secondary-button" onClick={()=>setModal({type:"qr"})}><QrCode size={16}/> View QR identity card</button></section><section className="panel"><SectionTitle eyebrow="YOUR MEDICINES" title="Active medications"/>{patient.meds.map((m,i)=><div className="med-row" key={i}><div className="med-icon"><Pill/></div><div className="med-info"><b>{m.brand}</b><span>{m.generic} · {m.purpose}</span><small>{m.dose}</small></div></div>)}</section><section className="panel"><SectionTitle eyebrow="TEST RESULTS" title="Latest lab information"/><div className="lab-big"><div><small>{patient.labs[0].name}</small><b>{patient.labs[0].value} <small>{patient.labs[0].unit}</small></b><span>Previous result: {patient.labs[0].previous}</span></div><Activity size={35}/></div><div className="warning-box"><AlertTriangle size={16}/> Discuss results with your doctor. This portal does not provide a diagnosis.</div></section><section className="panel"><SectionTitle eyebrow="PRIVACY CONTROLS" title="Your access history"/><div className="privacy-setting"><div><b>Mask name on public kiosk</b><small>Show a partially hidden name before PIN entry.</small></div><button className={kioskMask?"toggle on":"toggle"} onClick={()=>setKioskMask(v=>!v)}><i/></button></div>{audit.slice(0,5).map((a,i)=><div className="audit-row" key={i}><div><b>{a.actor}</b><small>{a.id} · {a.place}</small></div><span>{a.type}</span></div>)}</section></div></>}</div>}
    </main>
    <footer className="footer"><div><b>স্বাস্থ্য বন্ধু</b> · One Identity. Connected Care.</div><div>Made by <b>Ahnaf Sadeed</b> <span>·</span> © 2026 All rights reserved to Ahnaf Sadeed.</div></footer>

    {modal && <div className="modal-backdrop" onClick={()=>setModal(null)}><div className="modal" onClick={e=>e.stopPropagation()}>
      <IconButton className="modal-close" onClick={()=>setModal(null)}><X/></IconButton>
      {modal.type==="duplicate"&&<><div className="modal-symbol danger"><AlertTriangle/></div><PillTag tone="red">EXACT GENERIC DUPLICATE</PillTag><h2>Potential duplicate medicine</h2><p>The new medicine contains the same generic ingredient as an active medicine in this patient's record.</p><div className="comparison"><div><small>EXISTING MEDICINE</small><b>{modal.existing.brand}</b><span>{modal.existing.generic}</span><small>{modal.existing.hospital}</small></div><ArrowRight/><div><small>NEW PRESCRIPTION</small><b>{modal.incoming.brand}</b><span>{modal.incoming.generic}</span><small>Current clinician</small></div></div><div className="warning-box"><Shield size={17}/> Review the complete clinical context. This alert supports clinician judgement and does not replace it.</div><div className="modal-actions"><button className="outline-button" onClick={()=>setModal(null)}>Remove new entry</button><button className="danger-button" onClick={replaceMedication}>Replace existing (demo)</button><button className="text-button" onClick={()=>commitMedication(modal.incoming)}>Clinical override (demo)</button></div></>}
      {modal.type==="caution"&&<><div className="modal-symbol amber"><AlertTriangle/></div><PillTag tone="amber">SAME-CLASS CAUTION</PillTag><h2>Review therapeutic overlap</h2><p>{modal.incoming.brand} ({modal.incoming.generic}) may overlap with a medicine in the same therapeutic class. Confirm clinical suitability before proceeding.</p><div className="modal-actions"><button className="outline-button" onClick={()=>setModal(null)}>Cancel</button><button className="primary-button" onClick={()=>commitMedication(modal.incoming)}>Continue in demo</button></div></>}
      {modal.type==="qr"&&<><div className="modal-symbol"><QrCode/></div><PillTag tone="green">OPAQUE DEMO TOKEN</PillTag><h2>Digital health identity</h2><p>This QR is a demo token. It does not encode the patient's medicines, diagnoses or test results.</p><div className="qr-card"><QRCodeSVG value={`SHUSTHOSETU|${patient.id}|DEMO-TOKEN`} size={190} level="H"/><b>{patient.name}</b><span>{patient.id}</span></div><button className="primary-button full" onClick={()=>{setModal(null);setActiveTab("kiosk");startKioskScan();}}>Try kiosk scan <ArrowRight size={17}/></button></>}
    </div></div>}
    {showEaster&&<div className="modal-backdrop" onClick={()=>setShowEaster(false)}><div className="modal easter-modal" onClick={e=>e.stopPropagation()}><IconButton className="modal-close" onClick={()=>setShowEaster(false)}><X/></IconButton><div className="modal-symbol"><Sparkles/></div><div className="eyebrow">A SMALL HUMAN TOUCH</div><h2>Behind every innovation, there are people.</h2><p>A little hidden corner dedicated to the names that inspired this journey.</p><div className="name-cloud">{["Ahnaf Sadeed","Farhana","Sakin","Sumaita Soha","Sanzida Afrin","Salah Al Din"].map(n=><span key={n}>{n}</span>)}</div><small className="small-muted">A little easter egg, tucked away with care.</small><button className="primary-button full" onClick={()=>setShowEaster(false)}>Back to স্বাস্থ্য বন্ধু</button></div></div>}
  </div>;
}
