"use client";

import { useState, useEffect, useRef } from "react";

const C = {
  bg: "#F4F1EA",
  navy: "#101426",
  lime: "#D5FF36",
  silver: "#C9CDD5",
  charcoal: "#202020",
  blue: "#315BFF",
  white: "#FFFFFF",
};

type Tab = "gallery" | "enquiries";

interface GalleryItem {
  id: string;
  title: string;
  description: string | null;
  image_url: string;
  media_type: string;
  is_featured: boolean;
  sort_order: number;
  created_at: string;
}

interface Enquiry {
  id: string;
  name: string;
  company: string | null;
  email: string;
  phone: string | null;
  goals: string | null;
  budget: string | null;
  created_at: string;
}

function mono(s: React.CSSProperties = {}): React.CSSProperties {
  return { fontFamily: "var(--font-ces-mono), 'IBM Plex Mono', monospace", ...s };
}

function Label({ children }: { children: React.ReactNode }) {
  return (
    <span className="text-xs tracking-widest uppercase" style={mono({ color: "rgba(16,20,38,0.45)" })}>
      {children}
    </span>
  );
}

export default function Ces2027AdminPage() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [authError, setAuthError] = useState("");
  const [authLoading, setAuthLoading] = useState(false);
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  const [tab, setTab] = useState<Tab>("gallery");
  const [gallery, setGallery] = useState<GalleryItem[]>([]);
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [dataLoading, setDataLoading] = useState(false);

  // Upload form state
  const [uploadTitle, setUploadTitle] = useState("");
  const [uploadDesc, setUploadDesc] = useState("");
  const [uploadMediaType, setUploadMediaType] = useState("design");
  const [uploadFile, setUploadFile] = useState<File | null>(null);
  const [uploadFeatured, setUploadFeatured] = useState(false);
  const [uploadStatus, setUploadStatus] = useState<"idle" | "uploading" | "done" | "error">("idle");
  const fileRef = useRef<HTMLInputElement>(null);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setAuthLoading(true);
    setAuthError("");
    try {
      const { supabase } = await import("@/lib/supabase");
      if (!supabase) {
        setAuthError("Supabase is not configured. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to .env.local");
        setAuthLoading(false);
        return;
      }
      const { error } = await supabase.auth.signInWithPassword({
        email: loginEmail,
        password: loginPassword,
      });
      if (error) throw error;
      setLoggedIn(true);
    } catch (err: unknown) {
      setAuthError(err instanceof Error ? err.message : "Login failed");
    } finally {
      setAuthLoading(false);
    }
  }

  async function handleLogout() {
    const { supabase } = await import("@/lib/supabase");
    await supabase?.auth.signOut();
    setLoggedIn(false);
  }

  async function fetchGallery() {
    const { supabase } = await import("@/lib/supabase");
    if (!supabase) return;
    const { data } = await supabase
      .from("ces2027_gallery")
      .select("*")
      .order("sort_order", { ascending: true });
    setGallery((data as GalleryItem[]) ?? []);
  }

  async function fetchEnquiries() {
    const res = await fetch("/api/ces-2027/gallery?action=enquiries");
    if (!res.ok) return;
    const data = await res.json();
    setEnquiries(data as Enquiry[]);
  }

  useEffect(() => {
    if (!loggedIn) return;
    setDataLoading(true);
    Promise.all([fetchGallery(), fetchEnquiries()]).finally(() => setDataLoading(false));
  }, [loggedIn]);

  async function handleDelete(id: string) {
    if (!confirm("Delete this gallery item?")) return;
    const { supabase } = await import("@/lib/supabase");
    await supabase?.from("ces2027_gallery").delete().eq("id", id);
    setGallery(prev => prev.filter(i => i.id !== id));
  }

  async function handleUpload(e: React.FormEvent) {
    e.preventDefault();
    if (!uploadFile || !uploadTitle) return;
    setUploadStatus("uploading");
    try {
      const { supabase } = await import("@/lib/supabase");
      if (!supabase) throw new Error("Supabase not configured");

      const ext = uploadFile.name.split(".").pop();
      const path = `${Date.now()}.${ext}`;
      const { error: uploadErr, data } = await supabase.storage
        .from("ces2027-gallery")
        .upload(path, uploadFile, { upsert: true });
      if (uploadErr) throw uploadErr;

      const { data: { publicUrl } } = supabase.storage
        .from("ces2027-gallery")
        .getPublicUrl(path);

      const { error: insertErr } = await supabase.from("ces2027_gallery").insert({
        title: uploadTitle,
        description: uploadDesc || null,
        image_url: publicUrl,
        media_type: uploadMediaType,
        is_featured: uploadFeatured,
        sort_order: gallery.length,
      });
      if (insertErr) throw insertErr;

      setUploadTitle(""); setUploadDesc(""); setUploadFile(null); setUploadFeatured(false);
      if (fileRef.current) fileRef.current.value = "";
      setUploadStatus("done");
      await fetchGallery();
      setTimeout(() => setUploadStatus("idle"), 2500);
    } catch (err: unknown) {
      console.error(err);
      setUploadStatus("error");
    }
  }

  const inputSt: React.CSSProperties = {
    background: "rgba(16,20,38,0.04)",
    border: "1px solid rgba(16,20,38,0.15)",
    borderRadius: "2px",
    padding: "10px 14px",
    width: "100%",
    fontSize: "0.875rem",
    fontFamily: "Inter, sans-serif",
    color: C.navy,
    outline: "none",
  };

  /* ── LOGIN ─────────────────────────────────────────────── */
  if (!loggedIn) {
    return (
      <div
        className="min-h-screen flex items-center justify-center px-6"
        style={{ background: C.navy }}
      >
        <div
          className="w-full max-w-sm p-10 rounded-sm"
          style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(201,205,213,0.1)" }}
        >
          <Label>CES 2027 Admin</Label>
          <h1
            className="text-2xl font-bold mt-3 mb-8"
            style={{ fontFamily: "Space Grotesk, sans-serif", color: C.white }}
          >
            Sign In
          </h1>
          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block mb-1.5"><Label>Email</Label></label>
              <input
                type="email"
                value={loginEmail}
                onChange={e => setLoginEmail(e.target.value)}
                required
                placeholder="admin@sarvopaya.com"
                style={{ ...inputSt, background: "rgba(255,255,255,0.07)", border: "1px solid rgba(201,205,213,0.15)", color: C.white }}
              />
            </div>
            <div>
              <label className="block mb-1.5"><Label>Password</Label></label>
              <input
                type="password"
                value={loginPassword}
                onChange={e => setLoginPassword(e.target.value)}
                required
                placeholder="••••••••"
                style={{ ...inputSt, background: "rgba(255,255,255,0.07)", border: "1px solid rgba(201,205,213,0.15)", color: C.white }}
              />
            </div>
            {authError && (
              <p className="text-xs text-red-400" style={{ fontFamily: "Inter, sans-serif" }}>{authError}</p>
            )}
            <button
              type="submit"
              disabled={authLoading}
              className="w-full py-3 font-bold text-sm rounded-sm transition-opacity disabled:opacity-60"
              style={{ background: C.lime, color: C.navy, fontFamily: "Space Grotesk, sans-serif" }}
            >
              {authLoading ? "Signing in..." : "Sign In"}
            </button>
          </form>
        </div>
      </div>
    );
  }

  /* ── DASHBOARD ─────────────────────────────────────────── */
  return (
    <div className="min-h-screen" style={{ background: C.bg }}>
      {/* Admin nav */}
      <div
        className="sticky top-0 z-40 flex items-center justify-between px-8 py-4"
        style={{ background: C.navy, borderBottom: "1px solid rgba(201,205,213,0.1)" }}
      >
        <div className="flex items-center gap-6">
          <span style={{ fontFamily: "Space Grotesk, sans-serif", fontWeight: 700, color: C.white, fontSize: "1rem" }}>
            CES&apos;27 Admin
          </span>
          <div className="flex gap-2">
            {(["gallery", "enquiries"] as Tab[]).map(t => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className="px-4 py-1.5 text-xs rounded-sm border transition-all"
                style={mono({
                  borderColor: tab === t ? C.lime : "rgba(201,205,213,0.15)",
                  color: tab === t ? C.navy : C.silver,
                  background: tab === t ? C.lime : "transparent",
                })}
              >
                {t.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
        <button
          onClick={handleLogout}
          className="text-xs px-4 py-1.5 rounded-sm border"
          style={mono({ borderColor: "rgba(201,205,213,0.2)", color: C.silver })}
        >
          SIGN OUT
        </button>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-12">
        {dataLoading ? (
          <p style={mono({ color: "rgba(16,20,38,0.4)", fontSize: "0.875rem" })}>Loading...</p>
        ) : tab === "gallery" ? (
          <div className="space-y-14">
            {/* Upload form */}
            <section>
              <h2 className="text-xl font-bold mb-6" style={{ fontFamily: "Space Grotesk, sans-serif", color: C.navy }}>
                Add Gallery Item
              </h2>
              <form onSubmit={handleUpload} className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-2xl">
                <div>
                  <label className="block mb-1.5"><Label>Title *</Label></label>
                  <input value={uploadTitle} onChange={e => setUploadTitle(e.target.value)} required style={inputSt} placeholder="Campaign title" />
                </div>
                <div>
                  <label className="block mb-1.5"><Label>Media Type</Label></label>
                  <select value={uploadMediaType} onChange={e => setUploadMediaType(e.target.value)} style={inputSt}>
                    {["design", "image", "video", "motion"].map(t => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
                <div className="md:col-span-2">
                  <label className="block mb-1.5"><Label>Description</Label></label>
                  <input value={uploadDesc} onChange={e => setUploadDesc(e.target.value)} style={inputSt} placeholder="Short description" />
                </div>
                <div>
                  <label className="block mb-1.5"><Label>Image File *</Label></label>
                  <input
                    ref={fileRef}
                    type="file"
                    accept="image/*,video/*"
                    onChange={e => setUploadFile(e.target.files?.[0] ?? null)}
                    required
                    style={{ ...inputSt, padding: "8px 14px" }}
                  />
                </div>
                <div className="flex items-center gap-3 mt-6">
                  <input
                    type="checkbox"
                    id="featured"
                    checked={uploadFeatured}
                    onChange={e => setUploadFeatured(e.target.checked)}
                    className="w-4 h-4"
                  />
                  <label htmlFor="featured" style={{ fontFamily: "Inter, sans-serif", fontSize: "0.875rem", color: C.navy }}>
                    Featured item (spans 2 rows)
                  </label>
                </div>
                <div className="md:col-span-2">
                  <button
                    type="submit"
                    disabled={uploadStatus === "uploading"}
                    className="px-8 py-3 font-bold text-sm rounded-sm transition-opacity disabled:opacity-60"
                    style={{ background: C.navy, color: C.white, fontFamily: "Space Grotesk, sans-serif" }}
                  >
                    {uploadStatus === "uploading" ? "Uploading..." : uploadStatus === "done" ? "Uploaded!" : "Upload Item"}
                  </button>
                  {uploadStatus === "error" && (
                    <span className="ml-4 text-xs text-red-600" style={{ fontFamily: "Inter, sans-serif" }}>
                      Upload failed. Check Supabase storage bucket (ces2027-gallery) is configured.
                    </span>
                  )}
                </div>
              </form>
            </section>

            {/* Gallery list */}
            <section>
              <h2 className="text-xl font-bold mb-6" style={{ fontFamily: "Space Grotesk, sans-serif", color: C.navy }}>
                Gallery Items ({gallery.length})
              </h2>
              {gallery.length === 0 ? (
                <p style={mono({ color: "rgba(16,20,38,0.35)", fontSize: "0.875rem" })}>No items yet.</p>
              ) : (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {gallery.map(item => (
                    <div
                      key={item.id}
                      className="relative rounded-sm overflow-hidden border group"
                      style={{ borderColor: "rgba(16,20,38,0.1)", aspectRatio: "4/3" }}
                    >
                      <img src={item.image_url} alt={item.title} className="w-full h-full object-cover" />
                      <div
                        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-3"
                        style={{ background: "rgba(16,20,38,0.85)" }}
                      >
                        <p className="text-xs text-white font-bold mb-2" style={{ fontFamily: "Space Grotesk, sans-serif" }}>{item.title}</p>
                        <Label>{item.media_type}</Label>
                        <button
                          onClick={() => handleDelete(item.id)}
                          className="mt-2 text-xs px-3 py-1 rounded-sm w-fit"
                          style={{ background: "#ef4444", color: "#fff", fontFamily: "Inter, sans-serif" }}
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>
        ) : (
          /* Enquiries */
          <section>
            <h2 className="text-xl font-bold mb-6" style={{ fontFamily: "Space Grotesk, sans-serif", color: C.navy }}>
              Enquiries ({enquiries.length})
            </h2>
            {enquiries.length === 0 ? (
              <p style={mono({ color: "rgba(16,20,38,0.35)", fontSize: "0.875rem" })}>No enquiries yet.</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm border-collapse" style={{ fontFamily: "Inter, sans-serif" }}>
                  <thead>
                    <tr style={{ borderBottom: "1px solid rgba(16,20,38,0.1)" }}>
                      {["Date", "Name", "Company", "Email", "Budget", "Goals"].map(h => (
                        <th key={h} className="text-left py-3 px-4">
                          <Label>{h}</Label>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {enquiries.map(eq => (
                      <tr key={eq.id} style={{ borderBottom: "1px solid rgba(16,20,38,0.06)" }}>
                        <td className="py-3 px-4 whitespace-nowrap" style={{ color: "rgba(16,20,38,0.45)", ...mono() as React.CSSProperties, fontSize: "0.75rem" }}>
                          {new Date(eq.created_at).toLocaleDateString()}
                        </td>
                        <td className="py-3 px-4 font-medium" style={{ color: C.navy }}>{eq.name}</td>
                        <td className="py-3 px-4" style={{ color: "rgba(16,20,38,0.6)" }}>{eq.company ?? "—"}</td>
                        <td className="py-3 px-4">
                          <a href={`mailto:${eq.email}`} style={{ color: C.blue }}>{eq.email}</a>
                        </td>
                        <td className="py-3 px-4" style={{ color: "rgba(16,20,38,0.6)" }}>{eq.budget ?? "—"}</td>
                        <td className="py-3 px-4 max-w-xs truncate" style={{ color: "rgba(16,20,38,0.6)" }} title={eq.goals ?? ""}>
                          {eq.goals ?? "—"}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        )}
      </div>
    </div>
  );
}
