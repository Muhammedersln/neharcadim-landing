import Image from 'next/image';

export function PhoneMockup({
  src,
  alt,
  priority,
  className,
}: {
  src: string;
  alt: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`relative aspect-[1320/2868] w-full overflow-hidden rounded-[2.4rem] border-[6px] border-black/85 bg-black shadow-2xl shadow-black/20 ${className ?? ''}`}
    >
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes="(min-width: 1024px) 320px, 60vw"
        className="object-cover"
      />
    </div>
  );
}
