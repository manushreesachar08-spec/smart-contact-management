import React, { useEffect, useState } from 'react';
import { Users, User, Briefcase, Star, Clock, ArrowRight } from 'lucide-react';
import { contactApi } from '../api/contactApi';

export default function Dashboard({ onSelectContact, onNavigate }) {
  const [stats, setStats] = useState({
    totalContacts: 0,
    personalContacts: 0,
    professionalContacts: 0,
    favouriteContacts: 0,
    recentContacts: [],
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    contactApi
      .getStats()
      .then((data) => setStats(data))
      .catch((err) => setError(err.message || 'Failed to load dashboard stats'))
      .finally(() => setLoading(false));
  }, []);

  const cards = [
    {
      label: 'Total Contacts',
      value: stats.totalContacts,
      icon: Users,
      accent: 'bg-navy-800 text-white',
    },
    {
      label: 'Personal Contacts',
      value: stats.personalContacts,
      icon: User,
      accent: 'bg-purple-600 text-white',
    },
    {
      label: 'Professional Contacts',
      value: stats.professionalContacts,
      icon: Briefcase,
      accent: 'bg-navy-700 text-white',
    },
    {
      label: 'Favourite Contacts',
      value: stats.favouriteContacts,
      icon: Star,
      accent: 'bg-amber-500 text-white',
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-navy-900">Dashboard</h1>
          <p className="text-sm text-slate-500">
            Overview of your contacts and recent activity
          </p>
        </div>
        <button
          onClick={() => onNavigate('contacts')}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-sm font-medium"
        >
          <span>Manage Contacts</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {error && (
        <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
          {error}
        </div>
      )}

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex items-center justify-between"
            >
              <div>
                <p className="text-sm text-slate-500 font-medium">{card.label}</p>
                <p className="text-3xl font-bold text-navy-900 mt-1">
                  {loading ? '—' : card.value}
                </p>
              </div>
              <div className={`p-3 rounded-xl ${card.accent}`}>
                <Icon className="w-6 h-6" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Recently Added Contacts */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 flex items-center gap-2">
          <Clock className="w-5 h-5 text-purple-600" />
          <h2 className="text-base font-semibold text-navy-900">
            Recently Added Contacts
          </h2>
        </div>

        {loading ? (
          <div className="p-6 text-sm text-slate-500">Loading recent contacts...</div>
        ) : stats.recentContacts.length === 0 ? (
          <div className="p-6 text-sm text-slate-500">
            No contacts yet. Go to All Contacts to add your first contact.
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {stats.recentContacts.map((c) => (
              <div
                key={c.id}
                onClick={() => onSelectContact(c)}
                className="px-6 py-4 flex items-center justify-between hover:bg-slate-50 cursor-pointer"
              >
                <div>
                  <p className="font-medium text-navy-900">{c.fullName}</p>
                  <p className="text-sm text-slate-500">
                    {c.phone} {c.email ? `• ${c.email}` : ''}
                  </p>
                </div>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium ${
                    c.category === 'Professional'
                      ? 'bg-navy-100 text-navy-800'
                      : 'bg-purple-100 text-purple-700'
                  }`}
                >
                  {c.category}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
