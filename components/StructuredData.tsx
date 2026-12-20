import { theatreInfo } from '@/lib/data';

const baseUrl = 'https://companytheatre.ca';

export function OrganizationSchema() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'TheaterGroup',
    '@id': 'https://companytheatre.ca/#organization',
    name: theatreInfo.name,
    description: theatreInfo.about.whoWeAre,
    foundingDate: theatreInfo.founded.toString(),
    url: baseUrl,
    logo: `${baseUrl}/images/logo-main.png`,
    sameAs: [
      theatreInfo.contact.social.facebook,
      theatreInfo.contact.social.twitter,
      theatreInfo.contact.social.instagram,
      theatreInfo.contact.social.youtube,
    ],
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Toronto',
      addressRegion: 'ON',
      addressCountry: 'CA',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      email: theatreInfo.contact.email,
      contactType: 'artistic director',
    },
    knowsAbout: ['Theatre', 'Drama', 'Live Performance', 'Stage Production'],
    areaServed: {
      '@type': 'City',
      name: 'Toronto',
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export { default as HomePageSchema } from "./JackpotProductionData";

interface ProductionSchemaProps {
  production: {
    id?: string;
    title: string;
    playwright: string;
    director?: string;
    synopsis: string;
    dates?: string;
    venue: string;
    images: string[];
    cast: { actor: string; role?: string }[];
  };
}

export function ProductionSchema({ production }: ProductionSchemaProps) {
  const productionSlug = production.id || production.title.toLowerCase().replace(/\s+/g, '-');

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: production.title,
    temporalCoverage: production.dates,
    description: production.synopsis,
    url: `${baseUrl}/show/${productionSlug}`,
    image: production.images[0] ? `${baseUrl}${production.images[0]}` : undefined,
    locationCreated: {
      '@type': 'PerformingArtsTheater',
      name: production.venue,
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Toronto',
        addressRegion: 'ON',
        addressCountry: 'CA',
      },
    },
    mainEntityOfPage: `${baseUrl}/show/${productionSlug}`,
    producer: {
      '@id': 'https://companytheatre.ca/#organization',
      '@type': 'TheaterGroup',
      name: 'The Company Theatre',
      url: baseUrl,
    },
    about: {
      '@type': 'Play',
      name: production.title,
    temporalCoverage: production.dates,
      author: {
        '@type': 'Person',
        name: production.playwright,
      },
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
