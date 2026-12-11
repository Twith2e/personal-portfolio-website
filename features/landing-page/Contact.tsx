const Contact = () => {
  return (
    <div className="px-3 lg:px-35 pt-24" id="contact">
      <div className="bg-accent text-accent-foreground rounded-3xl px-5 py-10 md:px-10 md:py-14 space-y-5">
        <h2 className="text-xs font-mono">THE FINAL WHISTLE</h2>
        <p className="text-4xl leading-tight sm:text-5xl lg:text-[4rem] lg:leading-[4.65625rem] tracking-[-3.5%] font-extrabold">
          Let&apos;s build something. You bring the brief, I bring the commits.
        </p>
        <p className="text-xl">
          No pressure, no offside traps. Just a reply within a reasonable amount
          of extra time.
        </p>
        <div className="flex flex-wrap gap-2 items-center font-bold">
          <a
            className="bg-accent-foreground rounded-[10px] h-12.5 text-accent px-7 flex items-center justify-center text-sm transition-transform hover:-translate-y-0.5"
            href="mailto:abdulbasitadebajo1619@gmail.com"
          >
            Email
          </a>
          <a
            target="_blank"
            rel="noopener noreferrer"
            className="border-2 border-accent-foreground rounded-[10px] h-12.5 px-7 flex items-center justify-center text-sm"
            href="https://github.com/Twith2e"
          >
            GitHub
          </a>
          <a
            target="_blank"
            rel="noopener noreferrer"
            className="border-2 border-accent-foreground rounded-[10px] h-12.5 px-7 flex items-center justify-center text-sm"
            href="https://linkedin.com/in/abdulbasit-adebajo"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </div>
  );
};

export default Contact;
