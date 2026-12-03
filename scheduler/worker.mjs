async function scheduled(event, env, fetcher = fetch) {
  if (!env.GITHUB_DISPATCH_TOKEN) throw new Error("Missing GitHub dispatch secret");
  const res = await fetcher(
    "https://api.github.com/repos/NarrowPathDoctrine/study-notes/actions/workflows/publish.yml/dispatches",
    {
      method: "POST",
      headers: {
        Accept: "application/vnd.github+json",
        Authorization: "Bearer " + env.GITHUB_DISPATCH_TOKEN,
        "Content-Type": "application/json",
        "User-Agent": "NarrowPath-StudyNotes-Scheduler",
        "X-GitHub-Api-Version": "2026-03-10",
      },
      body: JSON.stringify({ ref: "main", inputs: { scheduled_check: "true" } }),
    },
  );
  if (res.status !== 200 && res.status !== 204) {
    throw new Error("GitHub rejected publisher dispatch (HTTP " + res.status + ")");
  }
}
export default { scheduled(event, env) { return scheduled(event, env); } };
