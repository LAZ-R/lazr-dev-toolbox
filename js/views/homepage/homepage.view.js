import { APP_NAME, APP_VERSION } from "../../../app-properties.js";
import { ICONS } from "../../data/svgIcons.data.js";
import { EXTERNAL_TOOLS, INTERNAL_TOOLS } from "../../data/tools.data.js";
import { toExternalPath } from "../../router.js";
import { getSvgIcon } from "../../services/icons.service.js";
import { updateMenuDom } from "../../services/menu.service.js";
import { showToast } from "../../services/toast.service.js";
import { isLaptopOrUp, isPhone, isTablet } from "../../utils/breakpoints.js";

// VARIABLES //////////////////////////////////////////////////////////////////////////////////////
const HEADER_ICON_CONTAINER = document.getElementById('headerIconContainer');
const HEADER_TITLE = document.getElementById('headerTitle');
const MAIN = document.getElementById('main');
const FOOTER = document.getElementById('footer');

// FUNCTIONS //////////////////////////////////////////////////////////////////////////////////////

export function render() {
  // Set HEADER layout
  if (isPhone || isTablet) {
    HEADER_TITLE.innerHTML = APP_NAME;
  }
  if (isLaptopOrUp) {
    HEADER_TITLE.innerHTML = APP_NAME;
  }

  // Set MAIN layout
  MAIN.innerHTML = `
    <div class="page-container">
      <h1>${APP_NAME}</h1>
      <p class="lzr-margin-bottom">
        Welcome to my Dev Toolbox.<br>
        This is a curated collection of tools I regularly use as a front-end developer, 
        including both personal projects and third-party tools.
      </p>

      <hr>

      <h2>Personal projects</h2>
      <p class="lzr-margin-bottom">
        Tools I developed myself for convenience.
      </p>
      <div class="tools-container lzr-margin-bottom">
        ${getInternalToolsBlocs()}
      </div>

      <hr>

      <h2>Third-party tools</h2>
      <p class="lzr-margin-bottom">
        A selection of external tools I find particularly well-designed, reliable,
        or simply too useful not to keep close at hand.
      </p>
      <div class="tools-container lzr-margin-bottom">
        ${getExternalToolsBlocs()}
      </div>
    </div>
  `;

  // Set FOOTER layout
  FOOTER.innerHTML = ``;

  updateMenuDom('homepage');
}

function getInternalToolBloc(tool) {
  let str = `
  <a href="${toExternalPath(`http://laz-r.github.io/${tool.repo_id}`)}" class="tool-bloc">
    <div class="top-area">
      <img src="http://laz-r.github.io/${tool.repo_id}/favicon.ico" />
      <div class="top-infos">
        <span class="tool-label">${tool.label}</span>
        <span>${tool.short_desc}</span>
      </div>
    </div>
    <div class="bottom-area">
      <span>${tool.desc}</span>
    </div>
    
  </a>
  `;
  return str;
}

function getInternalToolsBlocs() {
  let str = '';
  for (let tool of INTERNAL_TOOLS) {
    str += getInternalToolBloc(tool);
  }
  return str;
}

function getExternalToolBloc(tool) {
  let str = `
  <a href="${toExternalPath(tool.url)}" class="tool-bloc">
    <div class="top-area">
      <img src="${tool.icon_url}" />
      <div class="top-infos">
        <span class="tool-label">${tool.label}</span>
        <span>${tool.short_desc}</span>
      </div>
    </div>
    <div class="bottom-area">
      <span>${tool.desc}</span>
    </div>
    
  </a>
  `;
  return str;
}

function getExternalToolsBlocs() {
  let str = '';
  for (let tool of EXTERNAL_TOOLS) {
    str += getExternalToolBloc(tool);
  }
  return str;
}