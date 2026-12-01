import { Header , HeaderUseEffects} from "./components/Header/Header.js";
import { Pagination , PaginationUseEffects} from "./components/Ui/Pagination/Pagination.js";
import { VideoGrids } from "./components/VideoGrids/VideoGrids.js";

export async function LandingPage() {
    return/*html*/ `
        ${Header()}
        <main>
            ${await VideoGrids()}
        </main>


        ${Pagination()}
     `
} 

export function LandingPageUseEffects() {
    HeaderUseEffects()
    PaginationUseEffects()
}