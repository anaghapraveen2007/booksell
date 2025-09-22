import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { XCircle, CheckCircle } from 'lucide-react';

const problems = [
  'Students spend heavily every semester on new books, gadgets, and supplies.',
  'Used items go unused or are wasted after a single semester.',
  'No dedicated, trusted system for buying/selling within the campus network.',
];

const sampleItems = ['Textbooks', 'Lab Coats', 'Calculators', 'Bags', 'Cycles', 'Stationery'];

export default function ProblemSolution() {
  return (
    <section id="problem" className="bg-background py-16 sm:py-24">
      <div className="container mx-auto px-4">
        <div className="grid gap-12 md:grid-cols-2">
          <Card className="border-destructive/50">
            <CardHeader>
              <CardTitle className="flex items-center text-2xl text-destructive">
                <span className="mr-3 text-3xl">🔍</span> The Problem
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-4">
                {problems.map((problem, index) => (
                  <li key={index} className="flex items-start">
                    <XCircle className="mr-3 mt-1 h-5 w-5 flex-shrink-0 text-destructive" />
                    <span className="text-muted-foreground">{problem}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
          <Card className="border-primary/50">
            <CardHeader>
              <CardTitle className="flex items-center text-2xl text-primary">
                <span className="mr-3 text-3xl">💡</span> The Solution
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="mb-4 text-muted-foreground">
                EduMart is a secure online platform for students to buy, sell, or exchange second-hand academic and lifestyle items within their college or school network.
              </p>
              <ul className="space-y-4">
                {sampleItems.map((item, index) => (
                  <li key={index} className="flex items-start">
                    <CheckCircle className="mr-3 mt-1 h-5 w-5 flex-shrink-0 text-primary" />
                    <span className="text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}