import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  Check,
  Database,
  Eye,
  EyeOff,
  ImagePlus,
  Loader2,
  Lock,
  LogOut,
  Pencil,
  Plus,
  Search,
  Sparkles,
  Star,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { useMemo, useRef, useState } from "react";
import { useAuth } from "../lib/auth";
import { resolveProjectImage } from "../lib/content";
import { useProjects, type CmsProject, type ProjectInput, type ProjectKind } from "../lib/projects";
import { navigate } from "../lib/router";
import { isSupabaseConfigured } from "../lib/supabase";

const KINDS: ProjectKind[] = ["Web app", "Landing page", "Tool", "Experiment", "Site"];
const STACK_SUGGESTIONS = [
  "React",
  "TypeScript",
  "Tailwind CSS",
  "Next.js",
  "Vite",
  "Supabase",
  "Laravel",
  "PHP",
  "MySQL",
  "Node.js",
  "Framer Motion",
  "Three.js",
];

type Toast = { id: number; type: "success" | "error"; text: string };

const EMPTY_FORM: ProjectInput = {
  title: "",
  tagline: "",
  year: String(new Date().getFullYear()),
  kind: "Web app",
  image_url: "",
  description: "",
  problem: "",
  approach: "",
  stack: [],
  github_url: "",
  live_url: "",
  featured: false,
  published: true,
};

