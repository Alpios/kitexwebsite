"use client";

import * as React from "react";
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

const deliveryError = "Unable to submit your quotation request. Please try again later or contact us via WhatsApp.";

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

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage(null);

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

  const whatsappMessage = `Hello ${COMPANY.name},

I would like to enquire about industrial spare parts.

Name: ${formData.name}
Company Name: ${formData.company}
Email: ${formData.email}
Phone: ${formData.phone}
Product Category: ${categoryTitle}
Product Name: ${formData.productName}
Part Number: ${formData.partNumber}
Manufacturer: ${formData.manufacturer}
Machine Model: ${formData.machineModel}
Quantity: ${formData.quantity}

Details:
${formData.partDetails}

Please provide your quotation. Thank you.`;

  return (
    <Card className="border border-border-light shadow-sm bg-white">
      <CardHeader className="border-b border-border-light/50 pb-6 mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <CardTitle className="text-xl font-bold text-primary flex items-center gap-2">
          <ClipboardCopy className="size-5" />
          <span>Spare Parts RFQ Form</span>
        </CardTitle>

        <a
          href={getWhatsAppLink(whatsappMessage)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Chat with ${COMPANY.name} on WhatsApp`}
          className="inline-flex items-center gap-2 px-3.5 py-2 bg-whatsapp hover:bg-whatsapp-hover text-white font-bold rounded-sm shadow-sm transition-colors text-xs shrink-0"
        >
          <MessageCircle className="size-4" />
          <span>Instant WhatsApp Quote</span>
        </a>
      </CardHeader>

      <CardContent>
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
              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Chat with ${COMPANY.name} on WhatsApp`}
                className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-whatsapp hover:bg-whatsapp-hover text-white font-bold rounded-sm text-sm transition-colors"
              >
                <MessageCircle className="size-4" />
                <span>Contact via WhatsApp</span>
              </a>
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
                  <p className="text-xs text-red-600">
                    If email submission persists in error, please use our direct{" "}
                    <a
                      href={getWhatsAppLink()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline font-bold"
                    >
                      WhatsApp channel
                    </a>.
                  </p>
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
                    className="h-10 px-3 border border-border-light rounded-sm text-sm focus:border-primary bg-white text-foreground disabled:bg-gray-100"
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
                    className="h-10 px-3 border border-border-light rounded-sm text-sm focus:border-primary bg-white text-foreground disabled:bg-gray-100"
                    placeholder="Industrial Solutions Co."
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="email" className="text-xs font-bold text-gray-700 uppercase">
                    Work Email <span aria-hidden="true" className="text-red-700">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    autoComplete="email"
                    {...validationAttributes("email")}
                    name="email"
                    required
                    disabled={isSubmitting}
                    value={formData.email}
                    onChange={handleChange}
                    className="h-10 px-3 border border-border-light rounded-sm text-sm focus:border-primary bg-white text-foreground disabled:bg-gray-100"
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
                    className="h-10 px-3 border border-border-light rounded-sm text-sm focus:border-primary bg-white text-foreground disabled:bg-gray-100"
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
                    onChange={(event) => setCategory(findProductCategory(event.target.value)?.slug ?? "")}
                    className="h-10 px-3 border border-border-light rounded-sm text-sm focus:border-primary bg-white text-foreground disabled:bg-gray-100"
                  >
                    <option value="">Select a Category (Optional)</option>
                    {productCategories.map((cat) => (
                      <option key={cat.slug} value={cat.slug}>
                        {cat.title}
                      </option>
                    ))}
                  </select>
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
                    className="h-10 px-3 border border-border-light rounded-sm text-sm focus:border-primary bg-white text-foreground disabled:bg-gray-100"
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
                    className="h-10 px-3 border border-border-light rounded-sm text-sm focus:border-primary bg-white text-foreground disabled:bg-gray-100"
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
                    className="h-10 px-3 border border-border-light rounded-sm text-sm focus:border-primary bg-white text-foreground disabled:bg-gray-100"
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
                    className="h-10 px-3 border border-border-light rounded-sm text-sm focus:border-primary bg-white text-foreground disabled:bg-gray-100"
                    placeholder="e.g. Heidelberg Speedmaster XL 106"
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
                    className="h-10 px-3 border border-border-light rounded-sm text-sm focus:border-primary bg-white text-foreground w-full"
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
                  className="p-3 border border-border-light rounded-sm text-sm focus:border-primary bg-white text-foreground resize-none disabled:bg-gray-100"
                  placeholder="Describe your required spare parts, specifications, dimensional details, or urgent delivery requirements..."
                />
                {fieldFeedback("partDetails")}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row gap-4">
              <Button
                type="submit"
                disabled={isSubmitting}
                className="flex-1 flex items-center justify-center gap-2 font-bold py-3"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="size-4 motion-safe:animate-spin" aria-hidden="true" />
                    <span>Submitting Request...</span>
                  </>
                ) : (
                  <>
                    <Send className="size-4" />
                    <span>Submit Request for Quote</span>
                  </>
                )}
              </Button>
            </div>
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
        description="Submit your spare part numbers, manufacturer brands, and quantities. Our technical sales team will reply with a formal quotation."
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
