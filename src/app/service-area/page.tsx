import Image from 'next/image';
import { MapPin } from 'lucide-react';
import type { Metadata } from 'next';

import { PlaceHolderImages } from '@/lib/placeholder-images';
import { COMPANY_NAME } from '@/lib/constants';
import { Card, CardContent } from '@/components/ui/card';

export const metadata: Metadata = {
  title: 'Service Area',
  description: `Find out if ${COMPANY_NAME} provides pest and wildlife services in your town. We serve [Your City] and surrounding areas.`,
};

export default function ServiceAreaPage() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero-service-area');

  const areas = [
    'Your City', 'Oakwood', 'Pleasantville', 'Rivertown',
    'Maple Creek', 'Willow Heights', 'Green Valley', 'Pine Ridge',
    'Northwood', 'South Hills', 'Eastgate', 'Westwood'
  ];

  return (
    <div className="flex flex-col">
      <section className="relative w-full pt-32 pb-16 md:pt-48 md:pb-24 bg-secondary">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover"
            priority
            data-ai-hint={heroImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="container relative px-4 md:px-6 text-center text-white space-y-4">
          <h1 className="text-4xl font-headline font-bold tracking-tighter sm:text-5xl md:text-6xl">
            Our Service Area
          </h1>
          <p className="max-w-[700px] mx-auto text-lg md:text-xl">
            Proudly serving communities throughout the region.
          </p>
        </div>
      </section>

      <section id="area-list">
        <div className="container px-4 md:px-6">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-4xl">
              Communities We Serve
            </h2>
            <p className="max-w-[700px] mx-auto text-muted-foreground md:text-lg">
              If you don't see your town listed, give us a call! We may still be able to help.
            </p>
          </div>
          <div className="max-w-4xl mx-auto">
            <Card>
              <CardContent className="p-8">
                <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                  {areas.map((area) => (
                    <li key={area} className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-primary" />
                      <span className="font-medium">{area}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
