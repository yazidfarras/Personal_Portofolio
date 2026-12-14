import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { PROJECTS as FALLBACK_PROJECTS, resolveProjectImage, type Project } from "./content";
import { isSupabaseConfigured, supabase } from "./supabase";
import { useAuth } from "./auth";

export type ProjectKind = Project["kind"];

export type CmsProject = Project & {
  dbId?: string;
  slug: string;
  rawImageUrl: string;
  published: boolean;
  sortOrder: number;
  createdAt?: string;
  updatedAt?: string;
};

export type ProjectInput = {
  title: string;
  tagline: string;
  year: string;
  kind: ProjectKind;
  image_url: string;
  description: string;
  problem: string;
  approach: string;
  stack: string[];
  github_url?: string | null;
  live_url?: string | null;
  featured: boolean;
  published: boolean;
};

type DbProjectRow = {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  year: string;
  kind: ProjectKind;
  image_url: string;
  description: string;
  problem: string;
  approach: string;
  stack: string[];
  github_url: string | null;
  live_url: string | null;
  featured: boolean;
  published: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
};

type ProjectsContextValue = {
  /** Published projects ready for public display, with auto-calculated num ("01", "02", ...) */
  projects: CmsProject[];
  /** All projects including drafts (visible to admin in CMS) */
  allProjects: CmsProject[];
  loading: boolean;
  error: string | null;
  source: "supabase" | "fallback";
  refresh: () => Promise<void>;
  createProject: (input: ProjectInput) => Promise<{ error: string | null; project?: CmsProject }>;
  updateProject: (dbId: string, input: Partial<ProjectInput> & { sort_order?: number }) => Promise<{ error: string | null }>;
  deleteProject: (dbId: string) => Promise<{ error: string | null }>;
  moveProject: (dbId: string, direction: "up" | "down") => Promise<{ error: string | null }>;
  uploadProjectImage: (file: File) => Promise<{ url: string | null; error: string | null }>;
};

const ProjectsContext = createContext<ProjectsContextValue | null>(null);

function slugify(text: string): string {
  const base = text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return base || `project-${Date.now()}`;
}

function mapRows(rows: DbProjectRow[]): CmsProject[] {
  return rows.map((row, idx) => ({
    id: row.slug,
    dbId: row.id,
    slug: row.slug,
    num: String(idx + 1).padStart(2, "0"),
    title: row.title,
    tagline: row.tagline,
    year: row.year,
    kind: row.kind,
    image: resolveProjectImage(row.image_url),
    rawImageUrl: row.image_url,
    description: row.description,
    problem: row.problem,
    approach: row.approach,
    stack: Array.isArray(row.stack) ? row.stack : [],
    github: row.github_url || undefined,
    live: row.live_url || undefined,
    featured: row.featured,
    published: row.published,
    sortOrder: row.sort_order,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  }));
}

function mapFallback(): CmsProject[] {
  return FALLBACK_PROJECTS.map((p, idx) => ({
    ...p,
    slug: slugify(p.id),
    num: String(idx + 1).padStart(2, "0"),
    rawImageUrl: p.image,
    published: true,
    sortOrder: idx + 1,
  }));
}

