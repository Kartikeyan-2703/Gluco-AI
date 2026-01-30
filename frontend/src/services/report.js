export async function generateReport() {
  const res = await authFetch("/generate-report", { method: "GET" });
  if (!res.ok) {
    const data = await res.json();
    throw new Error(data.detail || "Failed to generate report");
  }
  return res.json();
}