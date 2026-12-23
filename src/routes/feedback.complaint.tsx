import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Page } from "../lib/site";

export const Route = createFileRoute("/feedback/complaint")({ component: ProductComplaint });

function ProductComplaint() {
  return <Page title="PRODUCT COMPLAINT" intro="Tell us about a product concern and our team will review it promptly."><section className="feedback-page"><div className="feedback-note"><div className="section-kicker">Product support</div><h2>We take every concern <em>seriously.</em></h2><p>Please provide the product and issue details so our team can investigate and respond.</p></div><form onSubmit={event => event.preventDefault()}><div className="form-row"><label>Full name<input required placeholder="Your name" /></label><label>Email address<input type="email" required placeholder="you@company.com" /></label></div><div className="form-row"><label>Product<select required defaultValue=""><option value="" disabled>Select a product</option><option>Mild Steel Electrodes</option><option>Low Hydrogen Electrodes</option><option>Stainless Steel Electrodes</option><option>Hard Facing Electrodes</option></select></label><label>Batch / invoice number<input placeholder="Optional" /></label></div><label>Complaint details<textarea required rows={6} placeholder="Describe the product issue" /></label><button className="button button-orange" type="submit">Submit complaint <ArrowRight /></button></form></section></Page>;
}
