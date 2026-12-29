import * as React from "react";
import type { Metadata } from "next";
import { RequestQuoteContent } from "@/components/sections/request-quote-content";

export const metadata: Metadata = {
  title: "Request a B2B Quote | KITEX TRADING - Doha, Qatar",
  description: "Submit your industrial spare parts details, part numbers, brands, and quantities to receive a formal quotation from KITEX TRADING in Doha, Qatar.",
  alternates: {
    canonical: "https://www.kitextrading.com/request-quote",
  },
};

export default function RequestQuotePage() {
  return <RequestQuoteContent />;
}
