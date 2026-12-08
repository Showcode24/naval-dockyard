"use client";

import type React from "react";

import { useParams, notFound } from "next/navigation";
import { useState } from "react";
import Link from "next/link";
import { jobOpeningsData, isJobClosed } from "@/data/careers/openings";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  ArrowLeft,
  MapPin,
  Briefcase,
  Clock,
  CalendarClock,
  CheckCircle,
  ChevronRight,
  Upload,
  Mail,
  Phone,
} from "lucide-react";
import { toast } from "@/components/ui/use-toast";

export default function JobDetailPage() {
  const params = useParams();
  const jobId = params.id as string;

  const job = jobOpeningsData.jobs.find((job) => job.id === jobId);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    coverLetter: "",
    resume: null as File | null,
  });

  const shareJob = (
    network: "facebook" | "twitter" | "linkedin" | "whatsapp" | "email",
  ) => {
    const url = encodeURIComponent(window.location.href);
    const text = encodeURIComponent(
      `${job?.title ?? "Job opening"} at Naval Dockyard Limited`,
    );
    const links = {
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${url}`,
      twitter: `https://twitter.com/intent/tweet?url=${url}&text=${text}`,
      linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${url}`,
      whatsapp: `https://wa.me/?text=${text}%20${url}`,
      email: `mailto:?subject=${text}&body=${url}`,
    };
    if (network === "email") {
      window.location.href = links.email;
    } else {
      window.open(links[network], "_blank", "noopener,noreferrer");
    }
  };

  if (!job) {
    notFound();
  }

  const closed = isJobClosed(job);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    // The CV is sent base64-encoded in a JSON body, and hosting limits request bodies to ~4.5 MB.
    const maxBytes = 3 * 1024 * 1024;
    if (file.size > maxBytes) {
      e.target.value = "";
      setFormData((prev) => ({ ...prev, resume: null }));
      toast({
        title: "File too large",
        description: "Please upload a CV smaller than 3 MB.",
        variant: "destructive",
      });
      return;
    }
    setFormData((prev) => ({ ...prev, resume: file }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Convert the File to base64 before sending via JSON.
      // A File object cannot be serialized to JSON directly — it becomes empty{}
      let resumePayload = null;
      if (formData.resume) {
        const arrayBuffer = await formData.resume.arrayBuffer();
        const base64 = Buffer.from(arrayBuffer).toString("base64");
        resumePayload = {
          name: formData.resume.name,
          content: base64,
        };
      }

      const response = await fetch("/api/send-application", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          applicantName: formData.fullName,
          applicantEmail: formData.email,
          applicantPhone: formData.phone,
          jobTitle: job.title,
          department: job.department,
          coverLetter: formData.coverLetter,
          resume: resumePayload, // { name, content } — not the raw File object
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Failed to submit application");
      }

      setIsSubmitted(true);

      // Reset form
      setFormData({
        fullName: "",
        email: "",
        phone: "",
        coverLetter: "",
        resume: null,
      });

      // Reset file input
      const fileInput = document.getElementById("resume") as HTMLInputElement;
      if (fileInput) fileInput.value = "";
    } catch (error) {
      console.error("Submission error:", error);
      toast({
        title: "Error",
        description: "Failed to submit application. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <section className="pt-32 pb-16 bg-[url('/images/img/contact-us.jpg')] bg-cover bg-center text-white relative">
        <div className="absolute inset-0 bg-black/70 z-0"></div>
        <div className="container mx-auto relative z-10 px-4">
          <div className="max-w-4xl">
            <div className="flex items-center gap-2 mb-4">
              <Link
                href="/careers/openings"
                className="text-white/80 hover:text-white flex items-center gap-1 transition-colors"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to Job Openings
              </Link>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">{job.title}</h1>
            <div className="flex flex-wrap gap-y-2 gap-x-4 mb-4 text-white/80">
              <div className="flex items-center">
                <Briefcase className="h-4 w-4 mr-2" />
                {job.department}
              </div>
              <div className="flex items-center">
                <MapPin className="h-4 w-4 mr-2" />
                {job.location}
              </div>
              <div className="flex items-center">
                <Clock className="h-4 w-4 mr-2" />
                Posted {job.postedDate}
              </div>
              {job.deadline && (
                <div className="flex items-center">
                  <CalendarClock className="h-4 w-4 mr-2" />
                  Deadline: {job.deadline}
                </div>
              )}
            </div>
            <Badge
              variant={job.type === "Full-time" ? "default" : "secondary"}
              className="mt-2"
            >
              {job.type}
            </Badge>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle>Job Description</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-8">
                    {job.description}
                  </p>

                  {/* Key Responsibilities */}
                  {job.responsibilities && job.responsibilities.length > 0 && (
                    <>
                      <h3 className="text-xl font-bold mb-4">
                        Key Responsibilities
                      </h3>
                      <ul className="space-y-3 mb-8">
                        {job.responsibilities.map((item, index) => (
                          <li key={index} className="flex items-start">
                            <CheckCircle className="h-5 w-5 text-primary mr-3 flex-shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </>
                  )}

                  {/* Qualifications */}
                  {job.qualifications && job.qualifications.length > 0 && (
                    <>
                      <h3 className="text-xl font-bold mb-4">Qualifications</h3>
                      <ul className="space-y-3 mb-8">
                        {job.qualifications.map((item, index) => (
                          <li key={index} className="flex items-start">
                            <CheckCircle className="h-5 w-5 text-primary mr-3 flex-shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </>
                  )}

                  {/* Experience */}
                  {job.experience && job.experience.length > 0 && (
                    <>
                      <h3 className="text-xl font-bold mb-4">Experience</h3>
                      <ul className="space-y-3 mb-8">
                        {job.experience.map((item, index) => (
                          <li key={index} className="flex items-start">
                            <CheckCircle className="h-5 w-5 text-primary mr-3 flex-shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </>
                  )}

                  {/* Required Skills */}
                  <h3 className="text-xl font-bold mb-4">Required Skills</h3>
                  <ul className="space-y-3 mb-8">
                    {job.requirements.map((requirement, index) => (
                      <li key={index} className="flex items-start">
                        <CheckCircle className="h-5 w-5 text-primary mr-3 flex-shrink-0 mt-0.5" />
                        <span>{requirement}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Application Method */}
                  {job.applicationMethod && !closed && (
                    <>
                      <h3 className="text-xl font-bold mb-4">How to Apply</h3>
                      <div className="bg-muted rounded-lg p-5 mb-8 space-y-3">
                        <div className="flex items-center gap-3">
                          <Mail className="h-5 w-5 text-primary flex-shrink-0" />
                          <div>
                            <p className="text-sm text-muted-foreground">
                              Email
                            </p>
                            <a
                              href={`mailto:${job.applicationMethod.email}?subject=${encodeURIComponent(job.applicationMethod.subject)}`}
                              className="font-medium hover:text-primary transition-colors"
                            >
                              {job.applicationMethod.email}
                            </a>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <Phone className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                          <div>
                            <p className="text-sm text-muted-foreground">
                              Phone
                            </p>
                            {job.applicationMethod.phoneNumbers.map(
                              (num, i) => (
                                <p key={i} className="font-medium">
                                  {num}
                                </p>
                              ),
                            )}
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <Briefcase className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                          <div>
                            <p className="text-sm text-muted-foreground">
                              Email Subject
                            </p>
                            <p className="font-medium">
                              {job.applicationMethod.subject}
                            </p>
                          </div>
                        </div>
                        {job.applicationMethod.note && (
                          <p className="text-sm text-muted-foreground italic border-t pt-3">
                            {job.applicationMethod.note}
                          </p>
                        )}
                      </div>
                    </>
                  )}

                  <h3 className="text-xl font-bold mb-4">
                    Our Recruitment Process
                  </h3>
                  <ol className="space-y-3 mb-8">
                    {jobOpeningsData.recruitmentProcess.map((step, index) => (
                      <li key={index} className="flex items-start">
                        <span className="bg-primary text-white rounded-full w-6 h-6 flex items-center justify-center font-bold mr-3 flex-shrink-0">
                          {index + 1}
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </CardContent>
              </Card>
            </div>

            <div>
              <Card>
                <CardHeader>
                  <CardTitle>Apply for this Position</CardTitle>
                  <CardDescription>
                    {closed
                      ? `Applications for the ${job.title} position closed on ${job.deadline}.`
                      : `Fill out the form below to apply for the ${job.title} position`}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {closed ? (
                    <div className="flex flex-col items-center text-center py-6 gap-4">
                      <p className="text-muted-foreground">
                        This position is no longer accepting applications.
                        Please check our other openings.
                      </p>
                      <Button asChild variant="outline">
                        <Link href="/careers/openings">View all openings</Link>
                      </Button>
                    </div>
                  ) : isSubmitted ? (
                    <div className="flex flex-col items-center text-center py-6 gap-4">
                      <div className="bg-green-100 rounded-full p-4">
                        <CheckCircle className="h-10 w-10 text-green-600" />
                      </div>
                      <h3 className="text-xl font-bold">
                        Application Submitted!
                      </h3>
                      <p className="text-muted-foreground">
                        Thank you for applying for the{" "}
                        <span className="font-medium text-foreground">
                          {job.title}
                        </span>{" "}
                        position. We have received your application and will be
                        in touch if you are shortlisted.
                      </p>
                      <Button
                        variant="outline"
                        className="mt-2"
                        onClick={() => setIsSubmitted(false)}
                      >
                        Submit Another Application
                      </Button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit}>
                      <div className="grid gap-4">
                        <div className="grid gap-2">
                          <Label htmlFor="fullName">Full Name</Label>
                          <Input
                            id="fullName"
                            name="fullName"
                            placeholder="John Doe"
                            required
                            value={formData.fullName}
                            onChange={handleInputChange}
                          />
                        </div>

                        <div className="grid gap-2">
                          <Label htmlFor="email">Email</Label>
                          <Input
                            id="email"
                            name="email"
                            type="email"
                            placeholder="john.doe@example.com"
                            required
                            value={formData.email}
                            onChange={handleInputChange}
                          />
                        </div>

                        <div className="grid gap-2">
                          <Label htmlFor="phone">Phone Number</Label>
                          <Input
                            id="phone"
                            name="phone"
                            placeholder="+234 800 000 0000"
                            required
                            value={formData.phone}
                            onChange={handleInputChange}
                          />
                        </div>

                        <div className="grid gap-2">
                          <Label htmlFor="resume">Resume/CV</Label>
                          <div className="border border-input rounded-md p-2">
                            <Label
                              htmlFor="resume"
                              className="flex items-center gap-2 cursor-pointer hover:text-primary transition-colors"
                            >
                              <Upload className="h-5 w-5" />
                              {formData.resume
                                ? formData.resume.name
                                : "Upload your resume (PDF, DOC, DOCX, max 3 MB)"}
                            </Label>
                            <Input
                              id="resume"
                              name="resume"
                              type="file"
                              accept=".pdf,.doc,.docx"
                              required
                              className="hidden"
                              onChange={handleFileChange}
                            />
                          </div>
                        </div>

                        <div className="grid gap-2">
                          <Label htmlFor="coverLetter">Cover Letter</Label>
                          <Textarea
                            id="coverLetter"
                            name="coverLetter"
                            placeholder="Tell us why you're interested in this position and what makes you a great fit..."
                            rows={5}
                            value={formData.coverLetter}
                            onChange={handleInputChange}
                          />
                        </div>
                      </div>

                      <Button
                        type="submit"
                        className="w-full mt-6"
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? "Submitting..." : "Submit Application"}
                      </Button>
                    </form>
                  )}
                </CardContent>
              </Card>

              <Card className="mt-6">
                <CardHeader>
                  <CardTitle>Share This Job</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="icon"
                      className="rounded-full"
                      aria-label="Share on Facebook"
                      title="Share on Facebook"
                      onClick={() => shareJob("facebook")}
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="16"
                        height="16"
                        fill="currentColor"
                        viewBox="0 0 16 16"
                      >
                        <path d="M16 8.049c0-4.446-3.582-8.05-8-8.05C3.58 0-.002 3.603-.002 8.05c0 4.017 2.926 7.347 6.75 7.951v-5.625h-2.03V8.05H6.75V6.275c0-2.017 1.195-3.131 3.022-3.131.876 0 1.791.157 1.791.157v1.98h-1.009c-.993 0-1.303.621-1.303 1.258v1.51h2.218l-.354 2.326H9.25V16c3.824-.604 6.75-3.934 6.75-7.951z" />
                      </svg>
                    </Button>
                    <Button
                      variant="outline"
                      size="icon"
                      className="rounded-full"
                      aria-label="Share on X (Twitter)"
                      title="Share on X (Twitter)"
                      onClick={() => shareJob("twitter")}
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="16"
                        height="16"
                        fill="currentColor"
                        viewBox="0 0 16 16"
                      >
                        <path d="M5.026 15c6.038 0 9.341-5.003 9.341-9.334 0-.14 0-.282-.006-.422A6.685 6.685 0 0 0 16 3.542a6.658 6.658 0 0 1-1.889.518 3.301 3.301 0 0 0 1.447-1.817 6.533 6.533 0 0 1-2.087.793A3.286 3.286 0 0 0 7.875 6.03a9.325 9.325 0 0 1-6.767-3.429 3.289 3.289 0 0 0 1.018 4.382A3.323 3.323 0 0 1 .64 6.575v.045a3.288 3.288 0 0 0 2.632 3.218 3.203 3.203 0 0 1-.865.115 3.23 3.23 0 0 1-.614-.057 3.283 3.283 0 0 0 3.067 2.277A6.588 6.588 0 0 1 .78 13.58a6.32 6.32 0 0 1-.78-.045A9.344 9.344 0 0 0 5.026 15z" />
                      </svg>
                    </Button>
                    <Button
                      variant="outline"
                      size="icon"
                      className="rounded-full"
                      aria-label="Share on LinkedIn"
                      title="Share on LinkedIn"
                      onClick={() => shareJob("linkedin")}
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="16"
                        height="16"
                        fill="currentColor"
                        viewBox="0 0 16 16"
                      >
                        <path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854V1.146zm4.943 12.248V6.169H2.542v7.225h2.401zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248-.822 0-1.359.54-1.359 1.248 0 .694.521 1.248 1.327 1.248h.016zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016a5.54 5.54 0 0 1 .016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225h2.4z" />
                      </svg>
                    </Button>
                    <Button
                      variant="outline"
                      size="icon"
                      className="rounded-full"
                      aria-label="Share on WhatsApp"
                      title="Share on WhatsApp"
                      onClick={() => shareJob("whatsapp")}
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="16"
                        height="16"
                        fill="currentColor"
                        viewBox="0 0 16 16"
                      >
                        <path d="M13.601 2.326A7.854 7.854 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.933 7.933 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.898 7.898 0 0 0 13.6 2.326zM7.994 14.521a6.573 6.573 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.557 6.557 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592zm3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.729.729 0 0 0-.529.247c-.182.198-.691.677-.691 1.654 0 .977.71 1.916.81 2.049.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232z" />
                      </svg>
                    </Button>
                    <Button
                      variant="outline"
                      size="icon"
                      className="rounded-full"
                      aria-label="Share by email"
                      title="Share by email"
                      onClick={() => shareJob("email")}
                    >
                      <Mail className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card className="mt-6">
                <CardHeader>
                  <CardTitle>Similar Positions</CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="divide-y">
                    {jobOpeningsData.jobs
                      .filter(
                        (j) =>
                          j.id !== job.id && j.department === job.department,
                      )
                      .slice(0, 3)
                      .map((similarJob, index) => (
                        <Link
                          key={index}
                          href={`/careers/openings/${similarJob.id}`}
                          className="block p-4 hover:bg-muted transition-colors"
                        >
                          <div className="flex justify-between items-center">
                            <div>
                              <h4 className="font-medium">
                                {similarJob.title}
                              </h4>
                              <p className="text-sm text-muted-foreground">
                                {similarJob.location}
                              </p>
                            </div>
                            <ChevronRight className="h-5 w-5 text-muted-foreground" />
                          </div>
                        </Link>
                      ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
