import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Page } from "../lib/site";

export const Route = createFileRoute("/feedback/general")({ component: GeneralFeedback });

function GeneralFeedback() {
  return <div className="feedback-general-page"><Page><FeedbackForm /></Page></div>;
}

function FeedbackForm() {
  return <section className="feedback-page"><div className="feedback-note"><div className="section-kicker">We value your input</div><h2>Help us serve you <em>better.</em></h2><p>Your feedback is reviewed by our team and helps us improve our products and service.</p></div><form onSubmit={event => event.preventDefault()}><div className="form-row"><label>Full name<input required aria-required="true" placeholder="Your name" /></label><label>Email address<input type="email" required aria-required="true" placeholder="you@company.com" /></label></div><label>Company name<input required aria-required="true" placeholder="Company" /></label><label>Your feedback<textarea required aria-required="true" rows={6} placeholder="Tell us about your experience" /></label><button className="button button-orange" type="submit">Submit feedback <ArrowRight /></button></form></section>;
}
