import { Button } from "@/components/ui/Button";
export default function NotFound() {
  return (
    <section className="page-hero blueprint" style={{ minHeight: "70svh" }} aria-labelledby="nf">
      <div className="container stack" style={{ ["--stack" as string]: "1.5rem" }}>
        <span className="mono">Error 404 · Out of tolerance</span>
        <h1 id="nf" className="h1">This page is <span className="serif">not on the drawing.</span></h1>
        <p className="lead">The page you were looking for does not exist or has moved.</p>
        <div className="btn-row"><Button href="/">Return home</Button><Button href="/contact" variant="ghost">Contact us</Button></div>
      </div>
    </section>
  );
}
