import {
  Body,
  Container,
  Head,
  Heading,
  Html,
  Link,
  Preview,
  Section,
  Text,
  Hr,
} from "@react-email/components";
import { Tailwind } from "@react-email/tailwind";

interface ConfirmationEmailProps {
  name: string;
  tabType?: string;
  serviceType?: string;
  vesselType?: string;
  vesselLocation?: string;
  projectTimeline?: string;
}

export default function ConfirmationEmail({
  name,
  tabType = "Quote",
  serviceType = "N/A",
  vesselType = "N/A",
  vesselLocation = "N/A",
  projectTimeline = "N/A",
}: ConfirmationEmailProps) {
  const getSubject = () => {
    switch (tabType) {
      case "quote":
        return "Quote Request";
      case "support":
        return "Support Request";
      case "info":
        return "Information Request";
      default:
        return "Contact Request";
    }
  };

  const getResponseTime = () => {
    switch (tabType) {
      case "quote":
        return "24-48 hours";
      case "support":
        return "12-24 hours";
      case "info":
        return "24 hours";
      default:
        return "24-48 hours";
    }
  };

  return (
    <Html>
      <Head />
      <Preview>Your {getSubject()} has been received - Naval Dockyard</Preview>
      <Tailwind>
        <Body className="bg-gray-100 font-sans">
          <Container className="mx-auto p-4 max-w-[600px]">
            <Section className="bg-white rounded-lg overflow-hidden shadow-lg p-8">
              {/* Header - Simplified, no logo */}
              <Heading className="text-xl font-bold text-gray-800 mb-4">
                Thank You for Contacting Naval Dockyard, {name}!
              </Heading>

              <Text className="text-gray-700 mb-6">
                We have received your {getSubject().toLowerCase()} and our team
                is reviewing your submission. We appreciate your interest in
                Naval Dockyard's services and will get back to you within{" "}
                {getResponseTime()}.
              </Text>

              {/* Contact Information Section - Same structure as admin email */}
              <Section className="bg-gray-50 rounded-lg p-6 mb-6">
                <Heading className="text-lg font-semibold text-gray-800 mb-4">
                  Contact Information
                </Heading>

                <Section className="mb-3">
                  <Text className="text-sm text-gray-500 mb-1">Phone:</Text>
                  <Text className="text-gray-700 font-medium">
                    +234 704 7000 236, +234 903 9113 471
                  </Text>
                </Section>

                <Section className="mb-3">
                  <Text className="text-sm text-gray-500 mb-1">Email:</Text>
                  <Text className="text-gray-700 font-medium">
                    info@navaldockyardltd.com
                  </Text>
                </Section>

                <Section className="mb-3">
                  <Text className="text-sm text-gray-500 mb-1">Address:</Text>
                  <Text className="text-gray-700 font-medium">
                    Ahmadu Bello Way, Victoria Island, Lagos, Nigeria
                  </Text>
                </Section>
              </Section>

              {/* Request Summary - Only for quotes, same structure as admin */}
              {tabType === "quote" && (
                <Section className="bg-gray-50 rounded-lg p-6 mb-6">
                  <Heading className="text-lg font-semibold text-gray-800 mb-4">
                    Your Request Summary
                  </Heading>

                  <Section className="mb-3">
                    <Text className="text-sm text-gray-500 mb-1">
                      Service Type:
                    </Text>
                    <Text className="text-gray-700 font-medium">
                      {serviceType}
                    </Text>
                  </Section>

                  <Section className="mb-3">
                    <Text className="text-sm text-gray-500 mb-1">
                      Vessel Type:
                    </Text>
                    <Text className="text-gray-700 font-medium">
                      {vesselType}
                    </Text>
                  </Section>

                  <Section className="mb-3">
                    <Text className="text-sm text-gray-500 mb-1">
                      Vessel Location:
                    </Text>
                    <Text className="text-gray-700 font-medium">
                      {vesselLocation}
                    </Text>
                  </Section>

                  <Section className="mb-3">
                    <Text className="text-sm text-gray-500 mb-1">
                      Project Timeline:
                    </Text>
                    <Text className="text-gray-700 font-medium">
                      {projectTimeline}
                    </Text>
                  </Section>
                </Section>
              )}

              {/* Next Steps Section */}
              <Section className="bg-gray-50 rounded-lg p-6 mb-6">
                <Heading className="text-lg font-semibold text-gray-800 mb-3">
                  What Happens Next?
                </Heading>
                <Text className="text-gray-700">
                  Our team will review your {getSubject().toLowerCase()} and get
                  back to you within {getResponseTime()}. If you have any urgent
                  questions or need to provide additional information, please
                  don't hesitate to contact us directly using the information
                  above.
                </Text>
              </Section>

              <Hr className="border-gray-200 my-6" />

              {/* Footer - Simplified links */}
              <Section className="text-center">
                <Text className="text-gray-700 mb-4">
                  Visit our website:{" "}
                  <Link
                    href="https://www.navaldockyardltd.org"
                    className="text-blue-600 hover:underline"
                  >
                    www.navaldockyardltd.org
                  </Link>
                </Text>

                <Text className="text-sm text-gray-500">
                  © {new Date().getFullYear()} Naval Dockyard Limited. All
                  rights reserved.
                </Text>

                <Text className="text-sm text-gray-500 mt-2">
                  <Link
                    href="https://navaldockyard.com/privacy"
                    className="text-blue-600 hover:underline"
                  >
                    Privacy Policy
                  </Link>
                  {" • "}
                  <Link
                    href="https://navaldockyard.com/terms"
                    className="text-blue-600 hover:underline"
                  >
                    Terms of Service
                  </Link>
                </Text>
              </Section>

              <Text className="text-sm text-gray-500 italic mt-6">
                This is an automated confirmation from Naval Dockyard Limited.
              </Text>
            </Section>
          </Container>
        </Body>
      </Tailwind>
    </Html>
  );
}
