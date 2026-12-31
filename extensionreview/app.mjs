import { DEMO_TICKETS, DEMO_REPORTS, POLICY } from "./samples.mjs";

const PUBLISHER_PUBLIC_HEX =
  "9b3a28ccb69db56baa301640fd9b691bbdb91ef96e3f58019df3c7dc3d1a0715";

const I18N = {
  unlockPro: ["🔑 Load Pro License ($79)", "🔑 Nạp giấy phép Pro ($79)"],
  buyPro: ["Buy Pro ($79) ↗", "Mua bản Pro ($79) ↗"],
  heroTitle: [
    "Catch silent Chrome & Edge permission escalations across osquery, NinjaOne & Intune — 100% offline.",
    "Phát hiện tiện ích Chrome & Edge âm thầm leo thang quyền trên osquery, NinjaOne & Intune — 100% tại máy.",
  ],
  heroSub: [
    "Compare Period A vs. Period B browser extension snapshots locally with zero cloud uploads. Scores 42 MV3 APIs + host wildcard containment, flags same-version manifest hash tampering, isolates telemetry gaps (DATA lane), and enforces four-eyes approval.",
    "Đối chiếu hai kỳ kiểm kê tiện ích trình duyệt ngay trong tab mà không tải dữ liệu lên mạng. Chấm điểm 42 API MV3 & phạm vi host, bắt lỗi đổi mã băm manifest cùng phiên bản, tách riêng máy thiếu dữ liệu (DATA) và bắt buộc phê duyệt 4 mắt.",
  ],
  loadSample: [
    "⚡ Load 3-Source Fleet Sample (19 Tickets)",
    "⚡ Nạp mẫu 3 nguồn đội máy trạm (19 phiếu)",
  ],
  exportCsv: ["⬇ Export Full CSV Register", "⬇ Xuất toàn bộ sổ CSV"],
  srcCardTitle: ["1 · Telemetry Source & Tenant", "1 · Nguồn thu thập & Khách hàng"],
  srcCardHint: [
    "Supports osquery JSON, NinjaOne ER1 JSON/CSV, Intune CSV",
    "Hỗ trợ osquery JSON, NinjaOne ER1 JSON/CSV, Intune CSV",
  ],
  periodATitle: ["2 · Period A Baseline Snapshot", "2 · Kỳ A (Bản chụp mốc trước)"],
  periodAHint: ["Previous audit cycle (.json or .csv)", "Kỳ kiểm kê trước (.json hoặc .csv)"],
  periodBTitle: ["3 · Period B Current Snapshot", "3 · Kỳ B (Bản chụp hiện tại)"],
  periodBHint: [
    "Current audit cycle (.json or .csv) — auto-diffs on drop",
    "Kỳ kiểm kê hiện tại (.json hoặc .csv) — tự đối chiếu ngay",
  ],
  kpiP1: ["P1 · Critical Escalations (≥75)", "P1 · Leo thang nguy hiểm (≥75)"],
  kpiP2: ["P2 · Permission & Hash Drift", "P2 · Biến động quyền & mã băm"],
  kpiData: ["DATA · Telemetry Scope Gaps", "DATA · Thiếu dữ liệu thu thập"],
  kpiDecided: ["Four-Eyes Decisions Recorded", "Phiếu đã phê duyệt 4 mắt"],
  diffHeading: [
    "Manifest Permission & Provenance Diff (Period A → Period B)",
    "Đối chiếu Quyền Manifest & Nguồn gốc (Kỳ A → Kỳ B)",
  ],
  colDim: ["Dimension", "Thuộc tính"],
  evidenceSummary: [
    "View Endpoint Scope, Record Pointer & SHA-256 Chain of Custody",
    "Xem ID máy trạm, vị trí bản ghi & chuỗi mã băm bằng chứng SHA-256",
  ],
  decisionHeading: [
    "Four-Eyes Review & Approval Register",
    "Phiếu Phê duyệt 4 Mắt (Người phụ trách ≠ Người duyệt)",
  ],
  lblOwner: ["System / Business Owner", "Người chịu trách nhiệm"],
  lblReviewer: ["Security Reviewer (≠ Owner)", "Người phê duyệt bảo mật (≠ Phụ trách)"],
  lblDecision: ["Decision", "Quyết định"],
  lblDue: ["Action Due Date (UTC)", "Hạn xử lý (UTC)"],
  lblExpires: ["Approval Expires (UTC)", "Hiệu lực phê duyệt đến (UTC)"],
  lblRef: ["Change / Jira / ServiceNow Ticket", "Mã phiếu công việc (Jira / ITSM)"],
  lblReason: ["Audit Rationale & Next Enforcement Step", "Lý do nghiệm thu & bước thực thi GPO/Intune"],
  btnRecord: ["✓ Record Four-Eyes Decision", "✓ Ghi nhận quyết định trong phiên"],
};

