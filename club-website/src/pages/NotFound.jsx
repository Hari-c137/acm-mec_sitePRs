import { Link } from "react-router";
import { AlertCircle, ArrowLeft, Code } from "lucide-react";
import Button from "../components/ui/Button";

export default function NotFound() {
  return (
    <section className="py-24 flex flex-col items-center justify-center text-center min-h-[60vh]">
      <div className="max-w-md mx-auto px-6">
        <div className="w-16 h-16 rounded-lg bg-error/10 flex items-center justify-center mx-auto mb-6">
          <AlertCircle size={32} className="text-error" />
        </div>
        <h1 className="text-6xl md:text-8xl font-display font-bold text-ink tracking-tighter mb-6">
          404
        </h1>
        <p className="text-xl font-body text-ink-muted mb-10">
          This route threw an uncaught exception.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button as={Link} to="/" variant="primary">
            ← Back home
            <ArrowLeft size={16} className="ml-2" />
          </Button>
          <Button as={Link} to="/events" variant="outline">
            Explore events
            <Code size={16} className="ml-2" />
          </Button>
        </div>
      </div>
    </section>
  );
}
