import React, { useEffect, useState, useRef } from 'react';
import {
  Plus,
  Search,
  Star,
  Edit2,
  Trash2,
  Download,
  Upload,
  Eye,
} from 'lucide-react';
import { contactApi } from '../api/contactApi';
import ContactModal from '../components/ContactModal';

export default function AllContacts({ onSelectContact }) {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [filterCategory, setFilterCategory] = useState('All');
  const [sortBy, setSortBy] = useState('newest');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingContact, setEditingContact] = useState(null);
  const fileInputRef = useRef(null);

  const loadContacts = () => {
    setLoading(true);
    contactApi
      .getAll()
      .then((data) => setContacts(data))
      .catch((err) => setError(err.message || 'Failed to load contacts'))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadContacts();
  }, []);

  const handleSave = async (form) => {
    if (editingContact) {
      await contactApi.update(editingContact.id, form);
    } else {
      await contactApi.create(form);
    }
    loadContacts();
  };

  const handleDelete = async (id) => {
    await contactApi.remove(id);
    loadContacts();
  };

  const handleToggleFavourite = async (id) => {
    await contactApi.toggleFavourite(id);
    loadContacts();
  };

  const handleImportCsv = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      await contactApi.importCsv(file);
      loadContacts();
    } catch (err) {
      setError(err.message || 'CSV import failed');
    } finally {
      e.target.value = '';
    }
  };

  const filtered = contacts
    .filter((c) => {
      const q = search.toLowerCase();
      const matchesSearch =
        c.fullName?.toLowerCase().includes(q) ||
        c.phone?.toLowerCase().includes(q) ||
        c.email?.toLowerCase().includes(q) ||
        c.company?.toLowerCase().includes(q);
      if (!matchesSearch) return false;

      if (filterCategory === 'Favourites') return c.favourite;
      if (filterCategory !== 'All') return c.category === filterCategory;
      return true;
    })
    .sort((a, b) => {
      if (sortBy === 'name-asc') return a.fullName.localeCompare(b.fullName);
      if (sortBy === 'name-desc') return b.fullName.localeCompare(a.fullName);
      return (b.id || 0) - (a.id || 0);
    });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-navy-900">All Contacts</h1>
          <p className="text-sm text-slate-500">
            Create, search, filter, and manage your contacts
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <input
            ref={fileInputRef}
            type="file"
            accept=".csv"
            onChange={handleImportCsv}
            className="hidden"
          />
          <button
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-sm font-medium"
          >
            <Upload className="w-4 h-4" />
            <span>Import CSV</span>
          </button>
          <a
            href={contactApi.exportCsvUrl()}
            download="contacts.csv"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-sm font-medium"
          >
            <Download className="w-4 h-4" />
            <span>Export CSV</span>
          </a>
          <button
            data-testid="add-contact-btn"
            onClick={() => {
              setEditingContact(null);
              setModalOpen(true);
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-sm font-medium"
          >
            <Plus className="w-4 h-4" />
            <span>Add Contact</span>
          </button>
        </div>
      </div>

      {error && (
        <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
          {error}
        </div>
      )}

      {/* Search, Filter, Sort */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm flex flex-col md:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            data-testid="search-input"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, phone, email, or company..."
            className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
          />
        </div>

        <select
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
          className="px-3.5 py-2 rounded-xl border border-slate-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
        >
          <option value="All">All Categories</option>
          <option value="Personal">Personal</option>
          <option value="Professional">Professional</option>
          <option value="Favourites">Favourites</option>
        </select>

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="px-3.5 py-2 rounded-xl border border-slate-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
        >
          <option value="newest">Newest First</option>
          <option value="name-asc">Name (A–Z)</option>
          <option value="name-desc">Name (Z–A)</option>
        </select>
      </div>

      {/* Contacts Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-x-auto">
        {loading ? (
          <div className="p-6 text-sm text-slate-500">Loading contacts...</div>
        ) : filtered.length === 0 ? (
          <div className="p-8 text-center text-sm text-slate-500">
            No contacts found.
          </div>
        ) : (
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-500 uppercase">
                <th className="py-3.5 px-4">Name</th>
                <th className="py-3.5 px-4">Phone</th>
                <th className="py-3.5 px-4">Email</th>
                <th className="py-3.5 px-4">Company</th>
                <th className="py-3.5 px-4">Category</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {filtered.map((contact) => (
                <tr key={contact.id} className="hover:bg-slate-50">
                  <td className="py-3.5 px-4 font-medium text-navy-900">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleToggleFavourite(contact.id)}
                        title="Toggle Favourite"
                        className="text-amber-500 hover:scale-110 transition-transform"
                      >
                        <Star
                          className={`w-4 h-4 ${
                            contact.favourite ? 'fill-amber-400' : 'text-slate-300'
                          }`}
                        />
                      </button>
                      <span>{contact.fullName}</span>
                    </div>
                  </td>
                  <td className="py-3.5 px-4 text-slate-600">{contact.phone}</td>
                  <td className="py-3.5 px-4 text-slate-600">{contact.email || '—'}</td>
                  <td className="py-3.5 px-4 text-slate-600">{contact.company || '—'}</td>
                  <td className="py-3.5 px-4">
                    <span
                      className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                        contact.category === 'Professional'
                          ? 'bg-navy-100 text-navy-800'
                          : 'bg-purple-100 text-purple-700'
                      }`}
                    >
                      {contact.category}
                    </span>
                  </td>
                  <td className="py-3.5 px-4">
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        onClick={() => onSelectContact(contact)}
                        title="View Details"
                        className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-navy-900"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button
                        data-testid={`edit-contact-${contact.id}`}
                        onClick={() => {
                          setEditingContact(contact);
                          setModalOpen(true);
                        }}
                        title="Edit"
                        className="p-1.5 rounded-lg text-slate-500 hover:bg-purple-50 hover:text-purple-700"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        data-testid={`delete-contact-${contact.id}`}
                        onClick={() => handleDelete(contact.id)}
                        title="Delete"
                        className="p-1.5 rounded-lg text-slate-500 hover:bg-red-50 hover:text-red-600"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <ContactModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSave={handleSave}
        initialData={editingContact}
      />
    </div>
  );
}
