import { NextResponse } from "next/server";
import { sendRFQEmail, RFQPayload } from "@/lib/email";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const name = typeof body.name === "string" ? body.name.trim() : "";
    const company = typeof body.company === "string" ? body.company.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const phone = typeof body.phone === "string" ? body.phone.trim() : "";
    const productCategory = typeof body.productCategory === "string" ? body.productCategory.trim() : "";
    const productName = typeof body.productName === "string" ? body.productName.trim() : "";
    const partNumber = typeof body.partNumber === "string" ? body.partNumber.trim() : "";
    const manufacturer = typeof body.manufacturer === "string" ? body.manufacturer.trim() : "";
    const machineModel = typeof body.machineModel === "string" ? body.machineModel.trim() : "";
    const quantity = typeof body.quantity === "string" ? body.quantity.trim() : "1";
    const partDetails = typeof body.partDetails === "string" ? body.partDetails.trim() : "";

    // 1. Validation for empty payloads & whitespace
    if (!name) {
      return NextResponse.json(
        { success: false, message: "Please provide your Full Name." },
        { status: 400 }
      );
    }

    if (!email) {
      return NextResponse.json(
        { success: false, message: "Please provide a valid Work Email address." },
        { status: 400 }
      );
    }

    // 2. Email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { success: false, message: "Please enter a valid email format (e.g. name@company.com)." },
        { status: 400 }
      );
    }

    if (!partDetails) {
      return NextResponse.json(
        { success: false, message: "Please enter your spare parts details or additional requirements." },
        { status: 400 }
      );
    }

    // 3. Header Injection Protection
    if (/[\r\n]/.test(email) || /[\r\n]/.test(name)) {
      return NextResponse.json(
        { success: false, message: "Invalid characters detected in payload." },
        { status: 400 }
      );
    }

    const payload: RFQPayload = {
      name,
      company,
      email,
      phone,
      productCategory,
      productName,
      partNumber,
      manufacturer,
      machineModel,
      quantity,
      partDetails,
    };

    // 4. Deliver Email via Nodemailer Zoho Transporter
    await sendRFQEmail(payload);

    return NextResponse.json({
      success: true,
      message: "Thank you. Your Request for Quotation has been submitted successfully. Our sales team will contact you shortly.",
    });
  } catch (error) {
    // Log error securely on server only
    console.error("[API Error] Server error processing RFQ submission:", error);

    // Return friendly customer error message without exposing SMTP/stack details
    return NextResponse.json(
      {
        success: false,
        message: "Unable to submit your quotation request. Please try again later or contact us via WhatsApp.",
      },
      { status: 500 }
    );
  }
}
