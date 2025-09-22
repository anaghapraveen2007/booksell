import { LogIn, PlusCircle, Search, MessageSquare, Wallet, Repeat } from 'lucide-react';

const features = [
  {
    name: 'Student Login',
    description: 'Secure access using your official college ID for a trusted community.',
    icon: LogIn,
  },
  {
    name: 'Easy Listing',
    description: 'Quickly list items with photos, price, and details in just a few clicks.',
    icon: PlusCircle,
  },
  {
    name: 'Advanced Search',
    description: 'Find exactly what you need with category-wise search and smart filters.',
    icon: Search,
  },
  {
    name: 'Secure In-App Chat',
    description: 'Communicate and negotiate with buyers and sellers safely within the app.',
    icon: MessageSquare,
  },
  {
    name: 'Flexible Payments',
    description: 'Choose your preferred payment method, including cash and UPI.',
    icon: Wallet,
  },
  {
    name: 'Swap & Exchange',
    description: 'Trade your items with other students for a cashless transaction.',
    icon: Repeat,
  },
];

export default function Features() {
  return (
    <section id="features" className="py-16 sm:py-24">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Features Built for Students
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Everything you need for a seamless and secure campus marketplace experience.
          </p>
        </div>
        <div className="mx-auto mt-16 max-w-lg sm:mt-20 lg:mt-24 lg:max-w-none">
          <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
            {features.map((feature) => (
              <div key={feature.name} className="flex flex-col">
                <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-foreground">
                  <feature.icon className="h-5 w-5 flex-none text-primary" aria-hidden="true" />
                  {feature.name}
                </dt>
                <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-muted-foreground">
                  <p className="flex-auto">{feature.description}</p>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}