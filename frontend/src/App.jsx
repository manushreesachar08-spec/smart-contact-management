import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import AllContacts from './pages/AllContacts';
import ContactDetails from './pages/ContactDetails';
import DevOpsIntegration from './pages/DevOpsIntegration';
import Settings from './pages/Settings';

export default function App() {
  const [activePage, setActivePage] = useState('dashboard');
  const [selectedContact, setSelectedContact] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelectContact = (contact) => {
    setSelectedContact(contact);
    setActivePage('details');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col lg:flex-row">
      <Sidebar
        activePage={activePage}
        onNavigate={setActivePage}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />

      <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
        {activePage === 'dashboard' && (
          <Dashboard
            onSelectContact={handleSelectContact}
            onNavigate={setActivePage}
          />
        )}
        {activePage === 'contacts' && (
          <AllContacts onSelectContact={handleSelectContact} />
        )}
        {activePage === 'details' && (
          <ContactDetails
            contact={selectedContact}
            onBack={() => setActivePage('contacts')}
          />
        )}
        {activePage === 'devops' && <DevOpsIntegration />}
        {activePage === 'settings' && <Settings />}
      </main>
    </div>
  );
}