export function ProjectsProvider({ children }: { children: ReactNode }) {
  const { isAdmin } = useAuth();
  const [allProjects, setAllProjects] = useState<CmsProject[]>(() => mapFallback());
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [source, setSource] = useState<"supabase" | "fallback">("fallback");

  const refresh = useCallback(async () => {
    if (!isSupabaseConfigured || !supabase) {
      setAllProjects(mapFallback());
      setSource("fallback");
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);

    const { data, error: fetchError } = await supabase
      .from("portfolio_projects")
      .select("*")
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: false });

    if (fetchError) {
      setError(fetchError.message);
      setAllProjects(mapFallback());
      setSource("fallback");
    } else if (data) {
      setAllProjects(mapRows(data as DbProjectRow[]));
      setSource("supabase");
    }

    setLoading(false);
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh, isAdmin]);

  const projects = useMemo(() => {
    const pub = allProjects.filter((p) => p.published);
    return pub.map((p, idx) => ({
      ...p,
      num: String(idx + 1).padStart(2, "0"),
    }));
  }, [allProjects]);

  const createProject = useCallback(
    async (input: ProjectInput): Promise<{ error: string | null; project?: CmsProject }> => {
      if (!supabase) return { error: "Supabase belum terkonfigurasi." };

      const baseSlug = slugify(input.title);
      const slugExists = allProjects.some((p) => p.slug === baseSlug);
      const slug = slugExists ? `${baseSlug}-${Date.now().toString().slice(-4)}` : baseSlug;

      const minOrder = allProjects.reduce((min, p) => Math.min(min, p.sortOrder), 1);

      const { data, error: insertError } = await supabase
        .from("portfolio_projects")
        .insert({
          slug,
          title: input.title.trim(),
          tagline: input.tagline.trim(),
          year: input.year.trim() || String(new Date().getFullYear()),
          kind: input.kind,
          image_url: input.image_url.trim(),
          description: input.description.trim() || input.tagline.trim(),
          problem: input.problem.trim(),
          approach: input.approach.trim(),
          stack: input.stack.map((s) => s.trim()).filter(Boolean),
          github_url: input.github_url?.trim() || null,
          live_url: input.live_url?.trim() || null,
          featured: input.featured,
          published: input.published,
          sort_order: minOrder - 1,
        })
        .select("*")
        .single();

      if (insertError) return { error: insertError.message };
      await refresh();
      const mapped = mapRows([data as DbProjectRow])[0];
      return { error: null, project: mapped };
    },
    [allProjects, refresh],
  );

  const updateProject = useCallback(
    async (
      dbId: string,
      input: Partial<ProjectInput> & { sort_order?: number },
    ): Promise<{ error: string | null }> => {
      if (!supabase) return { error: "Supabase belum terkonfigurasi." };

      const payload: Record<string, unknown> = {};
      if (input.title !== undefined) payload.title = input.title.trim();
      if (input.tagline !== undefined) payload.tagline = input.tagline.trim();
      if (input.year !== undefined) payload.year = input.year.trim();
      if (input.kind !== undefined) payload.kind = input.kind;
      if (input.image_url !== undefined) payload.image_url = input.image_url.trim();
      if (input.description !== undefined) payload.description = input.description.trim();
      if (input.problem !== undefined) payload.problem = input.problem.trim();
      if (input.approach !== undefined) payload.approach = input.approach.trim();
      if (input.stack !== undefined) payload.stack = input.stack.map((s) => s.trim()).filter(Boolean);
      if (input.github_url !== undefined) payload.github_url = input.github_url?.trim() || null;
      if (input.live_url !== undefined) payload.live_url = input.live_url?.trim() || null;
      if (input.featured !== undefined) payload.featured = input.featured;
      if (input.published !== undefined) payload.published = input.published;
      if (input.sort_order !== undefined) payload.sort_order = input.sort_order;

      const { error: updateError } = await supabase
        .from("portfolio_projects")
        .update(payload)
        .eq("id", dbId);

      if (updateError) return { error: updateError.message };
      await refresh();
      return { error: null };
    },
    [refresh],
  );

  const deleteProject = useCallback(
    async (dbId: string): Promise<{ error: string | null }> => {
      if (!supabase) return { error: "Supabase belum terkonfigurasi." };

      const { error: deleteError } = await supabase
        .from("portfolio_projects")
        .delete()
        .eq("id", dbId);

      if (deleteError) return { error: deleteError.message };
      await refresh();
      return { error: null };
    },
    [refresh],
  );

  const moveProject = useCallback(
    async (dbId: string, direction: "up" | "down"): Promise<{ error: string | null }> => {
      if (!supabase) return { error: "Supabase belum terkonfigurasi." };

      const idx = allProjects.findIndex((p) => p.dbId === dbId);
      if (idx === -1) return { error: "Proyek tidak ditemukan." };
      const targetIdx = direction === "up" ? idx - 1 : idx + 1;
      if (targetIdx < 0 || targetIdx >= allProjects.length) return { error: null };

      const reordered = [...allProjects];
      const [moved] = reordered.splice(idx, 1);
      reordered.splice(targetIdx, 0, moved);

      // Update sort_order cleanly for swapped items (normalize all to 1..N)
      const updates = reordered
        .filter((p) => p.dbId)
        .map((p, i) =>
          supabase!
            .from("portfolio_projects")
            .update({ sort_order: i + 1 })
            .eq("id", p.dbId!),
        );

      const results = await Promise.all(updates);
      const firstErr = results.find((r) => r.error)?.error;
      if (firstErr) return { error: firstErr.message };

      await refresh();
      return { error: null };
    },
    [allProjects, refresh],
  );

  const uploadProjectImage = useCallback(
    async (file: File): Promise<{ url: string | null; error: string | null }> => {
      if (!supabase) return { url: null, error: "Supabase belum terkonfigurasi." };
      if (!file.type.startsWith("image/")) {
        return { url: null, error: "File harus berupa gambar (PNG, JPG, WebP, atau GIF)." };
      }
      if (file.size > 5 * 1024 * 1024) {
        return { url: null, error: "Ukuran gambar maksimal 5MB." };
      }

      const ext = file.name.split(".").pop()?.toLowerCase() || "png";
      const fileName = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
      const filePath = `covers/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from("portfolio-images")
        .upload(filePath, file, {
          cacheControl: "3600",
          upsert: true,
        });

      if (uploadError) return { url: null, error: uploadError.message };

      const { data } = supabase.storage.from("portfolio-images").getPublicUrl(filePath);
      return { url: data.publicUrl, error: null };
    },
    [],
  );

  return (
    <ProjectsContext.Provider
      value={{
        projects,
        allProjects,
        loading,
        error,
        source,
        refresh,
        createProject,
        updateProject,
        deleteProject,
        moveProject,
        uploadProjectImage,
      }}
    >
      {children}
    </ProjectsContext.Provider>
  );
}

export function useProjects() {
  const ctx = useContext(ProjectsContext);
  if (!ctx) throw new Error("useProjects must be used inside ProjectsProvider");
  return ctx;
}
