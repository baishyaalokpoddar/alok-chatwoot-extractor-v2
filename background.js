chrome.action.onClicked.addListener(tab => {
  if (!tab.id || !tab.url) return;
  const u = new URL(tab.url);
  const a = u.pathname.match(/\/app\/accounts\/(\d+)(?:\/|$)/);
  const q = new URLSearchParams({tab:String(tab.id),origin:u.origin,account:a?.[1] || ''});
  chrome.tabs.create({url:chrome.runtime.getURL('dashboard.html?'+q)});
});
