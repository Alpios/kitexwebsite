"use client";

import * as React from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { PageHeader } from "@/components/ui/page-header";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle2, ClipboardCopy, Send, MessageCircle, Loader2, AlertCircle } from "lucide-react";
import { COMPANY, getWhatsAppLink } from "@/constants/company";
import { findProductCategory, productCategories, type ProductCategorySlug } from "@/data/products";

const emptyQuote = {
  name: "",
  company: "",
  email: "",
  phone: "",
  productName: "",
  partNumber: "",
  manufacturer: "",
  machineModel: "",
  quantity: "1",
  partDetails: "",
};

const deliveryError = "Unable to submit your quotation request. Please try again later or continue in WhatsApp below.";

function RequestQuoteForm() {
  const searchParams = useSearchParams();
  const initialCategory = findProductCategory(searchParams.get("category"))?.slug ?? "";

  return <QuoteForm key={initialCategory} initialCategory={initialCategory} />;
}

function QuoteForm({ initialCategory }: { initialCategory: ProductCategorySlug | "" }) {
  const [category, setCategory] = React.useState(initialCategory);
  const categoryTitle = findProductCategory(category)?.title ?? "";
  const [formData, setFormData] = React.useState(emptyQuote);

  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [submitted, setSubmitted] = React.useState(false);
  const [errorMessage, setErrorMessage] = React.useState<string | null>(null);

  const [whatsappHref, setWhatsAppHref] = React.useState<string | null>(null);
  const whatsappFallback = React.useRef<HTMLAnchorElement>(null);
  const [fieldErrors, setFieldErrors] = React.useState<Record<string, string>>({});
  const nameInput = React.useRef<HTMLInputElement>(null);
  const successHeading = React.useRef<HTMLHeadingElement>(null);
  const deliveryFeedback = React.useRef<HTMLDivElement>(null);
  const restarting = React.useRef(false);

  React.useEffect(() => {
    if (submitted) {
      successHeading.current?.focus();
    } else if (errorMessage) {
      deliveryFeedback.current?.focus();
    } else if (restarting.current) {
      restarting.current = false;
      nameInput.current?.focus();
    }
  }, [submitted, errorMessage]);

  React.useEffect(() => {
    if (whatsappHref) whatsappFallback.current?.focus();
  }, [whatsappHref]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage(null);
    if (isSubmitting) return;

    const errors: Record<string, string> = {};
    if (!formData.name.trim()) errors.name = "Please enter your full name.";
    if (!formData.partDetails.trim()) {
      errors.partDetails = "Please enter your spare parts details or additional requirements.";
    }
    setFieldErrors(errors);

    const firstInvalidField = Object.keys(errors)[0];
    if (firstInvalidField) {
      const control = e.currentTarget.elements.namedItem(firstInvalidField);
      if (control instanceof HTMLElement) control.focus();
      return;
    }

    if ((e.nativeEvent as SubmitEvent).submitter?.getAttribute("value") === "whatsapp") {
      const entries = [
        ["Name", formData.name],
        ["Company", formData.company],
        ["Email", formData.email],
        ["Phone", formData.phone],
        ["Product category", categoryTitle],
        ["Product name", formData.productName],
        ["Part number", formData.partNumber],
        ["Manufacturer", formData.manufacturer],
        ["Machine model", formData.machineModel],
        ["Quantity", formData.quantity || "1"],
      ];
      const lines = entries
        .filter(([, value]) => value.trim())
        .map(([label, value]) => `${label}: ${value.trim()}`);
      const message = [
        `Hello ${COMPANY.name}, I would like a quotation for industrial spare parts.`,
        lines.join("\n"),
        `Requirements:\n${formData.partDetails.trim()}`,
      ].join("\n\n");
      const href = getWhatsAppLink(message);
      if (href.length > 4000) {
        setErrorMessage("This enquiry is too long for a WhatsApp draft. Send it by email or shorten the details.");
        return;
      }

      window.open(href, "_blank", "noopener,noreferrer");
      if (href === whatsappHref) whatsappFallback.current?.focus();
      setWhatsAppHref(href);
      return;
    }

    setWhatsAppHref(null);
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/rfq", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ ...formData, productCategory: categoryTitle }),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setSubmitted(true);
        setCategory("");
        setFormData(emptyQuote);
      } else {
        setErrorMessage(result.message || deliveryError);
      }
    } catch {
      setErrorMessage(deliveryError);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setWhatsAppHref(null);
    setFormData((prev) => ({ ...prev, [name]: value }));
    setFieldErrors((prev) => prev[name] ? { ...prev, [name]: "" } : prev);
  };

  function handleInvalid(event: React.FormEvent<HTMLFormElement>) {
    const field = event.target;
    if (field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement) {
      const { name, validationMessage } = field;
      setFieldErrors((prev) => ({ ...prev, [name]: validationMessage }));
    }
  }

  function fieldFeedback(name: string) {
    return fieldErrors[name] && (
      <p id={`${name}-error`} className="text-sm text-red-700">{fieldErrors[name]}</p>
    );
  }

  function validationAttributes(name: string) {
    return fieldErrors[name] ? { "aria-invalid": true, "aria-describedby": `${name}-error` } : {};
  }

  return (
    <Card className="border border-border-light shadow-sm bg-white">
      <CardHeader className="border-b border-border-light/50 max-sm:px-4 max-sm:py-4 pb-6 mb-4 sm:mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <CardTitle className="text-xl font-bold text-primary flex items-center gap-2">
          <ClipboardCopy className="size-5" />
          <span>Spare Parts RFQ Form</span>
        </CardTitle>

      </CardHeader>

      <CardContent className="max-sm:px-4 max-sm:pb-4">
        <div role="status" className="sr-only">
          {isSubmitting && "Submitting Request..."}
        </div>

        {submitted ? (
          <div className="text-center py-10 flex flex-col items-center gap-4">
            <CheckCircle2 className="size-16 text-green-500" aria-hidden="true" />
            <h3 ref={successHeading} tabIndex={-1} aria-describedby="rfq-confirmation" className="text-xl font-bold text-foreground">
              Thank you
            </h3>
            <p id="rfq-confirmation" className="text-sm text-gray-600 max-w-md leading-relaxed font-sans">
              Your Request for Quotation has been submitted successfully. Our sales team will contact you shortly.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 pt-4">
              <Button
                variant="outline"
                onClick={() => {
                  restarting.current = true;
                  setSubmitted(false);
                }}
                className="bg-white"
              >
                Submit Another Inquiry
              </Button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} onInvalid={handleInvalid} className="space-y-6 font-sans">
            {/* Error State Display Banner */}
            {errorMessage && (
              <div
                ref={deliveryFeedback}
                tabIndex={-1}
                role="group"
                aria-labelledby="rfq-delivery-error"
                className="p-4 bg-red-50 border border-red-200 rounded-sm text-red-700 text-xs sm:text-sm flex items-start gap-3"
              >
                <AlertCircle className="size-5 text-red-600 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <p id="rfq-delivery-error" className="font-bold">{errorMessage}</p>
                </div>
              </div>
            )}

            {/* Customer Information Group */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-primary border-b border-gray-100 pb-2 mb-4">
                1. Customer Information
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="name" className="text-xs font-bold text-gray-700 uppercase">
                    Full Name <span aria-hidden="true" className="text-red-700">*</span>
                  </label>
                  <input
                    ref={nameInput}
                    type="text"
                    id="name"
                    autoComplete="name"
                    {...validationAttributes("name")}
                    name="name"
                    required
                    disabled={isSubmitting}
                    value={formData.name}
                    onChange={handleChange}
                    className="h-11 sm:h-10 min-w-0 px-3 border border-slate-500 rounded-sm text-base sm:text-sm focus:border-primary bg-white text-foreground disabled:bg-gray-100"
                    placeholder="John Doe"
                  />
                  {fieldFeedback("name")}
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="company" className="text-xs font-bold text-gray-700 uppercase">
                    Company Name
                  </label>
                  <input
                    type="text"
                    id="company"
                    autoComplete="organization"
                    name="company"
                    disabled={isSubmitting}
                    value={formData.company}
                    onChange={handleChange}
                    className="h-11 sm:h-10 min-w-0 px-3 border border-slate-500 rounded-sm text-base sm:text-sm focus:border-primary bg-white text-foreground disabled:bg-gray-100"
                    placeholder="Industrial Solutions Co."
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="email" className="text-xs font-bold text-gray-700 uppercase">
                    Work Email <span aria-hidden="true" className="text-red-700">*</span>
                  </label>
                  <input
                    type="email"
                    pattern={String.raw`[^\s@]+@[^\s@]+\.[^\s@]+`}
                    title="Enter a complete email address, such as name@example.com."
                    id="email"
                    autoComplete="email"
                    {...validationAttributes("email")}
                    name="email"
                    required
                    disabled={isSubmitting}
                    value={formData.email}
                    onChange={handleChange}
                    className="h-11 sm:h-10 min-w-0 px-3 border border-slate-500 rounded-sm text-base sm:text-sm focus:border-primary bg-white text-foreground disabled:bg-gray-100"
                    placeholder="procurement@company.com"
                  />
                  {fieldFeedback("email")}
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="phone" className="text-xs font-bold text-gray-700 uppercase">
                    Contact Phone
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    autoComplete="tel"
                    name="phone"
                    disabled={isSubmitting}
                    value={formData.phone}
                    onChange={handleChange}
                    className="h-11 sm:h-10 min-w-0 px-3 border border-slate-500 rounded-sm text-base sm:text-sm focus:border-primary bg-white text-foreground disabled:bg-gray-100"
                    placeholder={COMPANY.whatsappDisplay}
                  />
                </div>
              </div>
            </div>

            {/* Product Information Group */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-primary border-b border-gray-100 pb-2 mb-4">
                2. Product Information
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="productCategory" className="text-xs font-bold text-gray-700 uppercase">
                    Product Category
                  </label>
                  <select
                    id="productCategory"
                    name="productCategory"
                    disabled={isSubmitting}
                    value={category}
                    onChange={(event) => {
                      setWhatsAppHref(null);
                      setCategory(findProductCategory(event.target.value)?.slug ?? "");
                    }}
                    className="h-11 sm:h-10 min-w-0 px-3 border border-slate-500 rounded-sm text-base sm:text-sm focus:border-primary bg-white text-foreground disabled:bg-gray-100"
                  >
                    <option value="">Select a Category (Optional)</option>
                    {productCategories.map((cat) => (
                      <option key={cat.slug} value={cat.slug}>
                        {cat.title}
                      </option>
                    ))}
                  </select>
                  {categoryTitle.length > 30 && (
                    <p aria-hidden="true" className="text-sm leading-snug text-gray-600 sm:hidden">
                      {categoryTitle}
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="productName" className="text-xs font-bold text-gray-700 uppercase">
                    Product Name
                  </label>
                  <input
                    type="text"
                    id="productName"
                    name="productName"
                    disabled={isSubmitting}
                    value={formData.productName}
                    onChange={handleChange}
                    className="h-11 sm:h-10 min-w-0 px-3 border border-slate-500 rounded-sm text-base sm:text-sm focus:border-primary bg-white text-foreground disabled:bg-gray-100"
                    placeholder="e.g. Ball Bearing, Pneumatic Cylinder"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="partNumber" className="text-xs font-bold text-gray-700 uppercase">
                    Part Number
                  </label>
                  <input
                    type="text"
                    id="partNumber"
                    name="partNumber"
                    disabled={isSubmitting}
                    value={formData.partNumber}
                    onChange={handleChange}
                    className="h-11 sm:h-10 min-w-0 px-3 border border-slate-500 rounded-sm text-base sm:text-sm focus:border-primary bg-white text-foreground disabled:bg-gray-100"
                    placeholder="e.g. 6204-2RSH, DSBC-50-100"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="manufacturer" className="text-xs font-bold text-gray-700 uppercase">
                    Manufacturer / Brand
                  </label>
                  <input
                    type="text"
                    id="manufacturer"
                    name="manufacturer"
                    disabled={isSubmitting}
                    value={formData.manufacturer}
                    onChange={handleChange}
                    className="h-11 sm:h-10 min-w-0 px-3 border border-slate-500 rounded-sm text-base sm:text-sm focus:border-primary bg-white text-foreground disabled:bg-gray-100"
                    placeholder="e.g. SKF, Festo, Siemens"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="machineModel" className="text-xs font-bold text-gray-700 uppercase">
                    Machine Model
                  </label>
                  <input
                    type="text"
                    id="machineModel"
                    name="machineModel"
                    disabled={isSubmitting}
                    value={formData.machineModel}
                    onChange={handleChange}
                    className="h-11 sm:h-10 min-w-0 px-3 border border-slate-500 rounded-sm text-base sm:text-sm focus:border-primary bg-white text-foreground disabled:bg-gray-100"
                    placeholder="e.g. machine model from the nameplate"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="quantity" className="text-xs font-bold text-gray-700 uppercase">
                    Quantity Needed
                  </label>
                  <input
                    type="number"
                    id="quantity"
                    {...validationAttributes("quantity")}
                    name="quantity"
                    min="1"
                    disabled={isSubmitting}
                    value={formData.quantity}
                    onChange={handleChange}
                    className="h-11 sm:h-10 min-w-0 px-3 border border-slate-500 rounded-sm text-base sm:text-sm focus:border-primary bg-white text-foreground w-full"
                  />
                  {fieldFeedback("quantity")}
                </div>
              </div>
            </div>

            {/* Additional Notes Group */}
            <div>
              <label htmlFor="partDetails" className="block text-xs font-bold uppercase tracking-wider text-primary border-b border-gray-100 pb-2 mb-4">
                3. Additional Requirements &amp; Part Details <span aria-hidden="true" className="text-red-700">*</span>
              </label>
              <div className="flex flex-col gap-1.5">
                <textarea
                  id="partDetails"
                  {...validationAttributes("partDetails")}
                  name="partDetails"
                  required
                  disabled={isSubmitting}
                  value={formData.partDetails}
                  onChange={handleChange}
                  rows={5}
                  className="p-3 border border-slate-500 rounded-sm text-base sm:text-sm focus:border-primary bg-white text-foreground resize-none disabled:bg-gray-100"
                  placeholder="Describe your required spare parts, specifications, dimensional details, or urgent delivery requirements..."
                />
                {fieldFeedback("partDetails")}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row gap-4">
              <Button
                type="submit"
                name="channel"
                value="email"
                disabled={isSubmitting}
                className="flex-1 min-h-11 flex items-center justify-center gap-2 font-bold py-3"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="size-4 motion-safe:animate-spin" aria-hidden="true" />
                    <span>Submitting Request...</span>
                  </>
                ) : (
                  <>
                    <Send className="size-4" />
                    <span>Send by email</span>
                  </>
                )}
              </Button>
              <Button
                type="submit"
                name="channel"
                value="whatsapp"
                disabled={isSubmitting}
                variant="outline"
                className="flex-1 min-h-11 flex items-center justify-center gap-2 font-bold py-3"
              >
                <MessageCircle className="size-4" aria-hidden="true" />
                Continue in WhatsApp
              </Button>
            </div>
            <p className="text-sm leading-relaxed text-gray-700">
              WhatsApp receives the details to prepare a draft you can review and send.
              See our <Link href="/privacy-policy" className="font-medium underline">Privacy Policy</Link>.
            </p>
            {whatsappHref && (
              <div className="rounded-sm border border-border-light bg-secondary-bg p-4 text-sm leading-relaxed text-foreground">
                <p id="whatsapp-draft-status">Review the draft in WhatsApp and send it when you’re ready.</p>
                <a
                  ref={whatsappFallback}
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-describedby="whatsapp-draft-status"
                  className="mt-2 inline-flex min-h-11 items-center font-semibold text-primary underline"
                >
                  Open WhatsApp draft in a new tab
                </a>
              </div>
            )}
          </form>
        )}
      </CardContent>
    </Card>
  );
}

export function RequestQuoteContent() {
  return (
    <div className="flex flex-col min-h-screen">
      <PageHeader
        title="Request a B2B Quote"
        description="Tell us what parts you need and choose how to send your enquiry. Include part numbers, machine models and quantities if available."
        breadcrumbs={[
          { label: "Products", href: "/products" },
          { label: "Request Quote", href: "/request-quote" },
        ]}
      />

      <Section variant="default" padding="md" data-clear-floating-controls>
        <Container className="max-w-3xl">
          <React.Suspense
            fallback={
              <div className="p-8 text-center text-gray-500 font-sans">
                Loading Request Form...
              </div>
            }
          >
            <RequestQuoteForm />
          </React.Suspense>
        </Container>
      </Section>
    </div>
  );
}
