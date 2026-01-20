import Image from 'next/image';
import { Scan, Upload } from 'lucide-react';
import type { Metadata } from 'next';

import { PlaceHolderImages } from '@/lib/placeholder-images';
import { COMPANY_NAME } from '@/lib/constants';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export const metadata: Metadata = {
  title: 'AI Pest Identifier',
  description: `Use our AI-powered tool to identify a pest from a photo. Snap a picture and get instant information about the bug or creature in your home.`,
};

export default function PestIdentifierPage() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero-pest-identifier');

  const steps = [
    {
      step: 1,
      title: 'Snap a Photo',
      description: 'Take a clear picture of the pest you want to identify. Good lighting helps!',
    },
    {
      step: 2,
      title: 'Upload Image',
      description: 'Use the tool below to upload your photo for analysis.',
    },
    {
      step: 3,
      title: 'Get Instant ID',
      description: 'Our AI will analyze the image and provide information about the pest.',
    },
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
            AI Pest Identifier
          </h1>
          <p className="max-w-[700px] mx-auto text-lg md:text-xl">
            Found a strange bug? Let our AI tool help you figure out what it is.
          </p>
        </div>
      </section>

      <section id="how-it-works" className="bg-secondary">
        <div className="container px-4 md:px-6">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-4xl">
              How It Works
            </h2>
            <p className="max-w-[700px] mx-auto text-muted-foreground md:text-lg">
              Identifying pests is as easy as 1, 2, 3.
            </p>
          </div>
          <div className="grid sm:grid-cols-3 gap-8 text-center">
            {steps.map((step) => (
              <div key={step.step} className="space-y-3">
                <div className="inline-block bg-background p-4 rounded-full">
                   <div className="bg-primary text-primary-foreground h-10 w-10 flex items-center justify-center rounded-full font-bold text-xl">{step.step}</div>
                </div>
                <h3 className="text-xl font-bold">{step.title}</h3>
                <p className="text-muted-foreground">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="identifier-tool">
        <div className="container px-4 md:px-6">
          <div className="max-w-2xl mx-auto">
            <Card>
              <CardContent className="p-8 text-center space-y-6">
                <div className="inline-block bg-secondary p-4 rounded-full">
                  <Scan className="w-10 h-10 text-primary" />
                </div>
                <h3 className="text-2xl font-bold">Upload Your Image</h3>
                <p className="text-muted-foreground">
                  This feature is currently under development. Check back soon to use our AI Pest Identifier!
                </p>
                <div className="flex flex-col items-center justify-center w-full gap-4">
                    <Input id="picture" type="file" disabled className="w-full max-w-sm" />
                    <Button disabled className="w-full max-w-sm">
                        <Upload className="mr-2 h-4 w-4" />
                        Identify Pest
                    </Button>
                </div>
                <p className="text-xs text-muted-foreground">
                    Disclaimer: This tool is for informational purposes only. For an accurate assessment, please schedule a professional inspection.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
