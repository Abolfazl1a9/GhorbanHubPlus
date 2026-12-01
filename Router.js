import { LandingPage , LandingPageUseEffects} from "./src/app/Page.js";


async function initRouter() {
    document.getElementById("root").innerHTML =await LandingPage()
}

function initRouterUseEffects() {
     LandingPageUseEffects()
}

document.addEventListener('DOMContentLoaded' , initRouter() , initRouterUseEffects())