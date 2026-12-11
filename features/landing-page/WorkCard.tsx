import { SelectedWork } from "@/lib/types";
import { ArrowUpRightIcon } from "@phosphor-icons/react/ssr";
import Image from "next/image";

const WorkCard = ({
  tag,
  notation,
  image,
  name,
  description,
  witty_comment,
  stack,
  link,
  source_code,
  index,
}: SelectedWork & { index: number }) => {
  const frame = (
    <div className="group/img relative h-64 overflow-hidden rounded-2xl border border-line bg-background shadow-(--shadow-card) lg:h-full lg:min-h-80">
      {image && (
        <Image
          className="object-cover object-top transition duration-700 group-hover/img:scale-[1.04]"
          src={image}
          alt={name ?? ""}
          fill
          sizes="(min-width: 1024px) 45vw, 100vw"
        />
      )}
      <div className="pointer-events-none absolute inset-0 bg-foreground/5 transition-colors duration-500 group-hover/img:bg-transparent" />
    </div>
  );

  return (
    <article
      className={`group grid gap-7 rounded-2xl border border-line bg-surface p-5 shadow-(--shadow-card) transition duration-300 hover:shadow-(--shadow-card-hover) sm:p-6 lg:grid-cols-[1.05fr_1fr] lg:gap-10 lg:p-8 ${
        index % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
      }`}
    >
      {link ? (
        <a
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${name}`}
          className="block"
        >
          {frame}
        </a>
      ) : (
        frame
      )}
      <div className="flex min-w-0 flex-col justify-center">
        <div className="mb-4 flex items-center gap-3 font-mono text-[.8125rem]">
          <span className="text-muted">{String(index + 1).padStart(2, "0")}</span>
          <span className="h-px w-8 bg-line" />
          <span className="text-muted">{tag}</span>
          <span className="ml-auto text-accent-text">{notation}</span>
        </div>
        <h3 className="text-3xl font-bold tracking-[-0.02em] transition-transform duration-300 group-hover:translate-x-1.5">
          {name}
        </h3>
        <p className="mt-4 leading-relaxed text-muted">{description}</p>
        <p className="mt-4 border-l-2 border-accent pl-3 font-medium italic">
          &quot;{witty_comment}&quot;
        </p>
        <p className="mt-5 font-mono text-sm text-muted">
          {stack.map((s) => s.name).join(" • ")}
        </p>
        {(link || source_code) && (
          <div className="mt-6 flex flex-wrap items-center gap-5">
            {link && (
              <a
                className="group/link inline-flex items-center gap-1.5 rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background transition-transform hover:scale-105"
                href={link}
                target="_blank"
                rel="noopener noreferrer"
              >
                Live site
                <ArrowUpRightIcon className="transition group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
              </a>
            )}
            {source_code && (
              <a
                className="group/link inline-flex items-center gap-1.5 border-b border-transparent pb-0.5 text-sm text-muted transition-colors hover:border-foreground hover:text-foreground"
                href={source_code}
                target="_blank"
                rel="noopener noreferrer"
              >
                Source code
                <ArrowUpRightIcon className="transition group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
};

export default WorkCard;
