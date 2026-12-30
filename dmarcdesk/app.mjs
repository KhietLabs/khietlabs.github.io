const PUBLISHER_PUBLIC_HEX =
  "9b3a28ccb69db56baa301640fd9b691bbdb91ef96e3f58019df3c7dc3d1a0715";
const FREE_DOMAIN_LIMIT = 2;

const I18N = {
  unlockPro: ["🔑 Load Pro License ($59)", "🔑 Nạp giấy phép Pro ($59)"],
  heroTitle: [
    "Compare two DMARC periods & export isolated client briefs — 100% in your browser.",
    "Đối chiếu 2 kỳ báo cáo DMARC & xuất hồ sơ tách biệt từng khách — 100% ngay tại máy.",
  ],
  heroSub: [
    "Drop RFC 7489 / 9990 aggregate XML or .xml.gz reports. Zero mailbox access, zero DNS changes, zero bytes uploaded. Distinguishes raw 3rd-party SPF/DKIM passes from true DMARC alignment and blocks cross-client data leaks.",
    "Thả tệp báo cáo DMARC (.xml hoặc .xml.gz). Không cần quyền hộp thư, không tải dữ liệu lên mạng. Tự phân tách SPF/DKIM thô với kết quả căn chỉnh RFC 9989 và chặn tuyệt đối lỗi lẫn dữ liệu giữa các khách hàng.",
  ],
  loadSample: [
    "⚡ Load 3-Client MSP Sample (Period A → B)",
    "⚡ Nạp dữ liệu mẫu 3 khách hàng MSP (Kỳ A → Kỳ B)",
  ],
  clearAll: ["Clear Workspace", "Xóa phiên"],
  periodATitle: ["Period A · Baseline Reports", "Kỳ A · Báo cáo mốc ban đầu"],
  periodAHint: ["Before DNS/DKIM change (.xml or .gz)", "Trước khi sửa DNS/DKIM (.xml hoặc .gz)"],
  periodBTitle: ["Period B · Current Reports", "Kỳ B · Báo cáo kỳ hiện tại"],
  periodBHint: ["After DNS/DKIM change (.xml or .gz)", "Sau khi sửa DNS/DKIM (.xml hoặc .gz)"],
  mapTitle: ["MSP Domain → Client Map", "Bản đồ Tên miền → Khách hàng MSP"],
  isolationTag: ["Tenant Isolation Gate ON", "Chống lẫn dữ liệu BẬT"],
  kpiClients: ["MSP Clients", "Khách hàng MSP"],
  kpiDomains: ["Domains Audited", "Tên miền kiểm toán"],
  kpiMessages: ["Period B Messages", "Tổng thư Kỳ B"],
  kpiMisaligned: ["Unaligned 3rd-Party ESP Msgs", "Thư ESP đạt thô nhưng lệch căn chỉnh"],
};

const $ = (id) => document.getElementById(id);
let lang = "en";
let proGrant = null;
let rawReportsA = [];
let rawReportsB = [];

function makeXml(org, id, dom, p, rows) {
  const rec = rows
    .map(
      (r) => `<record>
    <row><source_ip>${r.ip}</source_ip><count>${r.count}</count>
      <policy_evaluated><disposition>${p}</disposition><dkim>${r.edkim}</dkim><spf>${r.espf}</spf></policy_evaluated>
    </row>
    <identifiers><header_from>${dom}</header_from></identifiers>
    <auth_results>
      <dkim><domain>${r.rdkim || dom}</domain><result>${r.rdkim ? "pass" : "fail"}</result></dkim>
      <spf><domain>${r.rspf || dom}</domain><result>${r.rspf ? "pass" : "fail"}</result></spf>
    </auth_results>
  </record>`,
    )
    .join("");
  return `<?xml version="1.0" encoding="UTF-8"?><feedback>
    <report_metadata><org_name>${org}</org_name><report_id>${id}</report_id><date_range><begin>1798000000</begin><end>1798086400</end></date_range></report_metadata>
    <policy_published><domain>${dom}</domain><adkim>r</adkim><aspf>r</aspf><p>${p}</p><pct>100</pct></policy_published>
    ${rec}
  </feedback>`;
}

