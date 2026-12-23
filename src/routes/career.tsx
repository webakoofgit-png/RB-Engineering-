import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Page } from "../lib/site";

export const Route = createFileRoute("/career")({ component: Career });

function Career() {
  return <Page title="CAREERS" intro="Build your career with a team focused on quality, reliability and meaningful industrial work."><section className="career-page"><div className="career-copy"><div className="section-kicker">Join RB Engineering</div><h2>Grow with <em>purpose.</em></h2><p>We welcome people who care about their craft, take ownership and want to contribute to dependable engineering.</p><div className="career-points"><span>Quality-led work</span><span>Collaborative culture</span><span>Opportunity to grow</span></div></div><form onSubmit={event => event.preventDefault()}><div className="form-row"><label>Full name<input required placeholder="Your name" /></label><label>Email address<input type="email" required placeholder="you@company.com" /></label></div><label>Position of interest<input placeholder="Role or department" /></label><label>Resume / portfolio link<input type="url" placeholder="https://" /></label><label>Message<textarea rows={5} placeholder="Tell us about yourself" /></label><button className="button button-orange" type="submit">Send application <ArrowRight /></button></form></section></Page>;
}
