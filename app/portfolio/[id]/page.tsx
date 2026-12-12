import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Lightbox from '@/components/Lightbox';
import BeforeAfterSlider from '@/components/BeforeAfterSlider';
import FinalCTA from '@/components/landing/FinalCTA';
import { projects, type Project } from '@/data/projects';

// One page per case study that has a room-by-room gallery.
const withGallery = projects.filter((p): p is Project & { gallery: NonNullable<Project['gallery']> } => !!p.gallery?.length);

export const dynamicParams = false;

export function generateStaticParams() {
  return withGallery.map((p) => ({ id: p.id }));
}

const SERVICE_LABEL: Record<Project['propertyType'], string> = {
  sale: 'Staged for sale',
  hmo: 'HMO furniture package',
  serviced: 'Serviced accommodation',
};

export function generateMetadata({ params }: { params: { id: string } }): Metadata {
  const p = withGallery.find((x) => x.id === params.id);
  if (!p) return {};
  const title = `${p.title}, ${p.location} — Staging Case Study | Staged Ready`;
  const description = `Before and after photos of ${p.title.toLowerCase()} in ${p.location}, staged by Staged Ready${p.stagedIn ? ` in ${p.stagedIn.replace(/\s*\(.*\)/, '')}` : ''}${p.result ? `. ${p.result}` : ''}.`;
  return {
    title,
    description,
    alternates: { canonical: `/portfolio/${p.id}` },
    openGraph: {
      siteName: 'Staged Ready',
      locale: 'en_GB',
      type: 'article',
      title: `${p.title}, ${p.location} — before & after`,
      description,
      url: `/portfolio/${p.id}`,
      images: p.afterImage ? [p.afterImage] : ['/opengraph-image.jpg'],
    },
  };
}

// Full-size photo for the lightbox, resized by the Next.js image optimiser
const full = (src: string) => `/_next/image?url=${encodeURIComponent(src)}&w=1920&q=80`;

function Photo({ src, alt, label }: { src: string; alt: string; label: 'Before' | 'After' }) {
  return (
    <div
      className="gallery-item"
      data-full={full(src)}
      role="button"
      tabIndex={0}
      aria-label={`Enlarge: ${alt}`}
      style={{ aspectRatio: '2 / 3', borderRadius: '2px' }}
    >
      <Image src={src} alt={alt} fill sizes="(min-width: 1024px) 22vw, 50vw" />
      <span className="case-photo-label">{label}</span>
    </div>
  );
}

