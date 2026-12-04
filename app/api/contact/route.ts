import { NextResponse } from "next/server";
import { offices, PRIMARY_OFFICE, type OfficeId } from "@/data/offices";

type PreferredOffice = OfficeId | "none" | "";

interface ContactSubmission {
  name: string;
  email: string;
  company?: string;
  project_type?: string;
  preferred_office?: PreferredOffice;
  subject: string;
  message: string;
}

const QATAR_OFFICE = offices.find((o) => o.id === "qatar")!;

function resolveRecipient(preferred?: string): {
  officeId: OfficeId;
  recipientEmail: string;
  officeCompany: string;
} {
  if (preferred === "qatar") {
    return {
      officeId: "qatar",
      recipientEmail: QATAR_OFFICE.email,
      officeCompany: QATAR_OFFICE.company,
    };
  }
  return {
    officeId: PRIMARY_OFFICE.id,
    recipientEmail: PRIMARY_OFFICE.email,
    officeCompany: PRIMARY_OFFICE.company,
  };
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<ContactSubmission>;
    const name = body.name?.trim();
    const email = body.email?.trim();
    const subject = body.subject?.trim();
    const message = body.message?.trim();

    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { ok: false, error: "Please complete all required fields." },
        { status: 400 }
      );
    }

    const routed = resolveRecipient(body.preferred_office);

    const resendKey = process.env.RESEND_API_KEY;
    if (resendKey) {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from:
            process.env.CONTACT_FROM_EMAIL ??
            "Metalplanz Web <onboarding@resend.dev>",
          to: [routed.recipientEmail],
          reply_to: email,
          subject: `[${routed.officeId.toUpperCase()}] ${subject}`,
          text: [
            `Preferred Office: ${body.preferred_office || "No preference"} (Routed to ${routed.recipientEmail})`,
            `Name: ${name}`,
            `Email: ${email}`,
            `Company: ${body.company || "—"}`,
            `Project Type: ${body.project_type || "—"}`,
            "",
            message,
          ].join("\n"),
        }),
      });

      if (!res.ok) {
        return NextResponse.json(
          { ok: false, error: "Email delivery service rejected the request." },
          { status: 502 }
        );
      }
    }

    return NextResponse.json({
      ok: true,
      routedTo: routed.recipientEmail,
      officeId: routed.officeId,
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
