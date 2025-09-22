"use client";

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Loader2, Wand2, BookOpen, Tag, DraftingCompass } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import {
  personalizedProductRecommendations,
  PersonalizedProductRecommendationsOutput,
} from '@/ai/flows/personalized-product-recommendations';
import {
  generateListingFromStudentData,
  GenerateListingFromStudentDataOutput,
} from '@/ai/flows/generate-listing-from-student-data';
import { useToast } from '@/hooks/use-toast';

const RecommendationsSchema = z.object({
  courses: z.string().min(3, 'Please enter at least one course.'),
});

const ListingSchema = z.object({
  studentId: z.string().min(1, 'Student ID is required.'),
  courseList: z.string().min(3, 'Please enter at least one course.'),
  commonItems: z.string().min(3, 'Please enter at least one common item.'),
});

export default function AiFeatures() {
  const [recommendations, setRecommendations] = useState<PersonalizedProductRecommendationsOutput | null>(null);
  const [listing, setListing] = useState<GenerateListingFromStudentDataOutput | null>(null);
  const [isRecsLoading, setIsRecsLoading] = useState(false);
  const [isListingLoading, setIsListingLoading] = useState(false);
  const { toast } = useToast();

  const recsForm = useForm<z.infer<typeof RecommendationsSchema>>({
    resolver: zodResolver(RecommendationsSchema),
    defaultValues: {
      courses: '',
    },
  });

  const listingForm = useForm<z.infer<typeof ListingSchema>>({
    resolver: zodResolver(ListingSchema),
    defaultValues: {
      studentId: 'S-12345',
      courseList: '',
      commonItems: '',
    },
  });

  const onRecsSubmit = async (values: z.infer<typeof RecommendationsSchema>) => {
    setIsRecsLoading(true);
    setRecommendations(null);
    try {
      const result = await personalizedProductRecommendations({
        courses: values.courses.split('\n').filter((c) => c.trim() !== ''),
      });
      setRecommendations(result);
    } catch (error) {
      console.error(error);
      toast({
        title: 'Error',
        description: 'Failed to generate recommendations. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsRecsLoading(false);
    }
  };

  const onListingSubmit = async (values: z.infer<typeof ListingSchema>) => {
    setIsListingLoading(true);
    setListing(null);
    try {
      const result = await generateListingFromStudentData({
        studentId: values.studentId,
        courseList: values.courseList.split('\n').filter((c) => c.trim() !== ''),
        commonItems: values.commonItems.split('\n').filter((c) => c.trim() !== ''),
      });
      setListing(result);
    } catch (error) {
      console.error(error);
       toast({
        title: 'Error',
        description: 'Failed to generate listing. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsListingLoading(false);
    }
  };

  return (
    <section id="ai-features" className="py-16 sm:py-24">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Powered by AI
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Experience the magic of AI to simplify your campus life. Get personalized recommendations and create listings in seconds.
          </p>
        </div>

        <Tabs defaultValue="recommendations" className="mt-12 mx-auto max-w-4xl">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="recommendations">Personalized Recommendations</TabsTrigger>
            <TabsTrigger value="listing">Auto-Generate Listing</TabsTrigger>
          </TabsList>
          
          <TabsContent value="recommendations">
            <Card className="mt-4">
              <CardHeader>
                <CardTitle>Find Your Study Essentials</CardTitle>
                <CardDescription>
                  Enter your courses, and our AI will suggest relevant books and materials available on EduMart.
                </CardDescription>
              </CardHeader>
              <CardContent className="grid gap-8 md:grid-cols-2">
                <Form {...recsForm}>
                  <form onSubmit={recsForm.handleSubmit(onRecsSubmit)} className="space-y-6">
                    <FormField
                      control={recsForm.control}
                      name="courses"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Your Courses</FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="e.g., Introduction to Python&#10;Organic Chemistry&#10;Calculus II"
                              className="min-h-[120px]"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <Button type="submit" disabled={isRecsLoading} className="w-full">
                      {isRecsLoading ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <Wand2 className="mr-2 h-4 w-4" />
                      )}
                      Get Recommendations
                    </Button>
                  </form>
                </Form>
                <div className="flex items-center justify-center rounded-lg border border-dashed bg-muted/50 p-6">
                  {isRecsLoading ? (
                    <div className="text-center text-muted-foreground">
                      <Loader2 className="mx-auto h-8 w-8 animate-spin" />
                      <p className="mt-2">Finding recommendations...</p>
                    </div>
                  ) : recommendations ? (
                    <div className="w-full">
                      <h3 className="font-semibold text-foreground">Suggested For You:</h3>
                      <ul className="mt-4 list-disc space-y-2 pl-5 text-muted-foreground">
                        {recommendations.recommendations.map((rec, index) => (
                          <li key={index}>{rec}</li>
                        ))}
                      </ul>
                    </div>
                  ) : (
                    <div className="text-center text-muted-foreground">
                      <DraftingCompass className="mx-auto h-12 w-12" />
                      <p className="mt-2">Your personalized recommendations will appear here.</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="listing">
            <Card className="mt-4">
              <CardHeader>
                  <CardTitle>Sell Your Items Faster</CardTitle>
                  <CardDescription>
                    Don't have time to write a listing? Let our AI do it for you based on your profile and common student items.
                  </CardDescription>
              </CardHeader>
              <CardContent className="grid gap-8 md:grid-cols-2">
                <Form {...listingForm}>
                  <form onSubmit={listingForm.handleSubmit(onListingSubmit)} className="space-y-4">
                    <FormField
                      control={listingForm.control}
                      name="studentId"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Student ID</FormLabel>
                          <FormControl>
                            <Input placeholder="Enter your student ID" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={listingForm.control}
                      name="courseList"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Your Courses</FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="e.g., Physics 101&#10;World History"
                              className="min-h-[80px]"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={listingForm.control}
                      name="commonItems"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Common Items to Sell</FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="e.g., Textbooks&#10;Scientific Calculator&#10;Lab Coat"
                              className="min-h-[80px]"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <Button type="submit" disabled={isListingLoading} className="w-full">
                      {isListingLoading ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <Wand2 className="mr-2 h-4 w-4" />
                      )}
                      Generate Listing
                    </Button>
                  </form>
                </Form>
                 <div className="flex items-center justify-center rounded-lg border border-dashed bg-muted/50 p-6">
                  {isListingLoading ? (
                    <div className="text-center text-muted-foreground">
                      <Loader2 className="mx-auto h-8 w-8 animate-spin" />
                      <p className="mt-2">Generating your listing...</p>
                    </div>
                  ) : listing ? (
                    <Card className="w-full">
                      <CardHeader>
                        <CardTitle>Generated Listing Preview</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div>
                          <h4 className="font-semibold text-sm text-muted-foreground">Description</h4>
                          <p>{listing.itemDescription}</p>
                        </div>
                        <div className="flex items-center justify-between">
                            <div>
                                <h4 className="font-semibold text-sm text-muted-foreground">Suggested Price</h4>
                                <p className="text-lg font-bold text-primary">${listing.suggestedPrice.toFixed(2)}</p>
                            </div>
                            <div>
                                <h4 className="font-semibold text-sm text-muted-foreground">Category</h4>
                                <p className="flex items-center"><Tag className="mr-2 h-4 w-4"/> {listing.itemCategory}</p>
                            </div>
                        </div>
                      </CardContent>
                    </Card>
                  ) : (
                    <div className="text-center text-muted-foreground">
                      <BookOpen className="mx-auto h-12 w-12" />
                      <p className="mt-2">Your auto-generated listing will appear here.</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}