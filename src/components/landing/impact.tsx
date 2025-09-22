import { PiggyBank, Leaf, Users, Recycle } from 'lucide-react';
import { Card, CardHeader, CardTitle } from '@/components/ui/card';

const impacts = [
  {
    name: 'Saves Students Money',
    icon: PiggyBank,
  },
  {
    name: 'Encourages Sustainability',
    icon: Leaf,
  },
  {
    name: 'Builds Student Community',
    icon: Users,
  },
  {
    name: 'Supports Eco-Conscious Campuses',
    icon: Recycle,
  },
];

export default function Impact() {
  return (
    <section id="impact" className="py-16 sm:py-24">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            🎯 Our Impact
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            More than just a marketplace, EduMart is a movement towards a smarter, greener, and more connected student life.
          </p>
        </div>
        <div className="mx-auto mt-16 grid max-w-lg grid-cols-1 gap-8 sm:mt-20 lg:mt-24 lg:max-w-none lg:grid-cols-4">
          {impacts.map((impact) => (
            <Card key={impact.name} className="text-center">
              <CardHeader className="flex flex-col items-center">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <impact.icon className="h-6 w-6" />
                </div>
                <CardTitle className="text-lg">{impact.name}</CardTitle>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}