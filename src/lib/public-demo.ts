// Public portfolio preview. All records here are fictional and all responses
// are generated locally. No credentials, personal records or files are sent.
import { toast } from "sonner";

export const PUBLIC_DEMO = true;
export const DEMO_MESSAGE = "Public demo — backend is not connected. No changes were saved.";
export function demoBlocked(message = DEMO_MESSAGE) {
  if (!PUBLIC_DEMO) return false;
  toast.info(message);
  return true;
}

export function demoRole(path: string): "patient" | "doctor" | "caregiver" {
  if (path.startsWith("/doctor")) return "doctor";
  if (path.startsWith("/caregiver")) return "caregiver";
  return "patient";
}

// Fictional Indian identities. example.com is a reserved example domain;
// these addresses are illustrative and are not real patient contact details.
export const DEMO_PROFILES = {
  patient: {
    id: "101",
    name: "Rajesh Sharma",
    displayName: "Rajesh Sharma",
    email: "rajesh.sharma@example.com",
    role: "patient",
  },
  doctor: {
    id: "201",
    name: "Nisha Kulkarni",
    displayName: "Dr. Nisha Kulkarni",
    email: "nisha.kulkarni@example.com",
    role: "doctor",
  },
  caregiver: {
    id: "301",
    name: "Kavita Sharma",
    displayName: "Kavita Sharma",
    email: "kavita.sharma@example.com",
    role: "caregiver",
  },
} as const;

const patients = [
  { id: DEMO_PROFILES.patient.id, name: DEMO_PROFILES.patient.name, email: DEMO_PROFILES.patient.email, adherence: 92, at_risk: false, missed_today: 0 },
  { id: "102", name: "Anjali Rao", email: "anjali.rao@example.com", adherence: 64, at_risk: true, missed_today: 2 },
  { id: "103", name: "Vikram Patel", email: "vikram.patel@example.com", adherence: 78, at_risk: false, missed_today: 1 },
  { id: "104", name: "Meera Iyer", email: "meera.iyer@example.com", adherence: 55, at_risk: true, missed_today: 2 },
];

// Stable fixture: duration_days is display metadata, never an expiration rule.
// Active/inactive status is fixed and no record is removed as time passes.
const meds = [
  { id: 1, name: "Metformin", strength: "500 mg", dosage_timing: "morning, night", custom_times: "08:00,20:00", duration_days: 30, before_meal: false, notes: "Fictional demo record", source: "ocr", is_active: true },
  { id: 2, name: "Atorvastatin", strength: "10 mg", dosage_timing: "night", custom_times: "20:00", duration_days: 90, before_meal: false, notes: "", source: "manual", is_active: true },
  { id: 3, name: "Vitamin D3", strength: "60,000 IU", dosage_timing: "morning", custom_times: "08:00", duration_days: 7, before_meal: false, notes: "", source: "manual", is_active: false },
  { id: 4, name: "Telmisartan", strength: "40 mg", dosage_timing: "evening", custom_times: "18:00", duration_days: 30, before_meal: false, notes: "", source: "manual", is_active: true },
];
const iso = (minutes: number) => new Date(Date.now() + minutes * 60_000).toISOString();

// Generate dates relative to the visit rather than aging the fixture permanently.
// The completed medication stays visible in Inactive and All, not auto-deleted.
function medicationRows() {
  return meds.map(m => ({
    ...m,
    created_at: iso(-1440 * (m.is_active ? 7 : 30)),
  }));
}

