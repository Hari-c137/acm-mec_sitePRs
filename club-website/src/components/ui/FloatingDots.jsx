export default function FloatingDots() {
  return (
    <div className="fixed inset-0 z-[-1] pointer-events-none overflow-hidden">
      <div className="blob bg-accent/10 top-[-10%] left-[-10%] w-[400px] h-[400px]" />
      <div className="blob bg-accent/5 bottom-[-10%] right-[-10%] w-[500px] h-[500px] animation-delay-2000" style={{ animationDelay: "2s" }} />
      <div className="blob bg-signal/10 top-[40%] left-[60%] w-[300px] h-[300px] animation-delay-4000" style={{ animationDelay: "4s" }} />
    </div>
  );
}
