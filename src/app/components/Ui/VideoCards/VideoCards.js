export function VideoCards(props){

return`
${props.map((x) =>`
    
    <div class="video-Cards">
      <div class="video-Cards__img">
            <img src="/public/img/${x.id}" alt="">
    </div>
     <div class="video-Cards__title">${x.title}</div>
    <div class="video-Cards__discription">${x.discriptin}</div>
    </div>
    
    `).join('')}
`}


