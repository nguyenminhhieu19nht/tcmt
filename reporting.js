(() => {
  const enabled =
    location.origin === "https://nguyenminhhieu19nht.github.io" &&
    location.pathname.startsWith("/tcmt/");
  const key = "tcmt.reporting.consent.v1";
  const tagKey = "tcmt.traffic.v1";
  function trafficLabel() {
    if (!enabled) return "external";
    const match = /^#tcmt=(owner|machine|agent)\.([\w-]{24})$/.exec(location.hash);
    const reset = location.hash === "#tcmt=clear";
    if (match || reset) {
      history.replaceState(null, "", location.pathname + location.search);
      try {
        if (reset) {
          localStorage.removeItem(tagKey);
          sessionStorage.removeItem(tagKey);
        } else if (match[1] === "agent") {
          sessionStorage.setItem(tagKey, match[2]);
        } else {
          sessionStorage.removeItem(tagKey);
          localStorage.setItem(tagKey, match[2]);
        }
      } catch {}
      if (match) return match[2];
    }
    try {
      return sessionStorage.getItem(tagKey) ||
        (navigator.webdriver ? "automated" : localStorage.getItem(tagKey)) || "external";
    } catch {
      return navigator.webdriver ? "automated" : "unknown";
    }
  }
  const traffic = trafficLabel();
  window.addEventListener("hashchange", () => {
    if (enabled && location.hash.startsWith("#tcmt=")) location.reload();
  });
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
        body: JSON.stringify({ ...data, traffic }),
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