function parseDmarcXml(xmlText, sourceName) {
  if (/<!DOCTYPE|<!ENTITY/i.test(xmlText.slice(0, 8192))) {
    throw new Error(`${sourceName}: XML DOCTYPE/ENTITY forbidden (XXE guard)`);
  }
  const doc = new DOMParser().parseFromString(xmlText, "application/xml");
  if (doc.querySelector("parsererror")) {
    throw new Error(`${sourceName}: Malformed XML`);
  }
  const txt = (parent, tag, def = "") =>
    parent?.getElementsByTagName(tag)?.[0]?.textContent?.trim() || def;
  const meta = doc.getElementsByTagName("report_metadata")[0];
  const pol = doc.getElementsByTagName("policy_published")[0];
  const org = txt(meta, "org_name", "unknown");
  const reportId = txt(meta, "report_id");
  const domain = txt(pol, "domain").toLowerCase().replace(/\.$/, "");
  const policyP = txt(pol, "p", "none").toLowerCase();
  if (!reportId || !domain) throw new Error(`${sourceName}: Missing report_id or domain`);

  const rows = [];
  for (const rec of doc.getElementsByTagName("record")) {
    const rowEl = rec.getElementsByTagName("row")[0];
    const peEl = rowEl?.getElementsByTagName("policy_evaluated")[0];
    const idEl = rec.getElementsByTagName("identifiers")[0];
    const arEl = rec.getElementsByTagName("auth_results")[0];
    const count = Math.max(0, parseInt(txt(rowEl, "count", "0"), 10) || 0);
    if (!count) continue;
    const edkim = txt(peEl, "dkim", "fail").toLowerCase();
    const espf = txt(peEl, "spf", "fail").toLowerCase();
    const hfrom = txt(idEl, "header_from", domain).toLowerCase().replace(/\.$/, "");
    let rawDkim = false,
      rawSpf = false;
    const footprints = [];
    if (arEl) {
      for (const ch of arEl.children) {
        const k = ch.localName;
        const d = txt(ch, "domain").toLowerCase().replace(/\.$/, "");
        const r = txt(ch, "result").toLowerCase();
        if (d) footprints.push(`${k}:${d}=${r}`);
        if (k === "dkim" && r === "pass") rawDkim = true;
        if (k === "spf" && r === "pass") rawSpf = true;
      }
    }
    const aligned = edkim === "pass" || espf === "pass";
    const cls = aligned ? "aligned_pass" : rawDkim || rawSpf ? "misaligned_raw_pass" : "hard_fail";
    rows.push({
      ip: txt(rowEl, "source_ip", "0.0.0.0"),
      count,
      hfrom,
      cls,
      footprints: footprints.sort().join("; ") || "none",
    });
  }
  const sig = JSON.stringify(
    rows.map((r) => [r.ip, r.count, r.cls, r.hfrom, r.footprints]).sort(),
  );
  return { sourceName, org, reportId, domain, policyP, rows, sig };
}

function dedup(reports) {
  const seen = new Map();
  const accepted = [],
    dups = [],
    conflicts = [];
  for (const r of reports) {
    const k = `${r.org.toLowerCase()}|${r.reportId}|${r.domain}`;
    if (!seen.has(k)) {
      seen.set(k, r);
      accepted.push(r);
    } else if (seen.get(k).sig === r.sig) {
      dups.push(`${r.sourceName} (exact duplicate of ${seen.get(k).sourceName}, ID ${r.reportId})`);
    } else {
      conflicts.push(
        `Integrity Conflict on Report ID ${r.reportId} (${r.org} / ${r.domain}): ${seen.get(k).sourceName} vs ${r.sourceName} have different counts!`,
      );
    }
  }
  return { accepted, dups, conflicts };
}

function summarize(reports) {
  let total = 0,
    aligned = 0,
    misaligned = 0,
    hardFail = 0;
  const byIp = new Map();
  for (const rep of reports) {
    for (const r of rep.rows) {
      total += r.count;
      if (r.cls === "aligned_pass") aligned += r.count;
      else if (r.cls === "misaligned_raw_pass") misaligned += r.count;
      else hardFail += r.count;
      if (!byIp.has(r.ip)) {
        byIp.set(r.ip, {
          ip: r.ip,
          total: 0,
          aligned_pass: 0,
          misaligned_raw_pass: 0,
          hard_fail: 0,
          hfrom: r.hfrom,
          auth: new Set(),
        });
      }
      const s = byIp.get(r.ip);
      s.total += r.count;
      s[r.cls] += r.count;
      s.auth.add(r.footprints);
    }
  }
  const passRate = total ? Math.round((aligned / total) * 1000) / 10 : 0;
  const sources = [...byIp.values()]
    .map((s) => ({ ...s, authText: [...s.auth].join(" | ") }))
    .sort((a, b) => b.misaligned_raw_pass - a.misaligned_raw_pass || b.hard_fail - a.hard_fail || b.total - a.total);
  return { total, aligned, misaligned, hardFail, passRate, sources };
}

