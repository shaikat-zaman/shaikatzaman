import { createElement, useCallback, useEffect, useMemo, useState } from 'react';
import {
  FaArrowLeft,
  FaArrowUpRightFromSquare,
  FaBell,
  FaCheck,
  FaChevronLeft,
  FaChevronRight,
  FaCircleCheck,
  FaCodeBranch,
  FaEnvelope,
  FaEye,
  FaEyeSlash,
  FaGithub,
  FaGlobe,
  FaLinkedinIn,
  FaLink,
  FaMagnifyingGlass,
  FaPlus,
  FaRegClock,
  FaRightFromBracket,
  FaTrash,
  FaYoutube,
  FaFacebookF,
  FaInstagram,
  FaXTwitter,
  FaXmark,
  FaPen,
  FaRotate,
  FaInbox,
  FaShareNodes,
} from 'react-icons/fa6';
import './Admin.css';

const API = `${import.meta.env.VITE_API_BASE_URL || ''}/api`;
const iconOptions = [
  { value: 'github', label: 'GitHub' },
  { value: 'linkedin', label: 'LinkedIn' },
  { value: 'youtube', label: 'YouTube' },
  { value: 'facebook', label: 'Facebook' },
  { value: 'instagram', label: 'Instagram' },
  { value: 'x', label: 'X' },
  { value: 'globe', label: 'Website' },
  { value: 'link', label: 'Other link' },
];

const iconMap = {
  github: FaGithub,
  linkedin: FaLinkedinIn,
  youtube: FaYoutube,
  facebook: FaFacebookF,
  instagram: FaInstagram,
  x: FaXTwitter,
  globe: FaGlobe,
  link: FaLink,
};

