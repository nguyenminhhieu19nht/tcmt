(() => {
  const enabled =
    location.origin === "https://nguyenminhhieu19nht.github.io" &&
    location.pathname.startsWith("/tcmt/");
  const key = "tcmt.reporting.consent.v1";
  const banner = document.querySelector("#analytics-consent");
  let consent = null,
    counted = false;
  try {
    consent = localStorage.getItem(key);
  } catch {}
  const allowed = () => enabled && consent === "yes";
  const send = async (path, data) => {
    if (!enabled) throw Error("offline");
    const response = await fetch(
      `https://comfyui-acer.tail24dce3.ts.net:8443/api/${path}`,
      {
        method: "POST",
        credentials: "omit",
        referrerPolicy: "no-referrer",
        redirect: "error",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        signal: AbortSignal.timeout(12000),
        keepalive: true,
      },
    );
    if (response.status !== 201 || !(await response.json()).ok)
      throw Error(String(response.status));
  };
  const track = (type, fields) => {
    if (allowed()) send("events", { type, ...fields }).catch(() => {});
  };
  function view(page) {
    if (!allowed()) return;
    track(counted ? "page_view" : "visit", { page });
    counted = true;
  }
  window.TCMTReporting = { enabled, allowed, track, view };
  window.reportFeedback = (data) => send("feedback", data);
  window.setAnalyticsConsent = (allow) => {
    if (!enabled) return;
    banner.hidden = allow !== null;
    if (allow === null) return;
    consent = allow ? "yes" : "no";
    try {
      localStorage.setItem(key, consent);
    } catch {}
    if (allow && !counted) view(window.tcmtPage);
  };
  if (enabled && consent === null) banner.hidden = false;
})();
