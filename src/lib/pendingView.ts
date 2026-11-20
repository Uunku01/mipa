import { OLD_VIEW_ROUTES } from "@/content/sections";

// Runs first on the home page: old links to mipa.mn's home-page views (/#mipa-news, …) go to
// the page that now holds that view.
export const OLD_VIEW_REDIRECT_SCRIPT = `try{var r=${JSON.stringify(OLD_VIEW_ROUTES)}[decodeURIComponent(location.hash.slice(1))];if(r)location.replace(r)}catch(e){}`;

// Runs before hydration on Mongolian pages: when the visitor chose EN or 中文, the page stays hidden
// until the translator has applied it, so the Mongolian text doesn't flash first. Never longer than 2.5s.
export const PENDING_TRANSLATION_SCRIPT = `try{if(localStorage.getItem("mipa-lang")){var d=document.documentElement;d.setAttribute("data-translating","");setTimeout(function(){d.removeAttribute("data-translating")},2500)}}catch(e){}`;
