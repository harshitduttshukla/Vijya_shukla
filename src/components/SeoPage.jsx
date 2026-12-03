import { Fragment } from 'react';
import { blogPostPages, guidePages, seoPageByPath, servicePages } from '../content/seoPages';

const slugify = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const formatDate = (iso) => new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const kindLabel = (kind) => ({ service: 'Mumbai Service', blog: 'Blog', bloghub: 'Blog' }[kind] || 'Scaffolding Guide');
import ScaffoldingQuoteForm from './ScaffoldingQuoteForm';
import { commercialLinksFor } from '../content/commercialLinks';
import { articleImageSizes, responsiveImageSrcSet } from '../utils/responsiveImages';

function Breadcrumbs({ page }) {
  const isGuideChild = page.kind === 'article';

  return (
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      <ol>
        <li><a href="/">Home</a></li>
        {isGuideChild && <li><a href="/scaffolding-guide/">Scaffolding Guide</a></li>}
        {page.kind === 'blog' && <li><a href="/blog/">Blog</a></li>}
        <li aria-current="page">{page.h1}</li>
      </ol>
    </nav>
  );
}

function PageCard({ item }) {
  return (
    <article className="seo-link-card">
      <span>{kindLabel(item.kind)}{item.readMinutes ? ` · ${item.readMinutes} min read` : ''}</span>
      <h3><a href={`${item.path}/`}>{item.h1}</a></h3>
      <p>{item.kind === 'blog' ? item.description : item.directAnswer}</p>
      <a className="seo-card-link" href={`${item.path}/`}>Read {item.kind === 'service' ? 'service details' : item.kind === 'blog' ? 'the article' : 'the guide'} →</a>
    </article>
  );
}

