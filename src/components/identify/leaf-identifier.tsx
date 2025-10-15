'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  identifyLeafFromImage,
  IdentifyLeafFromImageOutput,
} from '@/ai/flows/leaf-identification-from-image';
import { useToast } from '@/hooks/use-toast';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Upload, X, Loader2, BrainCircuit } from 'lucide-react';
import { IdentificationResult } from './identification-result';

const formSchema = z.object({
  leafPhoto: z
    .instanceof(File)
    .refine((file) => file.size > 0, 'Please upload an image.'),
});

export function LeafIdentifier() {
  const [result, setResult] = useState<IdentifyLeafFromImageOutput | null>(
    null
  );
  const [preview, setPreview] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      leafPhoto: new File([], ''),
    },
  });

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      form.setValue('leafPhoto', file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = (error) => reject(error);
    });
  };

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    setIsLoading(true);
    setResult(null);
    try {
      const leafPhotoDataUri = await fileToBase64(values.leafPhoto);
      const aiResult = await identifyLeafFromImage({ leafPhotoDataUri });
      setResult(aiResult);
    } catch (error) {
      console.error('Error identifying leaf:', error);
      toast({
        variant: 'destructive',
        title: 'Identification Failed',
        description:
          'There was an error processing your image. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const clearForm = () => {
    form.reset();
    setPreview(null);
    setResult(null);
  };

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-2xl">
            Identify a Leaf
          </CardTitle>
          <CardDescription>
            Upload a clear photo of a leaf to identify the plant species.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="leafPhoto"
                render={() => (
                  <FormItem>
                    <FormLabel>Leaf Photo</FormLabel>
                    <FormControl>
                      <div className="relative flex justify-center w-full h-64 border-2 border-dashed rounded-lg border-border hover:border-primary transition-colors cursor-pointer bg-muted/20">
                        <Input
                          type="file"
                          accept="image/*"
                          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                          onChange={handleFileChange}
                          disabled={isLoading}
                        />
                        {preview ? (
                          <>
                            <Image
                              src={preview}
                              alt="Leaf preview"
                              fill
                              className="object-contain rounded-lg p-2"
                            />
                            <Button
                              type="button"
                              variant="destructive"
                              size="icon"
                              className="absolute top-2 right-2 z-10"
                              onClick={() => {
                                setPreview(null);
                                form.setValue('leafPhoto', new File([], ''));
                              }}
                              disabled={isLoading}
                            >
                              <X />
                            </Button>
                          </>
                        ) : (
                          <div className="flex flex-col items-center justify-center text-muted-foreground">
                            <Upload className="w-12 h-12 mb-2" />
                            <p>Click to upload or drag & drop</p>
                          </div>
                        )}
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="flex gap-4">
                <Button
                  type="submit"
                  disabled={isLoading || !preview}
                  className="w-full"
                >
                  {isLoading ? (
                    <Loader2 className="animate-spin" />
                  ) : (
                    'Identify'
                  )}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={clearForm}
                  disabled={isLoading}
                  className="w-full"
                >
                  Clear
                </Button>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>

      <div className="flex items-start">
        {isLoading && (
          <Card className="w-full animate-pulse">
            <CardHeader>
              <div className="h-6 bg-muted rounded w-3/4"></div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="h-4 bg-muted rounded w-1/4"></div>
              <div className="h-4 bg-muted rounded w-1/2"></div>
              <div className="h-4 bg-muted rounded w-full"></div>
              <div className="h-4 bg-muted rounded w-full"></div>
              <div className="h-4 bg-muted rounded w-3/4"></div>
            </CardContent>
          </Card>
        )}
        {result && <IdentificationResult result={result} imagePreview={preview} />}
        {!isLoading && !result && (
          <div className="flex flex-col items-center justify-center w-full h-full border-2 border-dashed rounded-lg p-8 text-center text-muted-foreground min-h-[400px]">
            <BrainCircuit className="w-16 h-16 mb-4" />
            <h3 className="font-headline text-xl">Awaiting Identification</h3>
            <p>Your plant's information will appear here once identified.</p>
          </div>
        )}
      </div>
    </div>
  );
}
