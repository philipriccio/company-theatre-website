import { notFound } from "next/navigation";
import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Calendar, MapPin, Clock, AlertCircle } from "lucide-react";
import { getProductionById, getAllProductions, currentProduction } from "@/lib/data";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import CastCreativesTabs from "@/components/CastCreativesTabs";
import { photoPosition } from "@/lib/stage-photos";
import ProductionGallery from "@/components/ProductionGallery";
import { ProductionSchema } from "@/components/StructuredData";

interface ShowPageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  const productions = getAllProductions();
  return productions.map((production) => ({
    id: production.id,
  }));
}

export async function generateMetadata({ params }: ShowPageProps): Promise<Metadata> {
  const { id } = await params;
  const production = getProductionById(id);
  
  if (!production) {
    return { title: "Production Not Found" };
  }

  const description = `${production.title} by ${production.playwright}. ${production.synopsis.slice(0, 120)}...`;
  const imageUrl = production.images[0] ? `https://companytheatre.ca${production.images[0]}` : undefined;
  const castNames = production.cast.slice(0, 3).map(c => c.actor).join(", ");
  
  return {
    title: production.title,
    description,
    keywords: [
      production.title,
      production.playwright,
      production.director || "",
      ...production.cast.slice(0, 5).map(c => c.actor),
      "Toronto theatre",
      "Company Theatre",
    ].filter(Boolean),
    openGraph: {
      url: `https://companytheatre.ca/show/${id}`,
      title: `${production.title} | The Company Theatre`,
      description: `${production.title} by ${production.playwright}. Featuring ${castNames}. ${production.venue}.`,
      type: "article",
      images: imageUrl ? [{ url: imageUrl, width: 1200, height: 630, alt: production.title }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: `${production.title} | The Company Theatre`,
      description: `${production.title} by ${production.playwright}. Featuring ${castNames}.`,
      images: imageUrl ? [imageUrl] : undefined,
    },
    alternates: {
      canonical: `https://companytheatre.ca/show/${id}`,
    },
  };
}

export default async function ShowPage({ params }: ShowPageProps) {
  const { id } = await params;
  const production = getProductionById(id);

  if (!production) {
    notFound();
  }

  const isCurrent = production.id === currentProduction.id;
  const isPast = production.status === "past";
  const hasImages = production.images && production.images.length > 0;

  return (
    <main id="main-content" tabIndex={-1} className="min-h-screen bg-white">
      <ProductionSchema production={production} />
      <Navigation />

      {/* Hero Banner */}
      <div className="pt-20 bg-black">
        {/* Status Banner */}
        <div className="bg-accent">
          <div className="container-main px-6 py-3 flex items-center justify-between">
            <span className="text-white text-sm font-semibold uppercase tracking-wide">
              {isCurrent ? "Now Playing" : isPast ? "Past Production" : "Coming Soon"}
            </span>
            <Link 
              href="/#productions" 
              className="text-white text-sm hover:text-white flex items-center gap-2"
            >
              <ArrowLeft size={16} />
              Back to Productions
            </Link>
          </div>
        </div>

        {/* Hero Image */}
        <div className="relative h-[65vh] md:h-[80vh]">
          {hasImages ? (
            <Image
              src={production.images[0]}
              alt={production.title}
              fill
              className="object-cover stage-crop" style={photoPosition(production.images[0])}
              priority
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-gray-800 via-gray-900 to-black flex items-center justify-center">
              <span className="text-white/20 heading-hero text-6xl md:text-8xl">{production.title.charAt(0)}</span>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
          
          {/* Hero Content */}
          <div className="absolute bottom-0 left-0 right-0 container-main px-6 pb-8 md:pb-12">
            <h1 className="heading-xl text-white mb-4 [overflow-wrap:anywhere] max-sm:!text-[9vw]">{production.title}</h1>
            {production.dates && (
              <p className="text-white/80 text-lg md:text-xl font-medium">{production.dates}</p>
            )}
          </div>
        </div>
      </div>

      {/* Show Info Section */}
      <section className="section-padding bg-white">
        <div className="container-main">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <div className="flex flex-wrap gap-x-6 gap-y-2 mb-8 text-sm font-bold underline underline-offset-4">
                {(production.cast.length > 0 || production.crew.length > 0) && <a className="py-3" href="#cast">More Information</a>}
                {hasImages && <a className="py-3" aria-label="Production Photos" href="#photos">Production Photos</a>}
              </div>

              <span className="block mb-4 text-sm text-gray-600">{isPast ? "Closed" : "Book Tickets"}</span>
              {/* Show Details */}
              <div className="space-y-6 mb-8">
                {production.playwright && (
                  <div className="flex items-start gap-4">
                    <span className="text-gray-500 text-sm uppercase tracking-wide w-24 shrink-0">Playwright</span>
                    <span className="font-medium">{production.playwright}</span>
                  </div>
                )}
                {production.director && (
                  <div className="flex items-start gap-4">
                    <span className="text-gray-500 text-sm uppercase tracking-wide w-24 shrink-0">Director</span>
                    <span className="font-medium">{production.director}</span>
                  </div>
                )}
                {production.venue && (
                  <div className="flex items-start gap-4">
                    <MapPin size={18} className="text-gray-400 mt-0.5 shrink-0" />
                    <span>{production.venue}</span>
                  </div>
                )}
                {production.partnership && (
                  <div className="flex items-start gap-4">
                    <span className="text-gray-500 text-sm uppercase tracking-wide w-24 shrink-0">Presented with</span>
                    <span className="text-gray-700">{production.partnership}</span>
                  </div>
                )}
              </div>

              {/* Synopsis */}
              <div className="prose prose-lg max-w-none mb-12">
                <h2 className="heading-md text-xl mb-4">About the Production</h2>
                <p className="body-md text-gray-700 leading-relaxed">{production.synopsis}</p>
                {production.adaptation && (
                  <p className="body-sm text-gray-500 mt-4 italic">Adaptation: {production.adaptation}</p>
                )}
              </div>

              {/* Advisory */}
              {production.advisory && (
                <div className="bg-gray-100 p-4 flex items-start gap-3 mb-8">
                  <AlertCircle size={20} className="text-accent shrink-0 mt-0.5" />
                  <p className="text-sm text-gray-700">{production.advisory}</p>
                </div>
              )}

              {/* Quotes */}
              {production.quotes && production.quotes.length > 0 && (
                <div className="space-y-4 mb-12">
                  <h2 className="heading-md text-xl mb-4">What People Are Saying</h2>
                  {production.quotes.map((quote, index) => (
                    <blockquote key={index} className="border-l-4 border-accent pl-6 py-2">
                      <p className="text-lg font-medium text-gray-900 mb-2">&quot;{quote.text}&quot;</p>
                      <cite className="text-sm text-gray-500 not-italic">— {quote.source}</cite>
                    </blockquote>
                  ))}
                </div>
              )}

              {/* Reviews */}
              {production.reviews && production.reviews.length > 0 && (
                <div className="space-y-4 mb-12">
                  <h2 className="heading-md text-xl mb-4">Reviews</h2>
                  {production.reviews.map((review, index) => (
                    <blockquote key={index} className="border-l-4 border-gray-300 pl-6 py-2">
                      <p className="text-gray-700 mb-2">&quot;{review.quote}&quot;</p>
                      <cite className="text-sm text-gray-500 not-italic">— {review.source}</cite>
                    </blockquote>
                  ))}
                </div>
              )}

              {/* Awards */}
              {production.awards && production.awards.length > 0 && (
                <div className="mb-12">
                  <h2 className="heading-md text-xl mb-4">Awards & Recognition</h2>
                  <ul className="space-y-2">
                    {production.awards.map((award, index) => (
                      <li key={index} className="flex items-start gap-3 text-sm">
                        <span className="text-accent">★</span>
                        <span className="text-gray-700">{award}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Press */}
              {production.press && production.press.length > 0 && (
                <div className="mb-12">
                  <h2 className="heading-md text-xl mb-4">Press Coverage</h2>
                  <ul className="space-y-3">
                    {production.press.map((item, index) => (
                      <li key={index} className="border-b border-gray-100 pb-3">
                        <p className="font-medium text-gray-900">{item.title}</p>
                        <p className="text-sm text-gray-500">{item.source}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-gray-50 p-6 sticky top-24">
                <h3 className="heading-md text-base mb-6">Production Details</h3>
                
                <div className="space-y-4">
                  {production.dates && (
                    <div className="flex items-start gap-3">
                      <Calendar size={18} className="text-gray-400 mt-0.5 shrink-0" />
                      <div>
                        <p className="text-sm text-gray-500 uppercase tracking-wide">Dates</p>
                        <p className="font-medium">{production.dates}</p>
                      </div>
                    </div>
                  )}
                  
                  {production.venue && (
                    <div className="flex items-start gap-3">
                      <MapPin size={18} className="text-gray-400 mt-0.5 shrink-0" />
                      <div>
                        <p className="text-sm text-gray-500 uppercase tracking-wide">Venue</p>
                        <p className="font-medium">{production.venue}</p>
                      </div>
                    </div>
                  )}
                  
                  {production.year && !production.dates && (
                    <div className="flex items-start gap-3">
                      <Clock size={18} className="text-gray-400 mt-0.5 shrink-0" />
                      <div>
                        <p className="text-sm text-gray-500 uppercase tracking-wide">Year</p>
                        <p className="font-medium">{production.year}</p>
                      </div>
                    </div>
                  )}
                </div>

                {!isPast && (
                  <button className="btn-primary w-full justify-center mt-8">
                    Book Tickets
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Cast & Creatives */}
      {(production.cast.length > 0 || production.crew.length > 0) && (
        <section id="cast" className="scroll-mt-20 section-padding bg-white">
          <div className="container-main">
            <h2 className="heading-lg mb-0">Cast & Creatives</h2>
            <CastCreativesTabs cast={production.cast} crew={production.crew} />
          </div>
        </section>
      )}

      {/* Production Photos */}
      {hasImages && (
        <section id="photos" className="scroll-mt-20 section-padding bg-gray-50">
          <div className="container-main">
            <h2 className="heading-lg mb-8">Production Photos</h2>
            <ProductionGallery images={production.images} title={production.title} />
          </div>
        </section>
      )}

      <Footer />
    </main>
  );
}