const EVENT_LABELS = {
  NEW_OBSERVED: ["Newly Observed", "Mới xuất hiện"],
  NO_LONGER_OBSERVED: ["No Longer Observed", "Không còn thấy"],
  UPGRADE: ["Version Upgrade", "Nâng phiên bản"],
  ROLLBACK: ["Version Rollback", "Hạ lùi phiên bản"],
  API_ADD: ["Required API Added", "Thêm API bắt buộc"],
  API_DROP: ["Required API Dropped", "Bỏ API bắt buộc"],
  HOST_ADD: ["Host Scope Expanded", "Mở rộng phạm vi Host"],
  HOST_DROP: ["Host Scope Narrowed", "Thu hẹp phạm vi Host"],
  OPTIONAL_API_ADD: ["Optional API Added", "Thêm API tùy chọn"],
  OPTIONAL_API_DROP: ["Optional API Dropped", "Bỏ API tùy chọn"],
  OPTIONAL_HOST_ADD: ["Optional Host Added", "Thêm Host tùy chọn"],
  OPTIONAL_HOST_DROP: ["Optional Host Dropped", "Bỏ Host tùy chọn"],
  OPTIONAL_TO_REQUIRED: ["Optional → Required Promotion", "Chuyển quyền tùy chọn → bắt buộc"],
  SAME_VERSION_HASH_CHANGED: ["Same-Version Manifest Hash Changed", "Đổi mã băm Manifest cùng phiên bản"],
  CONTENT_CHANGED: ["Content Script Modified", "Thay đổi Content Script"],
  UPDATE_URL_CHANGED: ["Update URL Changed", "Đổi URL cập nhật"],
  STATE_CHANGED: ["Enabled State Changed", "Đổi trạng thái bật/tắt"],
  STORE_CHANGED: ["Web Store Provenance Changed", "Đổi cờ nguồn Cửa hàng"],
  SCOPE_GAP: ["Telemetry Scope Gap", "Thiếu phạm vi dữ liệu đối chiếu"],
};

const $ = (id) => document.getElementById(id);
let lang = "en";
let proGrant = null;
let tickets = [];
let reports = [];
let currentTicket = null;
let laneFilter = "";
let dirty = false;
let uploadedA = null;
let uploadedB = null;

function tEvent(code) {
  return EVENT_LABELS[code]?.[lang === "vi" ? 1 : 0] || code;
}

async function sha256Hex(bytes) {
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, "0")).join("");
}

function compact(x) {
  if (Array.isArray(x)) return "[" + x.map(compact).join(",") + "]";
  if (x && typeof x === "object") {
    return (
      "{" +
      Object.keys(x)
        .sort()
        .map((k) => JSON.stringify(k) + ":" + compact(x[k]))
        .join(",") +
      "}"
    );
  }
  return JSON.stringify(x);
}

function parseCsv(text) {
  const rows = [];
  let row = [],
    cell = "",
    inQuotes = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (inQuotes) {
      if (ch === '"' && text[i + 1] === '"') {
        cell += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        cell += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ",") {
      row.push(cell);
      cell = "";
    } else if (ch === "\n" || ch === "\r") {
      if (ch === "\r" && text[i + 1] === "\n") i++;
      row.push(cell);
      if (row.length > 1 || row[0] !== "") rows.push(row);
      row = [];
      cell = "";
    } else {
      cell += ch;
    }
  }
  if (cell.length || row.length) {
    row.push(cell);
    rows.push(row);
  }
  if (!rows.length) return [];
  const headers = rows[0].map((h) => h.replace(/^\uFEFF/, ""));
  return rows.slice(1).map((vals) => {
    const obj = {};
    headers.forEach((h, idx) => (obj[h] = vals[idx] ?? ""));
    return obj;
  });
}

function parseVer(s) {
  if (!/^(?:0|[1-9][0-9]{0,4})(?:\.(?:0|[1-9][0-9]{0,4})){0,3}$/.test(s || "")) {
    throw new Error(`Invalid MV3 version: ${s}`);
  }
  const a = s.split(".").map(Number);
  if (Math.max(...a) <= 0 || Math.max(...a) > 65535) throw new Error(`Version out of range: ${s}`);
  while (a.length < 4) a.push(0);
  return a;
}

function cmpVer(a, b) {
  const va = parseVer(a),
    vb = parseVer(b);
  for (let i = 0; i < 4; i++) if (va[i] !== vb[i]) return va[i] < vb[i] ? -1 : 1;
  return 0;
}

function normHost(s) {
  if (s === "<all_urls>" || s === "file:///*") return s;
  const m = /^(https?|\*):\/\/(\*|(?:\*\.)?[a-z0-9.-]+)\/.*$/i.exec(s);
  if (!m) throw new Error(`Unsupported host pattern: ${s}`);
  return `${m[1].toLowerCase()}://${m[2].toLowerCase()}/*`;
}

function hostKind(s) {
  if (s === "<all_urls>") return "wide";
  if (s.startsWith("file:")) return "file";
  const d = normHost(s).split("/")[2];
  return d === "*" ? "wide" : d.startsWith("*.") ? "suffix" : "exact";
}

function hostParts(s) {
  if (s === "<all_urls>") return [["all", "*"]];
  if (s === "file:///*") return [["file", ""]];
  const [scheme, , domain] = normHost(s).split("/");
  const schemes = scheme === "*:" ? ["http:", "https:"] : [scheme];
  return schemes.map((sc) => [sc, domain]);
}

function atomCovered([sa, da], [sb, db]) {
  return (
    sb === "all" ||
    (sa === sb &&
      (da === db || db === "*" || (db.startsWith("*.") && (da === db.slice(2) || da.endsWith(db.slice(1))))))
  );
}

function growHosts(oldList, newList) {
  const prev = oldList.flatMap(hostParts);
  return [...newList]
    .filter((s) => hostParts(s).some((a) => !prev.some((b) => atomCovered(a, b))))
    .sort();
}

