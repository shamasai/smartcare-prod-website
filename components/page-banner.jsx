import Image from "next/image";

/**
 * The banner strip at the top of About, Departments, Doctors, Packages,
 * Contact and Service pages.
 *
 * Shaped like the homepage hero: held inside the container, rounded, and short.
 * The previous version stretched a 1800×650 artwork to `min-h-[70vh]`, which
 * both dominated the page and zoomed the image so far in that the headline
 * baked into it was cropped.
 *
 * The box keeps the artwork's own 36:13 ratio, so nothing is cropped at any
 * width and the wording inside the image stays legible. Defined once here, so
 * the banner shape is changed in one file rather than six.
 */
export function PageBanner({ src, alt, priority = true }) {
  return (
    <section className="w-full bg-white pt-5 md:pt-6">
      {/* globals.css gives every .container 40px of vertical padding. */}
      <div className="container !py-0 px-4 md:px-6">
        <div className="relative aspect-[36/13] w-full overflow-hidden rounded-[20px]">
          <Image
            src={src}
            alt={alt}
            fill
            sizes="(max-width: 1400px) 100vw, 1400px"
            priority={priority}
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
