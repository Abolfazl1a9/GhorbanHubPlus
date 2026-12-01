import { LandingPage , LandingPageUseEffects} from "./src/app/Page.js";


function initRouter() {
    document.getElementById("root").innerHTML = `${LandingPage()}`
}

function initRouterUseEffects() {
     
}

document.addEventListener("DOMContentLoaded" , initRouter() , initRouterUseEffects())