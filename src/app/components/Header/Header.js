import { StyleInjector } from "../../StyleInjector.js";

export function Header() {
  return /*html*/ `
       <header>
          <div class="Header-Container">
            <div class="Header-Left">
               <input type="text" placeholder="explore GhoranHub...">
            </div>
            <div class="Header-Right">
                <div class="Navigations-Con">
                    <a href="#">Home</a>
                    <a href="#">Filter</a>
                    <a href="#">Settings</a>
                </div>
            </div> 
           </div>
       </header>
    `;
}

export function HeaderUseEffects() {
  StyleInjector("../src/app/components/Header/Header.css", "1");
}