function parseMap(text) {
  const m = new Map();
  for (const line of text.split(/\r?\n/)) {
    const idx = line.indexOf("=");
    if (idx > 0) {
      const d = line.slice(0, idx).trim().toLowerCase().replace(/\.$/, "");
      const c = line.slice(idx + 1).trim();
      if (d && c) m.set(d, c);
    }
  }
  return m;
}

function resolveClient(dom, cmap) {
  if (cmap.has(dom)) return cmap.get(dom);
  const parts = dom.split(".");
  for (let i = 1; i < parts.length - 1; i++) {
    const p = parts.slice(i).join(".");
    if (cmap.has(p)) return cmap.get(p);
  }
  return dom;
}

function verdictFor(pb) {
  if (pb.total < 20)
    return ["LOW_VOLUME", "Volume < 20 messages in Period B — collect more reports before tightening policy."];
  if (pb.misaligned > 0)
    return [
      "FIX_ALIGNMENT",
      `${pb.misaligned} messages passed raw SPF/DKIM on a 3rd-party ESP domain but FAILED RFC 9989 alignment. Align custom DKIM/Return-Path before setting p=quarantine/reject.`,
    ];
  if (pb.passRate >= 98)
    return [
      "READY_ENFORCE",
      `${pb.passRate}% DMARC aligned pass with 0 unaligned 3rd-party senders. Safe to advance policy enforcement.`,
    ];
  return [
    "INVESTIGATE_FAILURES",
    `Aligned pass rate is ${pb.passRate}% (${pb.hardFail} unauthenticated messages). Review unknown IPs before enforcement.`,
  ];
}

function assertTenantIsolation(clientName, ownDomains, allDomains, payloadText) {
  for (const d of allDomains) {
    if (ownDomains.has(d)) continue;
    if (payloadText.toLowerCase().includes(d.toLowerCase())) {
      throw new Error(`Cross-tenant leak blocked: ${d} found in ${clientName} export`);
    }
  }
}

function exportClientFile(clientObj, allDomains, kind) {
  const own = new Set(clientObj.domains);
  const slug = clientObj.client.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  if (kind === "csv") {
    const lines = [
      "client,source_ip,header_from,total_messages,aligned_pass,misaligned_raw_pass,hard_fail,new_in_period_b,raw_auth_domains",
      ...clientObj.pb.sources.map((s) =>
        [
          `"${clientObj.client.replace(/"/g, '""')}"`,
          s.ip,
          s.hfrom,
          s.total,
          s.aligned_pass,
          s.misaligned_raw_pass,
          s.hard_fail,
          clientObj.newIps.has(s.ip) ? "yes" : "no",
          `"${s.authText.replace(/"/g, '""')}"`,
        ].join(","),
      ),
    ].join("\n");
    assertTenantIsolation(clientObj.client, own, allDomains, lines);
    downloadBlob(lines, `${slug}-dmarc-sources.csv`, "text/csv;charset=utf-8");
  } else {
    const rowsHtml = clientObj.pb.sources
      .map(
        (s) =>
          `<tr><td><code>${s.ip}</code>${clientObj.newIps.has(s.ip) ? " [NEW]" : ""}</td><td>${s.hfrom}</td><td>${s.total}</td><td>${s.aligned_pass}</td><td>${s.misaligned_raw_pass}</td><td>${s.hard_fail}</td><td>${s.authText}</td></tr>`,
      )
      .join("");
    const doc = `<!doctype html><html><head><meta charset="utf-8"><title>DMARC Change Brief - ${clientObj.client}</title>
    <style>body{font:14px/1.5 system-ui,sans-serif;max-width:960px;margin:32px auto;color:#0b262a}table{width:100%;border-collapse:collapse}th,td{padding:8px;border-bottom:1px solid #ddd;text-align:left}th{background:#f1f7f5}</style></head>
    <body><h1>${clientObj.client} — DMARC Alignment Change Brief</h1>
    <p><strong>Domains:</strong> ${clientObj.domains.join(", ")} | <strong>Verdict:</strong> ${clientObj.verdict}</p>
    <p>${clientObj.verdictNote}</p>
    <p><strong>Period A → Period B Aligned Pass:</strong> ${clientObj.pa.passRate}% → ${clientObj.pb.passRate}% (${clientObj.delta >= 0 ? "+" : ""}${clientObj.delta}%)</p>
    <table><thead><tr><th>Source IP</th><th>Header-From</th><th>Msgs</th><th>Aligned Pass</th><th>Raw Pass / Unaligned</th><th>Hard Fail</th><th>Raw Auth</th></tr></thead><tbody>${rowsHtml}</tbody></table>
    <p><small>Generated locally by KhietLabs DMARC Desk v1.0.0 · Zero Cross-Tenant Contamination Verified</small></p></body></html>`;
    assertTenantIsolation(clientObj.client, own, allDomains, doc);
    downloadBlob(doc, `${slug}-dmarc-brief.html`, "text/html;charset=utf-8");
  }
}