export default function CaseStudyPage({ params }: { params: { id: string } }) {
  const p = withGallery.find((x) => x.id === params.id);
  if (!p) notFound();

  const others = withGallery.filter((x) => x.id !== p.id);
  const facts = [
    { label: 'Location', value: p.location },
    { label: 'Service', value: SERVICE_LABEL[p.propertyType] },
    p.stagedIn && { label: 'Staged in', value: p.stagedIn },
    p.result && { label: 'Result', value: p.result },
  ].filter(Boolean) as { label: string; value: string }[];

  return (
    <>
      <Header solid />
      <main id="main">
        <section style={{ background: '#F8F5F1', padding: 'clamp(7.5rem,11vw,10rem) 0 clamp(4rem,8vw,6rem)' }}>
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <nav aria-label="Breadcrumb" style={{ marginBottom: '2rem', fontSize: '0.8125rem', color: '#6B6460' }}>
              <Link href="/portfolio" className="inline-link" style={{ color: '#4A4540', textDecoration: 'underline', textDecorationColor: '#A8844A', textUnderlineOffset: '3px' }}>
                Portfolio
              </Link>
              <span aria-hidden="true"> / </span>
              <span aria-current="page">{p.title}</span>
            </nav>

            <div className="grid lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] gap-10 lg:gap-16 items-center">
              {p.beforeImage && p.afterImage && (
                <div style={{ maxWidth: '30rem', width: '100%' }}>
                  <BeforeAfterSlider
                    beforeImage={p.beforeImage}
                    afterImage={p.afterImage}
                    beforeAlt={p.beforeAlt}
                    afterAlt={p.afterAlt}
                    aspectRatio={p.aspectRatio}
                    sizes="(min-width: 1024px) 480px, calc(100vw - 48px)"
                    priority
                  />
                  <p style={{ fontSize: '0.75rem', color: '#6B6460', marginTop: '0.75rem' }}>Drag the photo to compare before and after.</p>
                </div>
              )}
              <div>
                <p className="section-label">Case Study</p>
                <h1
                  className="font-display"
                  style={{ fontSize: 'clamp(2.5rem,5vw,4rem)', fontWeight: 300, letterSpacing: '-0.03em', lineHeight: 1.05, color: '#2D2926', margin: '0.75rem 0 1.25rem' }}
                >
                  {p.title}, <em style={{ fontStyle: 'italic' }}>{p.location}</em>
                </h1>
                {p.summary && (
                  <p style={{ fontSize: '1rem', lineHeight: 1.75, color: '#4A4540', maxWidth: '36rem', marginBottom: '2rem' }}>{p.summary}</p>
                )}
                <dl className="grid grid-cols-2 gap-x-8 gap-y-5" style={{ borderTop: '1px solid rgba(74,69,64,0.12)', paddingTop: '1.5rem', maxWidth: '36rem' }}>
                  {facts.map((f) => (
                    <div key={f.label}>
                      <dt style={{ fontSize: '0.7rem', letterSpacing: '0.14em', textTransform: 'uppercase', color: '#84672B', fontWeight: 600, marginBottom: '0.25rem' }}>{f.label}</dt>
                      <dd style={{ fontSize: '0.9375rem', lineHeight: 1.6, color: '#2D2926' }}>{f.value}</dd>
                    </div>
                  ))}
                </dl>
                {p.feedback && (
                  <blockquote style={{ margin: '2rem 0 0', paddingLeft: '1rem', borderLeft: '2px solid #C9A96E', maxWidth: '36rem' }}>
                    <p className="font-display" style={{ fontSize: '1.25rem', fontStyle: 'italic', lineHeight: 1.6, color: '#4A4540' }}>
                      &ldquo;{p.feedback}&rdquo;
                    </p>
                  </blockquote>
                )}
              </div>
            </div>
          </div>
        </section>

        <section style={{ background: '#F2EDE8', padding: 'clamp(4rem,8vw,7rem) 0' }}>
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <h2
              className="font-display"
              style={{ fontSize: 'clamp(2rem,4vw,3rem)', fontWeight: 300, letterSpacing: '-0.03em', lineHeight: 1.1, color: '#2D2926', marginBottom: '0.75rem' }}
            >
              Room by <em style={{ fontStyle: 'italic' }}>Room</em>
            </h2>
            <p style={{ fontSize: '0.9375rem', lineHeight: 1.7, color: '#6B6460', marginBottom: '2.5rem' }}>
              {p.gallery.length} rooms, before and after staging. Tap any photo to see it full size.
            </p>
            <div className="grid md:grid-cols-2 gap-x-6 gap-y-10">
              {p.gallery.map((pair) => (
                <figure key={pair.before} style={{ margin: 0 }}>
                  <div className="grid grid-cols-2 gap-2">
                    <Photo src={pair.before} alt={`${p.title}, ${pair.room.toLowerCase()} before staging`} label="Before" />
                    <Photo src={pair.after} alt={`${p.title}, ${pair.room.toLowerCase()} after staging`} label="After" />
                  </div>
                  <figcaption style={{ fontSize: '0.9375rem', fontWeight: 500, color: '#2D2926', marginTop: '0.75rem' }}>{pair.room}</figcaption>
                </figure>
              ))}
            </div>

            {others.length > 0 && (
              <div style={{ marginTop: 'clamp(4rem,8vw,6rem)', borderTop: '1px solid rgba(74,69,64,0.12)', paddingTop: '2.5rem' }}>
                <p className="section-label">More from this development</p>
                <ul className="flex flex-wrap gap-3" style={{ listStyle: 'none', padding: 0, marginTop: '1rem' }}>
                  {others.map((o) => (
                    <li key={o.id}>
                      <Link href={`/portfolio/${o.id}`} className="btn-outline-dark">
                        {o.title}
                      </Link>
                    </li>
                  ))}
                  <li>
                    <Link href="/portfolio" className="btn-outline-dark">
                      All projects
                    </Link>
                  </li>
                </ul>
              </div>
            )}
          </div>
        </section>

        <FinalCTA
          defaultService="Property Developers"
          heading={<>Want Results Like<br /><em style={{ fontStyle: 'italic', color: '#DFC08A' }}>These?</em></>}
          subhead="Tell us about your property or development and we'll come back with a tailored staging quote."
        />
      </main>
      <Footer />
      <Lightbox />
    </>
  );
}
