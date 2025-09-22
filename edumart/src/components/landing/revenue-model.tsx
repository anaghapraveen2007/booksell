import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { BadgeInfo, HandCoins, Megaphone, Users } from 'lucide-react';

const revenueStreams = [
  {
    title: 'Freemium Listings',
    description: 'Free basic listings for all, with paid options for premium promotion and visibility.',
    icon: BadgeInfo,
  },
  {
    title: 'Transaction Commission',
    description: 'A small, transparent commission on successful transactions to keep the platform running.',
    icon: HandCoins,
  },
  {
    title: 'Brand Ads',
    description: 'Relevant advertisements from educational brands and student-focused companies.',
    icon: Megaphone,
  },
  {
    title: 'Vendor Partnerships',
    description: 'Collaborations with local vendors to offer exclusive deals to our student users.',
    icon: Users,
  },
];

export default function RevenueModel() {
  return (
    <section id="revenue" className="py-16 sm:py-24">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            💰 How We Sustain
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            We believe in transparency. Here's how we plan to keep EduMart running and growing for students.
          </p>
        </div>
        <div className="mx-auto mt-16 grid max-w-lg grid-cols-1 gap-8 sm:mt-20 lg:max-w-none md:grid-cols-2 lg:grid-cols-4">
          {revenueStreams.map((stream) => (
            <Card key={stream.title}>
              <CardHeader>
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <stream.icon className="h-6 w-6" />
                </div>
                <CardTitle>{stream.title}</CardTitle>
                <CardDescription>{stream.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}