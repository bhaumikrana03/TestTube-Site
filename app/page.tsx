import Site from "@/components/Site";
import { APP_BASE_URL } from "@/lib/content";

// Server-side fetch: no CORS setup needed, cached for 5 minutes, fails silently.
async function get(path: string): Promise<any> {
  try {
    const r = await fetch(APP_BASE_URL + path, { next: { revalidate: 300 }, signal: AbortSignal.timeout(1500) });
    return r.ok ? await r.json() : null;
  } catch { return null; }
}
export default async function Page() {
  const [v, e] = await Promise.all([get("/api/v1/stats/visits"), get("/api/v1/exams")]);
  const n = Number(v?.totalVisits ?? v?.total ?? v?.visits ?? v?.count ?? v?.data?.total);
  const list: any[] = Array.isArray(e) ? e : e?.exams ?? e?.data ?? [];
  const exams = list.map((x) => (typeof x === "string" ? x : x?.name ?? x?.title)).filter((x): x is string => typeof x === "string");
  return <Site visits={n > 0 ? n : null} liveExams={exams} />;
}