function downloadBlob(content, filename, mime) {
  const url = URL.createObjectURL(new Blob([content], { type: mime }));
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
}

function render() {
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i]").forEach((el) => {
    const k = el.dataset.i;
    if (I18N[k]) el.textContent = I18N[k][lang === "vi" ? 1 : 0];
  });
  $("countA").textContent = `${rawReportsA.length} files`;
  $("countB").textContent = `${rawReportsB.length} files`;
  $("tierBadge").dataset.pro = String(Boolean(proGrant));
  $("tierBadge").textContent = proGrant
    ? `✓ Pro Licensed · ${proGrant.customer} (${proGrant.seats} seats)`
    : lang === "vi"
      ? "Bản Miễn phí (1 Khách · 2 Tên miền)"
      : "Free Tier (1 Client · 2 Domains)";

  const bA = dedup(rawReportsA);
  const bB = dedup(rawReportsB);
  const cmap = parseMap($("clientMap").value);
  const allDomains = [...new Set([...bA.accepted, ...bB.accepted].map((r) => r.domain))].sort();
  const byClient = new Map();
  for (const d of allDomains) {
    const c = resolveClient(d, cmap);
    if (!byClient.has(c)) byClient.set(c, []);
    byClient.get(c).push(d);
  }

  const alertsEl = $("alerts");
  alertsEl.replaceChildren();
  for (const cmsg of [...bA.conflicts, ...bB.conflicts]) {
    const div = document.createElement("div");
    div.className = "alert-row alert-conflict";
    div.textContent = "⛔ " + cmsg;
    alertsEl.append(div);
  }
  const allDups = [...bA.dups, ...bB.dups];
  if (allDups.length) {
    const div = document.createElement("div");
    div.className = "alert-row alert-warn";
    div.textContent = `⚠ Deduplicated ${allDups.length} duplicate XML report(s) without double-counting: ${allDups.join(" · ")}`;
    alertsEl.append(div);
  }

  let totalMsgsB = 0,
    totalMisalignedB = 0;
  const clientCards = [];
  for (const [cname, doms] of [...byClient.entries()].sort((a, b) => a[0].localeCompare(b[0]))) {
    const pa = summarize(bA.accepted.filter((r) => doms.includes(r.domain)));
    const pb = summarize(bB.accepted.filter((r) => doms.includes(r.domain)));
    totalMsgsB += pb.total;
    totalMisalignedB += pb.misaligned;
    const ipsA = new Set(pa.sources.map((s) => s.ip));
    const newIps = new Set(pb.sources.filter((s) => !ipsA.has(s.ip)).map((s) => s.ip));
    const delta = pa.total ? Math.round((pb.passRate - pa.passRate) * 10) / 10 : 0;
    const [verdict, verdictNote] = verdictFor(pb);
    clientCards.push({ client: cname, domains: doms, pa, pb, delta, newIps, verdict, verdictNote });
  }

  $("kpiClients").textContent = String(clientCards.length);
  $("kpiDomains").textContent = String(allDomains.length);
  $("kpiMessages").textContent = totalMsgsB.toLocaleString();
  $("kpiMisaligned").textContent = totalMisalignedB.toLocaleString();

  const stack = $("results");
  stack.replaceChildren();
  clientCards.forEach((c, idx) => {
    const card = document.createElement("article");
    card.className = "client-card";
    const deltaCls = c.delta >= 0 ? "delta-pos" : "delta-neg";
    const deltaSign = c.delta > 0 ? "+" : "";
    const rows = c.pb.sources
      .map(
        (s) => `<tr>
        <td><code>${s.ip}</code>${c.newIps.has(s.ip) ? '<span class="new-tag">NEW</span>' : ""}</td>
        <td>${s.hfrom}</td>
        <td><strong>${s.total}</strong></td>
        <td style="color:#0d7a5f;font-weight:700">${s.aligned_pass}</td>
        <td style="color:#d97706;font-weight:700">${s.misaligned_raw_pass}</td>
        <td style="color:#dc2626;font-weight:700">${s.hard_fail}</td>
        <td><code>${s.authText}</code></td>
      </tr>`,
      )
      .join("");
    const locked = !proGrant && idx >= 1 && (clientCards.length > 1 || allDomains.length > FREE_DOMAIN_LIMIT);
    card.innerHTML = `
      <div class="client-top">
        <div>
          <h3>${c.client}</h3>
          <div class="dom-list">${c.domains.join(" · ")}</div>
        </div>
        <span class="verdict-pill verdict-${c.verdict}">${c.verdict}</span>
      </div>
      <div class="verdict-note">${c.verdictNote}</div>
      <div class="client-metrics">
        <span><strong>Period A → B Aligned:</strong> ${c.pa.passRate}% → <strong>${c.pb.passRate}%</strong> (<span class="${deltaCls}">${deltaSign}${c.delta}%</span>)</span>
        <span><strong>Volume:</strong> ${c.pa.total} → ${c.pb.total} msgs</span>
        <span><strong>New Period B Senders:</strong> ${c.newIps.size}</span>
      </div>
      <table>
        <thead><tr><th>Source IP</th><th>Header-From</th><th>Msgs</th><th>Aligned Pass</th><th>Raw Pass / Unaligned</th><th>Hard Fail</th><th>Raw Auth Footprint</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
      <div class="export-row">
        <button type="button" class="exp-html">${locked ? "🔒 Pro ($59): Export Client HTML Brief" : "⬇ Export Isolated Client HTML Brief"}</button>
        <button type="button" class="exp-csv">${locked ? "🔒 Pro ($59): Export Sources CSV" : "⬇ Export Isolated Sources CSV"}</button>
      </div>
    `;
    card.querySelector(".exp-html").onclick = () => {
      if (locked) {
        $("loadLicenseBtn").click();
        return;
      }
      exportClientFile(c, allDomains, "html");
    };
    card.querySelector(".exp-csv").onclick = () => {
      if (locked) {
        $("loadLicenseBtn").click();
        return;
      }
      exportClientFile(c, allDomains, "csv");
    };
    stack.append(card);
  });
}

