import React, { useEffect, useState } from "react";
import defaults, { merge, ICONS } from "../content";
import { API } from "../api";
import "../index.css";
import "./admin.css";

const LONG = /^(about|blurb|desc|extra|purpose)$/; // keys edited in a textarea
const FILES = { photo: "image/*", resume: "application/pdf", screenshots: "image/*" }; // keys edited by upload
const MAX_FILE = 2 * 1024 * 1024;
const MAX_SIDE = 1600; // screenshots are scaled down to this, then saved as JPEG

// Shrink a screenshot to a small JPEG data URL so many fit in one save.
const compress = (file) =>
  new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const k = Math.min(1, MAX_SIDE / Math.max(img.width, img.height));
      const c = document.createElement("canvas");
      c.width = Math.round(img.width * k);
      c.height = Math.round(img.height * k);
      c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(img.src);
      resolve(c.toDataURL("image/jpeg", 0.82));
    };
    img.onerror = reject;
    img.src = URL.createObjectURL(file);
  });

const NAMES = { role: "What I did", desc: "Short description", purpose: "Purpose", screenshots: "Screenshots (upload)" };
const label = (k) => NAMES[k] || k.replace(/([A-Z])/g, " $1").replace(/^./, (c) => c.toUpperCase());

// Empty copy of a template value, used for "Add" buttons.
const blank = (v) =>
  Array.isArray(v) ? [] : v && typeof v === "object" ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, blank(x)])) : typeof v === "boolean" ? false : "";

const move = (arr, i, d) => {
  const a = [...arr];
  [a[i], a[i + d]] = [a[i + d], a[i]];
  return a;
};

function FileField({ name, value, onChange }) {
  const [err, setErr] = useState("");
  const pick = (e) => {
    const f = e.target.files[0];
    if (!f) return;
    setErr("");
    if (name === "screenshots") return compress(f).then(onChange, () => setErr("Could not read that image."));
    if (f.size > MAX_FILE) return setErr("File must be under 2 MB.");
    const r = new FileReader();
    r.onload = () => onChange(r.result);
    r.readAsDataURL(f);
  };
  return (
    <div className="fileField">
      {FILES[name] === "image/*" && value && <img src={value} alt="" />}
      {name === "resume" && value && <a href={value} target="_blank" rel="noreferrer">Current resume</a>}
      <input type="file" accept={FILES[name]} onChange={pick} />
      {err && <small className="err">{err}</small>}
    </div>
  );
}

// Renders an editor for any value: string, boolean, list of strings, list of objects, object.
function Field({ name, value, tpl, onChange }) {
  if (FILES[name] && typeof value === "string") return <FileField name={name} value={value} onChange={onChange} />;

  if (name === "icon")
    return (
      <select value={value} onChange={(e) => onChange(e.target.value)}>
        {ICONS.map((i) => <option key={i}>{i}</option>)}
      </select>
    );

  if (typeof value === "boolean")
    return <input type="checkbox" checked={value} onChange={(e) => onChange(e.target.checked)} />;

  if (typeof value === "string")
    return LONG.test(name) ? (
      <textarea rows={4} value={value} onChange={(e) => onChange(e.target.value)} />
    ) : (
      <input value={value} onChange={(e) => onChange(e.target.value)} />
    );

  if (Array.isArray(value)) {
    const sample = (tpl && tpl[0]) ?? value[0] ?? "";
    const objects = typeof sample === "object";
    return (
      <div className={objects ? "list" : "list compact"}>
        {value.map((item, i) => (
          <div key={i} className={objects ? "item" : "row"}>
            <Field name={name} value={item} tpl={sample} onChange={(v) => onChange(value.map((x, k) => (k === i ? v : x)))} />
            <div className="itemTools">
              <button type="button" disabled={i === 0} onClick={() => onChange(move(value, i, -1))} aria-label="Move up">↑</button>
              <button type="button" disabled={i === value.length - 1} onClick={() => onChange(move(value, i, 1))} aria-label="Move down">↓</button>
              <button type="button" className="danger" onClick={() => onChange(value.filter((_, k) => k !== i))} aria-label="Remove">✕</button>
            </div>
          </div>
        ))}
        <button type="button" className="add" onClick={() => onChange([...value, blank(sample)])}>+ Add</button>
      </div>
    );
  }

  return (
    <div className="obj">
      {Object.entries(value).map(([k, v]) => (
        <label key={k} className="fieldRow">
          <span>{label(k)}</span>
          <Field name={k} value={v} tpl={tpl && tpl[k]} onChange={(nv) => onChange({ ...value, [k]: nv })} />
        </label>
      ))}
    </div>
  );
}

function Login({ onToken }) {
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const submit = async (e) => {
    e.preventDefault();
    setErr("");
    try {
      const r = await fetch(`${API}/api/login`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ password }) });
      const data = await r.json();
      if (!r.ok) return setErr(data.error || "Login failed");
      sessionStorage.setItem("token", data.token);
      onToken(data.token);
    } catch {
      setErr(`Cannot reach the API at ${API}`);
    }
  };
  return (
    <form className="adminLogin" onSubmit={submit}>
      <h1>Portfolio Admin</h1>
      <input type="password" placeholder="Admin password" aria-label="Admin password" value={password} onChange={(e) => setPassword(e.target.value)} required autoFocus />
      <button className="btn btn-primary">Log in</button>
      {err && <small className="err">{err}</small>}
      <a href="#home">← Back to site</a>
    </form>
  );
}

export default function Admin() {
  const [token, setToken] = useState(() => sessionStorage.getItem("token"));
  const [data, setData] = useState(null);
  const [tab, setTab] = useState("profile");
  const [msg, setMsg] = useState("");
  const [dirty, setDirty] = useState(false);

  useEffect(() => {
    if (!token) return;
    fetch(`${API}/api/content`)
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => setData(d ? merge(d) : defaults))
      .catch(() => setData(defaults));
  }, [token]);

  if (!API) return <p className="adminLoading">No backend configured: set REACT_APP_API_URL and redeploy.</p>;
  if (!token) return <Login onToken={setToken} />;
  if (!data) return <p className="adminLoading">Loading…</p>;

  const logout = () => {
    sessionStorage.removeItem("token");
    setToken(null);
  };

  const save = async () => {
    setMsg("Saving…");
    try {
      const r = await fetch(`${API}/api/content`, {
        method: "PUT",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify(data),
      });
      if (r.status === 401) return logout();
      const res = await r.json();
      if (!r.ok) return setMsg(res.error || "Save failed");
      setDirty(false);
      setMsg("Saved. Live on the site now.");
    } catch {
      setMsg("Save failed: API unreachable.");
    }
  };

  const update = (v) => {
    setData({ ...data, [tab]: v });
    setDirty(true);
    setMsg("");
  };

  return (
    <div className="admin">
      <aside>
        <h2>Admin</h2>
        {Object.keys(defaults).map((k) => (
          <button key={k} className={k === tab ? "active" : ""} onClick={() => setTab(k)}>{label(k)}</button>
        ))}
        <a href="#home" target="_blank" rel="noreferrer">View site ↗</a>
        <button onClick={logout}>Log out</button>
      </aside>
      <main>
        <header>
          <h1>{label(tab)}</h1>
          <div>
            {msg && <span className="msg">{msg}</span>}
            <button className="btn btn-primary" onClick={save} disabled={!dirty}>Save changes</button>
          </div>
        </header>
        <Field name={tab} value={data[tab]} tpl={defaults[tab]} onChange={update} />
      </main>
    </div>
  );
}