async function apiRequest(path, { token, ...options } = {}) {
  const response = await fetch(`${API}${path}`, {
    ...options,
    headers: {
      ...(options.body ? { 'Content-Type': 'application/json' } : {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error || 'The request could not be completed.');
  return data;
}

function formatDate(value) {
  if (!value) return '';
  return new Intl.DateTimeFormat('en-GB', {
    day: '2-digit', month: 'short', year: 'numeric',
    hour: '2-digit', minute: '2-digit',
  }).format(new Date(value));
}

function IconFor({ name }) {
  const Icon = iconMap[name] || FaGlobe;
  return <Icon aria-hidden="true" />;
}

function LoginScreen({ onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const submit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      const data = await apiRequest('/admin/login', {
        method: 'POST',
        body: JSON.stringify({ username, password }),
      });
      onLogin(data.token, data.username);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="admin-login-shell">
      <a className="admin-back-link" href="/"><FaArrowLeft /> Back to portfolio</a>
      <section className="admin-login-card">
        <div className="admin-login-brand"><span>sz.</span><i>PRIVATE WORKSPACE</i></div>
        <div className="admin-login-symbol"><FaCodeBranch /></div>
        <p className="admin-eyebrow">SHAIKAT ZAMAN SHIPON / ADMIN</p>
        <h1>Welcome<br /><span>back.</span></h1>
        <p className="admin-login-copy">Sign in to manage contact requests and the social links shown on your portfolio.</p>
        <form onSubmit={submit} className="admin-login-form">
          <label htmlFor="admin-username">Username</label>
          <input id="admin-username" autoComplete="username" value={username} onChange={(event) => setUsername(event.target.value)} required placeholder="Admin username" />
          <label htmlFor="admin-password">Password</label>
          <div className="admin-password-wrap">
            <input id="admin-password" type={showPassword ? 'text' : 'password'} autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} required placeholder="Your admin password" />
            <button type="button" onClick={() => setShowPassword((value) => !value)} aria-label={showPassword ? 'Hide password' : 'Show password'}>{showPassword ? <FaEyeSlash /> : <FaEye />}</button>
          </div>
          {error && <p className="admin-form-error" role="alert">{error}</p>}
          <button className="admin-primary-button admin-login-button" disabled={submitting}>{submitting ? 'Signing in...' : 'Sign in to dashboard'} <FaArrowUpRightFromSquare /></button>
        </form>
        <p className="admin-login-foot"><FaCircleCheck /> Protected admin area</p>
      </section>
      <span className="admin-login-copyright">© 2026 SHAİKAT ZAMAN SHIPON</span>
    </main>
  );
}

function Sidebar({ active, setActive, unread, onLogout }) {
  return (
    <aside className="admin-sidebar">
      <a className="admin-sidebar-brand" href="/"><span>sz.</span><div><strong>SHAIKAT ZAMAN</strong><small>PORTFOLIO ADMIN</small></div></a>
      <div className="admin-sidebar-label">WORKSPACE</div>
      <button className={`admin-nav-item${active === 'messages' ? ' active' : ''}`} onClick={() => setActive('messages')}><FaInbox /><span>Contact inbox</span>{unread > 0 && <i>{unread > 99 ? '99+' : unread}</i>}</button>
      <button className={`admin-nav-item${active === 'socials' ? ' active' : ''}`} onClick={() => setActive('socials')}><FaShareNodes /><span>Social links</span></button>
      <div className="admin-sidebar-bottom">
        <a href="/" className="admin-view-site"><FaArrowUpRightFromSquare /> View portfolio</a>
        <button className="admin-logout-button" onClick={onLogout}><FaRightFromBracket /> Sign out</button>
        <div className="admin-profile-chip"><div className="admin-profile-avatar">SZ</div><div><strong>Shaikat Zaman</strong><small>Administrator</small></div><span className="admin-online-dot" /></div>
      </div>
    </aside>
  );
}

function StatCard({ icon: Icon, label, value, note }) {
  return <article className="admin-stat-card"><span className="admin-stat-icon">{createElement(Icon)}</span><div><span className="admin-stat-label">{label}</span><strong>{value ?? 0}</strong><small>{note}</small></div></article>;
}

function MessagesPanel({ token, onToast, onUnreadChange, onOverviewRefresh }) {
  const [items, setItems] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);

  const selected = useMemo(() => items.find((item) => item.id === selectedId) || null, [items, selectedId]);

  const loadMessages = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const params = new URLSearchParams({ page: String(page) });
      if (filter !== 'all') params.set('status', filter);
      if (search.trim()) params.set('search', search.trim());
      const data = await apiRequest(`/admin/messages?${params}`, { token });
      setItems(data.items);
      setTotal(data.total);
      setSelectedId((current) => data.items.some((item) => item.id === current) ? current : (data.items[0]?.id ?? null));
      onUnreadChange((current) => ({ ...current, unread: data.items.filter((item) => !item.isRead).length }));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [token, page, filter, search, onUnreadChange]);

  useEffect(() => {
    const refreshInbox = async () => {
      await loadMessages();
      onOverviewRefresh();
    };
    refreshInbox();
    const refreshTimer = window.setInterval(refreshInbox, 8000);
    return () => window.clearInterval(refreshTimer);
  }, [loadMessages, onOverviewRefresh]);

  const updateRead = async (item, isRead) => {
    try {
      await apiRequest(`/admin/messages/${item.id}/read`, { token, method: 'PATCH', body: JSON.stringify({ isRead }) });
      const nextItems = items.map((row) => row.id === item.id ? { ...row, isRead } : row);
      setItems(nextItems);
      onUnreadChange({ unread: nextItems.filter((row) => !row.isRead).length });
      onOverviewRefresh();
      onToast(isRead ? 'Message marked as read.' : 'Message marked as unread.');
    } catch (err) { onToast(err.message, 'error'); }
  };

  const deleteMessage = async (item) => {
    if (!window.confirm(`Delete the message from ${item.name}? This cannot be undone.`)) return;
    try {
      await apiRequest(`/admin/messages/${item.id}`, { token, method: 'DELETE' });
      onToast('Message deleted.');
      onOverviewRefresh();
      await loadMessages();
    } catch (err) { onToast(err.message, 'error'); }
  };

  return (
    <div className="admin-content-section">
      <div className="admin-page-heading">
        <div><p className="admin-eyebrow">INCOMING COMMUNICATION</p><h1>Contact <span>inbox.</span></h1><p>Messages sent through the contact form on your portfolio.</p></div>
        <button className="admin-outline-button" onClick={async () => { await loadMessages(); onOverviewRefresh(); }}><FaRotate /> Refresh inbox</button>
      </div>
      <div className="admin-inbox-toolbar">
        <div className="admin-search-box"><FaMagnifyingGlass /><input aria-label="Search messages" value={search} onChange={(event) => { setSearch(event.target.value); setPage(1); }} placeholder="Search name, email or message..." /></div>
        <select aria-label="Filter messages" value={filter} onChange={(event) => { setFilter(event.target.value); setPage(1); }}><option value="all">All messages</option><option value="unread">Unread</option><option value="read">Read</option></select>
        <span className="admin-result-count">{total} {total === 1 ? 'message' : 'messages'}</span>
      </div>
      {error && <div className="admin-inline-error">{error}</div>}
      <div className="admin-message-layout">
        <div className="admin-message-list">
          {loading ? <div className="admin-empty-state"><span className="admin-spinner" />Loading messages...</div> : items.length === 0 ? <div className="admin-empty-state"><FaInbox /><strong>No messages found</strong><span>New contact form submissions will appear here.</span></div> : items.map((item) => (
            <button key={item.id} className={`admin-message-row${selectedId === item.id ? ' selected' : ''}${!item.isRead ? ' unread' : ''}`} onClick={() => { setSelectedId(item.id); if (!item.isRead) updateRead(item, true); }}>
              <span className="admin-message-avatar">{item.name.split(' ').map((part) => part[0]).slice(0, 2).join('').toUpperCase()}</span>
              <span className="admin-message-summary"><span className="admin-message-name">{item.name}<small>{item.reason.replaceAll('-', ' ')}</small></span><strong>{item.message}</strong><small>{item.email}</small></span>
              <span className="admin-message-meta"><time>{formatDate(item.createdAt)}</time>{!item.isRead && <i>NEW</i>}</span>
            </button>
          ))}
          <div className="admin-pagination"><span>Page {page} of {Math.max(1, Math.ceil(total / 30))}</span><div><button aria-label="Previous page" disabled={page <= 1} onClick={() => setPage((current) => current - 1)}><FaChevronLeft /></button><button aria-label="Next page" disabled={page >= Math.ceil(total / 30)} onClick={() => setPage((current) => current + 1)}><FaChevronRight /></button></div></div>
        </div>
        <section className="admin-message-detail">
          {!selected ? <div className="admin-empty-state"><FaEnvelope /><strong>Select a message</strong><span>Choose a message to read its details.</span></div> : <>
            <div className="admin-detail-top"><span className="admin-detail-label">MESSAGE DETAILS</span><span className={`admin-read-pill${selected.isRead ? '' : ' new'}`}>{selected.isRead ? 'Read' : 'Unread'}</span></div>
            <h2>{selected.name}</h2>
            <a className="admin-sender-email" href={`mailto:${selected.email}`}>{selected.email} <FaArrowUpRightFromSquare /></a>
            <div className="admin-detail-meta-grid"><div><small>REASON</small><strong>{selected.reason.replaceAll('-', ' ')}</strong></div><div><small>PROJECT TYPE</small><strong>{selected.projectType.replaceAll('-', ' ')}</strong></div><div><small>RECEIVED</small><strong>{formatDate(selected.createdAt)}</strong></div></div>
            <div className="admin-detail-block"><small>INTERESTED IN</small><div className="admin-chip-list">{selected.services?.length ? selected.services.map((service) => <span key={service}>{service}</span>) : <em>No additional services selected</em>}</div></div>
            <div className="admin-detail-block"><small>MESSAGE</small><p className="admin-full-message">{selected.message}</p></div>
            <div className="admin-detail-actions"><a className="admin-primary-button" href={`mailto:${selected.email}?subject=${encodeURIComponent('Re: Your portfolio enquiry')}`}>Reply by email <FaArrowUpRightFromSquare /></a><button className="admin-outline-button" onClick={() => updateRead(selected, !selected.isRead)}>{selected.isRead ? <FaEyeSlash /> : <FaEye />}{selected.isRead ? 'Mark unread' : 'Mark read'}</button><button className="admin-icon-danger" onClick={() => deleteMessage(selected)} aria-label="Delete message"><FaTrash /></button></div>
          </>}
        </section>
      </div>
    </div>
  );
}

const emptySocialForm = { label: '', url: '', icon: 'globe', sortOrder: 0, isActive: true };

function SocialLinksPanel({ token, onToast, onSocialCount, onOverviewRefresh }) {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(emptySocialForm);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const data = await apiRequest('/admin/social-links', { token });
      setItems(data.items);
      onSocialCount(data.items.filter((item) => item.isActive).length);
      setError('');
    } catch (err) { setError(err.message); }
    finally { setLoading(false); }
  }, [token, onSocialCount]);

  useEffect(() => { load(); }, [load]);

  const edit = (item) => {
    setEditingId(item.id);
    setForm({ label: item.label, url: item.url, icon: item.icon, sortOrder: item.sortOrder, isActive: item.isActive });
    document.getElementById('social-link-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const reset = () => { setEditingId(null); setForm(emptySocialForm); };

  const submit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setError('');
    try {
      await apiRequest(editingId ? `/admin/social-links/${editingId}` : '/admin/social-links', {
        token,
        method: editingId ? 'PUT' : 'POST',
        body: JSON.stringify(form),
      });
      onToast(editingId ? 'Social link updated.' : 'Social link created.');
      onOverviewRefresh();
      reset();
      await load();
    } catch (err) { setError(err.message); }
    finally { setSaving(false); }
  };

  const remove = async (item) => {
    if (!window.confirm(`Delete ${item.label} from your portfolio?`)) return;
    try {
      await apiRequest(`/admin/social-links/${item.id}`, { token, method: 'DELETE' });
      if (editingId === item.id) reset();
      onToast('Social link deleted.');
      onOverviewRefresh();
      await load();
    } catch (err) { onToast(err.message, 'error'); }
  };

  const toggleActive = async (item) => {
    try {
      await apiRequest(`/admin/social-links/${item.id}`, { token, method: 'PUT', body: JSON.stringify({ ...item, isActive: !item.isActive }) });
      onToast(item.isActive ? 'Link hidden from the portfolio.' : 'Link is visible on the portfolio.');
      onOverviewRefresh();
      await load();
    } catch (err) { onToast(err.message, 'error'); }
  };

  return (
    <div className="admin-content-section">
      <div className="admin-page-heading"><div><p className="admin-eyebrow">PUBLIC PROFILE SETTINGS</p><h1>Social <span>links.</span></h1><p>Manage the profiles and websites displayed in your portfolio contact section.</p></div><button className="admin-outline-button" onClick={load}><FaRotate /> Refresh</button></div>
      <div className="admin-social-layout">
        <section className="admin-panel-card admin-social-list-card">
          <div className="admin-panel-heading"><div><span className="admin-eyebrow">YOUR PROFILES</span><h2>Published links</h2></div><span className="admin-count-bubble">{items.length}</span></div>
          {loading ? <div className="admin-empty-state"><span className="admin-spinner" />Loading social links...</div> : items.length === 0 ? <div className="admin-empty-state"><FaShareNodes /><strong>No social links yet</strong><span>Add your first profile using the form.</span></div> : <div className="admin-social-list">{items.map((item) => (
            <article className={`admin-social-row${!item.isActive ? ' inactive' : ''}`} key={item.id}>
              <span className="admin-social-icon"><IconFor name={item.icon} /></span>
              <div className="admin-social-info"><strong>{item.label}</strong><a href={item.url} target="_blank" rel="noreferrer">{item.url}</a><small>{item.isActive ? 'Visible on portfolio' : 'Hidden from portfolio'}</small></div>
              <div className="admin-social-actions"><button title={item.isActive ? 'Hide link' : 'Show link'} onClick={() => toggleActive(item)}>{item.isActive ? <FaEye /> : <FaEyeSlash />}</button><button title="Edit link" onClick={() => edit(item)}><FaPen /></button><button title="Delete link" className="danger" onClick={() => remove(item)}><FaTrash /></button></div>
            </article>
          ))}</div>}
        </section>
        <section className="admin-panel-card admin-social-form-card" id="social-link-form">
          <div className="admin-panel-heading"><div><span className="admin-eyebrow">{editingId ? 'EDIT EXISTING PROFILE' : 'ADD A NEW PROFILE'}</span><h2>{editingId ? 'Update link' : 'Create link'}</h2></div>{editingId && <button className="admin-text-button" onClick={reset}><FaXmark /> Cancel</button>}</div>
          <form onSubmit={submit} className="admin-social-form">
            <label htmlFor="social-label">Display name</label><input id="social-label" required minLength={2} maxLength={80} placeholder="e.g. LinkedIn" value={form.label} onChange={(event) => setForm((current) => ({ ...current, label: event.target.value }))} />
            <label htmlFor="social-url">Profile URL</label><input id="social-url" type="url" required placeholder="https://..." value={form.url} onChange={(event) => setForm((current) => ({ ...current, url: event.target.value }))} />
            <div className="admin-form-two-cols"><div><label htmlFor="social-icon">Icon</label><select id="social-icon" value={form.icon} onChange={(event) => setForm((current) => ({ ...current, icon: event.target.value }))}>{iconOptions.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}</select></div><div><label htmlFor="social-order">Display order</label><input id="social-order" type="number" value={form.sortOrder} onChange={(event) => setForm((current) => ({ ...current, sortOrder: Number(event.target.value) }))} /></div></div>
            <label className="admin-switch-label"><input type="checkbox" checked={form.isActive} onChange={(event) => setForm((current) => ({ ...current, isActive: event.target.checked }))} /><span><strong>Show on public portfolio</strong><small>Turn this off to hide the link without deleting it.</small></span></label>
            {error && <p className="admin-form-error" role="alert">{error}</p>}
            <button className="admin-primary-button admin-form-submit" disabled={saving}>{saving ? 'Saving...' : editingId ? 'Save changes' : 'Add social link'} {editingId ? <FaCheck /> : <FaPlus />}</button>
          </form>
          <p className="admin-form-footnote">Changes are stored in Clever Cloud MySQL and appear on your public portfolio.</p>
        </section>
      </div>
    </div>
  );
}

