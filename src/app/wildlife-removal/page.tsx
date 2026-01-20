import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle,
  Search,
  Trash2,
  Construction,
  ShieldCheck,
} from 'lucide-react';
import type { Metadata } from 'next';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { COMPANY_NAME, WILDLIFE_SERVICES } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Humane Wildlife Removal',
  description: `Expert, humane removal of bats, raccoons, squirrels, and more. ${COMPANY_NAME} offers safe and effective wildlife control solutions.`,
};

export default function WildlifeRemovalPage() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero-wildlife');

  const processSteps = [
    {
      icon: <Search className="w-8 h-8 text-primary" />,
      title: '1. Inspection',
      description:
        'We conduct a thorough inspection of your property to identify the type of wildlife, entry points, and the extent of the issue.',
    },
    {
      icon: <Trash2 className="w-8 h-8 text-primary" />,
      title: '2. Humane Removal',
      description:
        'Using safe and humane techniques, we remove all wildlife from your home, ensuring their well-being.',
    },
    {
      icon: <Construction className="w-8 h-8 text-primary" />,
      title: '3. Exclusion',
      description:
        'We seal all potential entry points with durable materials to prevent future wildlife from getting back inside.',
    },
    {
      icon: <ShieldCheck className="w-8 h-8 text-primary" />,
      title: '4. Prevention',
      description:
        'We provide cleanup/sanitization services and offer recommendations to make your property less attractive to wildlife.',
    },
  ];

  const signsOfWildlife = [
    'Strange noises (scratching, scurrying) in walls or attic',
    'Unpleasant odors from unknown sources',
    'Droppings or urine stains',
    'Damage to wires, insulation, or wood',
    'Nests found in attics, chimneys, or under decks',
    'Trash cans frequently knocked over',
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
            Humane Wildlife Removal
          </h1>
          <p className="max-w-[700px] mx-auto text-lg md:text-xl">
            Safely and effectively reclaim your home from unwanted wildlife guests.
          </p>
          <Button asChild size="lg" className="font-bold">
            <Link href="/contact">
              Schedule Your Free Inspection{' '}
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>

      <section id="services-grid">
        <div className="container px-4 md:px-6">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-4xl">
              Wildlife We Handle
            </h2>
            <p className="max-w-[700px] mx-auto text-muted-foreground md:text-lg">
              Our team is trained to handle a wide variety of common nuisance
              wildlife.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
            {WILDLIFE_SERVICES.map((animal) => (
              <Card
                key={animal.name}
                className="flex flex-col items-center justify-center p-6 text-center hover:shadow-lg transition-shadow"
              >
                <animal.icon className="w-10 h-10 mb-2 text-primary" />
                <p className="font-semibold">{animal.name}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="process" className="bg-secondary">
        <div className="container px-4 md:px-6">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-4xl">
              Our Proven 4-Step Process
            </h2>
            <p className="max-w-[700px] mx-auto text-muted-foreground md:text-lg">
              We follow a comprehensive process to ensure your wildlife problem is
              solved for good.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step) => (
              <Card key={step.title} className="bg-background">
                <CardHeader>
                  <div className="flex items-center gap-4">
                    {step.icon}
                    <CardTitle className="font-headline text-xl">
                      {step.title}
                    </CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{step.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="signs">
        <div className="container px-4 md:px-6">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-4xl">
              Signs You Have a Wildlife Problem
            </h2>
            <p className="max-w-[700px] mx-auto text-muted-foreground md:text-lg">
              Not sure if you have an unwanted visitor? Look for these common signs.
            </p>
          </div>
          <div className="max-w-3xl mx-auto">
            <ul className="space-y-4">
              {signsOfWildlife.map((sign, index) => (
                <li key={index} className="flex items-start gap-4">
                  <CheckCircle className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
                  <span className="text-muted-foreground">{sign}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
