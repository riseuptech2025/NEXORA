// src/data/policies/reportingModeration.jsx
import React from 'react';
import { FiFlag } from 'react-icons/fi';
import { DocHeader, H2, H3, P, UL, OL, Strong, COMPANY, WEBSITE, EMAIL } from './shared';

export default {
  slug: 'reporting-and-moderation-policy',
  title: 'Reporting & Moderation Policy',
  icon: FiFlag,
  short: 'How to report content and how our moderation team handles reports.',
  content: (
    <>
      <DocHeader
        code="NXR-MOD-001"
        version="1.0"
        effective="Date of Publication"
        contactLabel="Moderation Contact"
        contactEmail={EMAIL}
      />

      <H2>1. Introduction</H2>
      <P>Nexora is committed to maintaining a safe, respectful, professional and trustworthy digital environment.</P>
      <P>This Reporting &amp; Moderation Policy explains how users can report harmful activities, inappropriate content, suspicious accounts and violations of Nexora's platform policies.</P>
      <P>It also explains how Nexora reviews reports, moderates content, takes enforcement actions and handles appeals.</P>
      <P>This policy applies to all Nexora users, including individuals, companies, employers, event organizers and other registered account holders.</P>

      <H2>2. Our Moderation Principles</H2>
      <P>Nexora's moderation approach is based on the following principles:</P>
      <UL>
        <li><Strong>Safety:</Strong> Protect users from abuse, harassment, exploitation and harmful activities.</li>
        <li><Strong>Respect:</Strong> Encourage respectful communication and responsible participation.</li>
        <li><Strong>Fairness:</Strong> Review reported activity objectively and consider relevant context.</li>
        <li><Strong>Consistency:</Strong> Apply platform rules consistently across users and features.</li>
        <li><Strong>Privacy:</Strong> Handle reports and personal information responsibly.</li>
        <li><Strong>Accountability:</Strong> Take appropriate action when platform rules are violated.</li>
        <li><Strong>Transparency:</Strong> Communicate important moderation decisions where appropriate.</li>
      </UL>

      <H2>3. What Can Users Report?</H2>
      <P>Users may report content, accounts or activities that violate Nexora's Terms &amp; Conditions, Community Guidelines, Child Safety Standards or other applicable platform policies.</P>
      <P>Reportable violations include:</P>

      <H3>3.1 Harassment and Abuse</H3>
      <UL>
        <li>Bullying, intimidation and targeted harassment.</li>
        <li>Threats or abusive language.</li>
        <li>Repeated unwanted or aggressive behaviour.</li>
        <li>Discriminatory or hateful content.</li>
      </UL>

      <H3>3.2 Inappropriate Content</H3>
      <UL>
        <li>Sexual or explicit content prohibited by Nexora's policies.</li>
        <li>Content involving child sexual exploitation or abuse.</li>
        <li>Graphic violence or content promoting harm.</li>
        <li>Content that exposes private or sensitive information.</li>
      </UL>

      <H3>3.3 Fake or Misleading Accounts</H3>
      <UL>
        <li>Impersonation of another person or organization.</li>
        <li>Fake identities used to deceive other users.</li>
        <li>Fraudulent or misleading profiles.</li>
        <li>Accounts created for scams or harmful activities.</li>
      </UL>

      <H3>3.4 Spam and Fraud</H3>
      <UL>
        <li>Repeated unwanted promotional content.</li>
        <li>Fake opportunities or misleading advertisements.</li>
        <li>Fraudulent job or internship listings.</li>
        <li>Requests for money or personal information through deceptive methods.</li>
        <li>Suspicious links or harmful schemes.</li>
      </UL>

      <H3>3.5 Jobs and Internships</H3>
      <UL>
        <li>Fake job or internship opportunities.</li>
        <li>Misleading descriptions or false company information.</li>
        <li>Discriminatory or exploitative requirements.</li>
        <li>Recruitment scams.</li>
        <li>Listings intended to exploit or endanger applicants.</li>
      </UL>

      <H3>3.6 Events</H3>
      <UL>
        <li>Fake or misleading event listings.</li>
        <li>Fraudulent event organizers.</li>
        <li>Inappropriate or unsafe event activities.</li>
        <li>Content that promotes illegal or harmful activities.</li>
      </UL>

      <H3>3.7 Intellectual Property and Privacy</H3>
      <UL>
        <li>Unauthorized use of copyrighted content.</li>
        <li>Sharing another person's private information without appropriate authorization.</li>
        <li>Publishing confidential documents or personal information.</li>
        <li>Misuse of another person's identity or work.</li>
      </UL>

      <H3>3.8 Nexon AI Misuse</H3>
      <UL>
        <li>Attempts to generate harmful or exploitative content.</li>
        <li>Requests involving child sexual abuse or exploitation.</li>
        <li>Use of AI outputs to facilitate fraud, harassment or abuse.</li>
        <li>Other misuse that violates Nexora's policies.</li>
      </UL>

      <H2>4. How to Report Content or an Account</H2>
      <P>Nexora aims to provide accessible reporting options throughout the platform.</P>
      <P>Where the relevant reporting feature is available, users may report:</P>
      <UL>
        <li>A social post.</li>
        <li>A comment.</li>
        <li>A user profile.</li>
        <li>A job listing.</li>
        <li>An internship listing.</li>
        <li>An event.</li>
        <li>Other content or activities supported by the reporting system.</li>
      </UL>

      <H3>Suggested Reporting Process</H3>
      <OL>
        <li>Open the relevant post, profile, comment, job or event.</li>
        <li>Select the Report option.</li>
        <li>Choose the most appropriate reason.</li>
        <li>Provide additional information where necessary.</li>
        <li>Submit the report.</li>
        <li>Wait for the moderation team to review the concern.</li>
      </OL>
      <P>Users should provide accurate information and avoid submitting false or malicious reports.</P>

      <H2>5. Reporting Through Official Support</H2>
      <P>If an in-app reporting option is unavailable or a user cannot access their account, they may contact Nexora through its official email address.</P>
      <P><Strong>Email:</Strong> <a href={`mailto:${EMAIL}`} className="text-[#00A3FF] hover:underline">{EMAIL}</a></P>
      <P>Suggested email subjects:</P>
      <UL>
        <li>Nexora Content Report</li>
        <li>Nexora Account Report</li>
        <li>Nexora Job or Internship Report</li>
        <li>Nexora Event Report</li>
        <li>Nexora Child Safety Concern</li>
        <li>Nexora Privacy or Security Concern</li>
      </UL>
      <P>Reports should include relevant links, usernames or descriptions where possible.</P>
      <P>Users must not send passwords, login credentials or unnecessary sensitive information.</P>

      <H2>6. Child Safety and High-Priority Reports</H2>
      <P>Nexora treats suspected child exploitation and abuse as serious safety concerns.</P>
      <P>Reports involving the following must receive priority review:</P>
      <UL>
        <li>Suspected Child Sexual Abuse Material (CSAM).</li>
        <li>Grooming or sexual exploitation of minors.</li>
        <li>Threats or coercion targeting children.</li>
        <li>Attempts to obtain inappropriate images or personal information from minors.</li>
        <li>Activities that create an immediate risk to a child's safety.</li>
      </UL>
      <P>Nexora may restrict access to suspected harmful content, suspend accounts and escalate concerns to appropriate authorities where legally required.</P>
      <P>Users must not download, copy or redistribute suspected CSAM as evidence. They should submit relevant links or identifying information instead.</P>
      <P><Strong>Child Safety Contact:</Strong> <a href={`mailto:${EMAIL}`} className="text-[#00A3FF] hover:underline">{EMAIL}</a><br />
        <Strong>Email Subject:</Strong> Nexora Child Safety Concern
      </P>

      <H2>7. How Nexora Reviews Reports</H2>
      <P>Nexora will establish a structured moderation workflow.</P>
      <P>The proposed review process is:</P>

      <H3>Step 1: Report Reception</H3>
      <P>The system receives the report and records relevant information.</P>

      <H3>Step 2: Initial Assessment</H3>
      <P>The moderation team identifies the type, seriousness and urgency of the reported issue.</P>

      <H3>Step 3: Investigation</H3>
      <P>The team reviews relevant content, account information and available context.</P>

      <H3>Step 4: Policy Evaluation</H3>
      <P>The reported activity is evaluated against Nexora's Terms &amp; Conditions, Community Guidelines, Child Safety Standards and applicable policies.</P>

      <H3>Step 5: Moderation Decision</H3>
      <P>The team determines whether action is necessary and selects an appropriate response.</P>

      <H3>Step 6: User Notification</H3>
      <P>Where appropriate, affected users are notified of the moderation decision and relevant next steps.</P>

      <H3>Step 7: Record Keeping</H3>
      <P>Relevant moderation records are retained for appropriate operational, security or legal purposes, subject to applicable retention requirements.</P>

      <H2>8. Moderation Actions</H2>
      <P>Depending on the severity, frequency and nature of a violation, Nexora may take one or more of the following actions:</P>

      <div className="overflow-x-auto my-4">
        <table className="min-w-full text-sm border border-gray-200 rounded-lg overflow-hidden">
          <thead className="bg-gray-50">
            <tr>
              <th className="text-left px-4 py-2 font-semibold text-gray-900 border-b border-gray-200">Action</th>
              <th className="text-left px-4 py-2 font-semibold text-gray-900 border-b border-gray-200">Description</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            <tr><td className="px-4 py-2 font-medium text-gray-900">No action</td><td className="px-4 py-2 text-gray-700">Report does not establish a policy violation.</td></tr>
            <tr><td className="px-4 py-2 font-medium text-gray-900">Warning</td><td className="px-4 py-2 text-gray-700">User receives a warning about inappropriate conduct.</td></tr>
            <tr><td className="px-4 py-2 font-medium text-gray-900">Content removal</td><td className="px-4 py-2 text-gray-700">Reported content is removed.</td></tr>
            <tr><td className="px-4 py-2 font-medium text-gray-900">Content restriction</td><td className="px-4 py-2 text-gray-700">Access to content is limited where appropriate.</td></tr>
            <tr><td className="px-4 py-2 font-medium text-gray-900">Feature restriction</td><td className="px-4 py-2 text-gray-700">Certain platform features are temporarily restricted.</td></tr>
            <tr><td className="px-4 py-2 font-medium text-gray-900">Temporary suspension</td><td className="px-4 py-2 text-gray-700">Account access is suspended for a defined period.</td></tr>
            <tr><td className="px-4 py-2 font-medium text-gray-900">Permanent termination</td><td className="px-4 py-2 text-gray-700">Account is permanently disabled.</td></tr>
            <tr><td className="px-4 py-2 font-medium text-gray-900">Organization restriction</td><td className="px-4 py-2 text-gray-700">Company, employer or event-organizer privileges are restricted.</td></tr>
            <tr><td className="px-4 py-2 font-medium text-gray-900">Authority escalation</td><td className="px-4 py-2 text-gray-700">Relevant information is referred to appropriate authorities where legally required or appropriate.</td></tr>
          </tbody>
        </table>
      </div>

      <P>Serious violations may result in immediate suspension or permanent termination without a prior warning.</P>

      <H2>9. Repeat Violations</H2>
      <P>Users who repeatedly violate Nexora's policies may face progressively stronger enforcement actions.</P>
      <P>Repeated violations may include:</P>
      <UL>
        <li>Publishing prohibited content after receiving warnings.</li>
        <li>Repeated harassment or abusive behaviour.</li>
        <li>Creating new accounts to avoid previous restrictions.</li>
        <li>Repeatedly publishing fraudulent job or internship opportunities.</li>
        <li>Repeatedly submitting misleading or malicious content.</li>
      </UL>
      <P>Nexora may consider the user's previous violations when determining appropriate enforcement action.</P>

      <H2>10. False or Abusive Reports</H2>
      <P>Reporting tools must be used responsibly.</P>
      <P>Users must not:</P>
      <UL>
        <li>Submit knowingly false reports.</li>
        <li>Use reporting tools to harass another user.</li>
        <li>Coordinate malicious reporting campaigns.</li>
        <li>Attempt to silence legitimate opinions through abusive reporting.</li>
        <li>Misrepresent information to trigger account restrictions.</li>
      </UL>
      <P>Nexora may restrict reporting privileges or take other appropriate action against users who repeatedly misuse reporting mechanisms.</P>
      <P>A report will not be considered false merely because the reported content is not ultimately removed.</P>

      <H2>11. Appeals and Review Requests</H2>
      <P>Users who believe a moderation decision was incorrect may request a review.</P>
      <P>An appeal may be submitted through the available platform support mechanism or official email.</P>
      <P><Strong>Email:</Strong> <a href={`mailto:${EMAIL}`} className="text-[#00A3FF] hover:underline">{EMAIL}</a><br />
        <Strong>Subject:</Strong> Nexora Moderation Appeal
      </P>
      <P>An appeal should include:</P>
      <UL>
        <li>The affected username or account.</li>
        <li>The moderation decision, if known.</li>
        <li>The relevant content or listing.</li>
        <li>The reason the user believes the decision should be reconsidered.</li>
        <li>Any relevant supporting information.</li>
      </UL>
      <P>Nexora may review the original decision and available evidence before confirming, changing or reversing the action.</P>
      <P>Submitting an appeal does not automatically restore removed content or suspended account access.</P>

      <H2>12. Privacy and Confidentiality of Reports</H2>
      <P>Nexora will handle reports and moderation-related information responsibly.</P>
      <UL>
        <li>Reports should be accessible only to authorized personnel who need the information to review or manage the concern.</li>
        <li>Reporter information will not be unnecessarily disclosed to the reported user.</li>
        <li>Personal information will be processed in accordance with Nexora's Privacy Policy and applicable law.</li>
        <li>Relevant records may be retained where necessary for safety, security, legal compliance or dispute resolution.</li>
      </UL>
      <P>Nexora cannot guarantee absolute confidentiality where disclosure is required by law or necessary to address a serious safety concern.</P>

      <H2>13. Moderation of Company, Employer and Event Organizer Accounts</H2>
      <P>Companies, employers and event organizers are responsible for the accuracy and appropriateness of the content they publish.</P>
      <P>Nexora may review and restrict:</P>
      <UL>
        <li>Misleading company profiles.</li>
        <li>Fraudulent job and internship opportunities.</li>
        <li>Misleading event information.</li>
        <li>Abusive or discriminatory recruitment practices.</li>
        <li>Activities that endanger or exploit participants.</li>
        <li>Repeated violations of platform policies.</li>
      </UL>
      <P>Serious or repeated violations may result in restrictions on organization accounts and their publishing privileges.</P>

      <H2>14. Limitations of Moderation</H2>
      <P>Nexora aims to respond responsibly to reported violations but cannot guarantee that every harmful post, account or activity will be identified immediately.</P>
      <P>Some violations may remain undetected until reported or discovered through review.</P>
      <P>Users should exercise caution when interacting with others and avoid sharing passwords, confidential information or sensitive personal details.</P>
      <P>Moderation does not replace appropriate law-enforcement or emergency services.</P>

      <H2>15. Cooperation with Authorities</H2>
      <P>Nexora may cooperate with law-enforcement agencies and relevant authorities in accordance with applicable laws.</P>
      <P>Where legally required, Nexora may provide relevant information, preserve records or escalate suspected criminal activity.</P>

      <H2>16. Changes to This Policy</H2>
      <P>Nexora may update this policy to reflect changes in platform features, moderation procedures, safety requirements or applicable laws.</P>
      <P>The latest version will be publicly available through Nexora's official website.</P>

      <H2>17. Official Contact Information</H2>
      <UL>
        <li><Strong>Platform:</Strong> Nexora</li>
        <li><Strong>Operated by:</Strong> {COMPANY}</li>
        <li><Strong>Website:</Strong> <a href={WEBSITE} className="text-[#00A3FF] hover:underline">{WEBSITE}</a></li>
        <li><Strong>Company Website:</Strong> <a href="https://riseuptech.com.np" className="text-[#00A3FF] hover:underline">https://riseuptech.com.np</a></li>
        <li><Strong>Email:</Strong> <a href={`mailto:${EMAIL}`} className="text-[#00A3FF] hover:underline">{EMAIL}</a></li>
      </UL>

      <div className="mt-10 rounded-2xl border border-[#00A3FF]/20 bg-gradient-to-br from-[#00A3FF]/5 to-[#5AC8FA]/5 p-6 text-center">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#0077CC] mb-2">
          Our Moderation Commitment
        </p>
        <p className="text-sm text-gray-700 max-w-xl mx-auto">
          We believe every user deserves a safe and respectful digital environment.
        </p>
        <p className="mt-2 text-sm text-gray-700 max-w-xl mx-auto">
          We encourage our community to report harmful behaviour, respect others and contribute responsibly.
        </p>
        <p className="mt-3 text-sm font-semibold text-gray-900">
          Nexora — Learn Together. Respect Everyone. Grow Together.
        </p>
      </div>

      <P>
        <em>Document Status: Draft – Subject to Legal Review and Operational Implementation.</em>
      </P>
    </>
  ),
};