import { StyleInjector } from "../../../StyleInjector.js"


export function Pagination() {
    return/*html*/`
      <div class="Pagination">
           <div class="Prev-btn"><button>Prev</button></div>
           <div class="Paginations-Btn-Grid">
               <button>1</button>
               <button>2</button>
               <button>3</button>
               <button>4</button>
           </div>
           <div class="next-btn"><button>Next</button></div>
      </div>
    `
}

export function PaginationUseEffects() {
     StyleInjector("/src/app/components/Ui/Pagination/Pagination.css" , "2")
}