function LoginView({ onToast }: { onToast: (type: "success" | "error", text: string) => void }) {
  const { hasAdmin, signIn, signUpAdmin, loading, user, isAdmin, claimAdmin, signOut } = useAuth();
  const [mode, setMode] = useState<"login" | "setup">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [infoMessage, setInfoMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const isFirstSetup = hasAdmin === false;
  const activeMode = isFirstSetup ? mode : "login";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setInfoMessage(null);

    if (!email.trim() || !password) {
      setErrorMessage("Isi email dan password dulu ya.");
      return;
    }

    setSubmitting(true);
    try {
      if (activeMode === "setup") {
        if (password.length < 6) {
          setErrorMessage("Password minimal 6 karakter.");
          return;
        }
        const res = await signUpAdmin(email, password);
        if (res.error) {
          setErrorMessage(res.error);
        } else if (res.needsConfirmation) {
          setInfoMessage(
            "Akun berhasil dibuat! Cek email kamu untuk konfirmasi, lalu kembali ke sini untuk masuk.",
          );
          setMode("login");
        } else {
          onToast("success", "Akun admin CMS berhasil dibuat!");
        }
      } else {
        const res = await signIn(email, password);
        if (res.error) {
          setErrorMessage(res.error);
        } else {
          onToast("success", "Berhasil masuk ke CMS!");
        }
      }
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center px-5 pt-28">
        <div className="flex items-center gap-3 text-muted">
          <Loader2 size={18} className="animate-spin text-violet" />
          <span className="mono-label">Memeriksa sesi CMS...</span>
        </div>
      </div>
    );
  }

  // Logged in user exists, not yet admin, and no admin claimed yet
  if (user && !isAdmin && hasAdmin === false) {
    return (
      <div className="mx-auto max-w-md px-5 pb-20 pt-32">
        <div className="rounded-[24px] border border-line bg-card p-7 sm:p-9">
          <span className="mono-label text-violet">Setup Admin CMS</span>
          <h1 className="mt-3 font-display text-3xl font-extrabold">Aktifkan akses admin</h1>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            Kamu sudah login sebagai <strong className="text-ink">{user.email}</strong>. Klik tombol
            di bawah untuk menjadikan akun ini sebagai admin CMS portofolio.
          </p>
          <div className="mt-6 flex flex-col gap-3">
            <button
              onClick={async () => {
                setSubmitting(true);
                const res = await claimAdmin();
                setSubmitting(false);
                if (res.error) setErrorMessage(res.error);
                else onToast("success", "Akun berhasil dijadikan admin CMS!");
              }}
              disabled={submitting}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-violet px-6 py-3.5 text-paper transition-colors hover:bg-ink disabled:opacity-60"
            >
              {submitting ? <Loader2 size={16} className="animate-spin" /> : <Check size={16} />}
              <span className="mono-label">Jadikan Admin CMS</span>
            </button>
            <button
              onClick={() => void signOut()}
              className="mono-label rounded-full border border-line px-5 py-3 text-muted hover:border-ink hover:text-ink"
            >
              Ganti Akun
            </button>
          </div>
          {errorMessage && <p className="mt-4 text-sm text-pink">{errorMessage}</p>}
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-lg px-5 pb-24 pt-28 sm:pt-36">
      <div className="mb-8">
        <div className="flex items-center gap-3">
          <span className="h-px w-10 bg-violet" />
          <span className="mono-label text-violet">CMS — Portfolio Studio</span>
        </div>
        <h1 className="riso mt-4 text-[clamp(2.25rem,7vw,4rem)] font-extrabold" data-text="Kelola Karya.">
          Kelola Karya.
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          {isFirstSetup
            ? "Belum ada akun admin yang terdaftar. Buat akun admin pertamamu di sini — sekali setup, langsung bisa tambah & edit karya."
            : "Masuk dengan akun admin untuk menambah, mengedit, atau mengatur urutan portofolio kamu."}
        </p>
      </div>

      <div className="rounded-[24px] border border-line bg-card p-6 sm:p-8">
        {isFirstSetup && (
          <div className="mb-6 flex rounded-full border border-line bg-paper p-1">
            <button
              type="button"
              onClick={() => {
                setMode("setup");
                setErrorMessage(null);
              }}
              className={`mono-label flex-1 rounded-full py-2.5 transition-colors ${
                activeMode === "setup" ? "bg-violet text-paper" : "text-muted hover:text-ink"
              }`}
            >
              Buat Akun Admin
            </button>
            <button
              type="button"
              onClick={() => {
                setMode("login");
                setErrorMessage(null);
              }}
              className={`mono-label flex-1 rounded-full py-2.5 transition-colors ${
                activeMode === "login" ? "bg-violet text-paper" : "text-muted hover:text-ink"
              }`}
            >
              Sudah Punya Akun
            </button>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="cms-email" className="mono-label block text-muted">
              Email Admin
            </label>
            <input
              id="cms-email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="kamu@email.com"
              className="mt-2 w-full rounded-xl border border-line bg-paper px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-violet"
            />
          </div>

          <div>
            <label htmlFor="cms-password" className="mono-label block text-muted">
              Password
            </label>
            <input
              id="cms-password"
              type="password"
              required
              autoComplete={activeMode === "setup" ? "new-password" : "current-password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder={activeMode === "setup" ? "Minimal 6 karakter" : "••••••••"}
              className="mt-2 w-full rounded-xl border border-line bg-paper px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-violet"
            />
          </div>

          {errorMessage && (
            <div className="rounded-xl border border-pink/40 bg-pink/10 px-4 py-3 text-sm text-pink">
              {errorMessage}
            </div>
          )}

          {infoMessage && (
            <div className="rounded-xl border border-aqua/40 bg-aqua/10 px-4 py-3 text-sm text-aqua">
              {infoMessage}
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="mt-2 flex w-full items-center justify-center gap-2.5 rounded-full bg-violet px-6 py-3.5 text-paper transition-colors hover:bg-ink disabled:opacity-60"
          >
            {submitting ? <Loader2 size={16} className="animate-spin" /> : <Lock size={15} />}
            <span className="mono-label">
              {activeMode === "setup" ? "Daftar & Masuk CMS" : "Masuk ke CMS"}
            </span>
          </button>
        </form>

        <div className="mt-6 flex items-center justify-between border-t border-line pt-4">
          <button
            type="button"
            onClick={() => navigate("/portfolio")}
            className="mono-label text-muted transition-colors hover:text-ink"
          >
            ← Kembali ke Portfolio
          </button>
          <span className="mono-label flex items-center gap-1.5 text-aqua">
            <Database size={12} />
            Supabase
          </span>
        </div>
      </div>
    </div>
  );
}

function ProjectEditorModal({
  editing,
  onClose,
  onSaved,
  onToast,
}: {
  editing: CmsProject | null;
  onClose: () => void;
  onSaved: () => void;
  onToast: (type: "success" | "error", text: string) => void;
}) {
  const { createProject, updateProject, uploadProjectImage } = useProjects();
  const [form, setForm] = useState<ProjectInput>(() =>
    editing
      ? {
          title: editing.title,
          tagline: editing.tagline,
          year: editing.year,
          kind: editing.kind,
          image_url: editing.rawImageUrl,
          description: editing.description,
          problem: editing.problem,
          approach: editing.approach,
          stack: [...editing.stack],
          github_url: editing.github ?? "",
          live_url: editing.live ?? "",
          featured: Boolean(editing.featured),
          published: editing.published,
        }
      : { ...EMPTY_FORM },
  );
  const [stackInput, setStackInput] = useState("");
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const previewUrl = form.image_url ? resolveProjectImage(form.image_url) : "";

  const addStackTag = (raw: string) => {
    const parts = raw
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    if (parts.length === 0) return;
    setForm((prev) => {
      const next = [...prev.stack];
      for (const p of parts) {
        if (!next.some((item) => item.toLowerCase() === p.toLowerCase())) {
          next.push(p);
        }
      }
      return { ...prev, stack: next };
    });
    setStackInput("");
  };

  const removeStackTag = (tag: string) => {
    setForm((prev) => ({ ...prev, stack: prev.stack.filter((t) => t !== tag) }));
  };

  const handleFile = async (file: File) => {
    setUploading(true);
    const res = await uploadProjectImage(file);
    setUploading(false);
    if (res.error) {
      onToast("error", res.error);
      return;
    }
    if (res.url) {
      setForm((prev) => ({ ...prev, image_url: res.url! }));
      onToast("success", "Gambar berhasil diupload!");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim()) {
      onToast("error", "Judul karya wajib diisi.");
      return;
    }
    if (!form.tagline.trim()) {
      onToast("error", "Ringkasan singkat (tagline) wajib diisi.");
      return;
    }

    // Flush any pending stack text
    const pendingTags = stackInput
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    const finalStack = [...form.stack];
    for (const tag of pendingTags) {
      if (!finalStack.some((t) => t.toLowerCase() === tag.toLowerCase())) {
        finalStack.push(tag);
      }
    }

    const payload: ProjectInput = {
      ...form,
      stack: finalStack,
      description: form.description.trim() || form.tagline.trim(),
    };

    setSaving(true);
    try {
      if (editing?.dbId) {
        const res = await updateProject(editing.dbId, payload);
        if (res.error) {
          onToast("error", `Gagal menyimpan: ${res.error}`);
          return;
        }
        onToast("success", `"${payload.title}" berhasil diperbarui!`);
      } else {
        const res = await createProject(payload);
        if (res.error) {
          onToast("error", `Gagal menambahkan: ${res.error}`);
          return;
        }
        onToast("success", `"${payload.title}" berhasil ditambahkan ke portofolio!`);
      }
      onSaved();
    } finally {
      setSaving(false);
    }
  };

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={editing ? "Edit karya" : "Tambah karya baru"}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[88] flex items-end justify-center bg-ink/50 p-0 backdrop-blur-sm sm:items-center sm:p-5"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <motion.div
        initial={{ y: 28, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 20, opacity: 0 }}
        transition={{ duration: 0.25 }}
        className="flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-t-[26px] border border-line bg-paper sm:rounded-[26px]"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-line px-6 py-4">
          <div>
            <span className="mono-label text-violet">
              {editing ? "Edit Karya" : "Tambah Karya Baru"}
            </span>
            <h2 className="mt-1 font-display text-2xl font-extrabold">
              {editing ? editing.title : "Portofolio Baru"}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup form"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-violet hover:text-ink"
          >
            <X size={16} />
          </button>
        </div>

        {/* Scrollable Body */}
        <form id="cms-project-form" onSubmit={handleSubmit} className="flex-1 space-y-6 overflow-y-auto px-6 py-6">
          {/* Cover image upload */}
          <div>
            <label className="mono-label block text-muted">Gambar Cover</label>
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setDragOver(true);
              }}
              onDragLeave={() => setDragOver(false)}
              onDrop={(e) => {
                e.preventDefault();
                setDragOver(false);
                const f = e.dataTransfer.files?.[0];
                if (f) void handleFile(f);
              }}
              onClick={() => fileInputRef.current?.click()}
              className={`group relative mt-2 cursor-pointer overflow-hidden rounded-2xl border-2 border-dashed transition-colors ${
                dragOver
                  ? "border-violet bg-violet/10"
                  : "border-line bg-card hover:border-violet/60"
              }`}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="image/png,image/jpeg,image/webp,image/gif"
                className="hidden"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) void handleFile(f);
                  e.target.value = "";
                }}
              />

              {previewUrl ? (
                <div className="relative aspect-[16/9] w-full">
                  <img
                    src={previewUrl}
                    alt="Preview cover"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-ink/50 opacity-0 transition-opacity group-hover:opacity-100">
                    <span className="mono-label flex items-center gap-2 rounded-full bg-paper px-4 py-2 text-ink">
                      <Upload size={14} /> Ganti Gambar
                    </span>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center px-6 py-10 text-center">
                  {uploading ? (
                    <Loader2 size={28} className="animate-spin text-violet" />
                  ) : (
                    <ImagePlus size={28} className="text-muted transition-colors group-hover:text-violet" />
                  )}
                  <p className="mt-3 text-sm font-medium text-ink">
                    {uploading ? "Mengupload gambar..." : "Klik atau tarik gambar ke sini"}
                  </p>
                  <p className="mt-1 text-xs text-muted">PNG, JPG, WebP, atau GIF (maks 5MB)</p>
                </div>
              )}
            </div>

            <div className="mt-2.5 flex items-center gap-2">
              <input
                type="text"
                value={form.image_url}
                onChange={(e) => setForm((prev) => ({ ...prev, image_url: e.target.value }))}
                placeholder="Atau tempel URL gambar di sini (https://...)"
                className="w-full rounded-xl border border-line bg-card px-3.5 py-2 text-xs text-ink outline-none focus:border-violet"
              />
              {form.image_url && (
                <button
                  type="button"
                  onClick={() => setForm((prev) => ({ ...prev, image_url: "" }))}
                  className="shrink-0 rounded-xl border border-line px-3 py-2 text-xs text-muted hover:border-pink hover:text-pink"
                >
                  Hapus
                </button>
              )}
            </div>
          </div>

          {/* Main Info */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label htmlFor="f-title" className="mono-label block text-muted">
                Judul Karya *
              </label>
              <input
                id="f-title"
                type="text"
                required
                value={form.title}
                onChange={(e) => setForm((prev) => ({ ...prev, title: e.target.value }))}
                placeholder="Contoh: TMS Dewantara"
                className="mt-2 w-full rounded-xl border border-line bg-card px-4 py-3 text-sm text-ink outline-none focus:border-violet"
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="f-tagline" className="mono-label block text-muted">
                Ringkasan Singkat (Tagline) *
              </label>
              <input
                id="f-tagline"
                type="text"
                required
                value={form.tagline}
                onChange={(e) => setForm((prev) => ({ ...prev, tagline: e.target.value }))}
                placeholder="Satu kalimat singkat yang menjelaskan karya ini"
                className="mt-2 w-full rounded-xl border border-line bg-card px-4 py-3 text-sm text-ink outline-none focus:border-violet"
              />
            </div>

            <div>
              <label htmlFor="f-kind" className="mono-label block text-muted">
                Kategori
              </label>
              <select
                id="f-kind"
                value={form.kind}
                onChange={(e) => setForm((prev) => ({ ...prev, kind: e.target.value as ProjectKind }))}
                className="mt-2 w-full rounded-xl border border-line bg-card px-4 py-3 text-sm text-ink outline-none focus:border-violet"
              >
                {KINDS.map((k) => (
                  <option key={k} value={k}>
                    {k}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="f-year" className="mono-label block text-muted">
                Tahun
              </label>
              <input
                id="f-year"
                type="text"
                value={form.year}
                onChange={(e) => setForm((prev) => ({ ...prev, year: e.target.value }))}
                placeholder="2026"
                className="mt-2 w-full rounded-xl border border-line bg-card px-4 py-3 text-sm text-ink outline-none focus:border-violet"
              />
            </div>
          </div>

          {/* Tech Stack */}
          <div>
            <label htmlFor="f-stack" className="mono-label block text-muted">
              Tech Stack
            </label>
            <div className="mt-2 flex flex-wrap gap-2">
              {form.stack.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-1.5 rounded-full border border-violet/40 bg-violet/10 px-3 py-1 font-mono text-xs text-ink"
                >
                  {tag}
                  <button
                    type="button"
                    onClick={() => removeStackTag(tag)}
                    aria-label={`Hapus ${tag}`}
                    className="text-muted hover:text-pink"
                  >
                    <X size={12} />
                  </button>
                </span>
              ))}
            </div>
            <div className="mt-2 flex gap-2">
              <input
                id="f-stack"
                type="text"
                value={stackInput}
                onChange={(e) => setStackInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === ",") {
                    e.preventDefault();
                    addStackTag(stackInput);
                  }
                }}
                placeholder="Ketik teknologi lalu tekan Enter (misal: React, Tailwind)"
                className="w-full rounded-xl border border-line bg-card px-4 py-2.5 text-sm text-ink outline-none focus:border-violet"
              />
              <button
                type="button"
                onClick={() => addStackTag(stackInput)}
                className="mono-label shrink-0 rounded-xl border border-line bg-card px-4 py-2.5 text-muted hover:border-violet hover:text-ink"
              >
                Tambah
              </button>
            </div>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {STACK_SUGGESTIONS.filter(
                (s) => !form.stack.some((t) => t.toLowerCase() === s.toLowerCase()),
              )
                .slice(0, 8)
                .map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => addStackTag(s)}
                    className="rounded-full border border-line px-2.5 py-0.5 font-mono text-[11px] text-muted transition-colors hover:border-violet hover:text-ink"
                  >
                    + {s}
                  </button>
                ))}
            </div>
          </div>

          {/* Story details */}
          <div className="space-y-4 border-t border-line pt-5">
            <span className="mono-label block text-violet">Detail Proyek (Dossier)</span>

            <div>
              <label htmlFor="f-desc" className="mono-label block text-muted">
                Deskripsi Lengkap
              </label>
              <textarea
                id="f-desc"
                rows={2}
                value={form.description}
                onChange={(e) => setForm((prev) => ({ ...prev, description: e.target.value }))}
                placeholder="Penjelasan singkat tentang proyek ini (opsional, otomatis pakai tagline jika kosong)"
                className="mt-2 w-full rounded-xl border border-line bg-card px-4 py-3 text-sm text-ink outline-none focus:border-violet"
              />
            </div>

            <div>
              <label htmlFor="f-problem" className="mono-label block text-muted">
                Masalah yang Diselesaikan (The Problem)
              </label>
              <textarea
                id="f-problem"
                rows={2}
                value={form.problem}
                onChange={(e) => setForm((prev) => ({ ...prev, problem: e.target.value }))}
                placeholder="Kenapa proyek ini dibuat? Masalah apa yang ingin dipecahkan?"
                className="mt-2 w-full rounded-xl border border-line bg-card px-4 py-3 text-sm text-ink outline-none focus:border-violet"
              />
            </div>

            <div>
              <label htmlFor="f-approach" className="mono-label block text-muted">
                Pendekatan & Solusi (The Approach)
              </label>
              <textarea
                id="f-approach"
                rows={3}
                value={form.approach}
                onChange={(e) => setForm((prev) => ({ ...prev, approach: e.target.value }))}
                placeholder="Bagaimana kamu membangunnya? Fitur atau keputusan teknis apa yang menarik?"
                className="mt-2 w-full rounded-xl border border-line bg-card px-4 py-3 text-sm text-ink outline-none focus:border-violet"
              />
            </div>
          </div>

          {/* Links */}
          <div className="grid gap-4 border-t border-line pt-5 sm:grid-cols-2">
            <div>
              <label htmlFor="f-github" className="mono-label block text-muted">
                Link GitHub (Opsional)
              </label>
              <input
                id="f-github"
                type="url"
                value={form.github_url ?? ""}
                onChange={(e) => setForm((prev) => ({ ...prev, github_url: e.target.value }))}
                placeholder="https://github.com/..."
                className="mt-2 w-full rounded-xl border border-line bg-card px-4 py-2.5 text-sm text-ink outline-none focus:border-violet"
              />
            </div>
            <div>
              <label htmlFor="f-live" className="mono-label block text-muted">
                Link Live Demo (Opsional)
              </label>
              <input
                id="f-live"
                type="url"
                value={form.live_url ?? ""}
                onChange={(e) => setForm((prev) => ({ ...prev, live_url: e.target.value }))}
                placeholder="https://..."
                className="mt-2 w-full rounded-xl border border-line bg-card px-4 py-2.5 text-sm text-ink outline-none focus:border-violet"
              />
            </div>
          </div>

          {/* Toggles */}
          <div className="grid gap-3 border-t border-line pt-5 sm:grid-cols-2">
            <label className="flex cursor-pointer items-center justify-between gap-3 rounded-2xl border border-line bg-card px-4 py-3.5">
              <div>
                <span className="block text-sm font-medium text-ink">Publikasikan</span>
                <span className="text-xs text-muted">Tampil langsung di web portofolio</span>
              </div>
              <input
                type="checkbox"
                checked={form.published}
                onChange={(e) => setForm((prev) => ({ ...prev, published: e.target.checked }))}
                className="h-5 w-5 accent-violet"
              />
            </label>

            <label className="flex cursor-pointer items-center justify-between gap-3 rounded-2xl border border-line bg-card px-4 py-3.5">
              <div>
                <span className="block text-sm font-medium text-ink">Featured (Unggulan)</span>
                <span className="text-xs text-muted">Tampil ukuran besar di halaman karya</span>
              </div>
              <input
                type="checkbox"
                checked={form.featured}
                onChange={(e) => setForm((prev) => ({ ...prev, featured: e.target.checked }))}
                className="h-5 w-5 accent-violet"
              />
            </label>
          </div>
        </form>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 border-t border-line bg-paper px-6 py-4">
          <button
            type="button"
            onClick={onClose}
            className="mono-label rounded-full border border-line px-5 py-3 text-muted transition-colors hover:border-ink hover:text-ink"
          >
            Batal
          </button>
          <button
            type="submit"
            form="cms-project-form"
            disabled={saving || uploading}
            className="flex items-center gap-2 rounded-full bg-violet px-6 py-3 text-paper transition-colors hover:bg-ink disabled:opacity-60"
          >
            {saving ? <Loader2 size={15} className="animate-spin" /> : <Check size={15} />}
            <span className="mono-label">{editing ? "Simpan Perubahan" : "Tambah Karya"}</span>
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function Cms() {
  const { user, isAdmin, loading: authLoading, signOut } = useAuth();
  const {
    allProjects,
    loading: projectsLoading,
    source,
    updateProject,
    deleteProject,
    moveProject,
  } = useProjects();

  const [query, setQuery] = useState("");
  const [kindFilter, setKindFilter] = useState<"All" | ProjectKind>("All");
  const [editorOpen, setEditorOpen] = useState(false);
  const [editing, setEditing] = useState<CmsProject | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [toasts, setToasts] = useState<Toast[]>([]);

  const pushToast = (type: "success" | "error", text: string) => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, type, text }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3500);
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allProjects.filter((p) => {
      if (kindFilter !== "All" && p.kind !== kindFilter) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.stack.some((s) => s.toLowerCase().includes(q))
      );
    });
  }, [allProjects, kindFilter, query]);

  const stats = useMemo(
    () => ({
      total: allProjects.length,
      published: allProjects.filter((p) => p.published).length,
      drafts: allProjects.filter((p) => !p.published).length,
      featured: allProjects.filter((p) => p.featured).length,
    }),
    [allProjects],
  );

  if (!isSupabaseConfigured) {
    return (
      <div className="mx-auto max-w-xl px-5 pb-24 pt-32">
        <div className="rounded-[24px] border border-line bg-card p-8">
          <span className="mono-label text-pink">Konfigurasi Belum Lengkap</span>
          <h1 className="mt-3 font-display text-3xl font-extrabold">Supabase belum terhubung</h1>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            Pastikan file <code className="font-mono text-ink">.env</code> berisi{" "}
            <code className="font-mono text-ink">VITE_SUPABASE_URL</code> dan{" "}
            <code className="font-mono text-ink">VITE_SUPABASE_PUBLISHABLE_KEY</code>, lalu restart
            server dev.
          </p>
        </div>
      </div>
    );
  }

  if (authLoading || !isAdmin) {
    return (
      <>
        <LoginView onToast={pushToast} />
        <ToastStack toasts={toasts} />
      </>
    );
  }

  const openCreate = () => {
    setEditing(null);
    setEditorOpen(true);
  };

  const openEdit = (project: CmsProject) => {
    setEditing(project);
    setEditorOpen(true);
  };

  const handleTogglePublished = async (p: CmsProject) => {
    if (!p.dbId) return;
    setBusyId(p.dbId);
    const res = await updateProject(p.dbId, { published: !p.published });
    setBusyId(null);
    if (res.error) pushToast("error", res.error);
    else pushToast("success", p.published ? `"${p.title}" disembunyikan (Draft).` : `"${p.title}" dipublikasikan!`);
  };

  const handleToggleFeatured = async (p: CmsProject) => {
    if (!p.dbId) return;
    setBusyId(p.dbId);
    const res = await updateProject(p.dbId, { featured: !p.featured });
    setBusyId(null);
    if (res.error) pushToast("error", res.error);
    else pushToast("success", p.featured ? `"${p.title}" dilepas dari Featured.` : `"${p.title}" dijadikan Featured!`);
  };

  const handleMove = async (p: CmsProject, dir: "up" | "down") => {
    if (!p.dbId) return;
    setBusyId(p.dbId);
    const res = await moveProject(p.dbId, dir);
    setBusyId(null);
    if (res.error) pushToast("error", res.error);
  };

  const handleDelete = async (p: CmsProject) => {
    if (!p.dbId) return;
    setBusyId(p.dbId);
    const res = await deleteProject(p.dbId);
    setBusyId(null);
    setConfirmDeleteId(null);
    if (res.error) pushToast("error", res.error);
    else pushToast("success", `"${p.title}" berhasil dihapus.`);
  };

  return (
    <div className="px-5 pb-20 pt-28 sm:px-7 lg:pt-32">
      {/* Masthead */}
      <header className="border-b border-line pb-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="h-px w-10 bg-violet" />
            <span className="mono-label text-violet">CMS — Portfolio Studio</span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-aqua/40 bg-aqua/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-aqua">
              <span className="h-1.5 w-1.5 rounded-full bg-aqua" />
              {source === "supabase" ? "Supabase Live" : "Offline"}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="hidden font-mono text-xs text-muted sm:inline">{user?.email}</span>
            <button
              onClick={() => navigate("/portfolio")}
              className="flex items-center gap-1.5 rounded-full border border-line bg-card px-4 py-2 text-muted transition-colors hover:border-violet hover:text-ink"
            >
              <span className="mono-label">Lihat Web</span>
              <ArrowUpRight size={14} />
            </button>
            <button
              onClick={() => void signOut()}
              className="flex items-center gap-1.5 rounded-full border border-line bg-card px-4 py-2 text-muted transition-colors hover:border-pink hover:text-pink"
            >
              <LogOut size={14} />
              <span className="mono-label">Keluar</span>
            </button>
          </div>
        </div>

        <div className="mt-6 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <h1 className="riso text-[clamp(2.5rem,7vw,5rem)] font-extrabold" data-text="Kelola Karya.">
              Kelola Karya.
            </h1>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">
              Tambah, edit, upload gambar, atau atur urutan portofolio kamu dari satu tempat. Semua
              perubahan langsung tersimpan ke database Supabase.
            </p>
          </div>

          <button
            onClick={openCreate}
            className="group flex w-fit items-center gap-2.5 rounded-full bg-violet px-7 py-4 text-paper transition-colors hover:bg-ink"
          >
            <Plus size={18} />
            <span className="mono-label">Tambah Karya Baru</span>
          </button>
        </div>

        {/* Stats */}
        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            { label: "Total Karya", value: stats.total, accent: "text-ink" },
            { label: "Dipublikasi", value: stats.published, accent: "text-aqua" },
            { label: "Draft", value: stats.drafts, accent: "text-muted" },
            { label: "Featured", value: stats.featured, accent: "text-violet" },
          ].map((s) => (
            <div key={s.label} className="rounded-2xl border border-line bg-card px-5 py-4">
              <div className="mono-label text-muted">{s.label}</div>
              <div className={`tnum mt-2 font-display text-3xl font-extrabold ${s.accent}`}>
                {s.value}
              </div>
            </div>
          ))}
        </div>
      </header>

      {/* Toolbar */}
      <div className="mt-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="relative max-w-md flex-1">
          <Search
            size={15}
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted"
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari judul, tagline, atau tech stack..."
            className="w-full rounded-full border border-line bg-card py-2.5 pl-10 pr-4 text-sm text-ink outline-none transition-colors focus:border-violet"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {(["All", ...KINDS] as const).map((k) => {
            const active = kindFilter === k;
            return (
              <button
                key={k}
                onClick={() => setKindFilter(k)}
                className={`mono-label rounded-full border px-3.5 py-2 transition-colors ${
                  active
                    ? "border-violet bg-violet text-paper"
                    : "border-line bg-card text-muted hover:border-ink hover:text-ink"
                }`}
              >
                {k}
              </button>
            );
          })}
        </div>
      </div>

      {/* Project List */}
      <div className="mt-6 space-y-3">
        {projectsLoading && allProjects.length === 0 ? (
          <div className="flex items-center justify-center rounded-2xl border border-line bg-card py-16 text-muted">
            <Loader2 size={20} className="mr-3 animate-spin text-violet" />
            <span className="mono-label">Memuat data karya...</span>
          </div>
        ) : filtered.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-line bg-card px-6 py-16 text-center">
            <Sparkles size={28} className="mx-auto text-violet" />
            <p className="mt-3 font-display text-2xl font-extrabold">Belum ada karya yang cocok.</p>
            <p className="mt-1 text-sm text-muted">
              Coba ubah filter pencarian atau klik tombol Tambah Karya Baru.
            </p>
            <button
              onClick={openCreate}
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-violet px-6 py-3 text-paper hover:bg-ink"
            >
              <Plus size={16} />
              <span className="mono-label">Tambah Karya Baru</span>
            </button>
          </div>
        ) : (
          filtered.map((p) => {
            const globalIndex = allProjects.findIndex((item) => item.dbId === p.dbId);
            const isBusy = busyId === p.dbId;
            const isConfirming = confirmDeleteId === p.dbId;

            return (
              <div
                key={p.dbId ?? p.id}
                className={`flex flex-col gap-4 rounded-[20px] border bg-card p-4 transition-colors sm:flex-row sm:items-center ${
                  p.published ? "border-line" : "border-dashed border-line opacity-80"
                }`}
              >
                {/* Thumbnail */}
                <div className="relative h-28 w-full shrink-0 overflow-hidden rounded-xl border border-line sm:h-20 sm:w-28">
                  <img src={p.image} alt={p.title} className="h-full w-full object-cover" />
                  <span className="absolute left-2 top-2 rounded-full bg-paper/90 px-2 py-0.5 font-mono text-[10px] text-ink">
                    {p.num}
                  </span>
                </div>

                {/* Info */}
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="truncate font-display text-xl font-extrabold">{p.title}</h3>
                    <span className="rounded-full border border-line bg-paper px-2.5 py-0.5 font-mono text-[10px] text-muted">
                      {p.kind} · {p.year}
                    </span>
                    {p.featured && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-violet/15 px-2.5 py-0.5 font-mono text-[10px] text-violet">
                        <Star size={10} className="fill-current" /> Featured
                      </span>
                    )}
                    {!p.published && (
                      <span className="rounded-full bg-pink/15 px-2.5 py-0.5 font-mono text-[10px] text-pink">
                        Draft
                      </span>
                    )}
                  </div>
                  <p className="mt-1 truncate text-sm text-muted">{p.tagline}</p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {p.stack.slice(0, 5).map((s) => (
                      <span
                        key={s}
                        className="rounded-full border border-line px-2 py-0.5 font-mono text-[10px] text-muted"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="flex flex-wrap items-center gap-1.5 sm:shrink-0">
                  {/* Reorder */}
                  <button
                    type="button"
                    disabled={isBusy || globalIndex <= 0}
                    onClick={() => void handleMove(p, "up")}
                    title="Pindah ke atas"
                    aria-label="Pindah ke atas"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-ink hover:text-ink disabled:opacity-30"
                  >
                    <ArrowUp size={14} />
                  </button>
                  <button
                    type="button"
                    disabled={isBusy || globalIndex === allProjects.length - 1}
                    onClick={() => void handleMove(p, "down")}
                    title="Pindah ke bawah"
                    aria-label="Pindah ke bawah"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-ink hover:text-ink disabled:opacity-30"
                  >
                    <ArrowDown size={14} />
                  </button>

                  {/* Featured toggle */}
                  <button
                    type="button"
                    disabled={isBusy}
                    onClick={() => void handleToggleFeatured(p)}
                    title={p.featured ? "Lepas Featured" : "Jadikan Featured"}
                    aria-label={p.featured ? "Lepas Featured" : "Jadikan Featured"}
                    className={`flex h-9 w-9 items-center justify-center rounded-full border transition-colors ${
                      p.featured
                        ? "border-violet bg-violet/15 text-violet"
                        : "border-line text-muted hover:border-violet hover:text-violet"
                    }`}
                  >
                    <Star size={14} className={p.featured ? "fill-current" : ""} />
                  </button>

                  {/* Publish toggle */}
                  <button
                    type="button"
                    disabled={isBusy}
                    onClick={() => void handleTogglePublished(p)}
                    title={p.published ? "Sembunyikan (Draft)" : "Publikasikan"}
                    aria-label={p.published ? "Sembunyikan (Draft)" : "Publikasikan"}
                    className={`flex h-9 w-9 items-center justify-center rounded-full border transition-colors ${
                      p.published
                        ? "border-aqua/50 bg-aqua/10 text-aqua"
                        : "border-line text-muted hover:border-aqua hover:text-aqua"
                    }`}
                  >
                    {p.published ? <Eye size={14} /> : <EyeOff size={14} />}
                  </button>

                  {/* Edit */}
                  <button
                    type="button"
                    disabled={isBusy}
                    onClick={() => openEdit(p)}
                    className="flex h-9 items-center gap-1.5 rounded-full border border-line px-3.5 text-ink transition-colors hover:border-violet hover:text-violet"
                  >
                    <Pencil size={13} />
                    <span className="mono-label">Edit</span>
                  </button>

                  {/* Delete with inline confirm */}
                  {isConfirming ? (
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => void handleDelete(p)}
                        className="mono-label rounded-full bg-pink px-3 py-2 text-paper"
                      >
                        Hapus!
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(null)}
                        className="mono-label rounded-full border border-line px-2.5 py-2 text-muted"
                      >
                        Batal
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={() => setConfirmDeleteId(p.dbId ?? null)}
                      title="Hapus karya"
                      aria-label="Hapus karya"
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-pink hover:text-pink"
                    >
                      <Trash2 size={14} />
                    </button>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Editor Modal */}
      <AnimatePresence>
        {editorOpen && (
          <ProjectEditorModal
            editing={editing}
            onClose={() => setEditorOpen(false)}
            onSaved={() => setEditorOpen(false)}
            onToast={pushToast}
          />
        )}
      </AnimatePresence>

      <ToastStack toasts={toasts} />
    </div>
  );
}

function ToastStack({ toasts }: { toasts: Toast[] }) {
  return (
    <div className="pointer-events-none fixed bottom-5 right-5 z-[95] flex flex-col gap-2">
      <AnimatePresence>
        {toasts.map((t) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            className={`pointer-events-auto rounded-full border px-5 py-3 font-mono text-xs shadow-lg backdrop-blur-md ${
              t.type === "error"
                ? "border-pink bg-pink text-paper"
                : "border-violet bg-ink text-paper"
            }`}
          >
            {t.text}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