function scoreItem(x, possible = false) {
  const a = new Set([...x.a, ...(possible ? x.oa : [])]);
  const h = new Set([...x.h, ...(possible ? x.oh : [])]);
  const vals = [...a].map((k) => POLICY.api[k] ?? 8).sort((p, q) => q - p);
  const A = Math.min(POLICY.api_cap, (vals[0] || 0) + Math.floor((vals[1] || 0) / 2));
  const H = [...h].reduce((m, z) => Math.max(m, POLICY.host[hostKind(z)]), 0);
  let C = 0;
  for (const g of x.cs) {
    if (g.js && g.js.length) {
      let pts = (g.matches || []).reduce((m, z) => Math.max(m, POLICY.content[hostKind(z)]), 0);
      if (g.all_frames || g.world === "MAIN") pts += POLICY.content.extra;
      C = Math.max(C, Math.min(POLICY.content.cap, pts));
    }
  }
  const bonuses = [0];
  if (H === POLICY.host.wide) {
    if (a.has("cookies")) bonuses.push(POLICY.bonus.cookies_wide);
    if (a.has("scripting") || a.has("userScripts")) bonuses.push(POLICY.bonus.script_wide);
    if (a.has("webRequest") || a.has("webRequestBlocking")) bonuses.push(POLICY.bonus.request_wide);
  }
  if (a.has("downloads") && a.has("downloads.open")) bonuses.push(POLICY.bonus.downloads_open);
  const B = Math.max(...bonuses);
  return [Math.min(100, A + H + C + B), [A, H, C, B]];
}

function scoreBand(n) {
  if (n >= 75) return "CRITICAL";
  if (n >= 45) return "HIGH";
  if (n >= 20) return "MEDIUM";
  return "LOW";
}

function normItem(x) {
  if (x.mv !== 3 || !/^[a-p]{32}$/.test(x.id || "")) throw new Error(`Invalid MV3 extension id/mv: ${x.id}`);
  parseVer(x.v);
  return {
    ...x,
    a: [...new Set(x.a || [])].sort(),
    oa: [...new Set(x.oa || [])].sort(),
    h: [...new Set((x.h || []).map(normHost))].sort(),
    oh: [...new Set((x.oh || []).map(normHost))].sort(),
    cs: [...(x.cs || [])].sort((p, q) => compact(p).localeCompare(compact(q))),
  };
}

function decodeBase64UrlJson(b64url) {
  const b64 = b64url.replace(/-/g, "+").replace(/_/g, "/") + "=".repeat((4 - (b64url.length % 4)) % 4);
  const bin = atob(b64);
  const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
  return JSON.parse(new TextDecoder().decode(bytes));
}

async function parseSnapshotFile(src, fileObj, tenant) {
  const buf = await fileObj.arrayBuffer();
  const fileSha = await sha256Hex(buf);
  const text = new TextDecoder("utf-8").decode(buf).replace(/^\uFEFF/, "");
  const isJson = fileObj.name.toLowerCase().endsWith(".json");
  const obj = isJson ? JSON.parse(text) : parseCsv(text);
  const rows = new Map();
  const scopes = new Map();
  const issues = [];
  let observedTime = new Date().toISOString();

  const put = (scopeKey, item, loc) => {
    const nx = normItem(item);
    const fullKey = `${scopeKey}|${nx.id}`;
    rows.set(fullKey, { scopeKey, item: nx, loc });
  };

  if (src === "osquery") {
    if (obj.action !== "snapshot") throw new Error(`${fileObj.name}: Expected osquery snapshot JSON`);
    observedTime = new Date(Number(obj.unixTime) * 1000).toISOString().replace(".000Z", "Z");
    for (let i = 0; i < obj.snapshot.length; i++) {
      const r = obj.snapshot[i];
      const loc = `/snapshot/${i}`;
      if (String(r.referenced ?? "1") === "0") {
        issues.push(["UNREFERENCED", obj.hostIdentifier, loc]);
        continue;
      }
      const m = JSON.parse(r.manifest_json);
      const mh =
        r.manifest_hash ||
        (await sha256Hex(new TextEncoder().encode(r.manifest_json)));
      const sArr = [tenant, src, obj.hostIdentifier, r.browser_type, String(r.uid), r.profile_path.toLowerCase()];
      const sk = JSON.stringify(sArr);
      scopes.set(sk, { tuple: sArr, ok: true });
      put(
        sk,
        {
          id: r.identifier,
          name: r.name,
          v: r.version,
          mv: m.manifest_version,
          a: m.permissions || [],
          h: m.host_permissions || [],
          oa: m.optional_permissions || [],
          oh: m.optional_host_permissions || [],
          cs: m.content_scripts || [],
          mh,
          state: r.state || "?",
          store: r.from_webstore || "?",
          update: r.update_url || "",
        },
        loc,
      );
    }
  } else {
    const records = isJson ? obj.results : obj;
    for (let i = 0; i < records.length; i++) {
      const r = records[i];
      const loc = isJson ? `/results/${i}` : `row ${i + 2}`;
      let dev, d;
      if (src === "ninjaone") {
        dev = String(isJson ? r.deviceId : r["Device ID"]);
        const v = isJson ? r.fields?.erInventory?.value : r["ER Inventory"];
        if (!v || !v.startsWith("ER1.")) throw new Error(`${fileObj.name} (${loc}): Missing ER1. payload`);
        d = decodeBase64UrlJson(v.slice(4));
      } else {
        dev = String(r.DeviceId);
        const v = r.PreRemediationDetectionScriptOutput;
        if (r.PreRemediationDetectionScriptError) throw new Error(`${fileObj.name} (${loc}): Intune script error`);
        d = JSON.parse(v);
      }
      observedTime = d.at || observedTime;
      if (d.error) {
        issues.push([d.error, dev, loc]);
        continue;
      }
      for (let j = 0; j < d.scopes.length; j++) {
        const g = d.scopes[j];
        const sArr = [tenant, src, dev, g.browser, g.user, g.profile];
        const sk = JSON.stringify(sArr);
        scopes.set(sk, { tuple: sArr, ok: Boolean(g.ok) });
        if (!g.ok) {
          issues.push(["COLLECTION_FAILED", dev, loc]);
          continue;
        }
        for (let k = 0; k < g.items.length; k++) {
          put(sk, { mh: "?", state: "?", store: "?", update: "", ...g.items[k] }, `${loc} /scopes/${j}/items/${k}`);
        }
      }
    }
  }
  return { rows, scopes, issues, fileSha, observedTime, name: fileObj.name };
}

