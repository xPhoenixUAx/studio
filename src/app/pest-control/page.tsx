import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ShieldAlert, Microscope, SprayCan, ShieldCheck, Bug } from 'lucide-react';
import type { Metadata } from 'next';

import { Button } from '@/components/ui/button';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { COMPANY_NAME, PEST_SERVICES } from '@/lib/constants';
import { Card, CardContent } from '@/components/ui/card';

export const metadata: Metadata = {
  title: 'Pest Control Services',
  description: `Effective and eco-friendly solutions for common household pests like ants, spiders, roaches, and more. Keep your home safe with ${COMPANY_NAME}.`,
};

export default function PestControlPage() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero-pests');

  const pestDetails = PEST_SERVICES.map((pest) => ({
    ...pest,
    signs: `Droppings, chewed materials, nests, or seeing the pests themselves.`,
    risks: `Can cause property damage, contaminate food, and may spread bacteria.`,
    treatment: `Our approach involves targeted, eco-friendly treatments and preventative measures to keep them from coming back.`,
  }));

  const treatmentPlan = [
    {
      icon: <Microscope className="w-8 h-8 text-primary" />,
      title: 'Identify',
      description: 'We pinpoint the exact type of pest and the source of the infestation.'
    },
    {
      icon: <SprayCan className="w-8 h-8 text-primary" />,
      title: 'Treat',
      description: 'We apply targeted, family-safe treatments to eliminate the pest population.'
    },
    {
      icon: <ShieldCheck className="w-8 h-8 text-primary" />,
      title: 'Protect',
      description: 'We implement preventative measures to fortify your home against future invasions.'
    }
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
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="container relative px-4 md:px-6 text-center text-white space-y-4">
          <h1 className="text-4xl font-headline font-bold tracking-tighter sm:text-5xl md:text-6xl">
            Reliable Pest Control
          </h1>
          <p className="max-w-[700px] mx-auto text-lg md:text-xl">
            Customized, eco-friendly solutions for a pest-free home.
          </p>
          <Button asChild size="lg" className="font-bold">
            <Link href="/contact">
              Get Your Free Estimate <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>

      <section id="common-pests">
        <div className="container px-4 md:px-6">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-4xl">
              Common Household Pests We Handle
            </h2>
            <p className="max-w-[700px] mx-auto text-muted-foreground md:text-lg">
              From ants to termites, we have a solution for your pest problems.
            </p>
          </div>
          <div className="max-w-4xl mx-auto">
            <Accordion type="single" collapsible className="w-full">
              {pestDetails.map((pest) => (
                <AccordionItem value={pest.name} key={pest.name}>
                  <AccordionTrigger className="text-lg font-semibold">
                    <div className="flex items-center gap-4">
                      <pest.icon className="w-6 h-6 text-primary" />
                      {pest.name}
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="space-y-4 pt-2">
                    <div className="grid md:grid-cols-3 gap-6 text-sm">
                      <div>
                        <h4 className="font-bold mb-2 flex items-center gap-2"><Bug className="w-4 h-4 text-muted-foreground"/>Signs of Infestation</h4>
                        <p className="text-muted-foreground">{pest.signs}</p>
                      </div>
                      <div>
                        <h4 className="font-bold mb-2 flex items-center gap-2"><ShieldAlert className="w-4 h-4 text-muted-foreground"/>Potential Risks</h4>
                        <p className="text-muted-foreground">{pest.risks}</p>
                      </div>
                      <div>
                        <h4 className="font-bold mb-2 flex items-center gap-2"><ShieldCheck className="w-4 h-4 text-muted-foreground"/>Our Treatment</h4>
                        <p className="text-muted-foreground">{pest.treatment}</p>
                      </div>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      <section id="treatment-plan" className="bg-secondary">
        <div className="container px-4 md:px-6">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-4xl">
              Our Pest Control Plan
            </h2>
            <p className="max-w-[700px] mx-auto text-muted-foreground md:text-lg">
              A simple yet effective three-step plan to keep your home protected.
            </p>
          </div>
          <div className="grid sm:grid-cols-3 gap-8 text-center">
            {treatmentPlan.map((step) => (
              <Card key={step.title} className="bg-background">
                <CardContent className="p-8">
                  <div className="mb-4 inline-block bg-secondary p-4 rounded-full">
                    {step.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                  <p className="text-muted-foreground">{step.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
