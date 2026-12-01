import { Header , HeaderUseEffects} from "./components/Header/Header.js";
import { Pagination , PaginationUseEffects} from "./components/Ui/Pagination/Pagination.js";


export function LandingPage() {
    return/*html*/ `
        ${Header()}
        <main>
            
        </main>
        ${Pagination()}
     `
} 

export function LandingPageUseEffects() {
    HeaderUseEffects()
    PaginationUseEffects()
}