async function diffUploads() {
  if (!uploadedA || !uploadedB) return;
  try {
    const src = $("ingestSource").value;
    const tenant = ($("ingestTenant").value || "default").trim();
    const A = await parseSnapshotFile(src, uploadedA, tenant);
    const B = await parseSnapshotFile(src, uploadedB, tenant);
    const allKeys = new Set([...A.rows.keys(), ...B.rows.keys()]);
    const built = [];
    for (const fullKey of [...allKeys].sort()) {
      const recA = A.rows.get(fullKey) || null;
      const recB = B.rows.get(fullKey) || null;
      const sk = (recB || recA).scopeKey;
      const sTuple = (B.scopes.get(sk) || A.scopes.get(sk)).tuple;
      const okA = A.scopes.get(sk)?.ok;
      const okB = B.scopes.get(sk)?.ok;
      const a = recA?.item || null;
      const b = recB?.item || null;
      let events = [],
        detail = {};
      if (!(okA && okB)) {
        events = ["SCOPE_GAP"];
      } else if (!a) {
        events = ["NEW_OBSERVED"];
      } else if (!b) {
        events = ["NO_LONGER_OBSERVED"];
      } else {
        const cmp = cmpVer(a.v, b.v);
        if (cmp !== 0) events.push(cmp < 0 ? "UPGRADE" : "ROLLBACK");
        else if (a.mh !== b.mh) events.push("SAME_VERSION_HASH_CHANGED");
        for (const [k, code] of [
          ["a", "API"],
          ["h", "HOST"],
          ["oa", "OPTIONAL_API"],
          ["oh", "OPTIONAL_HOST"],
        ]) {
          const added = k.endsWith("h") ? growHosts(a[k], b[k]) : b[k].filter((x) => !a[k].includes(x));
          const dropped = k.endsWith("h") ? growHosts(b[k], a[k]) : a[k].filter((x) => !b[k].includes(x));
          if (added.length) {
            events.push(`${code}_ADD`);
            detail[`${code}_ADD`] = added;
          }
          if (dropped.length) {
            events.push(`${code}_DROP`);
            detail[`${code}_DROP`] = dropped;
          }
        }
        if (compact(a.cs) !== compact(b.cs)) {
          events.push("CONTENT_CHANGED");
          detail.CONTENT_CHANGED = [a.cs, b.cs];
        }
        if (a.oa.some((p) => b.a.includes(p) && !a.a.includes(p))) events.push("OPTIONAL_TO_REQUIRED");
        if ((a.update || "") !== (b.update || "")) events.push("UPDATE_URL_CHANGED");
        if (a.state !== b.state && a.state !== "?" && b.state !== "?") events.push("STATE_CHANGED");
        if (a.store !== b.store) events.push("STORE_CHANGED");
      }
      if (!events.length) continue;

      const scoreA = a ? scoreItem(a)[0] : null;
      const [scoreB, abcs] = b ? scoreItem(b) : [null, []];
      const possible = b ? scoreItem(b, true)[0] : null;
      const triggers = new Set([
        "NEW_OBSERVED",
        "API_ADD",
        "HOST_ADD",
        "CONTENT_CHANGED",
        "OPTIONAL_TO_REQUIRED",
        "SAME_VERSION_HASH_CHANGED",
        "ROLLBACK",
        "UPDATE_URL_CHANGED",
        "STATE_CHANGED",
        "STORE_CHANGED",
      ]);
      const hasTrigger = events.some((e) => triggers.has(e));
      const priority = events.includes("SCOPE_GAP")
        ? "DATA"
        : scoreB !== null && scoreB >= 75 && hasTrigger
          ? "P1"
          : hasTrigger || ((events.includes("OPTIONAL_API_ADD") || events.includes("OPTIONAL_HOST_ADD")) && possible >= 45)
            ? "P2"
            : "P3";

      const tidHex = await sha256Hex(
        new TextEncoder().encode(
          compact([[...sTuple, (b || a).id], [A.observedTime, B.observedTime], POLICY.revision, A.fileSha, B.fileSha]),
        ),
      );
      const profRef = (await sha256Hex(new TextEncoder().encode(compact(sTuple)))).slice(0, 12);
      const ev = (it) =>
        it ? { a: it.a, h: it.h, oa: it.oa, oh: it.oh, cs: it.cs, mh: it.mh, state: it.state, store: it.store } : null;

      built.push({
        ticket: "ER-" + tidHex.slice(0, 16).toUpperCase(),
        tenant: sTuple[0],
        source: src,
        device: sTuple[2],
        browser: sTuple[3],
        user: sTuple[4],
        profile: sTuple[5].split("\\").pop(),
        profile_ref: profRef,
        extension_id: (b || a).id,
        name: (b || a).name,
        v_a: a ? a.v : "",
        v_b: b ? b.v : "",
        events,
        detail,
        score_a: scoreA,
        score_b: scoreB,
        abcs,
        band: scoreB !== null ? scoreBand(scoreB) : "N/A",
        possible,
        priority,
        evidence_a: ev(a),
        evidence_b: ev(b),
        file_a: A.name,
        file_b: B.name,
        loc_a: recA?.loc || "",
        loc_b: recB?.loc || "",
        sha_a: A.fileSha,
        sha_b: B.fileSha,
        time_a: A.observedTime,
        time_b: B.observedTime,
        policy: POLICY.revision,
        grant: proGrant ? proGrant.serial.slice(0, 12) : "UNKNOWN",
        owner: "",
        reviewer: "",
        decision: priority === "DATA" ? "NEEDS_DATA" : "PENDING",
        reason: "",
        due: "",
        expires: "",
        external_ref: "",
        decided_at: "",
      });
    }
    const order = ["P1", "P2", "DATA", "P3"];
    tickets = built.sort(
      (x, y) =>
        order.indexOf(x.priority) - order.indexOf(y.priority) ||
        x.name.localeCompare(y.name) ||
        x.ticket.localeCompare(y.ticket),
    );
    reports = [
      {
        source: src,
        rows: [A.rows.size, B.rows.size],
        scopes: [A.scopes.size, B.scopes.size],
        diagnostics: [A.issues, B.issues],
      },
    ];
    currentTicket = tickets[0] || null;
    laneFilter = "";
    renderAll();
  } catch (err) {
    alert("Snapshot parse error: " + err.message);
  }
}

