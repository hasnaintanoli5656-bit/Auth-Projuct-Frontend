import { useState } from "react";
import { useNavigate } from "react-router-dom";
import PageHeader from "../components/ui/PageHeader";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import Badge from "../components/ui/Badge";
import ConfirmDialog from "../components/ui/ConfirmDialog";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { authApi } from "../api/services";

export default function Profile() {
  const { user, refreshUser, logout, isAdmin } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: user.username, email: user.email });
  const [saving, setSaving] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const changed = form.username !== user.username || form.email !== user.email;

  const save = async (e) => {
    e.preventDefault();
    if (form.username.trim().length < 3) return toast.error("Username needs at least 3 characters.");
    setSaving(true);
    try {
      // only whitelisted fields are sent so role/password can't be changed from here
      await authApi.updateMe({ username: form.username.trim(), email: form.email.trim() });
      await refreshUser();
      toast.success("Profile updated.");
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSaving(false);
    }
  };

  const del = async () => {
    setDeleting(true);
    try {
      await authApi.deleteMe();
      logout();
      navigate("/login");
    } catch (err) {
      toast.error(err.message);
      setDeleting(false);
    }
  };

  return (
    <>
      <PageHeader title="My profile" subtitle="Update how you appear in Stockroom." />
      <section className="panel narrow">
        <div className="badges">
          <Badge tone={isAdmin ? "brand" : "neutral"}>{isAdmin ? "Admin" : "Member"}</Badge>
          <Badge tone={user.isEmailVerified ? "ok" : "warn"}>{user.isEmailVerified ? "Email verified" : "Email not verified"}</Badge>
        </div>
        <form onSubmit={save} noValidate>
          <Input label="Username" value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })} />
          <Input label="Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          <Button type="submit" loading={saving} disabled={!changed}>Save changes</Button>
        </form>
      </section>
      <section className="panel narrow danger-zone">
        <h2>Delete account</h2>
        <p className="muted">This removes your account permanently.</p>
        <Button variant="danger" onClick={() => setConfirmDelete(true)}>Delete my account</Button>
      </section>
      <ConfirmDialog open={confirmDelete} title="Delete your account?" message="You’ll be logged out and your account can’t be recovered." confirmLabel="Delete account" loading={deleting} onClose={() => setConfirmDelete(false)} onConfirm={del} />
    </>
  );
}
