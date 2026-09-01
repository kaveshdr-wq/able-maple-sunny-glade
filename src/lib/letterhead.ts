import { DOCTOR } from "@/lib/clinic";

export type LetterheadInput = {
  type: "mc" | "referral" | "summary";
  name: string;
  ic: string;
  dob: string;
  gender: string;
  dateOfExam: string;
  diagnosis: string;
  restFrom: string;
  restTo: string;
  notes: string;
  refTo: string;
  refReason: string;
  refUrgency: string;
  sumComplaint: string;
  sumAssessment: string;
  sumPlan: string;
  signature: string;
};

function fmt(d: string) {
  if (!d) return "—";
  const date = new Date(d);
  if (Number.isNaN(date.getTime())) return d;
  return date.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
}

export function openLetterhead(data: LetterheadInput) {
  const titles = {
    mc: "MEDICAL CERTIFICATE",
    referral: "REFERRAL LETTER",
    summary: "CONSULTATION SUMMARY",
  };
  const subtitles = {
    mc: "Certificate of Fitness for Work / Sick Leave",
    referral: "Referral for Specialist / Further Care",
    summary: "Clinical Summary for Patient Records",
  };
  let body = "";
  if (data.type === "mc") {
    body = `
      <div class="section"><div class="section-title">Patient</div>
        <div class="row"><span class="label">Name</span><span class="value">${esc(data.name)}</span></div>
        <div class="row"><span class="label">IC / Passport</span><span class="value">${esc(data.ic)}</span></div>
        <div class="row"><span class="label">Date of birth</span><span class="value">${esc(data.dob) || "—"}</span></div>
        <div class="row"><span class="label">Gender</span><span class="value">${esc(data.gender) || "—"}</span></div>
        <div class="row"><span class="label">Consultation date</span><span class="value">${fmt(data.dateOfExam)}</span></div>
      </div>
      <div class="section"><div class="section-title">Findings</div>
        <div class="box"><strong>Diagnosis.</strong> ${esc(data.diagnosis)}</div>
        <p class="rest">Recommended rest: ${fmt(data.restFrom)} — ${fmt(data.restTo)}</p>
      </div>
      <div class="section"><div class="section-title">Notes</div><p class="notes">${esc(data.notes) || "None"}</p></div>`;
  } else if (data.type === "referral") {
    body = `
      <div class="section"><div class="section-title">Patient</div>
        <div class="row"><span class="label">Name</span><span class="value">${esc(data.name)}</span></div>
        <div class="row"><span class="label">IC / Passport</span><span class="value">${esc(data.ic)}</span></div>
        <div class="row"><span class="label">Consultation date</span><span class="value">${fmt(data.dateOfExam)}</span></div>
      </div>
      <div class="section"><div class="section-title">Referral</div>
        <div class="row"><span class="label">To</span><span class="value">${esc(data.refTo)}</span></div>
        <div class="row"><span class="label">Urgency</span><span class="value">${esc(data.refUrgency)}</span></div>
        <div class="box"><strong>Reason.</strong> ${esc(data.refReason)}</div>
      </div>`;
  } else {
    body = `
      <div class="section"><div class="section-title">Patient</div>
        <div class="row"><span class="label">Name</span><span class="value">${esc(data.name)}</span></div>
        <div class="row"><span class="label">IC / Passport</span><span class="value">${esc(data.ic)}</span></div>
        <div class="row"><span class="label">Consultation date</span><span class="value">${fmt(data.dateOfExam)}</span></div>
      </div>
      <div class="section"><div class="section-title">Summary</div>
        <p class="notes"><strong>Presenting complaint.</strong><br>${esc(data.sumComplaint) || "—"}</p>
        <p class="notes"><strong>Assessment.</strong><br>${esc(data.sumAssessment) || "—"}</p>
        <p class="notes"><strong>Plan.</strong><br>${esc(data.sumPlan) || "—"}</p>
      </div>`;
  }

  const disclaimers = {
    mc: `This medical certificate is issued following clinical assessment and is valid for the stated period only.
      <strong>MMC guidance:</strong> medical sick certificates are generally not issued solely on the basis of teleconsultation without an appropriate prior physical examination where clinically required.`,
    referral: `This referral is based on clinical assessment. It does not guarantee an appointment at the receiving facility. Confidential — intended for the named recipient only.`,
    summary: `This summary is for the patient's records and continuity of care. Virtual consultations have inherent limitations; in-person assessment may be required.`,
  };

  const sig = data.signature
    ? `<img src="${data.signature}" alt="Signature" style="max-height:70px;max-width:200px;display:block;margin-bottom:4px">`
    : `<div style="height:48px;border-bottom:1px solid #1b1712;width:180px;margin-bottom:4px"></div>`;

  const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><title>${titles[data.type]} — ${esc(data.name)}</title>
<style>
  @import url('https://fonts.googleapis.com/css2?family=Newsreader:opsz,wght@6..72,500;6..72,600&family=Sora:wght@400;500;600&display=swap');
  *{box-sizing:border-box;margin:0;padding:0}
  body{font-family:Sora,system-ui,sans-serif;background:#f2eee4;color:#1b1712;padding:32px}
  .sheet{max-width:720px;margin:0 auto;background:#faf8f3;border:1px solid #d8d0c2;position:relative;overflow:hidden}
  .bar{height:6px;background:#164f42}
  .brand{display:flex;justify-content:space-between;padding:28px 40px 16px;border-bottom:1px solid #d8d0c2}
  .brand h1{font-family:Newsreader,Georgia,serif;font-size:28px;font-weight:600}
  .tag{font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:#6e675c;margin-top:4px}
  .right{text-align:right;font-size:11px;color:#6e675c;line-height:1.55}
  .right strong{color:#1b1712;font-size:12px}
  .doc-title{text-align:center;padding:28px 40px 8px}
  .doc-title h2{font-family:Newsreader,Georgia,serif;font-size:20px;letter-spacing:.18em}
  .sub{font-size:12px;color:#6e675c;margin-top:6px}
  .content{padding:8px 40px 32px}
  .section{margin:18px 0}
  .section-title{font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:#164f42;font-weight:600;border-bottom:1px solid #d8d0c2;padding-bottom:4px;margin-bottom:10px}
  .row{display:flex;margin-bottom:6px;font-size:13.5px}
  .label{width:160px;color:#6e675c;flex-shrink:0}
  .value{font-weight:600}
  .box{background:#eef4f1;padding:12px 16px;border-left:3px solid #164f42;margin:10px 0;font-size:14px}
  .notes,.rest{font-size:13.5px;line-height:1.55;white-space:pre-wrap;margin-top:8px}
  .foot{display:flex;justify-content:space-between;align-items:flex-end;margin-top:28px;padding-top:18px;border-top:1px solid #d8d0c2}
  .disclaimer{margin-top:22px;padding:14px;background:#f2eee4;font-size:10.5px;color:#6e675c;line-height:1.55}
  .wm{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%) rotate(-28deg);font-size:72px;color:rgba(22,79,66,.05);font-weight:700;font-family:Newsreader,serif;pointer-events:none;letter-spacing:4px}
  .actions{text-align:center;margin-top:20px}
  .actions button{padding:12px 22px;border:0;border-radius:999px;font:600 14px Sora,sans-serif;cursor:pointer;margin:0 6px}
  .print{background:#164f42;color:#f4f0e6}
  .close{background:#1b1712;color:#f4f0e6}
  @media print{body{padding:0;background:#fff}.actions{display:none}.sheet{border:none}}
</style></head><body>
<div class="sheet">
  <div class="bar"></div>
  <div class="wm">KAVESHMED</div>
  <div class="brand">
    <div><h1>KaveshMed</h1><div class="tag">Personal virtual clinic</div></div>
    <div class="right"><strong>${DOCTOR.fullName}</strong><br>MMC Full Registration No. ${DOCTOR.mmcNo}<br>${DOCTOR.qualification}<br>${DOCTOR.address}</div>
  </div>
  <div class="doc-title"><h2>${titles[data.type]}</h2><div class="sub">${subtitles[data.type]}</div></div>
  <div class="content">
    ${body}
    <div class="foot">
      <div class="sub">Issued ${fmt(new Date().toISOString())}</div>
      <div style="text-align:right">${sig}
        <div style="font-weight:700;font-size:14px">${DOCTOR.fullName}</div>
        <div class="sub">MMC ${DOCTOR.mmcNo}</div>
      </div>
    </div>
    <div class="disclaimer">${disclaimers[data.type]}</div>
  </div>
</div>
<div class="actions">
  <button class="print" onclick="window.print()">Print / Save PDF</button>
</div>
</body></html>`;

  const win = window.open("", "_blank", "width=820,height=720,scrollbars=yes");
  if (!win) throw new Error("Please allow pop-ups to view the document");
  win.document.write(html);
  win.document.close();
}

function esc(s: string) {
  const amp = String.fromCharCode(38);
  return s
    .replaceAll("&", `${amp}amp;`)
    .replaceAll("<", `${amp}lt;`)
    .replaceAll(">", `${amp}gt;`)
    .replaceAll('"', `${amp}quot;`);
}
