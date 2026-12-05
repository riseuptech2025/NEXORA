// src/data/policies/aiUsageDisclaimer.jsx
import React from 'react';
import { FiCpu } from 'react-icons/fi';
import { DocHeader, H2, P, UL, Strong, COMPANY, WEBSITE, EMAIL } from './shared';

export default {
  slug: 'ai-usage-disclaimer',
  title: 'AI Usage Disclaimer',
  icon: FiCpu,
  short: 'Important information about AI-powered features on Nexora (e.g., Nexon AI).',
  content: (
    <>
      <DocHeader
        version="1.0"
        effective="5 December 2026"
        contactLabel="AI Support Contact"
        contactEmail={EMAIL}
      />

      <H2>1. Introduction</H2>
      <P>Nexora is an all-in-one digital ecosystem developed and operated by {COMPANY}.</P>
      <P>Nexora may provide artificial intelligence (AI)-powered features, tools, assistants, recommendations, automated services, and other AI-supported functionalities to improve user experiences, productivity, learning, creativity, and digital engagement.</P>
      <P>This AI Usage Disclaimer explains the limitations, responsibilities, and appropriate use of AI-powered features available through Nexora.</P>
      <P>By accessing or using AI-powered features on Nexora, you acknowledge and agree to this disclaimer.</P>

      <H2>2. AI-Powered Features</H2>
      <P>Nexora may offer or integrate AI-powered functionalities, including but not limited to:</P>
      <UL>
        <li>AI chat assistants and conversational services.</li>
        <li>AI-generated text, summaries, and explanations.</li>
        <li>AI-powered educational assistance and learning support.</li>
        <li>AI-based recommendations and personalized suggestions.</li>
        <li>AI-assisted content creation and editing.</li>
        <li>AI-powered business and productivity tools.</li>
        <li>AI-based analysis, automation, and information processing.</li>
        <li>AI-assisted search and discovery.</li>
        <li>AI-powered image, media, and creative tools.</li>
        <li>Other artificial intelligence services introduced in the future.</li>
      </UL>
      <P>AI functionalities may be developed by Nexora, Riseup-Tech, or integrated through third-party AI service providers.</P>
      <P>The availability of these features may vary depending on the user's account, subscription, location, technical compatibility, and platform updates.</P>

      <H2>3. AI-Generated Information May Be Inaccurate</H2>
      <P>AI systems can generate responses that are incomplete, outdated, misleading, incorrect, or entirely fabricated.</P>
      <P>AI-generated information should not automatically be considered accurate, verified, authoritative, or suitable for every situation.</P>
      <P>Users are responsible for independently checking important information before relying on AI-generated responses or recommendations.</P>
      <P>Nexora does not guarantee that AI-generated content will always be correct, complete, reliable, or appropriate.</P>

      <H2>4. No Professional Advice</H2>
      <P>AI-powered features available on Nexora are provided for general informational, educational, and productivity purposes.</P>
      <P>Unless explicitly stated otherwise, AI-generated responses do not constitute professional advice, including:</P>
      <UL>
        <li>Medical, healthcare, or pharmaceutical advice.</li>
        <li>Legal advice or legal representation.</li>
        <li>Financial, investment, or tax advice.</li>
        <li>Psychological or mental health diagnosis or treatment.</li>
        <li>Professional engineering or safety advice.</li>
        <li>Other specialized professional services.</li>
      </UL>
      <P>Users should consult appropriately qualified professionals before making important decisions in these areas.</P>
      <P>AI-generated information must not be treated as a substitute for professional judgment.</P>

      <H2>5. User Responsibility</H2>
      <P>Users are responsible for how they use, interpret, share, publish, and act upon AI-generated information.</P>
      <P>Users must:</P>
      <UL>
        <li>Review AI-generated content before using or publishing it.</li>
        <li>Verify important facts, statistics, references, and recommendations.</li>
        <li>Avoid using AI to create misleading or harmful information.</li>
        <li>Respect the rights and privacy of other individuals.</li>
        <li>Ensure that AI-generated content complies with applicable laws and platform policies.</li>
        <li>Use appropriate human judgment when making important decisions.</li>
      </UL>
      <P>Users remain responsible for content they publish or distribute, even when that content was created with AI assistance.</P>

      <H2>6. AI-Generated Content and Ownership</H2>
      <P>AI-generated content may involve copyright, intellectual property, licensing, and ownership considerations.</P>
      <P>Users should not assume that every AI-generated output is automatically protected by copyright or exclusively owned by them.</P>
      <P>The ownership and permitted use of AI-generated materials may depend on applicable laws, the AI provider's terms, the nature of the generated material, and any third-party rights involved.</P>
      <P>Users must not use AI tools to intentionally reproduce protected content, impersonate creators, violate trademarks, or infringe another person's intellectual property rights.</P>
      <P>For additional information, users should refer to the Nexora Intellectual Property Policy.</P>

      <H2>7. Privacy and Sensitive Information</H2>
      <P>Users should exercise caution when submitting information to AI-powered features.</P>
      <P>Users should not enter unnecessary sensitive personal information, passwords, authentication credentials, financial account details, confidential business information, or private information belonging to others.</P>
      <P>Depending on the AI feature and its technical configuration, submitted information may be processed by Nexora or third-party AI service providers to generate responses and operate the service.</P>
      <P>Data handling, retention, and processing are governed by the Nexora Privacy Policy and any applicable third-party service terms.</P>

      <H2>8. Third-Party AI Services</H2>
      <P>Certain AI functionalities on Nexora may be powered by third-party technologies, APIs, models, or service providers.</P>
      <P>These providers may operate under their own terms of service, privacy policies, and data-processing practices.</P>
      <P>Nexora does not guarantee the continuous availability, accuracy, security, or performance of third-party AI services.</P>
      <P>Users may be subject to additional terms or restrictions when accessing integrated third-party AI functionalities.</P>

      <H2>9. AI Misuse and Prohibited Activities</H2>
      <P>Users must not use Nexora's AI-powered features to:</P>
      <UL>
        <li>Generate or distribute fraudulent, deceptive, or malicious content.</li>
        <li>Create content intended to harass, threaten, or harm individuals.</li>
        <li>Impersonate another person or organization for deceptive purposes.</li>
        <li>Generate unauthorized deepfakes or misleading synthetic media.</li>
        <li>Facilitate scams, phishing, cyber abuse, or other unlawful activities.</li>
        <li>Produce content involving child sexual abuse or exploitation.</li>
        <li>Violate privacy, intellectual property, or other legal rights.</li>
        <li>Manipulate platform activities or deceive other users.</li>
        <li>Circumvent applicable safety restrictions or platform protections.</li>
      </UL>
      <P>Nexora may investigate suspected misuse and take appropriate enforcement action under its Terms &amp; Conditions and Community Guidelines.</P>

      <H2>10. AI Recommendations and Automated Decisions</H2>
      <P>AI-powered recommendations, rankings, predictions, and suggestions may be generated using automated systems.</P>
      <P>These outputs are provided to assist users and should not automatically be considered objective, unbiased, or definitive.</P>
      <P>AI systems may reflect limitations, errors, or biases in their underlying data and models.</P>
      <P>Users should exercise independent judgment rather than relying exclusively on automated recommendations.</P>
      <P>Where Nexora uses AI in decisions that significantly affect users, such use should be subject to appropriate human oversight and applicable legal requirements.</P>

      <H2>11. Availability and Changes to AI Features</H2>
      <P>Nexora may introduce, modify, restrict, suspend, or discontinue AI-powered features at any time for operational, technical, security, business, or legal reasons.</P>
      <P>AI services may occasionally produce errors, experience interruptions, or become temporarily unavailable.</P>
      <P>Nexora does not guarantee uninterrupted access to any AI-powered functionality.</P>

      <H2>12. Limitation of Responsibility</H2>
      <P>To the extent permitted by applicable law, {COMPANY} shall not be responsible for decisions, actions, losses, or consequences arising from a user's exclusive reliance on unverified AI-generated information.</P>
      <P>Nothing in this disclaimer excludes or limits liability that cannot legally be excluded or limited under applicable law.</P>

      <H2>13. Updates to This Disclaimer</H2>
      <P>Nexora may update this AI Usage Disclaimer as AI technologies, platform functionalities, applicable laws, and operational practices evolve.</P>
      <P>Updated versions will be published on the official Nexora platform.</P>
      <P>Users are encouraged to review this disclaimer periodically.</P>

      <H2>14. Contact Information</H2>
      <P>For questions, concerns, or reports related to AI-powered services on Nexora, please contact:</P>
      <UL>
        <li><Strong>Nexora – AI Support</Strong></li>
        <li><Strong>Company:</Strong> {COMPANY}</li>
        <li><Strong>Email:</Strong> <a href={`mailto:${EMAIL}`} className="text-[#00A3FF] hover:underline">{EMAIL}</a></li>
        <li><Strong>Website:</Strong> <a href="https://www.riseuptech.com.np" className="text-[#00A3FF] hover:underline">https://www.riseuptech.com.np</a></li>
        <li><Strong>Platform:</Strong> Nexora</li>
      </UL>

      <H2>15. Acknowledgment</H2>
      <P>By using AI-powered features on Nexora, you acknowledge that:</P>
      <UL>
        <li>AI-generated information may contain errors.</li>
        <li>AI outputs require appropriate human review.</li>
        <li>You are responsible for your use of AI-generated content.</li>
        <li>AI tools do not automatically replace professional advice.</li>
        <li>Your use of AI features is subject to Nexora's applicable policies and terms.</li>
      </UL>

      <div className="mt-10 rounded-2xl border border-[#00A3FF]/20 bg-gradient-to-br from-[#00A3FF]/5 to-[#5AC8FA]/5 p-6 text-center">
        <p className="text-sm text-gray-700 max-w-xl mx-auto">
          AI-powered features on Nexora are designed to assist you — but they do not replace your
          own judgment, verification, or professional advice.
        </p>
        <p className="mt-3 text-sm font-semibold text-gray-900">
          Nexora — Learn Together. Respect Everyone. Grow Together.
        </p>
        <p className="mt-3 text-xs text-gray-500">
          © 2026 {COMPANY}. All rights reserved.
        </p>
      </div>
    </>
  ),
};