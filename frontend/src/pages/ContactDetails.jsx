import React from 'react';
import {
  ArrowLeft,
  Phone,
  Mail,
  Building2,
  MapPin,
  Tag,
  FileText,
  Star,
} from 'lucide-react';

export default function ContactDetails({ contact, onBack }) {
  if (!contact) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center">
        <p className="text-slate-500 text-sm">No contact selected.</p>
        <button
          onClick={onBack}
          className="mt-4 px-4 py-2 rounded-xl bg-purple-600 text-white text-sm font-medium"
        >
          Back to Contacts
        </button>
      </div>
    );
  }

  const fields = [
    { label: 'Phone Number', value: contact.phone, icon: Phone },
    { label: 'Email Address', value: contact.email || 'Not provided', icon: Mail },
    { label: 'Company', value: contact.company || 'Not provided', icon: Building2 },
    { label: 'Address', value: contact.address || 'Not provided', icon: MapPin },
    { label: 'Category', value: contact.category, icon: Tag },
  ];

  return (
    <div className="space-y-6">
      <button
        onClick={onBack}
        className="inline-flex items-center gap-2 text-sm font-medium text-navy-800 hover:text-purple-700"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to All Contacts</span>
      </button>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="bg-navy-900 text-white px-6 py-6 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">{contact.fullName}</h1>
            <p className="text-sm text-slate-300 mt-1">{contact.company || contact.category}</p>
          </div>
          {contact.favourite && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-medium">
              <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
              Favourite
            </span>
          )}
        </div>

        <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          {fields.map((f) => {
            const Icon = f.icon;
            return (
              <div key={f.label} className="flex items-start gap-3">
                <div className="p-2.5 rounded-xl bg-purple-50 text-purple-600">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-400 uppercase">{f.label}</p>
                  <p className="text-sm font-medium text-navy-900 mt-0.5">{f.value}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="px-6 pb-6">
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <div className="flex items-center gap-2 text-xs font-medium text-slate-500 uppercase mb-1.5">
              <FileText className="w-4 h-4 text-purple-600" />
              <span>Notes</span>
            </div>
            <p className="text-sm text-slate-700 whitespace-pre-line">
              {contact.notes || 'No notes added for this contact.'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