async function readUploadFiles(fileList) {
  const out = [];
  for (const f of fileList) {
    let text;
    if (f.name.toLowerCase().endsWith(".gz")) {
      const ds = new DecompressionStream("gzip");
      const stream = f.stream().pipeThrough(ds);
      text = await new Response(stream).text();
    } else {
      text = await f.text();
    }
    out.push(parseDmarcXml(text, f.name));
  }
  return out;
}

$("filesA").onchange = async (e) => {
  try {
    rawReportsA = await readUploadFiles(e.target.files);
    render();
  } catch (err) {
    alert(err.message);
  }
};
$("filesB").onchange = async (e) => {
  try {
    rawReportsB = await readUploadFiles(e.target.files);
    render();
  } catch (err) {
    alert(err.message);
  }
};
$("clientMap").oninput = render;
$("lang").onchange = (e) => {
  lang = e.target.value;
  render();
};

$("loadLicenseBtn").onclick = () => $("licenseInput").click();
$("licenseInput").onchange = async (e) => {
  const f = e.target.files?.[0];
  e.target.value = "";
  if (!f) return;
  try {
    const doc = JSON.parse(await f.text());
    const keys = Object.keys(doc.grant).sort();
    const canonicalObj = {};
    for (const k of keys) canonicalObj[k] = doc.grant[k];
    const msg = new TextEncoder().encode(JSON.stringify(canonicalObj));
    const pubBytes = Uint8Array.from(PUBLISHER_PUBLIC_HEX.match(/.{2}/g).map((b) => parseInt(b, 16)));
    const sigBytes = Uint8Array.from(doc.signature.match(/.{2}/g).map((b) => parseInt(b, 16)));
    const cryptoKey = await crypto.subtle.importKey("raw", pubBytes, { name: "Ed25519" }, false, ["verify"]);
    const ok = await crypto.subtle.verify({ name: "Ed25519" }, cryptoKey, sigBytes, msg);
    if (!ok) throw new Error("Ed25519 signature verification failed");
    proGrant = doc.grant;
    render();
  } catch (err) {
    alert("Invalid Pro License file: " + err.message);
  }
};

