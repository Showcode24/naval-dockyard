import {
  Body,
  Container,
  Head,
  Heading,
  Html,
  Section,
  Text,
  Hr,
} from "@react-email/components";
import { Tailwind } from "@react-email/tailwind";

interface JobApplicationEmailProps {
  applicantName: string;
  applicantEmail: string;
  applicantPhone: string;
  jobTitle: string;
  department: string;
  coverLetter: string;
  resumeFileName?: string;
}

export default function JobApplicationEmail({
  applicantName,
  applicantEmail,
  applicantPhone,
  jobTitle,
  department,
  coverLetter,
  resumeFileName,
}: JobApplicationEmailProps) {
  return (
    <Html>
      <Head />
      <Tailwind>
        <Body className="bg-gray-100 font-sans">
          <Container className="mx-auto p-4 max-w-[600px]">
            <Section className="bg-white rounded-lg overflow-hidden shadow-lg p-8">
              <Heading className="text-xl font-bold text-gray-800 mb-4">
                New Job Application Received
              </Heading>

              <Text className="text-gray-700 mb-6">
                You have received a new job application for the {jobTitle}
                position from {applicantName}.
              </Text>

              <Section className="bg-gray-50 rounded-lg p-6 mb-6">
                <Heading className="text-lg font-semibold text-gray-800 mb-4">
                  Position Details
                </Heading>

                <Section className="mb-3">
                  <Text className="text-sm text-gray-500 mb-1">Job Title:</Text>
                  <Text className="text-gray-700 font-medium">{jobTitle}</Text>
                </Section>

                <Section className="mb-3">
                  <Text className="text-sm text-gray-500 mb-1">Department:</Text>
                  <Text className="text-gray-700 font-medium">{department}</Text>
                </Section>
              </Section>

              <Section className="bg-gray-50 rounded-lg p-6 mb-6">
                <Heading className="text-lg font-semibold text-gray-800 mb-4">
                  Applicant Information
                </Heading>

                <Section className="mb-3">
                  <Text className="text-sm text-gray-500 mb-1">Full Name:</Text>
                  <Text className="text-gray-700 font-medium">
                    {applicantName}
                  </Text>
                </Section>

                <Section className="mb-3">
                  <Text className="text-sm text-gray-500 mb-1">Email:</Text>
                  <Text className="text-gray-700 font-medium">
                    {applicantEmail}
                  </Text>
                </Section>

                <Section className="mb-3">
                  <Text className="text-sm text-gray-500 mb-1">Phone:</Text>
                  <Text className="text-gray-700 font-medium">
                    {applicantPhone}
                  </Text>
                </Section>

                {resumeFileName && (
                  <Section className="mb-0">
                    <Text className="text-sm text-gray-500 mb-1">Resume:</Text>
                    <Text className="text-gray-700 font-medium">
                      {resumeFileName}
                    </Text>
                  </Section>
                )}
              </Section>

              <Section className="bg-gray-50 rounded-lg p-6">
                <Heading className="text-lg font-semibold text-gray-800 mb-3">
                  Cover Letter
                </Heading>
                <Text className="text-gray-700 whitespace-pre-line">
                  {coverLetter || "No cover letter provided"}
                </Text>
              </Section>

              <Hr className="border-gray-200 my-6" />

              <Text className="text-sm text-gray-500 italic">
                This is an automated notification from the careers portal. Please
                review the application and contact the applicant at your earliest
                convenience.
              </Text>
            </Section>
          </Container>
        </Body>
      </Tailwind>
    </Html>
  );
}
