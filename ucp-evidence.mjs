export function appendUcpEvidence(container, evidence) {
  if (!evidence) return;

  const details = document.createElement("details");
  details.className = "ucp-evidence";
  const summary = document.createElement("summary");
  summary.textContent = "UCP public evidence";
  const description = document.createElement("p");
  description.textContent = evidence.summary;
  const sources = document.createElement("ul");
  for (const { label, url } of evidence.sources) {
    const item = document.createElement("li");
    const link = document.createElement("a");
    link.href = url;
    link.textContent = label;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    item.append(link);
    sources.append(item);
  }
  details.append(summary, description, sources);
  container.append(details);
}
