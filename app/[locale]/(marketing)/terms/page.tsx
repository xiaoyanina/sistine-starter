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
    title: t('terms.title'),
    description: t('terms.description'),
    openGraph: {
      images: [t('terms.ogImage')],
    },
  };
}

export default function TermsPage() {
  return (
    <div className="container mx-auto max-w-4xl px-4 py-16">
      <div className="prose prose-gray dark:prose-invert max-w-none">
        <h1 className="text-4xl font-bold mb-8">Terms of Service</h1>
        
        <p className="text-muted-foreground mb-8">
          Effective Date: January 1, 2025
        </p>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">1. Introduction</h2>
          <p>
            Welcome to abb.ai ("abb.ai", "we", "our", or "us"). These Terms of Service ("Terms") govern your use of our website and AI-powered video generation services (collectively, the "Service") located at https://abb.ai.
          </p>
          <p className="mt-4">
            By accessing or using our Service, you agree to be bound by these Terms. If you disagree with any part of these terms, then you may not access the Service.
          </p>
          <p className="mt-4">
            Please read these Terms carefully before using our Service. These Terms constitute a legally binding agreement between you and abb.ai.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">2. Service Description</h2>
          <p className="mb-4">
            abb.ai is an AI-powered platform that enables users to generate video content through natural language descriptions. Our Service operates on a credit-based system where:
          </p>
          <ul className="list-disc pl-6 space-y-2 mb-4">
            <li>Users purchase credits through our platform</li>
            <li>Credits are added to the user's account upon successful payment</li>
            <li>Users consume credits to generate videos using natural language prompts</li>
            <li>Generated videos are delivered to users through our platform</li>
          </ul>
          
          <h3 className="text-xl font-semibold mb-3 mt-4">Service Features</h3>
          <p className="mb-3">Our Service allows you to:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Generate video content from text descriptions using AI technology</li>
            <li>Purchase and manage credits in your account</li>
            <li>Access and download generated videos</li>
            <li>Manage your account settings and preferences</li>
            <li>View your credit balance and usage history</li>
          </ul>

          <p className="mt-4 text-sm text-muted-foreground">
            Note: The specific features, capabilities, and quality of generated videos may vary and are subject to change. We reserve the right to modify, suspend, or discontinue any aspect of the Service at any time.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">3. Credit System</h2>
          
          <h3 className="text-xl font-semibold mb-3">3.1 Purchasing Credits</h3>
          <p className="mb-3">
            Credits can be purchased through our platform using various payment methods. When you make a purchase:
          </p>
          <ul className="list-disc pl-6 space-y-2 mb-4">
            <li>You select a credit package and proceed to payment</li>
            <li>Payment is processed through secure third-party payment providers (including but not limited to Creem, PayPal, and credit card processors)</li>
            <li>Upon successful payment confirmation, credits are automatically added to your account</li>
            <li>Credit delivery typically occurs immediately after payment confirmation, but may take up to 24 hours in rare cases</li>
            <li>You will receive email confirmation of your purchase and credit addition</li>
          </ul>

          <h3 className="text-xl font-semibold mb-3 mt-4">3.2 Credit Usage</h3>
          <p className="mb-3">
            Credits are consumed when you:
          </p>
          <ul className="list-disc pl-6 space-y-2 mb-4">
            <li>Generate a video using our Service</li>
            <li>Request video regeneration or modifications</li>
            <li>Use premium features that require credit consumption</li>
          </ul>
          <p className="mb-3">
            The number of credits required for each video generation may vary based on:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Video length and complexity</li>
            <li>Resolution and quality settings</li>
            <li>Additional features or modifications requested</li>
          </ul>
          <p className="mt-4 text-sm text-muted-foreground">
            Credit costs are displayed before you confirm video generation. Credits are deducted immediately upon submission of a generation request, regardless of whether the generation is successful or not.
          </p>

          <h3 className="text-xl font-semibold mb-3 mt-4">3.3 Credit Validity and Expiration</h3>
          <ul className="list-disc pl-6 space-y-2">
            <li>Credits do not expire unless otherwise stated at the time of purchase</li>
            <li>Promotional or bonus credits may have expiration dates as specified in the promotion terms</li>
            <li>We reserve the right to implement credit expiration policies with 30 days advance notice</li>
            <li>Expired credits cannot be used and will not be refunded</li>
          </ul>

          <h3 className="text-xl font-semibold mb-3 mt-4">3.4 Credit Transfers and Refunds</h3>
          <ul className="list-disc pl-6 space-y-2">
            <li>Credits are non-transferable and cannot be sold, traded, or gifted to other users</li>
            <li>Credits cannot be converted to cash or refunded except as explicitly stated in our Refund Policy</li>
            <li>Once credits are consumed, they cannot be restored or refunded</li>
            <li>Unused credits may be eligible for refund only in cases of service failure as described in our Refund Policy</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">4. Video Generation Service</h2>
          
          <h3 className="text-xl font-semibold mb-3">4.1 How It Works</h3>
          <p className="mb-3">
            To generate a video:
          </p>
          <ol className="list-decimal pl-6 space-y-2 mb-4">
            <li>You provide a natural language description (prompt) of the video you want to create</li>
            <li>You may optionally specify additional parameters such as duration, style, or other preferences</li>
            <li>You confirm the generation request and the required credits are deducted from your account</li>
            <li>Our AI system processes your request and generates the video</li>
            <li>Once generation is complete, the video is made available for download in your account</li>
          </ol>

          <h3 className="text-xl font-semibold mb-3 mt-4">4.2 Generation Time and Availability</h3>
          <ul className="list-disc pl-6 space-y-2 mb-4">
            <li>Video generation times vary based on complexity, length, and system load</li>
            <li>Typical generation times range from a few minutes to several hours</li>
            <li>You will be notified when your video is ready for download</li>
            <li>Generated videos are stored in your account for a limited time (as specified in your account settings)</li>
            <li>We recommend downloading your videos promptly as we may delete them after a certain period</li>
          </ul>

          <h3 className="text-xl font-semibold mb-3 mt-4">4.3 Video Quality and Results</h3>
          <ul className="list-disc pl-6 space-y-2 mb-4">
            <li>We strive to provide high-quality video generation, but results may vary</li>
            <li>Video quality depends on various factors including prompt clarity, complexity, and AI model capabilities</li>
            <li>We do not guarantee that generated videos will meet your specific expectations or requirements</li>
            <li>Credits are consumed regardless of whether you are satisfied with the generated video</li>
            <li>We reserve the right to refuse to generate content that violates our Acceptable Use Policy</li>
          </ul>

          <h3 className="text-xl font-semibold mb-3 mt-4">4.4 Ownership and Usage Rights</h3>
          <ul className="list-disc pl-6 space-y-2">
            <li>You own the videos you generate using our Service, subject to these Terms</li>
            <li>You may use generated videos for personal or commercial purposes, unless otherwise restricted</li>
            <li>You are responsible for ensuring your use of generated videos complies with applicable laws</li>
            <li>You may not claim that videos were created without AI assistance or misrepresent their origin</li>
            <li>We retain the right to use anonymized data from video generations to improve our Service</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">5. User Accounts</h2>
          <p>
            To access and use our Service, you must create an account. When creating an account, you must:
          </p>
          <ul className="list-disc pl-6 space-y-2 mt-2">
            <li>Provide accurate, current, and complete information</li>
            <li>Maintain the security of your password and account credentials</li>
            <li>Promptly update your account information to keep it accurate</li>
            <li>Accept all risks of unauthorized access to your account</li>
            <li>Be at least 18 years old or the age of legal consent in your jurisdiction</li>
            <li>Not create multiple accounts to circumvent credit limits or other restrictions</li>
          </ul>
          <p className="mt-4">
            You are responsible for all activities that occur under your account, including credit purchases and video generations. We reserve the right to refuse service, terminate accounts, or remove content at our sole discretion, especially in cases of Terms violations or suspicious activity.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">6. Acceptable Use</h2>
          <p>
            You agree not to use the Service to:
          </p>
          <ul className="list-disc pl-6 space-y-2 mt-2">
            <li>Generate content that violates any laws or regulations</li>
            <li>Create content that infringes upon the intellectual property rights of others</li>
            <li>Generate harmful, abusive, defamatory, or offensive content</li>
            <li>Create content that promotes violence, hate speech, or illegal activities</li>
            <li>Generate content that includes personal information of others without consent</li>
            <li>Attempt to reverse engineer, decompile, or extract our AI models or technology</li>
            <li>Use automated systems or scripts to generate videos in bulk without authorization</li>
            <li>Interfere with or disrupt the Service or servers</li>
            <li>Attempt to gain unauthorized access to any portion of the Service</li>
            <li>Use the Service for any illegal or unauthorized purpose</li>
            <li>Violate any applicable laws in your jurisdiction</li>
          </ul>
          <p className="mt-4">
            We reserve the right to review, reject, or remove any generated content that violates these Terms. Violation of this section may result in immediate account termination without refund.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">7. Payment Terms</h2>
          
          <h3 className="text-xl font-semibold mb-3">7.1 Payment Processing</h3>
          <p className="mb-3">
            All payments for credits are processed through secure third-party payment providers. By making a purchase, you agree to:
          </p>
          <ul className="list-disc pl-6 space-y-2 mb-4">
            <li>Pay all applicable fees as displayed at the time of purchase</li>
            <li>Provide accurate payment information</li>
            <li>Authorize the payment provider to charge your selected payment method</li>
            <li>Be subject to the payment provider's terms and conditions</li>
            <li>Pay any applicable taxes, which are your responsibility</li>
          </ul>

          <h3 className="text-xl font-semibold mb-3 mt-4">7.2 Payment Methods</h3>
          <p className="mb-3">
            We accept various payment methods including:
          </p>
          <ul className="list-disc pl-6 space-y-2 mb-4">
            <li>Credit and debit cards</li>
            <li>PayPal</li>
            <li>Other payment methods as made available on our platform</li>
          </ul>
          <p className="text-sm text-muted-foreground">
            Payment methods are subject to availability and may vary by region. All payments are processed securely through our payment partners.
          </p>

          <h3 className="text-xl font-semibold mb-3 mt-4">7.3 Pricing and Currency</h3>
          <ul className="list-disc pl-6 space-y-2 mb-4">
            <li>Credit prices are displayed in your local currency when available, or in USD</li>
            <li>Prices are subject to change at any time, but changes will not affect purchases already completed</li>
            <li>All prices are exclusive of applicable taxes unless otherwise stated</li>
            <li>You are responsible for any currency conversion fees charged by your bank or payment provider</li>
          </ul>

          <h3 className="text-xl font-semibold mb-3 mt-4">7.4 Refunds</h3>
          <p className="mb-3">
            Refunds are only available in very limited circumstances as detailed in our Refund Policy. Generally:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Payments are non-refundable except as required by law or as explicitly stated in our Refund Policy</li>
            <li>Refunds are only available for service failures that prevent you from using the Service</li>
            <li>Used credits cannot be refunded</li>
            <li>Please review our Refund Policy for complete details</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">8. Intellectual Property Rights</h2>
          <p>
            The Service, including its original content, features, functionality, AI models, and technology, are and will remain the exclusive property of abb.ai and its licensors. The Service is protected by copyright, trademark, patent, and other intellectual property laws. Our trademarks, logos, and trade dress may not be used in connection with any product or service without our prior written consent.
          </p>
          <p className="mt-4">
            <strong>Your Content:</strong> You retain ownership of videos you generate using our Service. By using the Service, you grant us a limited, non-exclusive, worldwide license to:
          </p>
          <ul className="list-disc pl-6 space-y-2 mt-2">
            <li>Store and process your prompts and generated videos to provide the Service</li>
            <li>Use anonymized data to improve our AI models and Service quality</li>
            <li>Comply with legal obligations and enforce these Terms</li>
          </ul>
          <p className="mt-4">
            This license does not grant us the right to publicly display, distribute, or monetize your generated videos without your explicit permission.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">9. Service Availability and Modifications</h2>
          <p className="mb-4">
            We strive to maintain high service availability, but:
          </p>
          <ul className="list-disc pl-6 space-y-2 mb-4">
            <li>The Service is provided on an "as is" and "as available" basis</li>
            <li>We do not guarantee uninterrupted or error-free service</li>
            <li>We may perform scheduled or emergency maintenance that temporarily interrupts service</li>
            <li>We reserve the right to modify, suspend, or discontinue any aspect of the Service at any time</li>
            <li>We may change features, pricing, or credit costs with reasonable notice</li>
          </ul>
          <p className="mt-4">
            We will make reasonable efforts to notify users of significant service interruptions or changes, but are not obligated to do so in all circumstances.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">10. Disclaimers and Limitations of Liability</h2>
          <p className="mb-4">
            <strong>THE SERVICE IS PROVIDED ON AN "AS IS" AND "AS AVAILABLE" BASIS. WE DISCLAIM ALL WARRANTIES, WHETHER EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO:</strong>
          </p>
          <ul className="list-disc pl-6 space-y-2 mb-4">
            <li>The implied warranties of merchantability, fitness for a particular purpose, and non-infringement</li>
            <li>Warranties regarding the accuracy, reliability, or quality of generated videos</li>
            <li>Warranties that the Service will meet your specific requirements or expectations</li>
            <li>Warranties regarding uninterrupted, timely, secure, or error-free service</li>
          </ul>
          <p className="mb-4">
            <strong>LIMITATION OF LIABILITY:</strong>
          </p>
          <p className="mb-4">
            IN NO EVENT SHALL abb.ai, ITS DIRECTORS, EMPLOYEES, PARTNERS, AGENTS, OR AFFILIATES BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, INCLUDING WITHOUT LIMITATION:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Loss of profits, data, use, goodwill, or other intangible losses</li>
            <li>Loss of credits or generated content</li>
            <li>Costs of procurement of substitute services</li>
            <li>Damages resulting from your use or inability to use the Service</li>
            <li>Damages resulting from unauthorized access to or alteration of your data</li>
          </ul>
          <p className="mt-4 text-sm text-muted-foreground">
            Some jurisdictions do not allow the exclusion of certain warranties or limitations of liability, so some of the above limitations may not apply to you.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">11. Indemnification</h2>
          <p>
            You agree to defend, indemnify, and hold harmless abb.ai and its affiliates, officers, directors, employees, and agents from and against any claims, liabilities, damages, judgments, awards, losses, costs, expenses, or fees (including reasonable attorneys' fees) arising out of or relating to:
          </p>
          <ul className="list-disc pl-6 space-y-2 mt-2">
            <li>Your violation of these Terms</li>
            <li>Your use of the Service</li>
            <li>Your use of generated videos</li>
            <li>Your violation of any third-party rights</li>
            <li>Your violation of any applicable laws or regulations</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">12. Termination</h2>
          <p className="mb-4">
            We may terminate or suspend your account and access to the Service immediately, without prior notice or liability, for any reason, including but not limited to:
          </p>
          <ul className="list-disc pl-6 space-y-2 mb-4">
            <li>Breach of these Terms</li>
            <li>Violation of our Acceptable Use Policy</li>
            <li>Fraudulent or illegal activity</li>
            <li>Non-payment or payment disputes</li>
            <li>Extended period of account inactivity</li>
          </ul>
          <p className="mt-4">
            Upon termination:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Your right to use the Service will immediately cease</li>
            <li>Any unused credits in your account may be forfeited</li>
            <li>You may lose access to generated videos stored in your account</li>
            <li>All provisions of these Terms which by their nature should survive termination shall survive</li>
          </ul>
          <p className="mt-4">
            You may terminate your account at any time by contacting us or using account deletion features if available. Termination by you does not entitle you to a refund of unused credits except as provided in our Refund Policy.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">13. Privacy Policy</h2>
          <p>
            Your use of the Service is also governed by our Privacy Policy. Please review our Privacy Policy, which explains how we collect, use, and protect your information when you use our Service.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">14. Changes to Terms</h2>
          <p>
            We reserve the right to modify or replace these Terms at any time. If a revision is material, we will provide at least 30 days notice prior to any new terms taking effect. What constitutes a material change will be determined at our sole discretion.
          </p>
          <p className="mt-4">
            By continuing to access or use our Service after any revisions become effective, you agree to be bound by the revised terms. If you do not agree to the new terms, you must stop using the Service and may terminate your account.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">15. Governing Law and Dispute Resolution</h2>
          <p className="mb-4">
            These Terms shall be governed and construed in accordance with the laws of the jurisdiction in which abb.ai operates, without regard to its conflict of law provisions.
          </p>
          <p className="mb-4">
            Any disputes arising out of or relating to these Terms or the Service shall be resolved through:
          </p>
          <ol className="list-decimal pl-6 space-y-2">
            <li>Good faith negotiation between the parties</li>
            <li>If negotiation fails, through binding arbitration in accordance with applicable arbitration rules</li>
            <li>If arbitration is not available or permitted, through the courts of competent jurisdiction</li>
          </ol>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">16. Contact Information</h2>
          <p>
            If you have any questions about these Terms, please contact us at:
          </p>
          <ul className="list-none space-y-2 mt-4">
            <li><strong>Email:</strong> support@abb.ai</li>
            <li><strong>Website:</strong> https://abb.ai</li>
            <li><strong>Support Hours:</strong> Monday - Friday, 9:00 AM - 6:00 PM (UTC)</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">17. Miscellaneous</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>These Terms constitute the entire agreement between you and abb.ai regarding the Service</li>
            <li>If any provision of these Terms is found to be unenforceable, the remaining provisions will remain in full effect</li>
            <li>Our failure to enforce any right or provision of these Terms will not be considered a waiver of such right or provision</li>
            <li>You may not assign or transfer these Terms or your account without our prior written consent</li>
            <li>We may assign these Terms or any rights hereunder without restriction</li>
          </ul>
        </section>
      </div>
    </div>
  );
}
