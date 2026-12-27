// This component renders the Benchmarking page, ranking legal AI tools by country.
import { Metadata } from "next";
import { BenchmarkingTables } from "@/components/BenchmarkingTables";
import benchmarkingData from "@/data/benchmarking.json";

// Metadata for the Benchmarking page, used for SEO and browser tab titles.
export const metadata: Metadata = {
  title: "SpicyPrivacy - Legal AI Benchmarking",
  description:
    "SpicyPrivacy benchmarks and ranks legal AI companies in India and the UAE.",
  alternates: { canonical: "https://www.spicyprivacy.com/benchmarking" },
};

export default function BenchmarkingPage() {
  return (
    <section className="container mx-auto px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-4xl space-y-12">
        {/* Page title and purpose */}
        <div className="text-center">
          <h1 className="text-4xl font-black tracking-tighter sm:text-5xl">
            Legal AI Benchmarking
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-text-muted">
            SpicyPrivacy benchmarks legal AI companies in India and the UAE, so
            that lawyers, businesses and policymakers can compare them on the
            same terms.
          </p>
        </div>

        {/* Definition */}
        <div>
          <h2 className="text-2xl font-bold text-text-dark">
            What is benchmarking?
          </h2>
          <p className="mt-4 text-text-muted">
            Benchmarking is the evaluation of AI tools against one common set of
            criteria, so that their results can be compared. The AI industry
            calls this an AI eval. Legal AI is evaluated country by country, because
            laws, courts and languages differ.
          </p>
        </div>

        <BenchmarkingTables
          asOf={benchmarkingData.asOf}
          countries={benchmarkingData.countries}
        />
      </div>
    </section>
  );
}
