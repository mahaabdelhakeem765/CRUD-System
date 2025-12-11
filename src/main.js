// main.js
import "bootstrap/dist/css/bootstrap.min.css";
import "./style.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "@fortawesome/fontawesome-free/css/all.min.css"; 

import { renderLayout } from "./js/domElements.js";
import { initModals } from "./js/modals.js";
import { initCrud } from "./js/crud.js";
import { attachValidationEvents } from "./js/validation.js";
import { initSearch } from "./js/search.js";

// render UI
renderLayout();

// initialize modals / elements (must be after DOM inserted)
initModals();

// init main features
attachValidationEvents();
initCrud();
initSearch();