function formatCell(val) {
  if (val == null || val === "") return "—";
  if (Array.isArray(val)) {
    if (!val.length) return lang === "vi" ? "Không khai báo" : "None declared";
    return val.map((z) => (typeof z === "object" ? JSON.stringify(z) : z)).join(", ");
  }
  if (val === "?") return lang === "vi" ? "Chưa rõ" : "Unknown";
  if (val === "true") return lang === "vi" ? "Có (Web Store)" : "Yes (Web Store)";
  if (val === "false") return lang === "vi" ? "Không (Sideload)" : "No (Sideloaded)";
  return String(val);
}

function csvSafeCell(v) {
  let s = v == null ? "" : typeof v === "object" ? compact(v) : String(v);
  s = s.replace(/[\x00-\x1f\x7f\u202a-\u202e\u2066-\u2069\ufeff]/g, " ");
  if (/^\s*[=+@＝＋＠－-]/u.test(s)) s = "TEXT " + s;
  return '"' + s.replaceAll('"', '""') + '"';
}

function triggerDownload(body, mime, filename) {
  const blob = new Blob([body], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

function renderI18n() {
  const idx = lang === "vi" ? 1 : 0;
  document.querySelectorAll("[data-i]").forEach((el) => {
    const key = el.getAttribute("data-i");
    if (I18N[key]) el.textContent = I18N[key][idx];
  });
  const badge = $("tierBadge");
  if (proGrant) {
    badge.dataset.pro = "true";
    badge.textContent = `Pro Licensed · ${proGrant.customer} (${proGrant.seats} seats)`;
  } else {
    badge.dataset.pro = "false";
    badge.textContent =
      lang === "vi" ? "Bản Miễn phí (Xuất mẫu 1 phiếu · Xem toàn bộ)" : "Free Tier (1 Audit Export · Preview All)";
  }
  $("exportCsvBtn").textContent = proGrant
    ? I18N.exportCsv[idx]
    : lang === "vi"
      ? "🔒 Pro ($79): Xuất toàn bộ sổ CSV"
      : "🔒 Pro ($79): Export Full CSV Register";
}

function renderAlertsAndKpis() {
  $("kpiP1").textContent = String(tickets.filter((x) => x.priority === "P1").length);
  $("kpiP2").textContent = String(tickets.filter((x) => x.priority === "P2").length);
  $("kpiData").textContent = String(tickets.filter((x) => x.priority === "DATA").length);
  $("kpiDecided").textContent = `${tickets.filter((x) => x.decided_at).length} / ${tickets.length}`;

  const alertsEl = $("alerts");
  alertsEl.replaceChildren();
  const diagItems = reports.flatMap((r) =>
    [...(r.diagnostics?.[0] || []), ...(r.diagnostics?.[1] || [])].map((d) => `${r.source}: ${d[0]} on ${d[1]} (${d[2]})`),
  );
  if (diagItems.length) {
    const div = document.createElement("div");
    div.className = "alert-row alert-warn";
    div.textContent =
      (lang === "vi"
        ? "⚠ Cảnh báo toàn vẹn nguồn thu thập (đã khóa phê duyệt nhầm sang làn DATA): "
        : "⚠ Telemetry integrity diagnostics caught (isolated from false approval): ") + diagItems.join(" · ");
    alertsEl.append(div);
  }
}

function renderFilters() {
  const box = $("laneFilters");
  box.replaceChildren();
  for (const lane of ["", "P1", "P2", "DATA", "P3"]) {
    const cnt = tickets.filter((x) => !lane || x.priority === lane).length;
    const btn = document.createElement("button");
    btn.type = "button";
    const label = !lane ? (lang === "vi" ? "Tất cả" : "All") : lane;
    btn.textContent = `${label} · ${cnt}`;
    if (laneFilter === lane) btn.className = "active";
    btn.onclick = () => {
      laneFilter = lane;
      renderFilters();
      renderQueue(true);
    };
    box.append(btn);
  }
}

function renderQueue(autoSelect = false) {
  const q = $("searchBox").value.trim().toLowerCase();
  const src = $("sourceFilter").value;
  const filtered = tickets.filter(
    (x) =>
      (!src || x.source === src) &&
      (!laneFilter || x.priority === laneFilter) &&
      [x.ticket, x.name, x.extension_id, x.device, x.browser, ...x.events].join(" ").toLowerCase().includes(q),
  );
  if (autoSelect && !dirty && filtered.length && !filtered.includes(currentTicket)) {
    currentTicket = filtered[0];
  }
  const listEl = $("ticketList");
  listEl.replaceChildren();
  filtered.forEach((x) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "ticket-item";
    btn.setAttribute("aria-selected", String(x === currentTicket));
    const scoreTxt = `${x.score_a ?? "—"} → ${x.score_b ?? "—"}`;
    const badgeCls = x.decided_at ? "lane-OK" : `lane-${x.priority}`;
    btn.innerHTML = `
      <div class="ticket-top">
        <strong>${x.name}</strong>
        <span class="lane-badge ${badgeCls}">${x.decided_at ? "✓ " + x.decision : x.priority + " · " + scoreTxt}</span>
      </div>
      <span class="ticket-sub">${x.browser} · ${x.source} · ${tEvent(x.events[0])}</span>
    `;
    btn.onclick = () => {
      if (dirty && !confirm(lang === "vi" ? "Bỏ thay đổi chưa lưu của phiếu đang mở?" : "Discard unsaved form edits?")) {
        return;
      }
      currentTicket = x;
      renderDetail();
      renderQueue(false);
    };
    listEl.append(btn);
  });
  $("queueFooter").textContent =
    lang === "vi"
      ? `Hiển thị ${filtered.length} / ${tickets.length} phiếu`
      : `Showing ${filtered.length} of ${tickets.length} review tickets`;
  renderDetail();
}

function renderDetail() {
  const pane = $("detailPane");
  if (!currentTicket) {
    pane.hidden = true;
    return;
  }
  pane.hidden = false;
  dirty = false;
  const r = currentTicket;
  const idx = tickets.indexOf(r);
  const lockedHtml = !proGrant && idx > 0;

  $("caseMeta").textContent = `${r.ticket} · ${r.source.toUpperCase()} · TENANT: ${r.tenant}`;
  $("caseName").textContent = r.name;
  $("caseExtId").textContent = `Extension ID: ${r.extension_id}`;
  $("caseScore").textContent = `${r.score_a ?? "—"} → ${r.score_b ?? "—"}`;
  $("caseBand").textContent = `${r.priority} · ${r.band}`;

  const chips = $("caseEvents");
  chips.replaceChildren();
  r.events.forEach((ev) => {
    const sp = document.createElement("span");
    sp.className = "pill";
    sp.textContent = tEvent(ev);
    chips.append(sp);
  });

  $("caseWhere").textContent =
    `${r.browser.toUpperCase()} (${r.profile}) · User ${r.user} · Device ${r.device}`;

  let why = r.events
    .map((e) => (r.detail[e] && e !== "CONTENT_CHANGED" ? `${tEvent(e)}: ${formatCell(r.detail[e])}` : ""))
    .filter(Boolean)
    .join("  |  ");
  if (r.priority === "DATA") {
    why =
      lang === "vi"
        ? "Phạm vi thu thập bị đứt quãng giữa Kỳ A và Kỳ B (ví dụ Intune tràn 2.048 ký tự hoặc lỗi agent). Hệ thống tự khóa phê duyệt để tránh kết luận nhầm là tiện ích đã gỡ."
        : "Telemetry scope gap between Period A and Period B (e.g., Intune >2,048-char truncation or failed agent run). Approval is locked to NEEDS_DATA to prevent mistaking missing telemetry for uninstallation.";
  }
  $("caseWhy").textContent = why || r.events.map(tEvent).join(" · ");

  $("caseCalc").textContent = r.abcs?.length
    ? `ER-MV3-1 Breakdown: API ${r.abcs[0]} + Host ${r.abcs[1]} + ContentScript ${r.abcs[2]} + High-Risk Combo ${r.abcs[3]} = ${r.score_b} (Max ceiling with optional permissions: ${r.possible})`
    : lang === "vi"
      ? "Không tính điểm Kỳ B khi tiện ích không còn xuất hiện trong bản ghi Kỳ B."
      : "No Period B score (extension absent in Period B snapshot).";

  $("caseNote").textContent =
    r.priority === "DATA"
      ? lang === "vi"
        ? "Bắt buộc thu thập lại snapshot đầy đủ trước khi phê duyệt hoặc đóng phiếu."
        : "Mandatory action: re-collect full device inventory before approving or closing."
      : lang === "vi"
        ? "Điểm ER-MV3-1 đo trần quyền khai báo trong manifest.json. Kiểm tra thêm chính sách ExtensionInstallForcelist / Blocklist trên GPO hoặc Intune trước khi duyệt."
        : "ER-MV3-1 quantifies declared manifest.json capability ceilings. Verify enterprise GPO / Intune ExtensionSettings before granting time-bounded approval.";

  $("colHeadA").textContent = `Period A (${(r.time_a || "").slice(0, 10) || "Baseline"})`;
  $("colHeadB").textContent = `Period B (${(r.time_b || "").slice(0, 10) || "Current"})`;

  const dims = [
    ["v", lang === "vi" ? "Phiên bản" : "Version"],
    ["a", lang === "vi" ? "API bắt buộc" : "Required APIs"],
    ["h", lang === "vi" ? "Host bắt buộc" : "Required Hosts"],
    ["oa", lang === "vi" ? "API tùy chọn" : "Optional APIs"],
    ["oh", lang === "vi" ? "Host tùy chọn" : "Optional Hosts"],
    ["cs", "Content Scripts"],
    ["state", lang === "vi" ? "Trạng thái bật" : "Enabled State"],
    ["store", lang === "vi" ? "Nguồn Cửa hàng" : "Store Provenance"],
  ];
  const tbody = $("diffBody");
  tbody.replaceChildren();
  for (const [k, label] of dims) {
    const valA = formatCell(k === "v" ? r.v_a : r.evidence_a?.[k]);
    const valB = formatCell(k === "v" ? r.v_b : r.evidence_b?.[k]);
    const tr = document.createElement("tr");
    if (valA !== valB) tr.className = "diff-changed";
    tr.innerHTML = `<td>${label}</td><td></td><td></td>`;
    tr.children[1].textContent = valA;
    tr.children[2].textContent = valB;
    tbody.append(tr);
  }

  $("evidenceJson").textContent = JSON.stringify(
    {
      ticket: r.ticket,
      tenant: r.tenant,
      device: r.device,
      profile_ref: r.profile_ref,
      policy: r.policy,
      license_grant: proGrant ? proGrant.serial : "FREE-PREVIEW",
      period_A: { time: r.time_a, file: r.file_a, pointer: r.loc_a, file_sha256: r.sha_a, manifest_sha256: r.evidence_a?.mh },
      period_B: { time: r.time_b, file: r.file_b, pointer: r.loc_b, file_sha256: r.sha_b, manifest_sha256: r.evidence_b?.mh },
    },
    null,
    2,
  );

  const form = $("decisionForm");
  form.reset();
  $("formStatus").textContent = "";
  for (const el of form.elements) {
    if (el.name && r[el.name] !== undefined) el.value = r[el.name] || "";
  }
  const gap = r.priority === "DATA";
  for (const opt of form.elements.decision.options) {
    if (!opt.value) continue;
    opt.disabled =
      (gap && opt.value !== "NEEDS_DATA") ||
      (opt.value === "ACK" && r.priority !== "P3") ||
      (opt.value === "APPROVE" && !r.v_b);
  }

  $("decisionBadge").textContent = r.decided_at ? `✓ ${r.decision} (${r.decided_at.slice(0, 16)}Z)` : r.decision;
  $("exportHtmlBtn").textContent = lockedHtml
    ? lang === "vi"
      ? "🔒 Pro ($79): Xuất phiếu HTML kiểm toán"
      : "🔒 Pro ($79): Export Standalone HTML Audit Ticket"
    : lang === "vi"
      ? "⬇ Xuất phiếu HTML kiểm toán độc lập"
      : "⬇ Export Standalone HTML Audit Ticket";
}

function renderAll() {
  renderI18n();
  renderAlertsAndKpis();
  renderFilters();
  renderQueue(false);
}

$("decisionForm").oninput = () => {
  dirty = true;
  $("formStatus").textContent = lang === "vi" ? "Đang sửa (chưa ghi nhận)…" : "Unsaved edits in form…";
};

$("decisionForm").onsubmit = (e) => {
  e.preventDefault();
  const form = e.target;
  const f = Object.fromEntries([...new FormData(form)].map(([k, v]) => [k, String(v).trim()]));
  const today = new Date().toISOString().slice(0, 10);
  if (!f.decision || form.elements.decision.selectedOptions[0]?.disabled) {
    $("formStatus").textContent = "Invalid decision for this priority lane.";
    return;
  }
  if (!f.owner || !f.reviewer || !f.external_ref || !f.reason || f.owner.toLowerCase() === f.reviewer.toLowerCase()) {
    $("formStatus").textContent =
      lang === "vi"
        ? "Bắt buộc nhập đủ thông tin và Người phụ trách ≠ Người phê duyệt (quy tắc 4 mắt)."
        : "Four-eyes rule violation: Owner and Security Reviewer must be two distinct individuals.";
    return;
  }
  if (f.due < today) {
    $("formStatus").textContent =
      lang === "vi" ? "Hạn xử lý phải từ ngày hôm nay (UTC) trở đi." : "Due date must be today (UTC) or later.";
    return;
  }
  if (f.decision === "APPROVE" && (!f.expires || f.expires < f.due || f.expires <= today)) {
    $("formStatus").textContent =
      lang === "vi"
        ? "Phê duyệt có hạn bắt buộc có Ngày hết hạn lớn hơn hôm nay và từ Hạn xử lý trở đi."
        : "APPROVE requires an expiration date in the future (>= due date).";
    return;
  }
  if (f.decision !== "APPROVE") f.expires = "";
  Object.assign(currentTicket, f, { decided_at: new Date().toISOString() });
  dirty = false;
  renderAll();
  $("formStatus").textContent =
    lang === "vi"
      ? "✓ Đã ghi nhận quyết định 4 mắt vào phiên làm việc."
      : "✓ Four-eyes decision recorded in audit register.";
};

$("exportHtmlBtn").onclick = () => {
  if (!currentTicket) return;
  const idx = tickets.indexOf(currentTicket);
  if (!proGrant && idx > 0) {
    $("loadLicenseBtn").click();
    return;
  }
  if (dirty) {
    $("formStatus").textContent =
      lang === "vi" ? "Hãy bấm Ghi nhận trước khi xuất phiếu HTML." : "Please record your edits before exporting HTML.";
    return;
  }
  const r = currentTicket;
  const esc = (s) =>
    String(s ?? "—")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;");
  const html = `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><title>${esc(r.ticket)} · KhietLabs Extension Review</title>
<style>body{font:14px/1.55 system-ui,sans-serif;max-width:920px;margin:28px auto;padding:0 18px;color:#072327}
.box{border:1px solid #cbe0dc;border-radius:14px;padding:18px 22px;margin-bottom:16px}
h1{margin:0 0 4px;font-size:22px}code,pre{font:12px/1.5 Consolas,monospace;background:#f3f7f6;padding:2px 6px;border-radius:5px}
pre{padding:12px;overflow:auto}table{width:100%;border-collapse:collapse}th,td{border-bottom:1px solid #e4efed;padding:8px;text-align:left}</style></head>
<body><div class="box"><strong>KHIETLABS EXTENSION REVIEW · FOUR-EYES AUDIT TICKET</strong>
<h1>${esc(r.name)} (${esc(r.score_a ?? "—")} → ${esc(r.score_b ?? "—")} · ${esc(r.priority)} / ${esc(r.band)})</h1>
<p>Ticket: <code>${esc(r.ticket)}</code> · Extension ID: <code>${esc(r.extension_id)}</code> · Source: <code>${esc(r.source)}</code> · Device: <code>${esc(r.device)}</code></p>
<p>Events: <strong>${esc(r.events.join(", "))}</strong></p></div>
<div class="box"><h3>Four-Eyes Decision Record</h3>
<table>
<tr><th>Decision</th><td><strong>${esc(r.decision)}</strong></td><th>External Ticket</th><td>${esc(r.external_ref || "—")}</td></tr>
<tr><th>Owner</th><td>${esc(r.owner || "—")}</td><th>Security Reviewer</th><td>${esc(r.reviewer || "—")}</td></tr>
<tr><th>Due Date (UTC)</th><td>${esc(r.due || "—")}</td><th>Expires (UTC)</th><td>${esc(r.expires || "—")}</td></tr>
<tr><th>Recorded At</th><td colspan="3">${esc(r.decided_at || "PENDING")}</td></tr>
<tr><th>Audit Rationale</th><td colspan="3">${esc(r.reason || "—")}</td></tr>
</table></div>
<div class="box"><h3>SHA-256 Chain of Custody</h3><pre>${esc($("evidenceJson").textContent)}</pre></div>
</body></html>`;
  triggerDownload(html, "text/html;charset=utf-8", `${r.ticket}.html`);
};

$("exportCsvBtn").onclick = () => {
  if (!proGrant) {
    $("loadLicenseBtn").click();
    return;
  }
  if (!tickets.length) return;
  if (dirty) {
    alert(lang === "vi" ? "Hãy ghi nhận phiếu đang sửa trước khi xuất CSV." : "Record unsaved form edits before exporting CSV.");
    return;
  }
  const keys = Object.keys(tickets[0]);
  const lines = [keys.map(csvSafeCell).join(",")];
  for (const row of tickets) {
    lines.push(keys.map((k) => csvSafeCell(row[k])).join(","));
  }
  triggerDownload("\uFEFF" + lines.join("\r\n") + "\r\n", "text/csv;charset=utf-8", "extension-review-register.csv");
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
    tickets.forEach((t) => (t.grant = proGrant.serial.slice(0, 12)));
    renderAll();
  } catch (err) {
    alert("Invalid Pro License file: " + err.message);
  }
};

$("fileA").onchange = (e) => {
  uploadedA = e.target.files?.[0] || null;
  if (uploadedA) $("fileALabel").textContent = uploadedA.name;
  diffUploads();
};
$("fileB").onchange = (e) => {
  uploadedB = e.target.files?.[0] || null;
  if (uploadedB) $("fileBLabel").textContent = uploadedB.name;
  diffUploads();
};

function loadDemoWorkspace() {
  tickets = structuredClone(DEMO_TICKETS);
  reports = structuredClone(DEMO_REPORTS);
  currentTicket = tickets[0];
  laneFilter = "";
  uploadedA = null;
  uploadedB = null;
  $("fileALabel").textContent = "3-source sample";
  $("fileBLabel").textContent = "3-source sample";
  renderAll();
}

$("sampleBtn").onclick = loadDemoWorkspace;
$("searchBox").oninput = () => renderQueue(true);
$("sourceFilter").onchange = () => renderQueue(true);
$("lang").onchange = (e) => {
  lang = e.target.value;
  renderAll();
};

loadDemoWorkspace();
