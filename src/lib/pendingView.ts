// Runs before hydration on the home page: when the URL opens a view (e.g. /#mipa-news),
// the server-rendered hero stays hidden until HomeViews has switched to that view.
export const PENDING_VIEW_SCRIPT = `if(/^#mipa-/.test(location.hash)&&location.hash!=="#mipa-contact")document.documentElement.setAttribute("data-view-pending","")`;

// Runs before hydration on Mongolian pages: when the visitor chose EN or 中文, the page stays hidden
// until the translator has applied it, so the Mongolian text doesn't flash first. Never longer than 2.5s.
export const PENDING_TRANSLATION_SCRIPT = `try{if(localStorage.getItem("mipa-lang")){var d=document.documentElement;d.setAttribute("data-translating","");setTimeout(function(){d.removeAttribute("data-translating")},2500)}}catch(e){}`;
