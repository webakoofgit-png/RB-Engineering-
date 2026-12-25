import { createFileRoute } from "@tanstack/react-router"; import { Page, CTA } from "../lib/site";
import brand05 from "../assets/brand/brand-05.jpg";
import brand06 from "../assets/brand/brand-06.jpg";
import brand07 from "../assets/brand/brand-07.jpg";
import brand08 from "../assets/brand/brand-08.jpg";
export const Route = createFileRoute("/gallery")({ component: Gallery });
const images=[brand05,brand06,brand07,brand08,"https://images.unsplash.com/photo-1565600229302-4f16b7e2b0ad?auto=format&fit=crop&w=900&q=85","https://images.unsplash.com/photo-1565043666747-69f6646db940?auto=format&fit=crop&w=900&q=85"];
function Gallery(){return <Page title={<>Inside the <em>work.</em></>}><section className="gallery-grid">{images.map((image,i)=><img className="reveal-on-scroll" key={image} src={image} alt={`RB Engineering gallery ${i+1}`} loading="lazy"/>)}</section><CTA/></Page>}