function loadSampleWorkspace() {
  $("clientMap").value =
    "acme-pay.vn = Acme Fintech JSC\nbilling.acme-pay.vn = Acme Fintech JSC\nlotus-retail.vn = Lotus Commerce\ncloudhost-msp.vn = CloudHost Infrastructure";

  rawReportsA = [
    parseDmarcXml(
      makeXml("google.com", "g-2026-1101", "acme-pay.vn", "none", [
        { ip: "203.0.113.10", count: 420, edkim: "pass", espf: "pass", rdkim: "acme-pay.vn", rspf: "acme-pay.vn" },
        { ip: "167.89.101.42", count: 38, edkim: "fail", espf: "fail", rdkim: "", rspf: "em4910.sendgrid.net" },
        { ip: "185.220.101.9", count: 9, edkim: "fail", espf: "fail", rdkim: "", rspf: "" },
      ]),
      "acme_periodA_google.xml",
    ),
    parseDmarcXml(
      makeXml("outlook.com", "ms-2026-4401", "lotus-retail.vn", "none", [
        { ip: "198.51.100.20", count: 210, edkim: "pass", espf: "pass", rdkim: "lotus-retail.vn", rspf: "lotus-retail.vn" },
        { ip: "205.201.131.12", count: 65, edkim: "fail", espf: "fail", rdkim: "mailchimpapp.net", rspf: "mcsv.net" },
      ]),
      "lotus_periodA_outlook.xml",
    ),
    parseDmarcXml(
      makeXml("google.com", "g-2026-1190", "cloudhost-msp.vn", "quarantine", [
        { ip: "203.0.113.88", count: 310, edkim: "pass", espf: "pass", rdkim: "cloudhost-msp.vn", rspf: "cloudhost-msp.vn" },
      ]),
      "cloudhost_periodA.xml",
    ),
  ];

  const acmeB = makeXml("google.com", "g-2026-2201", "acme-pay.vn", "quarantine", [
    { ip: "203.0.113.10", count: 460, edkim: "pass", espf: "pass", rdkim: "acme-pay.vn", rspf: "acme-pay.vn" },
    { ip: "167.89.101.42", count: 44, edkim: "pass", espf: "fail", rdkim: "acme-pay.vn", rspf: "em4910.sendgrid.net" },
    { ip: "185.220.101.9", count: 4, edkim: "fail", espf: "fail", rdkim: "", rspf: "" },
  ]);

  rawReportsB = [
    parseDmarcXml(acmeB, "acme_periodB_google.xml"),
    parseDmarcXml(acmeB, "acme_periodB_google_copy.xml"), // intentional duplicate to showcase deduplication!
    parseDmarcXml(
      makeXml("outlook.com", "ms-2026-5501", "lotus-retail.vn", "none", [
        { ip: "198.51.100.20", count: 240, edkim: "pass", espf: "pass", rdkim: "lotus-retail.vn", rspf: "lotus-retail.vn" },
        { ip: "205.201.131.12", count: 52, edkim: "fail", espf: "fail", rdkim: "mailchimpapp.net", rspf: "mcsv.net" },
        { ip: "149.72.180.77", count: 18, edkim: "fail", espf: "fail", rdkim: "", rspf: "bounces.freshdesk.com" },
      ]),
      "lotus_periodB_outlook.xml",
    ),
    parseDmarcXml(
      makeXml("google.com", "g-2026-2290", "cloudhost-msp.vn", "reject", [
        { ip: "203.0.113.88", count: 345, edkim: "pass", espf: "pass", rdkim: "cloudhost-msp.vn", rspf: "cloudhost-msp.vn" },
      ]),
      "cloudhost_periodB.xml",
    ),
  ];
  render();
}

$("sampleBtn").onclick = loadSampleWorkspace;
$("clearBtn").onclick = () => {
  rawReportsA = [];
  rawReportsB = [];
  render();
};

loadSampleWorkspace();
