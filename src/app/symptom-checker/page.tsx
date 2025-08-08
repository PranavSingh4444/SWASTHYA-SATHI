"use client";

import { useState, useTransition } from 'react';
import { MainLayout } from '@/components/layout/main-layout';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Loader2, HeartPulse, Lightbulb, TriangleAlert } from 'lucide-react';
import { symptomCheckerAction } from '@/app/actions';
import type { SymptomCheckerOutput } from '@/ai/flows/symptom-checker-flow';

export default function SymptomCheckerPage() {
  const [symptoms, setSymptoms] = useState('');
  const [analysis, setAnalysis] = useState<SymptomCheckerOutput | null>(null);
  const [isPending, startTransition] = useTransition();

  const handleAnalyze = () => {
    if (!symptoms.trim()) return;
    startTransition(async () => {
      const result = await symptomCheckerAction({ symptoms });
      setAnalysis(result);
    });
  };

  return (
    <MainLayout title="Symptom Checker">
      <div className="p-4 space-y-6">
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>Describe Your Symptoms</CardTitle>
            <CardDescription>
              Enter your symptoms below, and our AI assistant will provide potential insights. This is not a medical diagnosis.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Textarea
              placeholder="e.g., I have a headache, fever, and a runny nose..."
              rows={5}
              value={symptoms}
              onChange={(e) => setSymptoms(e.target.value)}
              disabled={isPending}
            />
          </CardContent>
          <CardFooter>
            <Button onClick={handleAnalyze} disabled={isPending || !symptoms.trim()} className="w-full" size="lg">
              {isPending ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <HeartPulse className="mr-2 h-5 w-5" />
                  Analyze Symptoms
                </>
              )}
            </Button>
          </CardFooter>
        </Card>

        {analysis && (
          <Card className="bg-secondary/50">
            <CardHeader>
              <CardTitle>AI Analysis Result</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {analysis.possibleConditions.length > 0 && (
                <Alert>
                  <Lightbulb className="h-4 w-4" />
                  <AlertTitle>Possible Conditions</AlertTitle>
                  <AlertDescription>
                    <ul className="list-disc pl-5">
                      {analysis.possibleConditions.map((condition, index) => (
                        <li key={index}>{condition}</li>
                      ))}
                    </ul>
                  </AlertDescription>
                </Alert>
              )}

              <Alert>
                 <HeartPulse className="h-4 w-4" />
                <AlertTitle>Recommendation</AlertTitle>
                <AlertDescription>
                  {analysis.recommendation}
                </AlertDescription>
              </Alert>

              <Alert variant="destructive">
                <TriangleAlert className="h-4 w-4" />
                <AlertTitle>Important Disclaimer</AlertTitle>
                <AlertDescription>
                  {analysis.disclaimer}
                </AlertDescription>
              </Alert>
            </CardContent>
          </Card>
        )}
      </div>
    </MainLayout>
  );
}
