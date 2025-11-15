import { AiSuggestionsForm } from "./ai-form";

export default function AiInsightsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">AI-Driven Insights</h1>
        <p className="text-muted-foreground">
          Leverage AI to generate content ideas and discover optimal posting times.
        </p>
      </div>
      <AiSuggestionsForm />
    </div>
  );
}
