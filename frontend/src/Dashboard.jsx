import React, { useEffect, useState } from 'react';
import api from './api';

const STATUSES = ['new', 'follow-up', 'prospect', 'closed'];
const RESULTS = ['won', 'lost'];

function Dashboard() {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [creating, setCreating] = useState(false);

  const fetchLeads = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await api.get('/leads');
      setLeads(res.data || []);
    } catch (err) {
      const msg = err?.response?.data?.msg || 'Failed to load leads';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLeads();
  }, []);

  const handleCreateLead = async (e) => {
    e.preventDefault();
    setCreating(true);
    setError('');
    try {
      const res = await api.post('/leads', { name, email, phone });
      setLeads((prev) => [res.data, ...prev]);
      setName('');
      setEmail('');
      setPhone('');
    } catch (err) {
      const msg = err?.response?.data?.msg || 'Failed to create lead';
      setError(msg);
    } finally {
      setCreating(false);
    }
  };

  const updateLead = async (id, updates) => {
    try {
      const res = await api.put(`/leads/${id}`, updates);
      setLeads((prev) => prev.map((l) => (l._id === id ? res.data : l)));
    } catch (err) {
      const msg = err?.response?.data?.msg || 'Failed to update lead';
      setError(msg);
    }
  };

  const handleStatusChange = (lead, newStatus) => {
    updateLead(lead._id, { status: newStatus });
  };

  const handleResultChange = (lead, newResult) => {
    updateLead(lead._id, { result: newResult || null });
  };

  const handleExport = async () => {
    try {
      const res = await api.get('/leads/export/excel', { responseType: 'blob' });
      const url = window.URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'leads.xlsx');
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (err) {
      const msg = err?.response?.data?.msg || 'Failed to export leads';
      setError(msg);
    }
  };

  return (
    <div className="space-y-8">
      <section>
        <h2 className="text-lg font-semibold mb-4">Create new lead</h2>
        <form onSubmit={handleCreateLead} className="grid gap-4 md:grid-cols-4">
          <input
            type="text"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="rounded-md bg-slate-950 border border-slate-800 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
          />
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="rounded-md bg-slate-950 border border-slate-800 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
          />
          <input
            type="tel"
            placeholder="Phone"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="rounded-md bg-slate-950 border border-slate-800 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
          />
          <button
            type="submit"
            disabled={creating}
            className="rounded-md bg-emerald-600 hover:bg-emerald-500 disabled:bg-emerald-800 text-sm font-medium px-4 py-2"
          >
            {creating ? 'Creating...' : 'Add lead'}
          </button>
        </form>
      </section>

      <section className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-lg font-semibold">Leads</h2>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={fetchLeads}
              className="text-xs px-3 py-1.5 rounded-md border border-slate-700 hover:bg-slate-800"
            >
              Refresh
            </button>
            <button
              type="button"
              onClick={handleExport}
              className="text-xs px-3 py-1.5 rounded-md bg-sky-600 hover:bg-sky-500"
            >
              Export Excel
            </button>
          </div>
        </div>

        {error && <p className="text-sm text-red-400">{error}</p>}

        {loading ? (
          <p className="text-sm text-slate-400">Loading leads...</p>
        ) : leads.length === 0 ? (
          <p className="text-sm text-slate-400">No leads yet. Create your first one above.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm border border-slate-800 rounded-lg overflow-hidden">
              <thead className="bg-slate-900/80">
                <tr>
                  <th className="px-3 py-2 text-left font-medium text-slate-300">Name</th>
                  <th className="px-3 py-2 text-left font-medium text-slate-300">Email</th>
                  <th className="px-3 py-2 text-left font-medium text-slate-300">Phone</th>
                  <th className="px-3 py-2 text-left font-medium text-slate-300">Status</th>
                  <th className="px-3 py-2 text-left font-medium text-slate-300">Result</th>
                  <th className="px-3 py-2 text-left font-medium text-slate-300">Created</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 bg-slate-950/60">
                {leads.map((lead) => (
                  <tr key={lead._id} className="hover:bg-slate-900/60">
                    <td className="px-3 py-2 whitespace-nowrap">{lead.name}</td>
                    <td className="px-3 py-2 whitespace-nowrap text-slate-300">{lead.email}</td>
                    <td className="px-3 py-2 whitespace-nowrap text-slate-300">{lead.phone}</td>
                    <td className="px-3 py-2">
                      <select
                        value={lead.status}
                        onChange={(e) => handleStatusChange(lead, e.target.value)}
                        className="text-xs rounded-md bg-slate-900 border border-slate-700 px-2 py-1 focus:outline-none focus:ring-1 focus:ring-sky-500"
                      >
                        {STATUSES.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="px-3 py-2">
                      <select
                        value={lead.result || ''}
                        onChange={(e) => handleResultChange(lead, e.target.value)}
                        className="text-xs rounded-md bg-slate-900 border border-slate-700 px-2 py-1 focus:outline-none focus:ring-1 focus:ring-sky-500"
                      >
                        <option value="">-</option>
                        {RESULTS.map((r) => (
                          <option key={r} value={r}>
                            {r}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="px-3 py-2 text-slate-400 text-xs whitespace-nowrap">
                      {lead.createdAt ? new Date(lead.createdAt).toLocaleString() : '-'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}

export default Dashboard;


