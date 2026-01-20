'use client';

import { useState } from 'react';
import { Loader2 } from 'lucide-react';
import { generateFaqAction } from '@/app/actions';
import { Button } from '@/components/ui/button';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

type FaqItem = {
  question: string;
  answer: string;
};

export function FaqSection() {
  const [topic, setTopic] = useState('general');
  const [loading, setLoading] = useState(false);
  const [faqItems, setFaqItems] = useState<FaqItem[]>([]);
  const [error, setError] = useState<string | null>(null);

  const topics = [
    { id: 'general', name: 'General Questions' },
    { id: 'wildlife', name: 'Wildlife Removal' },
    { id: 'pest', name: 'Pest Control' },
    { id: 'billing', name: 'Billing & Pricing' },
  ];

  const handleGenerateFaq = async (selectedTopic: string) => {
    setLoading(true);
    setError(null);
    setFaqItems([]);

    const fullTopic = `FAQs for a family-owned pest control company on the topic of: ${selectedTopic}`;

    try {
      const result = await generateFaqAction({ topic: fullTopic, numQuestions: 5 });
      if (result.faqItems) {
        setFaqItems(result.faqItems);
      } else {
        setError('Could not generate FAQs. Please try again.');
      }
    } catch (e) {
      setError('An error occurred while generating FAQs.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center space-y-4 mb-12">
        <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-4xl">
          Get Instant Answers
        </h2>
        <p className="max-w-[700px] mx-auto text-muted-foreground md:text-lg">
          Select a topic to generate frequently asked questions using our AI-powered tool.
        </p>
      </div>

      <div className="flex flex-wrap gap-2 justify-center mb-8">
        {topics.map((t) => (
          <Button
            key={t.id}
            variant={topic === t.id ? 'default' : 'outline'}
            onClick={() => {
              setTopic(t.id);
              handleGenerateFaq(t.name);
            }}
            disabled={loading}
          >
            {t.name}
          </Button>
        ))}
      </div>
      
      <div className="min-h-[300px]">
        {loading && (
          <div className="flex justify-center items-center py-12">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
            <p className="ml-4 text-muted-foreground">Generating answers...</p>
          </div>
        )}
        {error && <p className="text-center text-destructive">{error}</p>}

        {!loading && faqItems.length > 0 && (
          <Accordion type="single" collapsible className="w-full">
            {faqItems.map((faq, index) => (
              <AccordionItem value={`item-${index}`} key={index}>
                <AccordionTrigger className="text-lg text-left">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-base">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        )}
        
        {!loading && !error && faqItems.length === 0 && (
          <div className="text-center text-muted-foreground py-12">
            <p>Select a topic to get started.</p>
          </div>
        )}
      </div>
    </div>
  );
}