function ContentSection({ section }) {
  return (
    <section className="seo-content-section" id={section.id || slugify(section.heading)}>
      <h2>{section.heading}</h2>
      {section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      {section.bullets && (
        <ul>
          {section.bullets.map((item) => <li key={item}>{item}</li>)}
        </ul>
      )}
      {section.table && (
        <div className="seo-table-wrap" role="region" aria-label={`${section.heading} comparison table`} tabIndex="0">
          <table>
            <thead>
              <tr>{section.table.headers.map((header) => <th key={header} scope="col">{header}</th>)}</tr>
            </thead>
            <tbody>
              {section.table.rows.map((row) => (
                <tr key={row.join('|')}>
                  {row.map((cell, index) => index === 0
                    ? <th key={cell} scope="row">{cell}</th>
                    : <td key={cell}>{cell}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {section.images?.length > 0 && (
        <div className="seo-gallery">
          {section.images.map((image) => (
            <figure key={image.src}>
              <img
                src={image.src}
                srcSet={responsiveImageSrcSet(image.src, image.width)}
                sizes="(max-width: 700px) calc(100vw - 32px), 340px"
                alt={image.alt}
                width={image.width}
                height={image.height}
                loading="lazy"
                decoding="async"
              />
              <figcaption>{image.caption}</figcaption>
            </figure>
          ))}
        </div>
      )}
      {section.subsections?.map((sub) => (
        <div className="seo-subsection" id={sub.id || slugify(sub.heading)} key={sub.heading}>
          <h3>{sub.heading}</h3>
          {sub.image && (
            <figure className="seo-inline-figure">
              <img
                src={sub.image.src}
                srcSet={responsiveImageSrcSet(sub.image.src, sub.image.width)}
                sizes="(max-width: 700px) calc(100vw - 32px), 420px"
                alt={sub.image.alt}
                width={sub.image.width}
                height={sub.image.height}
                loading="lazy"
                decoding="async"
              />
              {sub.image.caption && <figcaption>{sub.image.caption}</figcaption>}
            </figure>
          )}
          {sub.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          {sub.bullets && (
            <ul>
              {sub.bullets.map((item) => <li key={item}>{item}</li>)}
            </ul>
          )}
        </div>
      ))}
      {section.callout && (
        <aside className="seo-callout" aria-label="Scaffolding enquiry">
          <p>{section.callout}</p>
          <a className="btn" href="tel:+919987317357">Call +91 99873 17357</a>
          <a className="text-link" href={`https://wa.me/919987317357?text=${encodeURIComponent(section.calloutWhatsApp || 'Hello Shukla Scaffolding, I need scaffolding for my site.')}`}>WhatsApp us →</a>
        </aside>
      )}
      {section.links?.length > 0 && (
        <p className="seo-section-links">
          <strong>{section.linksLabel || 'Related information'}:</strong>{' '}
          {section.links.map((link, index) => (
            <span key={link.path}>
              {index > 0 && ' · '}
              <a href={`${link.path}/`}>{link.label}</a>
            </span>
          ))}
        </p>
      )}
    </section>
  );
}

function MumbaiServicesBox({ path }) {
  const box = commercialLinksFor(path);
  return (
    <aside className="seo-services-box" aria-labelledby="mumbai-services-box-heading">
      <p id="mumbai-services-box-heading" className="seo-services-box-title">Scaffolding Services in Mumbai</p>
      <p>{box.text}</p>
      <ul>
        {box.links.map((link) => <li key={link.path}><a href={`${link.path}/`}>{link.label} →</a></li>)}
      </ul>
      {box.areas.length > 0 && (
        <p className="seo-services-areas">
          Scaffolding on rent in:{' '}
          {box.areas.map((link, index) => (
            <span key={link.path}>{index > 0 && ' · '}<a href={`${link.path}/`}>{link.label}</a></span>
          ))}
        </p>
      )}
      <div className="seo-services-actions">
        <a className="btn" href="tel:+919987317357">Call +91 99873 17357</a>
        <a className="text-link" href="https://wa.me/919987317357">WhatsApp for a quote →</a>
      </div>
    </aside>
  );
}

function RelatedContent({ page }) {
  const related = page.relatedPaths
    .map((path) => seoPageByPath.get(path))
    .filter(Boolean);

  if (!related.length) return null;

  return (
    <section className="seo-related" aria-labelledby="related-heading">
      <span className="eyebrow">Continue Reading</span>
      <h2 id="related-heading">Related Scaffolding Resources</h2>
      <div className="seo-related-grid">
        {related.map((item) => (
          <a href={`${item.path}/`} key={item.path}>
            <span>{item.kind === 'service' ? 'Service' : item.kind === 'blog' ? 'Blog' : 'Guide'}</span>
            <strong>{item.h1}</strong>
            <small>Read more →</small>
          </a>
        ))}
      </div>
    </section>
  );
}

export default function SeoPage({ page }) {
  const hubGuidePages = guidePages.filter((item) => item.path !== page.path);
  const whatsAppHref = page.whatsAppMessage
    ? `https://wa.me/919987317357?text=${encodeURIComponent(page.whatsAppMessage)}`
    : 'https://wa.me/919987317357';
  const heroPrimaryHref = page.heroCta === 'whatsapp' ? whatsAppHref : '/#contact';
  const quoteHref = page.quoteForm
    ? '#quote-form'
    : page.quoteType !== undefined
      ? `/scaffolding-rental-mumbai/#quote-${page.quoteType || 'form'}`
      : null;

  return (
    <main className="seo-page" id="main-content">
      <div className="seo-page-hero">
        <div className="container">
          <Breadcrumbs page={page} />
          <div className="seo-hero-grid">
            <div>
              <span className="eyebrow">{page.eyebrow}</span>
              <h1>{page.h1}</h1>
              <p className="seo-direct-answer">{page.directAnswer}</p>
              <div className="seo-hero-actions">
                <a className="btn" href="tel:+919987317357">Call +91 99873 17357</a>
                <a className="text-link seo-phone-link" href={heroPrimaryHref === '/#contact' ? whatsAppHref : heroPrimaryHref}>{page.heroCtaLabel || 'WhatsApp for a Quote'} →</a>
                {quoteHref && <a className="text-link seo-phone-link" href={quoteHref}>Get a Quote Form →</a>}
              </div>
            </div>
            <figure>
              <img
                src={page.image}
                srcSet={responsiveImageSrcSet(page.image, page.imageWidth)}
                sizes={articleImageSizes}
                alt={page.imageAlt}
                width={page.imageWidth}
                height={page.imageHeight}
                fetchpriority="high"
                decoding="async"
              />
              <figcaption>Shukla Scaffolding project photography from Mumbai work sites.</figcaption>
            </figure>
          </div>
        </div>
      </div>

      <article className="container seo-article">
        <div className="seo-article-meta">
          {page.kind === 'blog' ? (
            <span>
              By {page.author.name}, {page.author.role} · Published <time dateTime={page.datePublished}>{formatDate(page.datePublished)}</time> · {page.readMinutes} min read
            </span>
          ) : (
            <span>Topic: {page.primaryKeyword}</span>
          )}
        </div>

        {(page.kind === 'blog' || page.kind === 'article') && page.sections.length > 5 && (
          <nav className="seo-toc" aria-label="Table of contents">
            <strong>{page.kind === 'blog' ? 'In this article' : 'In this guide'}</strong>
            <ol>
              {page.sections.map((section) => (
                <li key={section.heading}><a href={`#${section.id || slugify(section.heading)}`}>{section.heading}</a></li>
              ))}
            </ol>
          </nav>
        )}

        <div className="seo-article-body">
          {page.sections.map((section, index) => (
            <Fragment key={section.heading}>
              <ContentSection section={section} />
              {index === 0 && ['article', 'hub', 'blog'].includes(page.kind) && <MumbaiServicesBox path={page.path} />}
            </Fragment>
          ))}
        </div>

        {page.kind === 'hub' && (
          <section className="seo-hub-section" aria-labelledby="guide-articles-heading">
            <span className="eyebrow">Learn by Topic</span>
            <h2 id="guide-articles-heading">Scaffolding Guides</h2>
            <div className="seo-link-grid">
              {hubGuidePages.map((item) => <PageCard item={item} key={item.path} />)}
            </div>
          </section>
        )}

        {page.kind === 'hub' && (
          <section className="seo-hub-section seo-service-hub" aria-labelledby="mumbai-services-heading">
            <span className="eyebrow">Commercial Services</span>
            <h2 id="mumbai-services-heading">Scaffolding Services in Mumbai</h2>
            <div className="seo-link-grid">
              {servicePages.map((item) => <PageCard item={item} key={item.path} />)}
            </div>
          </section>
        )}

        {page.kind === 'bloghub' && (
          <section className="seo-hub-section" aria-labelledby="blog-posts-heading">
            <span className="eyebrow">Latest Articles</span>
            <h2 id="blog-posts-heading">Scaffolding Rental Articles</h2>
            <div className="seo-link-grid">
              {blogPostPages.map((item) => <PageCard item={item} key={item.path} />)}
            </div>
          </section>
        )}

        {page.sources && (
          <section className="seo-sources" aria-labelledby="sources-heading">
            <h2 id="sources-heading">Authoritative Safety References</h2>
            <p>These references support the general principles above. Mumbai projects must also confirm current Indian, client, manufacturer and site-specific requirements.</p>
            <ul>
              {page.sources.map((source) => (
                <li key={source.href}>
                  <a href={source.href} target="_blank" rel="noopener noreferrer">{source.label}</a>
                </li>
              ))}
            </ul>
          </section>
        )}

        {page.quoteForm && <ScaffoldingQuoteForm defaultType={page.quoteType} />}

        <section className="seo-faq" aria-labelledby="page-faq-heading">
          <span className="eyebrow">Practical Answers</span>
          <h2 id="page-faq-heading">Frequently Asked Questions</h2>
          <div className="accordion">
            {page.faqs.map((item, index) => (
              <details key={item.question} open={index === 0}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="seo-cta" aria-labelledby="seo-cta-heading">
          <span className="eyebrow light">{page.ctaEyebrow || 'Mumbai Scaffolding Enquiry'}</span>
          <h2 id="seo-cta-heading">{page.ctaHeading || 'Need Material or Labour for a Mumbai Project?'}</h2>
          <p>{page.ctaText || 'Shukla Scaffolding provides material on rent and sale with erection and dismantling labour. Share the site location, working height, required system and expected duration for a project-specific quotation.'}</p>
          <div>
            <a className="btn" href={whatsAppHref}>{page.ctaButtonLabel || 'WhatsApp Your Requirement'}</a>
            {quoteHref && <a className="text-link" href={quoteHref}>Fill the quote form →</a>}
            <a className="text-link" href="mailto:vijayshukla301@gmail.com">Email Shukla Scaffolding →</a>
          </div>
        </section>

        <RelatedContent page={page} />
      </article>
    </main>
  );
}
