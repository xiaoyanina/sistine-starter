/* eslint-disable react/no-unescaped-entities */
import { Metadata } from "next";
import { getTranslations } from 'next-intl/server';
import type { Locale } from "@/i18n.config";

export async function generateMetadata({
  params
}: {
  params: { locale: Locale }
}): Promise<Metadata> {
  const t = await getTranslations({ locale: params.locale, namespace: 'seo' });

  return {
    title: t('refund.title'),
    description: t('refund.description'),
    openGraph: {
      images: [t('refund.ogImage')],
    },
  };
}

export default function RefundPage() {
  return (
    <div className="container mx-auto max-w-4xl px-4 py-16">
      <div className="prose prose-gray dark:prose-invert max-w-none">
        <h1 className="text-4xl font-bold mb-8">Refund Policy</h1>
        
        <p className="text-muted-foreground mb-8">
          Effective Date: January 1, 2025
        </p>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">1. Overview</h2>
          <p>
            At abb.ai, we are committed to providing reliable and high-quality video generation services. This Refund Policy outlines the very limited circumstances under which refunds may be granted.
          </p>
          <p className="mt-4">
            <strong>Important:</strong> Due to the digital nature of our service (credit-based video generation), refunds are only available in cases where our service experiences a critical system failure that prevents you from using the service you have paid for.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">2. Refund Eligibility</h2>
          
          <p className="mb-4">
            <strong>Refunds are ONLY available in the following circumstances:</strong>
          </p>
          
          <h3 className="text-xl font-semibold mb-3">Service Failure / System Crash</h3>
          <p className="mb-3">
            We will provide a refund if our service experiences a critical system failure that:
          </p>
          <ul className="list-disc pl-6 space-y-2 mb-6">
            <li><strong>Prevents access to the platform:</strong> Complete inability to access your account or the abb.ai platform for more than 48 consecutive hours due to our system failure</li>
            <li><strong>Prevents credit delivery:</strong> Payment was successfully processed but credits were not added to your account due to a system error on our end, and the issue cannot be resolved within 72 hours</li>
            <li><strong>Prevents video generation:</strong> Complete inability to generate videos due to a system-wide service crash that lasts more than 48 consecutive hours, and you have unused credits in your account</li>
            <li><strong>Data loss:</strong> Loss of your account data, purchased credits, or generated content due to a system failure on our end</li>
          </ul>

          <div className="p-4 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg mb-6">
            <p className="font-semibold mb-2">What constitutes a "service crash"?</p>
            <p>
              A service crash is defined as a complete system failure on abb.ai's infrastructure that prevents all users from accessing core functionality. This does not include temporary slowdowns, partial outages affecting only some features, or issues caused by third-party services.
            </p>
          </div>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">3. Refunds Are NOT Available For</h2>
          
          <p className="mb-4">
            The following situations do NOT qualify for refunds:
          </p>
          
          <ul className="list-disc pl-6 space-y-2">
            <li><strong>Used Credits:</strong> Any credits that have been consumed to generate videos cannot be refunded, regardless of the outcome</li>
            <li><strong>Dissatisfaction with Results:</strong> If you are not satisfied with the quality, content, or style of generated videos</li>
            <li><strong>Change of Mind:</strong> Simply deciding you no longer want to use the service</li>
            <li><strong>User Error:</strong> Mistakes in usage, misunderstanding of features, or incorrect input parameters</li>
            <li><strong>Network Issues:</strong> Problems with your internet connection, device, or local network that prevent you from accessing the service</li>
            <li><strong>Third-Party Issues:</strong> Problems with payment processors, browsers, or other third-party services</li>
            <li><strong>Temporary Service Interruptions:</strong> Brief outages, maintenance periods, or temporary slowdowns that do not exceed 48 consecutive hours</li>
            <li><strong>Partial Service Outages:</strong> Issues affecting only certain features while core functionality remains available</li>
            <li><strong>Account Suspension:</strong> Suspension or termination of your account due to violation of our Terms of Service</li>
            <li><strong>Expired Credits:</strong> Credits that have expired according to our credit expiration policy</li>
            <li><strong>Promotional Credits:</strong> Free credits provided as part of promotions, trials, or bonuses</li>
            <li><strong>Subscription Cancellations:</strong> Cancelling a subscription does not entitle you to a refund for the current billing period</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">4. Credit System and Refunds</h2>
          
          <p className="mb-4">
            abb.ai operates on a credit-based system:
          </p>
          
          <ul className="list-disc pl-6 space-y-2 mb-4">
            <li>When you make a purchase, you receive credits in your account</li>
            <li>Credits are consumed when you generate videos</li>
            <li>Once credits are consumed, they cannot be refunded</li>
            <li>Unused credits may be eligible for refund only in cases of service failure (see Section 2)</li>
          </ul>

          <p className="mt-4">
            <strong>Refund Amount Calculation:</strong> If a refund is approved due to service failure, we will refund:
          </p>
          <ul className="list-disc pl-6 space-y-2 mt-2">
            <li>The full purchase amount if credits were never delivered to your account</li>
            <li>The pro-rated amount for unused credits if the service failure prevented you from using them</li>
            <li>No refund for credits that were successfully used to generate videos, even if the service later experienced issues</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">5. How to Request a Refund</h2>
          
          <p className="mb-4">
            If you believe you qualify for a refund under our strict policy, please follow these steps:
          </p>
          
          <h3 className="text-xl font-semibold mb-3">Step 1: Contact Support</h3>
          <p className="mb-3">
            Send an email to support@abb.ai with the subject line "Refund Request - Service Failure" and include:
          </p>
          <ul className="list-disc pl-6 space-y-2 mb-4">
            <li>Your account email address</li>
            <li>Order number or transaction ID from your purchase</li>
            <li>Date and time of purchase</li>
            <li>Detailed description of the service failure, including:
              <ul className="list-circle pl-6 mt-2 space-y-1">
                <li>Specific dates and times when the service was unavailable</li>
                <li>Screenshots or error messages showing the system failure</li>
                <li>Any error codes or messages you received</li>
                <li>Evidence that the issue was on abb.ai's side, not your network or device</li>
              </ul>
            </li>
            <li>Number of unused credits in your account (if applicable)</li>
            <li>Any other relevant documentation</li>
          </ul>

          <h3 className="text-xl font-semibold mb-3 mt-4">Step 2: Review Process</h3>
          <p className="mb-3">
            Our support team will:
          </p>
          <ul className="list-disc pl-6 space-y-2 mb-4">
            <li>Acknowledge your request within 2 business days</li>
            <li>Investigate the reported service failure using our system logs</li>
            <li>Verify that the issue was a system-wide failure on our end</li>
            <li>Confirm your account status and unused credit balance</li>
            <li>Make a decision within 5-7 business days</li>
          </ul>

          <h3 className="text-xl font-semibold mb-3 mt-4">Step 3: Refund Processing</h3>
          <p className="mb-3">
            If your refund is approved:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>You will receive email confirmation of the approval</li>
            <li>Refunds will be issued to your original payment method</li>
            <li>Processing time: 5-10 business days after approval</li>
            <li>Bank or payment processor may add 3-5 additional business days</li>
            <li>Any unused credits will be removed from your account upon refund</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">6. Refund Methods</h2>
          
          <p className="mb-4">
            Approved refunds will be processed to your original payment method:
          </p>
          
          <ul className="list-disc pl-6 space-y-2">
            <li><strong>Credit/Debit Cards:</strong> 5-10 business days to appear on your statement</li>
            <li><strong>PayPal:</strong> 3-5 business days</li>
            <li><strong>Other Payment Methods:</strong> Processing times vary by provider</li>
          </ul>

          <p className="mt-4 text-sm text-muted-foreground">
            Note: We cannot process refunds to a different payment method than the one used for the original purchase.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">7. Dispute Resolution</h2>
          
          <p className="mb-4">
            If you disagree with our refund decision:
          </p>
          
          <ul className="list-disc pl-6 space-y-2">
            <li>You may request a review by our management team by replying to the decision email</li>
            <li>Provide any additional evidence or documentation</li>
            <li>Allow 5 business days for the review</li>
            <li>If you believe our decision violates applicable consumer protection laws, you may contact your local consumer protection agency</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">8. Policy Modifications</h2>
          <p>
            We reserve the right to modify this refund policy at any time. Changes will be:
          </p>
          <ul className="list-disc pl-6 space-y-2 mt-2">
            <li>Posted on this page with an updated effective date</li>
            <li>Communicated via email for significant changes</li>
            <li>Applied to new purchases after the effective date</li>
            <li>Previous terms will be honored for purchases made before policy changes</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">9. Contact Information</h2>
          <p>
            For refund requests and questions about this policy:
          </p>
          <ul className="list-none space-y-2 mt-4">
            <li><strong>Support Email:</strong> support@abb.ai</li>
            <li><strong>Response Time:</strong> 2 business days for initial response</li>
            <li><strong>Website:</strong> https://abb.ai</li>
          </ul>
          
          <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
            <p className="font-semibold mb-2">Important Reminder</p>
            <p>
              This refund policy is designed to protect both you and abb.ai. We only provide refunds for genuine system failures that prevent you from using the service you paid for. If you have concerns about the service, please contact our support team first - we may be able to resolve your issue without a refund.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