export default function AdminApp() {
  const [token, setToken] = useState(() => sessionStorage.getItem('sz-admin-token') || '');
  const [username, setUsername] = useState(() => sessionStorage.getItem('sz-admin-user') || '');
  const [checking, setChecking] = useState(Boolean(sessionStorage.getItem('sz-admin-token')));
  const [activeTab, setActiveTab] = useState('messages');
  const [overview, setOverview] = useState({ messages: { total: 0, unread: 0, today: 0 }, socialLinks: 0 });
  const [toast, setToast] = useState(null);
  const [listCounts, setListCounts] = useState({ unread: 0, socials: 0 });

  const showToast = useCallback((message, type = 'success') => setToast({ message, type }), []);

  const refreshOverview = useCallback(async (activeToken) => {
    try { setOverview(await apiRequest('/admin/overview', { token: activeToken })); }
    catch (error) { showToast(error.message, 'error'); }
  }, [showToast]);

  const refreshCurrentOverview = useCallback(() => refreshOverview(token), [refreshOverview, token]);

  useEffect(() => {
    if (!token) return;
    let active = true;
    apiRequest('/admin/me', { token }).then((data) => {
      if (!active) return;
      setUsername(data.username);
      setChecking(false);
      refreshOverview(token);
    }).catch(() => {
      sessionStorage.removeItem('sz-admin-token');
      sessionStorage.removeItem('sz-admin-user');
      if (active) { setToken(''); setUsername(''); setChecking(false); }
    });
    return () => { active = false; };
  }, [token, refreshOverview]);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = window.setTimeout(() => setToast(null), 3600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const handleLogin = (newToken, newUsername) => {
    setChecking(true);
    sessionStorage.setItem('sz-admin-token', newToken);
    sessionStorage.setItem('sz-admin-user', newUsername);
    setUsername(newUsername);
    setToken(newToken);
  };

  const logout = () => {
    setChecking(false);
    sessionStorage.removeItem('sz-admin-token');
    sessionStorage.removeItem('sz-admin-user');
    setToken('');
    setUsername('');
    setOverview({ messages: { total: 0, unread: 0, today: 0 }, socialLinks: 0 });
  };

  const updateUnread = useCallback((value) => setListCounts((current) => ({ ...current, unread: typeof value === 'function' ? value(current).unread : value.unread })), []);
  const updateSocialCount = useCallback((socials) => setListCounts((current) => ({ ...current, socials })), []);

  if (checking) return <main className="admin-loading-screen"><span className="admin-spinner" />Checking secure session...</main>;
  if (!token) return <LoginScreen onLogin={handleLogin} />;

  return (
    <main className="admin-app-shell">
      <Sidebar active={activeTab} setActive={setActiveTab} unread={listCounts.unread || overview.messages.unread} onLogout={logout} />
      <div className="admin-main-column">
        <header className="admin-topbar"><div className="admin-breadcrumb">WORKSPACE <span>/</span> {activeTab === 'messages' ? 'CONTACT INBOX' : 'SOCIAL LINKS'}</div><div className="admin-topbar-right"><span className="admin-secure-label"><i /> SECURE SESSION</span><span className="admin-topbar-user">{username}</span><button onClick={logout} aria-label="Sign out"><FaRightFromBracket /></button></div></header>
        {activeTab === 'messages' ? <>
          <div className="admin-overview-grid"><StatCard icon={FaEnvelope} label="TOTAL MESSAGES" value={overview.messages.total} note="All time" /><StatCard icon={FaBell} label="UNREAD MESSAGES" value={overview.messages.unread} note="Waiting for your reply" /><StatCard icon={FaRegClock} label="RECEIVED TODAY" value={overview.messages.today} note="Since midnight" /><StatCard icon={FaShareNodes} label="SOCIAL PROFILES" value={overview.socialLinks} note="Visible links" /></div>
          <MessagesPanel token={token} onToast={showToast} onUnreadChange={updateUnread} onOverviewRefresh={refreshCurrentOverview} />
        </> : <SocialLinksPanel token={token} onToast={showToast} onSocialCount={updateSocialCount} onOverviewRefresh={refreshCurrentOverview} />}
        <footer className="admin-footer"><span>SHAIKAT ZAMAN SHIPON</span><span>PRIVATE PORTFOLIO WORKSPACE · 2026</span></footer>
      </div>
      {toast && <div className={`admin-toast ${toast.type}`} role="status"><span>{toast.type === 'success' ? <FaCheck /> : <FaXmark />}</span>{toast.message}</div>}
    </main>
  );
}