// This preview uses the fictional medication fixtures; no actual OCR is run.
export function demoPrescriptionExtraction() {
  return meds.slice(0, 2).map(m => ({
    name: m.name,
    strength: m.strength,
    dosage_timing: m.dosage_timing,
    duration_days: m.duration_days,
    before_meal: m.before_meal,
    notes: "Illustrative data only — not a prescription or medical advice.",
  }));
}
const weekly = () => [100, 80, 100, 60, 100, 90, 75].map((adherence, i) => {
  const date = new Date(Date.now() - (6-i) * 86400000);
  return { day: date.toLocaleDateString("en", { weekday: "short" }), date: date.toISOString().slice(0,10), adherence, total: 4, taken: Math.round(adherence * 4 / 100) };
});
function reminders() {
  return [
    { id: "1", log_id: 1, medicine_name: meds[0].name, strength: meds[0].strength, scheduled_time: iso(-180), status: "taken", before_meal: false },
    { id: "2", log_id: 2, medicine_name: meds[1].name, strength: meds[1].strength, scheduled_time: iso(-90), status: "taken", before_meal: false },
    { id: "3", log_id: 3, medicine_name: meds[0].name, strength: meds[0].strength, scheduled_time: iso(-30), status: "taken", before_meal: false },
    { id: "4", log_id: 4, medicine_name: meds[3].name, strength: meds[3].strength, scheduled_time: iso(-5), status: "pending", before_meal: false, risk_level: "medium", miss_probability: 0.42, early_by_minutes: 10, ml_reasoning: "Illustrative adaptive reminder", should_repeat_reminder: true },
    { id: "5", log_id: 5, medicine_name: meds[1].name, strength: meds[1].strength, scheduled_time: iso(90), status: "pending", before_meal: false },
  ];
}
function alerts() {
  return [
    { id: 1, patient_id: 102, patient_name: patients[1].name, medication_name: meds[0].name, message: "Missed medication dose", is_read: false, created_at: iso(-40), severity: "high" },
    { id: 2, patient_id: 104, patient_name: patients[3].name, medication_name: meds[3].name, message: "Adherence below target", is_read: false, created_at: iso(-90), severity: "medium" },
  ];
}
function response(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: { "Content-Type": "application/json" } });
}

/** Keep the original API response shape; explicitly block all writes and unknown endpoints. */
export async function apiFetch(url: string, init?: RequestInit): Promise<Response> {
  if (!PUBLIC_DEMO) return fetch(url, init);
  if ((init?.method ?? "GET").toUpperCase() !== "GET") return response({ detail: DEMO_MESSAGE }, 503);
  const parsed = new URL(url, "https://demo.invalid");
  const path = parsed.pathname.replace(/\/$/, "");
  const logs = reminders();
  if (path === "/api/v1/patient/dashboard") return response({
    user: { ...DEMO_PROFILES.patient, current_streak: 12, recovery_score: 1250, adherence_momentum: "positive", streak_status: "active" },
    today_summary: { taken: 3, total: 5, adherence_pct: 60 },
    todays_schedule: logs, weekly_breakdown: weekly(), total_medicines: meds.filter(m => m.is_active).length,
  });
  if (path === "/api/v1/doctor/dashboard") return response({
    doctor: { ...DEMO_PROFILES.doctor }, summary: { at_risk_patients: 2, overall_adherence: 72, active_alerts: 2 }, patients, alerts: alerts(),
  });
  if (path === "/api/v1/caregiver/patients") return response(patients.slice(0,3));
  if (path === "/api/v1/doctor/my-alerts") return response(alerts());
  if (path === "/api/v1/caregiver/my-alerts") {
    const linkedIds = new Set(patients.slice(0, 3).map(p => p.id));
    return response(alerts().filter(a => linkedIds.has(String(a.patient_id))));
  }
  if (path === "/api/v1/medications") return response(medicationRows());
  if (path === "/api/v1/reminders/today") return response(logs);
  if (path === "/api/v1/reminders/upcoming") return response(logs.filter(r => r.status === "pending" && new Date(r.scheduled_time).getTime() > Date.now()).map(r=>({...r,minutes_until:90})));
  if (path === "/api/v1/reminders/history") {
    const days = Math.min(30, Math.max(1, Number(parsed.searchParams.get("days")) || 7));
    return response(Array.from({length:days}, (_,i) => logs.slice(0,3).map((r,j) => ({
      ...r, log_id: 100 + i*3+j, scheduled_time: iso(-(i+1)*1440-j*120),
      status: (i+j)%5===0 ? "missed" : "taken", action_time: (i+j)%5===0 ? null : iso(-(i+1)*1440-j*120+5),
    }))).flat());
  }
  const detail = path.match(/^\/api\/v1\/(doctor|caregiver)\/patients\/([^/]+)\/(adherence|medications|reminders|missed-alerts)$/);
  if (detail) {
    const patient = patients.find(p=>p.id===detail[2]);
    if (!patient) return response({detail:"Patient not found in the demo"},404);
    switch (detail[3]) {
      case "adherence": return response({today_adherence:patient.adherence,weekly:weekly(),weekly_breakdown:weekly()});
      case "medications": return response(medicationRows());
      case "reminders": return response(logs);
      case "missed-alerts": return response([{id:"1",medicine_name:meds[0].name,consecutive_missed:2,risk_level:"medium",last_missed_at:iso(-180),message:"Illustrative missed dose alert"}]);
    }
  }
  return response({ detail: DEMO_MESSAGE }, 503);
}
