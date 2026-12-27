// This component shows the benchmarking versions and company ranking for a selected country.
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

interface BenchmarkVersion {
  version: string;
  date: string;
  title: string;
  link: string;
}

interface BenchmarkCompany {
  name: string;
  // Path to a logo under /public. A letter is shown when there is none.
  logo?: string;
  owner?: string;
  // What the product does, in a few words.
  does: string;
  // One score out of 100 per attribute, in the same order as the attributes.
  scores: number[];
}

export interface BenchmarkCountry {
  id: string;
  name: string;
  versions: BenchmarkVersion[];
  attributes: string[];
  companies: BenchmarkCompany[];
}

interface BenchmarkingTablesProps {
  // Date the public sources were checked.
  asOf: string;
  countries: BenchmarkCountry[];
}

// The total is the plain average of the attribute scores.
const totalScore = (scores: number[]) =>
  scores.reduce((sum, score) => sum + score, 0) / scores.length;

// Company logo, name and what the product does.
function CompanyName({ company }: { company: BenchmarkCompany }) {
  return (
    <div className="flex items-center gap-3">
      {company.logo ? (
        <Image
          src={company.logo}
          alt=""
          width={40}
          height={40}
          className="h-10 w-10 shrink-0 rounded-md border border-border-color bg-white object-contain p-1"
        />
      ) : (
        <span
          aria-hidden="true"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-border-color bg-white font-bold uppercase text-brand-primary"
        >
          {company.name.charAt(0)}
        </span>
      )}
      <div>
        <p className="font-semibold text-text-dark">{company.name}</p>
        <p className="text-sm text-text-muted">
          {company.owner ? `${company.owner}. ` : ""}
          {company.does}
        </p>
      </div>
    </div>
  );
}

// A score with a bar showing how much of the 100 points it covers.
function Score({ value }: { value: number }) {
  return (
    <div className="mx-auto w-12">
      <p className="text-center text-sm tabular-nums text-text-dark">{value}</p>
      <div
        aria-hidden="true"
        className="mt-1 h-1 overflow-hidden rounded-full bg-brand-secondary/30"
      >
        <div
          className="h-full rounded-full bg-brand-primary"
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}

export function BenchmarkingTables({
  asOf,
  countries,
}: BenchmarkingTablesProps) {
  const [countryId, setCountryId] = useState(countries[0].id);
  const country =
    countries.find((item) => item.id === countryId) ?? countries[0];

  // Highest total first. Equal totals share a rank and are listed by name.
  const ranked = country.companies
    .map((company) => ({ ...company, total: totalScore(company.scores) }))
    .sort((a, b) => b.total - a.total || a.name.localeCompare(b.name));
  const rankOf = (total: number) =>
    ranked.findIndex((company) => company.total === total) + 1;

  return (
    <div className="space-y-12">
      {/* Benchmarking versions, with the country selection beside the heading */}
      <div>
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
          <h2 className="text-2xl font-bold text-text-dark">
            Benchmarking version
          </h2>
          <div className="flex items-center gap-2">
            <label
              htmlFor="benchmark-country"
              className="text-sm text-text-muted"
            >
              Country
            </label>
            <select
              id="benchmark-country"
              value={country.id}
              onChange={(event) => setCountryId(event.target.value)}
              className="rounded-md border border-text-muted bg-background-card px-3 py-2 text-sm font-semibold text-text-dark focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/40"
            >
              {countries.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className="mt-4 overflow-hidden rounded-xl border border-border-color shadow-sm">
          <table className="w-full text-left text-sm sm:text-base">
            <thead className="bg-brand-secondary/30 text-sm text-text-dark">
              <tr>
                <th scope="col" className="px-3 py-3 font-semibold sm:px-5">
                  Version
                </th>
                <th scope="col" className="px-3 py-3 font-semibold sm:px-5">
                  Date
                </th>
                <th scope="col" className="px-3 py-3 font-semibold sm:px-5">
                  Title
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-color">
              {country.versions.map((item) => (
                <tr key={item.version} className="align-top">
                  <td className="px-3 py-4 text-text-dark sm:px-5">
                    {item.version}
                  </td>
                  <td className="px-3 py-4 text-text-muted sm:whitespace-nowrap sm:px-5">
                    {item.date}
                  </td>
                  <td className="px-3 py-4 sm:px-5">
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-text-dark underline decoration-brand-primary underline-offset-4 hover:decoration-2"
                    >
                      {item.title}
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Company ranking */}
      <div>
        <h2 className="text-2xl font-bold text-text-dark">
          Legal AI ranking: {country.name}
        </h2>
        <div className="mt-4 overflow-hidden rounded-xl border border-border-color shadow-sm">
          <table className="w-full text-left">
            <thead className="bg-brand-secondary/30 text-sm text-text-dark">
              <tr>
                <th scope="col" className="px-3 py-3 font-semibold sm:px-5">
                  Rank
                </th>
                <th scope="col" className="px-3 py-3 font-semibold">
                  Company
                </th>
                {country.attributes.map((attribute) => (
                  <th
                    key={attribute}
                    scope="col"
                    className="hidden w-32 px-3 py-3 text-center font-semibold text-balance md:table-cell"
                  >
                    {attribute}
                  </th>
                ))}
                <th
                  scope="col"
                  className="px-3 py-3 text-center font-semibold sm:px-5"
                >
                  Total
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-color">
              {ranked.map((company) => (
                <tr key={company.name} className="align-top md:align-middle">
                  <td className="px-3 py-4 text-sm tabular-nums text-text-dark sm:px-5">
                    {rankOf(company.total)}
                  </td>
                  <td className="px-3 py-4">
                    <CompanyName company={company} />
                    {/* Attribute scores sit under the name on small screens */}
                    <dl className="mt-3 space-y-1 text-sm md:hidden">
                      {country.attributes.map((attribute, i) => (
                        <div
                          key={attribute}
                          className="flex justify-between gap-3"
                        >
                          <dt className="text-text-muted">{attribute}</dt>
                          <dd className="tabular-nums text-text-dark">
                            {company.scores[i]}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </td>
                  {country.attributes.map((attribute, i) => (
                    <td
                      key={attribute}
                      className="hidden px-3 py-4 md:table-cell"
                    >
                      <Score value={company.scores[i]} />
                    </td>
                  ))}
                  <td className="px-3 py-4 text-center text-sm font-semibold tabular-nums text-text-dark sm:px-5">
                    {company.total.toFixed(1)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Footnotes, in small print at the foot of the page */}
      <ol className="list-decimal space-y-1 border-t border-border-color pt-4 pl-4 text-xs leading-relaxed text-text-muted">
        <li>
          Version 1 is scored on public information as of {asOf}, using one
          checklist for every company. Scores show what is publicly documented,
          not tested performance. Each attribute is out of 100 and the total is
          their average. A 0 means no public evidence was found or the product
          does a different job.
        </li>
        <li>
          Scores are planned for review every month. Version 2 will add our own
          tests.
        </li>
        <li>
          SpicyPrivacy&apos;s team has ties to OnSpot Legal, which is scored in
          the same way as every other company.
        </li>
        <li>
          For errors, queries or the source of a score,{" "}
          <Link
            href="/contact"
            className="underline underline-offset-2 hover:text-text-dark"
          >
            reach out to us
          </Link>
          . Names and logos belong to their owners and do not imply endorsement.
        </li>
      </ol>
    </div>
  );
}
