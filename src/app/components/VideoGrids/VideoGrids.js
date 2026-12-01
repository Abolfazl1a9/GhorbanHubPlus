import { VideoCards } from "../Ui/VideoCards/VideoCards.js"


export async function VideoGrids() {

const Videocardimg = await fetch("/src/app/mock/VideoCardsimg.json");
const videoCards_json = await Videocardimg.json();


return`
<div class="Video-GridsScrin">
  ${VideoCards(videoCards_json)}
</div>
`}