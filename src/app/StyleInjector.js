
export function StyleInjector(href , id) {
     if (document.getElementById(id)) {
        return;
    }
    
   const head = document.head;
   const link = document.createElement("link")
   link.href = href;
   link.id = id;
   link.rel = "stylesheet"
   
   head.appendChild(link)
}
