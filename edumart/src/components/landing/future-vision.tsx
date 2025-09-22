import { School, Map, Globe, RefreshCw, Smartphone, Store } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

const futurePlans = [
  {
    title: 'Launch in One College',
    description: 'Perfect the model and build a strong initial user base.',
    icon: School,
  },
  {
    title: 'Expand to Nearby Schools',
    description: 'Connect students from adjacent colleges and schools.',
    icon: Map,
  },
  {
    title: 'City-Wide Student Network',
    description: 'Become the go-to marketplace for all students in the city.',
    icon: Globe,
  },
  {
    title: 'Add Rentals',
    description: 'Introduce rentals for calculators, costumes, tools, and more.',
    icon: RefreshCw,
  },
  {
    title: 'Develop Mobile App',
    description: 'Launch dedicated iOS and Android apps for a better user experience.',
    icon: Smartphone,
  },
  {
    title: 'Nationwide Marketplace',
    description: 'Scale the platform to serve students all across the nation.',
    icon: Store,
  },
];

export default function FutureVision() {
  return (
    <section id="vision" className="bg-background py-16 sm:py-24">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            🌟 Future Plans
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Our journey is just beginning. Here's a look at what's next for EduMart as we grow.
          </p>
        </div>
        <div className="relative mt-16">
          <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-border" aria-hidden="true"></div>
          <div className="space-y-12">
            {futurePlans.map((plan, index) => (
              <div key={plan.title} className="relative flex items-center">
                <div className={`flex w-1/2 ${index % 2 === 0 ? 'justify-end pr-8' : 'justify-start pl-8'}`}>
                  {index % 2 !== 0 && (
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-md">
                      <plan.icon className="h-6 w-6" />
                    </div>
                  )}
                </div>
                <div className={`w-1/2 ${index % 2 === 0 ? 'pl-8' : 'pr-8 text-right'}`}>
                  <Card className="w-full transition-all hover:shadow-lg">
                    <CardHeader>
                      <CardTitle>{plan.title}</CardTitle>
                      <CardDescription>{plan.description}</CardDescription>
                    </CardHeader>
                  </Card>
                </div>
                <div className={`flex w-1/2 ${index % 2 === 0 ? 'justify-start pl-8' : 'justify-end pr-8'}`}>
                  {index % 2 === 0 && (
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-md">
                      <plan.icon className="h-6 w-6" />
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}