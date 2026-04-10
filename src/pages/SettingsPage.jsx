import { useAuth } from '../hooks/useAuth';

export default function SettingsPage() {
  const { user } = useAuth();
  return (
    <div className="stack">
      <h2>Settings</h2>
      <div className="card">
        <p><strong>Institute Owner:</strong> {user?.email}</p>
        <p><strong>Tenant UID:</strong> {user?.uid}</p>
        <p>All records are scoped under users/{user?.uid}/*</p>
      </div>
    </div>
  );
}
