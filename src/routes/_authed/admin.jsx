import { useCallback, useEffect, useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { LogOut, ArrowLeft, Search, RefreshCw, Loader2 } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { useAuth } from "@/lib/AuthContext";
import StatsRow from "@/components/admin/StatsRow";
import EnquiryList from "@/components/admin/EnquiryList";
import EnquiryDetail from "@/components/admin/EnquiryDetail";
import { STATUSES } from "@/components/admin/status";

export const Route = createFileRoute("/_authed/admin")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "Enquiry Desk — TISWEBX" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AdminPage,
});

function Shell({ children }) {
  return <div className="min-h-screen bg-background">{children}</div>;
}

function AdminPage() {
  const { user, isLoadingAuth, logout } = useAuth();
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("All");
  const [query, setQuery] = useState("");
  const [activeId, setActiveId] = useState(null);
  const [saving, setSaving] = useState(false);

  const isAdmin = user?.role === "admin";

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const page = await base44.entities.Enquiry.list({ sort: "-created_date", limit: 200 });
      setEnquiries(page.items ?? []);
      setError("");
    } catch (err) {
      setError(err?.message ?? "Could not load enquiries.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (isAdmin) load();
  }, [isAdmin, load]);

  useEffect(() => {
    if (!isAdmin) return undefined;
    return base44.entities.Enquiry.subscribe(() => {
      load();
    });
  }, [isAdmin, load]);

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    return enquiries.filter((enquiry) => {
      const statusMatch = filter === "All" || (enquiry.status || "New") === filter;
      if (!statusMatch) return false;
      if (!term) return true;
      return [enquiry.full_name, enquiry.business_name, enquiry.email, enquiry.phone, enquiry.website_type]
        .filter(Boolean)
        .some((value) => String(value).toLowerCase().includes(term));
    });
  }, [enquiries, filter, query]);

  const active = enquiries.find((enquiry) => enquiry.id === activeId) ?? null;

  const updateStatus = async (id, status) => {
    setSaving(true);
    setEnquiries((prev) => prev.map((item) => (item.id === id ? { ...item, status } : item)));
    try {
      await base44.entities.Enquiry.update(id, { status });
    } catch {
      setError("Status could not be saved. Please try again.");
      load();
    } finally {
      setSaving(false);
    }
  };

  if (isLoadingAuth) {
    return (
      <Shell>
        <div className="flex min-h-screen items-center justify-center">
          <Loader2 className="h-6 w-6 animate-spin text-primary" aria-hidden />
        </div>
      </Shell>
    );
  }

  if (!isAdmin) {
    return (
      <Shell>
        <div className="mx-auto flex min-h-screen max-w-md flex-col items-center justify-center px-6 text-center">
          <span className="text-[0.6rem] uppercase tracking-[0.24em] text-primary">Restricted</span>
          <h1 className="mt-4 font-heading text-2xl text-foreground">This area is for administrators only</h1>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            Your account does not have access to the enquiry desk. If you believe this is a mistake,
            contact the TISWEBX team.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link to="/" className="rounded-sm border border-border px-5 py-3 text-[0.66rem] uppercase tracking-[0.18em] text-foreground transition hover:border-primary/50 hover:text-primary">
              Back to website
            </Link>
            <button type="button" onClick={logout} className="rounded-sm bg-primary px-5 py-3 text-[0.66rem] font-semibold uppercase tracking-[0.18em] text-primary-foreground">
              Sign out
            </button>
          </div>
        </div>
      </Shell>
    );
  }

  return (
    <Shell>
      <header className="border-b border-border bg-[#0c0a09]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-5 sm:px-8">
          <div className="flex items-center gap-3">
            <span className="relative flex h-9 w-9 items-center justify-center">
              <span aria-hidden className="absolute inset-0 rotate-45 rounded-[7px] border border-primary/55" />
              <span className="font-heading text-sm text-primary">T</span>
            </span>
            <div>
              <p className="text-[0.72rem] font-semibold uppercase tracking-[0.34em] text-foreground">Tiswebx</p>
              <p className="text-[0.6rem] uppercase tracking-[0.2em] text-muted-foreground">Enquiry desk</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden text-[0.7rem] text-muted-foreground sm:block">{user.email}</span>
            <Link to="/" className="inline-flex items-center gap-1.5 rounded-sm border border-border px-3 py-2 text-[0.62rem] uppercase tracking-[0.16em] text-muted-foreground transition hover:border-primary/50 hover:text-primary">
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden /> Website
            </Link>
            <button type="button" onClick={logout} className="inline-flex items-center gap-1.5 rounded-sm border border-border px-3 py-2 text-[0.62rem] uppercase tracking-[0.16em] text-muted-foreground transition hover:border-primary/50 hover:text-primary">
              <LogOut className="h-3.5 w-3.5" aria-hidden /> Sign out
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-5 py-8 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="font-heading text-3xl text-foreground">Project enquiries</h1>
            <p className="mt-1.5 text-sm text-muted-foreground">
              Every enquiry submitted through the website, newest first.
            </p>
          </div>
          <button
            type="button"
            onClick={load}
            className="inline-flex items-center gap-2 rounded-sm border border-border px-4 py-2.5 text-[0.62rem] uppercase tracking-[0.16em] text-muted-foreground transition hover:border-primary/50 hover:text-primary"
          >
            <RefreshCw className={loading ? "h-3.5 w-3.5 animate-spin" : "h-3.5 w-3.5"} aria-hidden /> Refresh
          </button>
        </div>

        <div className="mt-6">
          <StatsRow enquiries={enquiries} activeFilter={filter} onFilter={setFilter} />
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[220px]">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search by name, business, email or phone"
              className="w-full rounded-sm border border-border bg-card py-2.5 pl-9 pr-3 text-sm text-foreground placeholder:text-muted-foreground/70 focus:border-primary/60 focus:outline-none"
              aria-label="Search enquiries"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {["All", ...STATUSES].map((status) => (
              <button
                key={status}
                type="button"
                onClick={() => setFilter(status)}
                className={
                  filter === status
                    ? "rounded-sm border border-primary/60 bg-primary/10 px-3 py-2 text-[0.6rem] uppercase tracking-[0.14em] text-primary"
                    : "rounded-sm border border-border px-3 py-2 text-[0.6rem] uppercase tracking-[0.14em] text-muted-foreground transition hover:border-primary/40 hover:text-foreground"
                }
              >
                {status}
              </button>
            ))}
          </div>
        </div>

        {error ? (
          <p role="alert" className="mt-4 rounded-sm border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive-foreground">
            {error}
          </p>
        ) : null}

        <div className="mt-5">
          {loading && !enquiries.length ? (
            <div className="flex items-center justify-center rounded-xl border border-border bg-card p-16">
              <Loader2 className="h-6 w-6 animate-spin text-primary" aria-hidden />
            </div>
          ) : (
            <EnquiryList enquiries={filtered} onSelect={(enquiry) => setActiveId(enquiry.id)} />
          )}
        </div>
      </main>

      {active ? (
        <EnquiryDetail
          enquiry={active}
          saving={saving}
          onClose={() => setActiveId(null)}
          onStatusChange={updateStatus}
        />
      ) : null}
    </Shell>
  );
}