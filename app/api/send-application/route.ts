import JobApplicationEmail from "@/app/email/job-application";
import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

export async function POST(request: NextRequest) {
  try {
    // Create the client per request so the build does not need RESEND_API_KEY.
    if (!process.env.RESEND_API_KEY) {
      console.error("RESEND_API_KEY is not set");
      return NextResponse.json(
        { error: "Email service is not configured" },
        { status: 500 },
      );
    }
    const resend = new Resend(process.env.RESEND_API_KEY);

    const body = await request.json();

    const {
      applicantName,
      applicantEmail,
      applicantPhone,
      jobTitle,
      department,
      coverLetter,
      resume,
    } = body;

    // Validate required fields
    if (
      !applicantName ||
      !applicantEmail ||
      !applicantPhone ||
      !jobTitle ||
      !department
    ) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Prepare attachments if resume is provided
    const attachments = resume
      ? [
          {
            filename: resume.name,
            content: Buffer.from(resume.content, "base64"),
          },
        ]
      : [];

    // Send email to admin
    const result = await resend.emails.send({
      from: process.env.ADMIN_EMAIL || "noreply@example.com",
      to: process.env.ADMIN_EMAIL || "admin@example.com",
      subject: `New Job Application: ${jobTitle}`,
      react: JobApplicationEmail({
        applicantName,
        applicantEmail,
        applicantPhone,
        jobTitle,
        department,
        coverLetter,
        resumeFileName: resume?.name,
      }),
      attachments,
    });

    if (result.error) {
      console.error("Resend error:", result.error);
      return NextResponse.json(
        { error: "Failed to send email" },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, id: result.data?.id });
  } catch (error) {
    console.error("API route error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
