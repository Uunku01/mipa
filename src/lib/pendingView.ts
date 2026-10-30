// Runs before hydration on the home page: when the URL opens a view (e.g. /#mipa-news),
// the server-rendered hero stays hidden until HomeViews has switched to that view.
export const PENDING_VIEW_SCRIPT = `if(/^#mipa-/.test(location.hash)&&location.hash!=="#mipa-contact")document.documentElement.setAttribute("data-view-pending","")`;
