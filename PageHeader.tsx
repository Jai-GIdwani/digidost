import SafeImage from './SafeImage';

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  lead: string;
  image: string;
  alt: string;
}

export default function PageHeader({
  eyebrow,
  title,
  lead,
  image,
  alt,
}: PageHeaderProps) {
  return (
    <section className="border-b border-line bg-parchment/60">
      <div className="mx-auto grid max-w-6xl items-stretch gap-8 px-4 py-10 sm:px-6 md:grid-cols-12 md:py-14">
        <div className="flex flex-col justify-center space-y-4 md:col-span-7">
          <p className="text-sm font-bold tracking-wide text-teal">{eyebrow}</p>
          <h1 className="font-serif text-3xl font-bold leading-tight text-navy sm:text-4xl lg:text-5xl">
            {title}
          </h1>
          <p className="max-w-2xl text-lg leading-relaxed text-muted">{lead}</p>
        </div>

        <div className="md:col-span-5">
          <div className="h-64 overflow-hidden rounded-2xl border border-line bg-surface md:h-full md:min-h-[260px]">
            <SafeImage
              src={image}
              alt={alt}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
