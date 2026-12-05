// src/data/policies.jsx
import React from 'react';

const COMPANY = 'Riseup-Tech Software Company Pvt. Ltd.';
const WEBSITE = 'https://nexora.riseuptech.com.np';
const EMAIL = 'mail@riseuptech.com.np';

// Helper: renders the standard document header block that appears at the top
// of every policy document, matching your source files.
function DocHeader({ code, version, lastUpdated, effective, minAge, contactLabel, contactEmail }) {
  return (
    <div className="mb-8 rounded-xl border border-gray-200 bg-gray-50 p-4 text-sm text-gray-700">
      <dl className="grid gap-x-6 gap-y-1 sm:grid-cols-2">
        <div><dt className="inline font-semibold">Operated by: </dt><dd className="inline">{COMPANY}</dd></div>
        <div><dt className="inline font-semibold">Product Name: </dt><dd className="inline">Nexora</dd></div>
        {code && <div><dt className="inline font-semibold">Document Code: </dt><dd className="inline">{code}</dd></div>}
        {version && <div><dt className="inline font-semibold">Document Version: </dt><dd className="inline">{version}</dd></div>}
        {effective && <div><dt className="inline font-semibold">Effective Date: </dt><dd className="inline">{effective}</dd></div>}
        {lastUpdated && <div><dt className="inline font-semibold">Last Updated: </dt><dd className="inline">{lastUpdated}</dd></div>}
        {minAge && <div><dt className="inline font-semibold">Minimum Age: </dt><dd className="inline">{minAge}</dd></div>}
        <div><dt className="inline font-semibold">Jurisdiction: </dt><dd className="inline">Nepal</dd></div>
        <div><dt className="inline font-semibold">Website: </dt>
          <dd className="inline"><a href={WEBSITE} className="text-[#00A3FF] hover:underline">{WEBSITE}</a></dd>
        </div>
        {contactEmail && (
          <div><dt className="inline font-semibold">{contactLabel || 'Contact'}: </dt>
            <dd className="inline"><a href={`mailto:${contactEmail}`} className="text-[#00A3FF] hover:underline">{contactEmail}</a></dd>
          </div>
        )}
      </dl>
    </div>
  );
}

// Reusable pieces for the long-form content
const H2 = ({ children, id }) => (
  <h2 id={id} className="text-xl font-semibold text-gray-900 mt-8 mb-3 scroll-mt-24">{children}</h2>
);
const H3 = ({ children }) => (
  <h3 className="text-lg font-semibold text-gray-900 mt-6 mb-2">{children}</h3>
);
const P = ({ children }) => <p className="leading-relaxed text-gray-700 mb-3">{children}</p>;
const UL = ({ children }) => <ul className="list-disc pl-6 space-y-1 text-gray-700 mb-3">{children}</ul>;
const Strong = ({ children }) => <strong className="font-semibold text-gray-900">{children}</strong>;

export const POLICIES = [
  // ============================================================
  // 1. TERMS & CONDITIONS
  // ============================================================
  {
    slug: 'terms-and-conditions',
    title: 'Terms & Conditions',
    icon: '📜',
    short: 'The rules that govern your use of Nexora and what you can expect from us.',
    content: (
      <>
        <DocHeader
          code="NXR-GEN-USER-001"
          version="1.0 – Draft"
          effective="To be announced"
          lastUpdated="To be announced"
          minAge="12 Years"
          contactLabel="Contact Email"
          contactEmail={EMAIL}
        />

        <H2 id="intro">1. Introduction</H2>
        <P>Welcome to Nexora.</P>
        <P>
          Nexora is a digital ecosystem owned and operated by {COMPANY}, Nepal.
        </P>
        <P>
          Nexora is designed to connect individuals, students, job seekers, companies, and event
          organizers through a unified digital platform.
        </P>
        <P>The platform provides features and services that may include:</P>
        <UL>
          <li>Social networking and content sharing.</li>
          <li>User profiles and social interactions.</li>
          <li>Educational and informational content.</li>
          <li>Job and internship opportunities.</li>
          <li>Company profiles and recruitment services.</li>
          <li>Events creation and management.</li>
          <li>Nexon AI for general information and educational assistance.</li>
        </UL>
        <P>
          These Terms &amp; Conditions ("Terms") govern your access to and use of Nexora, including
          its website, mobile applications, and associated services.
        </P>
        <P>
          By registering, accessing, or using Nexora, you agree to comply with these Terms and the
          applicable policies published by {COMPANY}.
        </P>
        <P>
          If you do not agree with these Terms, you must not create an account or continue using the
          platform.
        </P>

        <H2>2. Definitions</H2>
        <P>For the purposes of these Terms:</P>
        <UL>
          <li><Strong>Nexora / Platform:</Strong> The digital platform and associated services operated by {COMPANY}.</li>
          <li><Strong>Company:</Strong> {COMPANY}, the operator of Nexora.</li>
          <li><Strong>User:</Strong> Any individual who accesses or uses Nexora.</li>
          <li><Strong>Account:</Strong> A registered user account created to access Nexora.</li>
          <li><Strong>Content:</Strong> Any text, photograph, comment, post, or other material submitted or published through the platform.</li>
          <li><Strong>Company Account:</Strong> An account representing a company or organization using Nexora's business and recruitment-related features.</li>
          <li><Strong>Event Organizer:</Strong> An individual, institution, company, or organization authorized to create or manage events through Nexora.</li>
          <li><Strong>Employer:</Strong> A company or organization publishing job or internship opportunities.</li>
          <li><Strong>Policies:</Strong> Additional policies, guidelines, and notices published by Nexora, including its Privacy Policy.</li>
        </UL>

        <H2>3. Eligibility and Age Requirements</H2>
        <P>3.1. Nexora permits individuals aged 12 years and above to register, subject to applicable laws and age-related requirements.</P>
        <P>3.2. Users aged 12 to 17 are considered minor users.</P>
        <P>3.3. Users aged 18 years and above are considered adult users.</P>
        <P>3.4. Users must provide their correct date of birth during registration.</P>
        <P>3.5. Users must not misrepresent their age to bypass platform restrictions or eligibility requirements.</P>
        <P>3.6. Where parental or legal guardian consent or authorization is required by applicable law, the required consent or authorization must be obtained.</P>
        <P>3.7. Registration or acceptance of these Terms does not replace legally required parental or guardian consent.</P>
        <P>3.8. Certain features may have additional age, verification, or eligibility requirements.</P>
        <P>3.9. Nexora may restrict access to specific features where necessary to comply with applicable laws, platform safety requirements, or eligibility conditions.</P>

        <H2>4. Account Registration and Accuracy</H2>
        <P>4.1. Users must provide accurate, complete, and current information during registration.</P>
        <P>4.2. Account information may include the user's name, email address, date of birth, profile information, and other details required by the registration process.</P>
        <P>4.3. Users are responsible for keeping their account information accurate and updating it when necessary.</P>
        <P>4.4. Users must not:</P>
        <UL>
          <li>Register using another person's identity without authorization.</li>
          <li>Create fake or misleading personal profiles.</li>
          <li>Impersonate individuals, companies, institutions, or organizations.</li>
          <li>Use fraudulent or intentionally inaccurate registration information.</li>
          <li>Create accounts for unlawful or abusive purposes.</li>
          <li>Use multiple accounts to manipulate platform activities or evade restrictions.</li>
        </UL>
        <P>4.5. Nexora may require additional verification where reasonably necessary to establish account authenticity, protect users, or maintain platform security.</P>
        <P>4.6. Company accounts and event organizer accounts may be subject to additional verification.</P>
        <P>4.7. Nexora reserves the right to restrict or reject accounts containing false, misleading, fraudulent, or unauthorized information.</P>

        <H2>5. Account Security and Responsibilities</H2>
        <P>5.1. Users are responsible for maintaining the confidentiality of their login credentials.</P>
        <P>5.2. Users must not share, sell, rent, or transfer their accounts without written authorization from the Company.</P>
        <P>5.3. Users are responsible for activities conducted through their accounts, subject to applicable law and circumstances involving unauthorized access.</P>
        <P>5.4. Users should immediately notify Nexora if they become aware of unauthorized access, suspicious activity, or account compromise.</P>
        <P>5.5. Users must not attempt to access another person's account without authorization.</P>
        <P>5.6. The Company may implement reasonable security measures to protect accounts and platform operations.</P>
        <P>5.7. Users must cooperate with reasonable security and verification requirements.</P>

        <H2>6. Acceptable Use and Prohibited Activities</H2>
        <P>Users must use Nexora lawfully, responsibly, and respectfully. The following activities are prohibited:</P>
        <H3>6.1. Harassment and Abuse</H3>
        <UL>
          <li>Harassing, threatening, bullying, stalking, or intimidating other users.</li>
          <li>Publishing abusive or threatening material.</li>
          <li>Engaging in targeted harassment or repeated unwanted conduct.</li>
        </UL>
        <H3>6.2. Harmful and Illegal Content</H3>
        <UL>
          <li>Publishing content that promotes violence, exploitation, or unlawful activities.</li>
          <li>Sharing child sexual abuse material or content involving the exploitation of minors.</li>
          <li>Promoting human trafficking or other serious criminal activities.</li>
          <li>Publishing prohibited or unlawful material.</li>
        </UL>
        <H3>6.3. Fraud and Deception</H3>
        <UL>
          <li>Impersonating another person or organization.</li>
          <li>Publishing fraudulent job or internship opportunities.</li>
          <li>Misleading users through fake information or deceptive claims.</li>
          <li>Conducting scams, phishing, or other fraudulent activities.</li>
        </UL>
        <H3>6.4. Platform Abuse</H3>
        <UL>
          <li>Using bots or unauthorized automation to manipulate platform activities.</li>
          <li>Creating fake accounts to manipulate followers, reactions, or engagement.</li>
          <li>Attempting unauthorized access to Nexora systems or accounts.</li>
          <li>Uploading malware, viruses, or harmful code.</li>
          <li>Scraping or collecting user information without authorization.</li>
          <li>Interfering with platform security, availability, or normal operations.</li>
        </UL>
        <H3>6.5. Spam and Unauthorized Promotion</H3>
        <UL>
          <li>Distributing spam or misleading promotional content.</li>
          <li>Publishing repetitive or irrelevant material intended to manipulate engagement.</li>
          <li>Using Nexora to distribute malicious links or deceptive advertisements.</li>
        </UL>
        <P>6.6. Users must not encourage or assist others in violating these Terms.</P>

        <H2>7. Social Networking and User-Generated Content</H2>
        <P>7.1. Nexora allows users to create and interact with social and informational content through its available social features.</P>
        <P>7.2. Depending on the available functionality, users may publish posts, photographs, and other supported content.</P>
        <P>7.3. Users may interact with content through features such as likes, comments, sharing, following, and blocking.</P>
        <P>7.4. Users retain ownership of content they legally own and publish through Nexora.</P>
        <P>7.5. By submitting content, users grant {COMPANY} a non-exclusive, worldwide, royalty-free license to host, store, reproduce, display, and technically process that content only as reasonably necessary to operate, maintain, secure, and improve Nexora.</P>
        <P>7.6. This license does not transfer ownership of user-generated content to the Company.</P>
        <P>7.7. Users confirm that:</P>
        <UL>
          <li>They own the content or have the necessary permission to publish it.</li>
          <li>Their content does not violate another person's intellectual property rights.</li>
          <li>Their content does not unlawfully disclose another person's private information.</li>
          <li>Their content complies with these Terms and applicable laws.</li>
        </UL>
        <P>7.8. Users must not upload copyrighted photographs, documents, educational materials, or other protected content without appropriate authorization.</P>
        <P>7.9. Publicly shared content may be viewed, copied, or shared by other users.</P>
        <P>7.10. The Company may restrict or remove content that violates these Terms, applicable law, or user safety requirements.</P>
        <P>7.11. Nexora does not guarantee the accuracy, authenticity, reliability, or quality of all user-generated content.</P>

        <H2>8. Following, Blocking, and User Interactions</H2>
        <P>8.1. Nexora provides social interaction features that allow users to follow, unfollow, block, and unblock other accounts.</P>
        <P>8.2. Users must not misuse these features to harass, intimidate, threaten, or manipulate other users.</P>
        <P>8.3. Users should respect other individuals' privacy and personal boundaries.</P>
        <P>8.4. Blocking another account does not necessarily remove previously published public content or information that the other user has already accessed.</P>
        <P>8.5. Nexora may take appropriate action against users who abuse social interaction features or repeatedly violate platform rules.</P>

        <H2>9. Nexora Work: Jobs and Internships</H2>
        <P>9.1. Nexora provides job and internship-related features to connect job seekers, students, companies, and organizations.</P>
        <P>9.2. Users may discover available opportunities and submit applications through the platform's supported application functionality.</P>
        <P>9.3. Users are responsible for providing accurate information in their applications.</P>
        <P>9.4. Applicants must not:</P>
        <UL>
          <li>Submit false educational or professional qualifications.</li>
          <li>Provide fraudulent resumes or supporting documents.</li>
          <li>Misrepresent their experience or identity.</li>
          <li>Submit applications using another person's information without authorization.</li>
        </UL>
        <P>9.5. Employers are responsible for ensuring that their job and internship listings contain accurate and lawful information.</P>
        <P>9.6. Employers must not publish fraudulent opportunities, misleading recruitment conditions, or unlawful discriminatory requirements.</P>
        <P>9.7. Application information may be made available to the relevant employer or organization for recruitment purposes, in accordance with the Privacy Policy.</P>
        <P>9.8. Nexora provides a platform for discovering and applying for opportunities. It does not guarantee employment, internship placement, selection, salary, or professional success.</P>
        <P>9.9. Users should independently verify the authenticity of employers, recruitment offers, and related communications.</P>
        <P>9.10. Any agreement between an applicant and an employer is subject to their respective arrangements and applicable laws.</P>

        <H2>10. Company Accounts and Recruitment Services</H2>
        <P>10.1. Nexora may allow eligible companies and organizations to create accounts and access recruitment-related features.</P>
        <P>10.2. Companies must provide accurate organizational and contact information.</P>
        <P>10.3. Companies are responsible for the accuracy and legality of their published profiles, job listings, and internship opportunities.</P>
        <P>10.4. Companies must have the necessary authority to represent the organization they register.</P>
        <P>10.5. The Company may request supporting documents or additional verification before granting access to restricted company features.</P>
        <P>10.6. Company accounts must not be used for impersonation, recruitment fraud, misleading advertisements, or unlawful activities.</P>
        <P>10.7. Nexora may suspend or restrict company accounts that violate these Terms or create risks for users.</P>
        <P>10.8. Nexora does not guarantee the legitimacy or performance of every independently registered company beyond the verification actually performed.</P>

        <H2>11. Events Management</H2>
        <P>11.1. Nexora provides event-related functionality that allows eligible individuals, institutions, companies, and organizations to create and manage events.</P>
        <P>11.2. Events may include hackathons, seminars, exhibitions, educational activities, and similar programs.</P>
        <P>11.3. Event organizers are responsible for providing accurate event information, including:</P>
        <UL>
          <li>Event name and description.</li>
          <li>Event dates and relevant schedules.</li>
          <li>Organizer details.</li>
          <li>Participation requirements.</li>
          <li>Registration information.</li>
          <li>Other relevant event conditions.</li>
        </UL>
        <P>11.4. Organizers must ensure that they have the necessary authority to create and manage the events they publish.</P>
        <P>11.5. Additional verification may be required before an account receives event organizer permissions.</P>
        <P>11.6. Organizers are responsible for the accuracy and legality of their event information and for fulfilling their stated responsibilities toward participants.</P>
        <P>11.7. Participants must provide accurate information when registering for events.</P>
        <P>11.8. Where event registration is supported, participant information may be shared with the relevant event organizer for event management purposes in accordance with the Privacy Policy.</P>
        <P>11.9. Nexora acts as a digital platform supporting event discovery, creation, and management. It does not automatically become the physical organizer, sponsor, or guarantor of every event published through the platform.</P>
        <P>11.10. Nexora does not guarantee that an independently organized event will take place as advertised.</P>
        <P>11.11. Organizers are responsible for communicating event cancellations, schedule changes, eligibility requirements, and other material updates to participants.</P>
        <P>11.12. Users must not publish fake events, misleading registration information, or fraudulent event announcements.</P>

        <H2>12. Nexon AI</H2>
        <P>12.1. Nexon AI is an AI-powered feature available within Nexora to assist users with general information searches, educational topics, and explanations of basic questions.</P>
        <P>12.2. Users may submit questions, prompts, and related information to receive AI-generated responses.</P>
        <P>12.3. Nexon AI is provided for informational and educational assistance.</P>
        <P>12.4. AI-generated responses may contain inaccuracies, incomplete information, or outdated material.</P>
        <P>12.5. Users should independently verify important information before relying on it.</P>
        <P>12.6. Nexon AI must not be treated as a replacement for qualified professional advice, including medical, legal, financial, or other specialized advice.</P>
        <P>12.7. Users should not rely exclusively on AI-generated information when making important personal, academic, professional, or technical decisions.</P>
        <P>12.8. Users must not intentionally use Nexon AI to generate unlawful, harmful, abusive, or prohibited content.</P>
        <P>12.9. Users should not submit passwords, confidential records, identity documents, or unnecessary sensitive personal information through Nexon AI.</P>
        <P>12.10. AI requests and responses may be processed through the technical service providers used to operate Nexon AI, as described in the Privacy Policy and applicable disclosures.</P>
        <P>12.11. The Company may modify or restrict Nexon AI functionality where necessary for security, operational, or legal reasons.</P>

        <H2>13. Intellectual Property Rights</H2>
        <P>13.1. Nexora's name, logo, branding, software, interface, design, source code, graphics, and other platform materials are owned by or licensed to {COMPANY}, unless otherwise stated.</P>
        <P>13.2. Users must not copy, reproduce, distribute, modify, reverse engineer, sell, or commercially exploit the Company's intellectual property without prior written authorization, except where permitted by applicable law.</P>
        <P>13.3. Users must not use Nexora's or Riseup-Tech's name, logo, or branding in a manner that falsely suggests an official partnership, endorsement, or representation.</P>
        <P>13.4. Users retain ownership of their own legally protected content, subject to the limited license granted under these Terms.</P>
        <P>13.5. Users must respect the intellectual property rights of other individuals, institutions, and organizations.</P>
        <P>13.6. The Company may restrict or remove content where a credible intellectual property infringement complaint is received or where removal is otherwise legally required.</P>

        <H2>14. Privacy and Personal Information</H2>
        <P>14.1. Users' personal information will be processed in accordance with the Nexora Privacy Policy.</P>
        <P>14.2. Users should review the Privacy Policy before registering or using Nexora.</P>
        <P>14.3. The Privacy Policy explains:</P>
        <UL>
          <li>What personal information may be collected.</li>
          <li>How personal information may be used.</li>
          <li>When information may be shared.</li>
          <li>Data retention and account deletion.</li>
          <li>User privacy rights.</li>
          <li>Security and third-party processing practices.</li>
        </UL>
        <P>14.4. Users are responsible for the personal information they voluntarily publish through public profiles, posts, comments, and other available features.</P>
        <P>14.5. The Company will handle personal information in accordance with its disclosed practices and applicable legal requirements.</P>
        <P>14.6. Users may submit privacy-related requests through the official contact email.</P>

        <H2>15. Third-Party Services</H2>
        <P>15.1. Nexora may rely on external technical service providers to support its actual platform functionality.</P>
        <P>15.2. Such services may include hosting, authentication, data storage, media processing, AI processing, and other necessary technical services.</P>
        <P>15.3. External websites or services accessed through Nexora may operate under their own terms and privacy policies.</P>
        <P>15.4. Users should review the applicable terms of third-party services before providing personal information or using their services.</P>
        <P>15.5. The Company does not control every independent third-party service and cannot guarantee its availability or independent practices.</P>
        <P>15.6. Nothing in this section excludes responsibilities that the Company has under applicable law.</P>

        <H2>16. Platform Availability and Modifications</H2>
        <P>16.1. The Company will make reasonable efforts to maintain Nexora and its available features.</P>
        <P>16.2. The platform may occasionally experience interruptions due to maintenance, updates, technical failures, network problems, security incidents, or circumstances beyond reasonable control.</P>
        <P>16.3. The Company may update, modify, improve, restrict, suspend, or discontinue platform features for legitimate operational, technical, security, business, or legal reasons.</P>
        <P>16.4. The Company does not guarantee uninterrupted or error-free availability of every platform feature.</P>
        <P>16.5. Where material changes affect users' rights or obligations, the Company will provide notice where reasonably practicable and as required by applicable law.</P>
        <P>16.6. Users may be required to update the Nexora application to continue using supported features.</P>

        <H2>17. Reporting, Moderation, and Enforcement</H2>
        <P>17.1. Users may report accounts, posts, comments, or other activities that appear to violate these Terms.</P>
        <P>17.2. Users should provide accurate information when submitting a report or complaint.</P>
        <P>17.3. The Company may review reported activities and take appropriate action based on the nature and seriousness of the violation.</P>
        <P>17.4. Enforcement measures may include:</P>
        <UL>
          <li>Issuing warnings.</li>
          <li>Removing or restricting content.</li>
          <li>Limiting access to specific features.</li>
          <li>Restricting account functionality.</li>
          <li>Temporarily suspending accounts.</li>
          <li>Permanently terminating accounts.</li>
          <li>Referring matters to competent authorities where legally required or appropriate.</li>
        </UL>
        <P>17.5. Enforcement decisions may consider the severity, frequency, impact, and context of the reported conduct.</P>
        <P>17.6. Where appropriate, users may request a review of an enforcement decision through the available support channels.</P>
        <P>17.7. The Company may preserve relevant information where necessary for security, investigations, dispute resolution, or legal compliance.</P>

        <H2>18. Account Suspension and Termination</H2>
        <P>18.1. Users may stop using Nexora and request account deletion through the available account deletion mechanism.</P>
        <P>18.2. The Company may suspend, restrict, or terminate accounts where:</P>
        <UL>
          <li>These Terms are materially violated.</li>
          <li>Fraudulent or abusive activities are identified.</li>
          <li>False or misleading registration information is provided.</li>
          <li>The account creates a material security risk.</li>
          <li>The account is involved in unlawful activities.</li>
          <li>Such action is required by applicable law or a competent authority.</li>
        </UL>
        <P>18.3. Where reasonably possible, the Company may provide notice and an explanation before taking enforcement action, except where doing so is legally prohibited or may compromise security or an investigation.</P>
        <P>18.4. Users may contact the Company if they believe their account has been restricted or terminated incorrectly.</P>
        <P>18.5. Account deletion does not necessarily remove information that has already been independently received by employers or event organizers.</P>
        <P>18.6. The handling of personal information following account deletion is governed by the Privacy Policy and applicable legal requirements.</P>

        <H2>19. Disclaimers and User Responsibilities</H2>
        <P>19.1. Nexora is provided as a digital platform subject to these Terms and applicable laws.</P>
        <P>19.2. The Company does not guarantee that every user-generated post, job listing, internship opportunity, company profile, event, or AI-generated response is accurate or reliable.</P>
        <P>19.3. Users are responsible for evaluating information and opportunities before relying on them.</P>
        <P>19.4. Nexora does not guarantee:</P>
        <UL>
          <li>Employment or internship placement.</li>
          <li>Selection in recruitment processes.</li>
          <li>Academic success or educational outcomes.</li>
          <li>The success of independently organized events.</li>
          <li>The accuracy of every user-generated or AI-generated response.</li>
          <li>Uninterrupted availability of all platform features.</li>
        </UL>
        <P>19.5. Users are responsible for complying with applicable laws when using Nexora.</P>
        <P>19.6. Nothing in these Terms excludes rights or protections that users are entitled to under applicable law.</P>

        <H2>20. Limitation of Liability</H2>
        <P>20.1. The Company will take reasonable measures to maintain the security and functionality of Nexora.</P>
        <P>20.2. To the extent permitted by applicable law, the Company will not be responsible for indirect or consequential losses arising solely from circumstances beyond its reasonable control.</P>
        <P>20.3. The Company is not responsible for independent statements, conduct, or representations made by users, employers, companies, or event organizers, except to the extent that responsibility arises under applicable law.</P>
        <P>20.4. Nothing in these Terms limits the Company's liability for its own unlawful conduct, negligence, misconduct, or obligations that cannot legally be excluded.</P>
        <P>20.5. Nothing in this section removes mandatory consumer rights or other statutory protections available under Nepalese law.</P>

        <H2>21. User Responsibility for Violations</H2>
        <P>21.1. Users are responsible for their own unlawful conduct and material violations of these Terms.</P>
        <P>21.2. To the extent permitted by applicable law, users may be responsible for direct losses or reasonable costs arising from their fraud, infringement of third-party rights, or unlawful misuse of Nexora.</P>
        <P>21.3. This section does not remove the Company's own legal responsibilities or create liability beyond what applicable law permits.</P>

        <H2>22. Complaints and Dispute Resolution</H2>
        <P>22.1. Users may submit complaints regarding account access, platform functionality, content, recruitment listings, events, or other Nexora-related matters through the Company's official contact channels.</P>
        <P>22.2. Complaints should contain sufficient details to identify the relevant account, content, event, or issue.</P>
        <P>22.3. The Company will review and respond to complaints in accordance with applicable legal requirements and its relevant procedures.</P>
        <P>22.4. Users are encouraged to seek an appropriate resolution through the Company's official support channels.</P>
        <P>22.5. Where a dispute cannot be resolved directly, users may approach the competent authorities or courts in accordance with applicable law.</P>

        <H2>23. Governing Law and Jurisdiction</H2>
        <P>23.1. These Terms shall be governed by and interpreted in accordance with the laws of Nepal.</P>
        <P>23.2. Any dispute arising from the use of Nexora shall be handled by the competent authorities or courts of Nepal, subject to applicable jurisdictional requirements and mandatory legal rights.</P>
        <P>23.3. Nothing in these Terms prevents users from exercising their statutory rights under applicable Nepalese law.</P>

        <H2>24. Changes to These Terms</H2>
        <P>24.1. {COMPANY} may update these Terms when necessary to reflect changes in platform functionality, operational requirements, security practices, or applicable laws.</P>
        <P>24.2. The latest version will be published through Nexora or its official website.</P>
        <P>24.3. Material changes may be communicated through appropriate platform notifications or other reasonable communication channels.</P>
        <P>24.4. Where legally required, users may be asked to review and accept the revised Terms before continuing to use affected services.</P>
        <P>24.5. The Company may maintain records of the applicable Terms version and user acceptance for compliance and operational purposes.</P>

        <H2>25. General Provisions</H2>
        <P>25.1. If any provision of these Terms is determined to be invalid or unenforceable, the remaining provisions will continue to apply to the extent permitted by law.</P>
        <P>25.2. Failure to enforce any provision does not automatically waive the Company's right to enforce it later.</P>
        <P>25.3. These Terms, together with the Nexora Privacy Policy and any applicable additional policies, form the agreement governing users' access to and use of Nexora.</P>
        <P>25.4. Where an applicable service-specific agreement conflicts with these general Terms, the service-specific agreement will govern that particular service to the extent of the conflict, subject to applicable law.</P>
        <P>25.5. Users may not transfer their rights or obligations under these Terms without the Company's written authorization.</P>
        <P>25.6. These Terms do not establish an employment, partnership, agency, or joint venture relationship between users and the Company merely because they use Nexora.</P>

        <H2>26. Official Contact Information</H2>
        <P>For questions, complaints, or requests concerning these Terms &amp; Conditions, users may contact:</P>
        <UL>
          <li><Strong>Company Name:</Strong> {COMPANY}</li>
          <li><Strong>Platform:</Strong> Nexora</li>
          <li><Strong>Country:</Strong> Nepal</li>
          <li><Strong>Official Website:</Strong> <a href={WEBSITE} className="text-[#00A3FF] hover:underline">{WEBSITE}</a></li>
          <li><Strong>Company Website:</Strong> <a href="https://www.riseuptech.com.np" className="text-[#00A3FF] hover:underline">https://www.riseuptech.com.np</a></li>
          <li><Strong>Email:</Strong> <a href={`mailto:${EMAIL}`} className="text-[#00A3FF] hover:underline">{EMAIL}</a></li>
        </UL>
        <P>For general inquiries, users may use the subject line: <Strong>Nexora Terms &amp; Conditions Inquiry</Strong></P>
        <P>For complaints concerning violations of these Terms, users may use: <Strong>Nexora User Complaint</Strong></P>
        <P>For privacy-related concerns, users should refer to the Nexora Privacy Policy.</P>

        <H2>27. User Declaration and Acceptance</H2>
        <P>By selecting "I Agree" or otherwise accepting these Terms during registration, I confirm that:</P>
        <ol className="list-decimal pl-6 space-y-1 text-gray-700 mb-3">
          <li>I have read and understood the Nexora Terms &amp; Conditions.</li>
          <li>I agree to comply with these Terms and applicable Nexora policies.</li>
          <li>The information I provide during registration is accurate to the best of my knowledge.</li>
          <li>I understand my responsibilities when publishing content and interacting with other users.</li>
          <li>I understand that job and internship opportunities are provided by independent employers and organizations.</li>
          <li>I understand that events may be created and managed by independent organizers.</li>
          <li>I understand that Nexon AI provides informational assistance and that its responses may not always be accurate.</li>
          <li>I understand that my personal information will be processed in accordance with the Nexora Privacy Policy.</li>
          <li>I understand that violations of these Terms may result in content restrictions, account suspension, or account termination.</li>
          <li>I understand that I may stop using Nexora and request account deletion, subject to applicable legal requirements.</li>
        </ol>
        <P>For users who are legally required to obtain parental or guardian consent, the necessary consent or authorization must be obtained separately.</P>
      </>
    ),
  },

  // ============================================================
  // 2. PRIVACY POLICY
  // ============================================================
  {
    slug: 'privacy-policy',
    title: 'Privacy Policy',
    icon: '🔒',
    short: 'How we collect, use, store, and protect your personal information.',
    content: (
      <>
        <DocHeader
          version="1.0 – Draft"
          effective="To be announced"
          lastUpdated="To be announced"
          minAge="12 Years"
          contactLabel="Privacy Contact"
          contactEmail={EMAIL}
        />

        <H2>1. Introduction</H2>
        <P>Nexora is a social, educational, and professional digital platform operated by {COMPANY}, Nepal.</P>
        <P>Nexora is designed to connect students, individuals, job seekers, companies, and event organizers through a single digital platform.</P>
        <P>The platform provides features that allow users to:</P>
        <UL>
          <li>Create and share social and educational posts.</li>
          <li>Discover educational and informational content, including content related to medical sciences, engineering, and other fields.</li>
          <li>Like, comment on, and share posts.</li>
          <li>Follow and unfollow other users.</li>
          <li>Block and unblock other users.</li>
          <li>Search and apply for job opportunities.</li>
          <li>Search and apply for internship opportunities.</li>
          <li>Save, like, and comment on job and internship postings.</li>
          <li>Create and manage events such as hackathons, seminars, exhibitions, and similar activities.</li>
          <li>Use Nexon AI to search for general information, understand educational topics, and receive explanations of basic questions.</li>
        </UL>
        <P>This Privacy Policy explains what personal information may be collected when users access Nexora, how that information is used, when it may be shared, and how users can exercise their privacy rights.</P>
        <P>{COMPANY} recognizes the importance of protecting personal information and maintaining a safe digital environment for all users, particularly children and teenagers.</P>
        <P>By creating an account or using Nexora, users acknowledge that they have been provided access to this Privacy Policy. Where consent is required by applicable law, the appropriate consent will be obtained.</P>

        <H2>2. Minimum Age Requirement</H2>
        <P>Nexora permits individuals aged 12 years and above to create an account, subject to applicable laws and the platform's age-related requirements.</P>
        <P>For the purposes of this Privacy Policy:</P>
        <UL>
          <li>Users aged 12 to 17 are considered minor users.</li>
          <li>Users aged 18 and above are considered adult users.</li>
        </UL>
        <P>Users must provide accurate information about their date of birth during registration.</P>
        <P>Users must not provide false age information to bypass age-related restrictions or safety requirements.</P>
        <P>Nexora may restrict, suspend, or terminate accounts where there is a reasonable basis to believe that users have provided false age information or violated applicable age requirements.</P>

        <H3>2.1 Protection of Minor Users</H3>
        <P>Nexora recognizes that individuals under 18 years of age require additional privacy and safety considerations.</P>
        <P>The platform will handle the personal information of minor users in accordance with applicable child protection and privacy laws.</P>
        <P>Where parental or guardian consent or authorization is legally required, the applicable consent or authorization must be obtained before the relevant personal information is collected or processed.</P>
        <P>Nexora will not treat a user's registration or acceptance of this Privacy Policy as a substitute for parental or guardian consent where such consent is legally required.</P>
        <P>Additional restrictions may apply to social interactions and personal information sharing involving minor users.</P>

        <H2>3. Personal Information We May Collect</H2>
        <P>Nexora collects or processes personal information depending on the features users access and the information they voluntarily provide.</P>
        <P>The categories below describe information relevant to the platform's existing features. They do not mean that every category is collected from every user.</P>

        <H3>3.1 Account and Registration Information</H3>
        <P>When users register for Nexora, the platform may process information such as:</P>
        <UL>
          <li>First name.</li>
          <li>Middle name, where provided.</li>
          <li>Last name.</li>
          <li>Email address.</li>
          <li>Date of birth.</li>
          <li>Gender, where provided or required by the registration form.</li>
          <li>Account profile information.</li>
          <li>Profile photograph.</li>
          <li>Authentication and account-related information.</li>
        </UL>
        <P>This information is used to create, identify, and manage user accounts.</P>

        <H3>3.2 Profile Information</H3>
        <P>Users may provide additional information through their profiles. Depending on the available profile fields, this may include:</P>
        <UL>
          <li>Profile picture.</li>
          <li>Personal introduction or biography.</li>
          <li>Educational or professional information.</li>
          <li>Other information voluntarily added to the profile.</li>
        </UL>
        <P>Information displayed on a public profile may be visible to other Nexora users according to the platform's functionality and available privacy settings.</P>
        <P>Users should avoid including unnecessary sensitive personal information in publicly visible profile fields.</P>

        <H3>3.3 Posts and Educational Content</H3>
        <P>When users create or interact with posts, Nexora may process:</P>
        <UL>
          <li>Post text and descriptions.</li>
          <li>Uploaded photographs and other supported media.</li>
          <li>Educational and informational content.</li>
          <li>Comments and replies.</li>
          <li>Likes and reactions.</li>
          <li>Sharing activity.</li>
          <li>Related post interaction information.</li>
        </UL>
        <P>Users are responsible for ensuring that the information and materials they publish do not violate the rights or privacy of other individuals.</P>
        <P>Publicly shared content may be accessible to other users of Nexora.</P>

        <H3>3.4 Following, Followers, and Blocking</H3>
        <P>Nexora provides social interaction features that allow users to follow, unfollow, block, and unblock other accounts.</P>
        <P>Information related to these activities may be processed to operate the relevant features. This may include:</P>
        <UL>
          <li>Accounts followed by a user.</li>
          <li>Accounts following a user.</li>
          <li>Blocking relationships.</li>
          <li>Relevant interaction records.</li>
        </UL>
        <P>These records are used to provide and manage the platform's social networking functionality.</P>

        <H3>3.5 Job Search and Applications</H3>
        <P>Nexora allows users to discover job opportunities and submit applications to companies or employers that publish vacancies on the platform.</P>
        <P>Depending on the application functionality, Nexora may process:</P>
        <UL>
          <li>Job search activity.</li>
          <li>Job listings viewed by users.</li>
          <li>Saved job opportunities.</li>
          <li>Likes and comments on job postings.</li>
          <li>Information submitted through job application forms.</li>
          <li>Applicant contact details.</li>
          <li>CVs, resumes, or other supporting documents, where supported.</li>
          <li>Application status or related recruitment information, where available.</li>
        </UL>
        <P>When a user submits a job application, the information included in that application may be made available to the relevant company or employer for recruitment purposes.</P>
        <P>Users should review the information they provide before submitting an application.</P>

        <H3>3.6 Internship Search and Applications</H3>
        <P>Nexora also provides internship-related opportunities. When users interact with internship features, the platform may process:</P>
        <UL>
          <li>Internship searches.</li>
          <li>Saved internship opportunities.</li>
          <li>Likes and comments on internship postings.</li>
          <li>Internship application information.</li>
          <li>Applicant-provided details and supporting documents, where supported.</li>
          <li>Related application records, where available.</li>
        </UL>
        <P>Information submitted through an internship application may be shared with the company or organization responsible for that internship opportunity.</P>

        <H3>3.7 Company Information</H3>
        <P>Companies using Nexora to publish job and internship opportunities may provide information such as:</P>
        <UL>
          <li>Company name.</li>
          <li>Company profile details.</li>
          <li>Business or organizational description.</li>
          <li>Contact information.</li>
          <li>Job descriptions.</li>
          <li>Internship descriptions.</li>
          <li>Recruitment-related information.</li>
        </UL>
        <P>This information is used to display and manage company profiles and recruitment opportunities.</P>

        <H3>3.8 Events and Event Management Information</H3>
        <P>Nexora provides event-related features that support the creation and management of events such as hackathons, seminars, exhibitions, educational events, and other similar activities.</P>
        <P>When users create, manage, or participate in events, Nexora may process information such as:</P>
        <UL>
          <li>Event title and description.</li>
          <li>Event date and relevant event details.</li>
          <li>Organizer information.</li>
          <li>Event-related information submitted by organizers.</li>
          <li>Participant registration information, where registration is supported.</li>
          <li>Information submitted through event-related forms.</li>
        </UL>
        <P>Information provided during event registration may be shared with the relevant event organizer when necessary to manage participation.</P>

        <H3>3.9 Nexon AI Information</H3>
        <P>Nexon AI is an AI-powered feature within Nexora that helps users search for general information, understand educational topics, and receive explanations of basic questions.</P>
        <P>When users interact with Nexon AI, the following information may be processed:</P>
        <UL>
          <li>Questions submitted by users.</li>
          <li>Search queries and prompts.</li>
          <li>Information provided as part of a question.</li>
          <li>AI-generated responses.</li>
          <li>Relevant technical information required to process requests.</li>
        </UL>
        <P>The processing of AI prompts and responses depends on the actual technical implementation and the AI service provider used by Nexon AI.</P>
        <P>Users should not submit passwords, identity documents, confidential records, financial information, or unnecessary sensitive personal information through Nexon AI.</P>
        <P>AI-generated responses may be inaccurate, incomplete, or outdated. Users should independently verify important information.</P>

        <H2>4. How We Use Personal Information</H2>
        <P>Nexora uses personal information only for purposes related to providing, maintaining, and improving its existing platform features and meeting applicable legal obligations. These purposes may include:</P>
        <H3>4.1 Account Management</H3>
        <UL>
          <li>Creating user accounts.</li>
          <li>Managing registration and login.</li>
          <li>Maintaining user profiles.</li>
          <li>Supporting account-related operations.</li>
          <li>Protecting account security.</li>
        </UL>
        <H3>4.2 Social and Educational Features</H3>
        <UL>
          <li>Publishing and displaying posts.</li>
          <li>Enabling likes, comments, and sharing.</li>
          <li>Managing following and blocking functionality.</li>
          <li>Displaying educational and informational content.</li>
          <li>Supporting interactions between users.</li>
        </UL>
        <H3>4.3 Jobs and Internships</H3>
        <UL>
          <li>Displaying job and internship opportunities.</li>
          <li>Enabling job and internship searches.</li>
          <li>Managing saved opportunities.</li>
          <li>Processing applications.</li>
          <li>Sharing relevant application information with the responsible employer.</li>
        </UL>
        <H3>4.4 Company Features</H3>
        <UL>
          <li>Displaying company profiles.</li>
          <li>Supporting job and internship publishing.</li>
          <li>Managing information related to recruitment opportunities.</li>
        </UL>
        <H3>4.5 Events Management</H3>
        <UL>
          <li>Supporting event creation.</li>
          <li>Displaying event information.</li>
          <li>Supporting event management.</li>
          <li>Processing participant registration information where applicable.</li>
        </UL>
        <H3>4.6 Nexon AI</H3>
        <UL>
          <li>Processing user questions.</li>
          <li>Providing informational search assistance.</li>
          <li>Generating explanations of general and educational topics.</li>
          <li>Maintaining the functionality of the AI feature.</li>
        </UL>
        <H3>4.7 Security and Platform Operations</H3>
        <UL>
          <li>Identifying suspicious or abusive activities.</li>
          <li>Addressing user reports and complaints.</li>
          <li>Investigating violations of platform rules.</li>
          <li>Maintaining the reliability of existing platform features.</li>
          <li>Complying with applicable legal requirements.</li>
        </UL>

        <H2>5. How Information May Be Shared</H2>
        <P>{COMPANY} does not sell users' personal information as a commercial data product.</P>
        <P>However, certain information may be shared when necessary to provide the features users choose to access.</P>
        <H3>5.1 Information Shared with Employers</H3>
        <P>When users submit job or internship applications, the information included in those applications may be shared with the relevant company or employer.</P>
        <P>Employers may use the information for recruitment-related purposes.</P>
        <P>Users should understand that once application information is provided to an employer, the employer may process it under its own privacy practices and applicable legal obligations.</P>
        <H3>5.2 Information Shared with Event Organizers</H3>
        <P>Where event registration is available, information submitted by participants may be made available to the relevant event organizer for event-related management.</P>
        <P>Users should review the information requested by an event organizer before submitting it.</P>
        <H3>5.3 Information Visible to Other Users</H3>
        <P>Information that users intentionally publish through public profiles, posts, comments, or other social features may be visible to other Nexora users.</P>
        <P>The visibility of such information depends on the platform's actual functionality and available privacy settings.</P>
        <H3>5.4 Technical Service Providers</H3>
        <P>Nexora may rely on third-party technical service providers to support services that are actually implemented in the platform.</P>
        <P>Such providers may process relevant information on behalf of Nexora where necessary for their assigned technical functions.</P>
        <P>The applicable providers and the categories of information they process will be identified through the platform's technical and privacy disclosures.</P>
        <H3>5.5 Legal Disclosure</H3>
        <P>Personal information may be disclosed when required by applicable law, a valid legal obligation, or a lawful request from an authorized authority.</P>
        <P>Information will not be disclosed beyond what is legally required or otherwise permitted.</P>

        <H2>6. Public Content and User Responsibilities</H2>
        <P>Nexora allows users to publish social and educational content and interact with other users.</P>
        <P>Users should understand that content shared publicly may be viewed, copied, or shared by other users.</P>
        <P>Users are responsible for the personal information they choose to include in public posts, comments, profile descriptions, or other publicly accessible areas.</P>
        <P>Users should not publicly share:</P>
        <UL>
          <li>Passwords or login credentials.</li>
          <li>Personal identification documents.</li>
          <li>Private home addresses.</li>
          <li>Sensitive contact information.</li>
          <li>Confidential personal or family information.</li>
          <li>Private information belonging to another person without appropriate authorization.</li>
        </UL>
        <P>Blocking another user does not necessarily remove previously published public content or information that another user has already accessed.</P>
        <P>Users should carefully review their content before publishing it.</P>

        <H2>7. Children's and Minor Users' Privacy</H2>
        <P>Nexora permits users aged 12 years and above.</P>
        <P>Users under 18 years of age are considered children or minor users under the applicable child protection framework in Nepal.</P>
        <P>{COMPANY} recognizes the importance of protecting children's privacy, dignity, personal information, and online safety.</P>
        <H3>7.1 Personal Information of Minor Users</H3>
        <P>Personal information relating to minor users will be handled with particular care.</P>
        <P>Where applicable law requires parental or guardian consent or authorization for the collection, use, or disclosure of a minor's personal information, the required consent or authorization must be obtained.</P>
        <P>The company will not knowingly use a minor's personal information for purposes unrelated to the relevant platform functionality or applicable legal requirements.</P>
        <H3>7.2 Social Interaction Safety</H3>
        <P>Nexora includes social features such as posting, liking, commenting, sharing, following, and blocking.</P>
        <P>Minor users should avoid sharing personal contact details, private photographs, home addresses, passwords, or other sensitive information with unknown individuals.</P>
        <P>Where required by applicable app-store policies, additional adult-action mechanisms and adult management of social features must be implemented before the relevant features are made available to child users.</P>
        <H3>7.3 Inappropriate Content and Conduct</H3>
        <P>Nexora does not permit the use of its platform for child sexual abuse, exploitation, grooming, or other activities that endanger children.</P>
        <P>Users should report inappropriate content, harassment, exploitation, or suspicious behavior through available reporting channels.</P>
        <H3>7.4 Parental and Guardian Concerns</H3>
        <P>Parents and legal guardians who have concerns about a minor's personal information or privacy on Nexora may contact the company using the contact information provided in this policy.</P>
        <P>Requests will be reviewed in accordance with applicable laws and the circumstances of the request.</P>
        <H3>7.5 Protection of Children's Identity</H3>
        <P>Personal information, photographs, and identifying details relating to children will be handled with due regard to their privacy rights and applicable child protection laws.</P>
        <P>The company will take appropriate action when it becomes aware of content or activities that violate applicable child safety requirements.</P>

        <H2>8. Nexon AI and Information Accuracy</H2>
        <P>Nexon AI is designed to provide basic informational search assistance and explanations of general questions.</P>
        <P>It is an AI-powered information feature and should not be treated as a guaranteed source of accurate or professional advice. In particular:</P>
        <UL>
          <li>AI-generated information may contain errors.</li>
          <li>Responses may be incomplete or outdated.</li>
          <li>Users should verify important educational information.</li>
          <li>Medical information should not replace advice from qualified healthcare professionals.</li>
          <li>Engineering or technical information should be independently verified before practical application.</li>
          <li>Users should not rely solely on AI responses when making important personal, academic, or professional decisions.</li>
        </UL>
        <P>Information submitted to Nexon AI may be processed by the AI service provider used by the feature.</P>
        <P>The actual provider, its data handling practices, and any applicable retention arrangements must be disclosed through the relevant technical privacy information before publication of this policy.</P>

        <H2>9. Data Security</H2>
        <P>{COMPANY} recognizes its responsibility to protect personal information processed through Nexora.</P>
        <P>The company will take appropriate technical and organizational measures, based on the platform's actual infrastructure and operational requirements, to reduce the risk of:</P>
        <UL>
          <li>Unauthorized access.</li>
          <li>Unauthorized disclosure.</li>
          <li>Improper alteration.</li>
          <li>Loss or destruction of personal information.</li>
          <li>Misuse of account information.</li>
        </UL>
        <P>Access to personal information should be limited to authorized individuals who require such access for legitimate platform operations.</P>
        <P>No internet-based platform can guarantee absolute security. Therefore, users should also take reasonable steps to protect their account credentials and personal information.</P>

        <H2>10. Data Retention and Account Deletion</H2>
        <P>Personal information should not be retained longer than reasonably necessary for the purposes for which it was collected, except where a longer retention period is required or permitted by applicable law.</P>
        <P>The actual retention period may depend on:</P>
        <UL>
          <li>The type of information.</li>
          <li>The purpose for which it was collected.</li>
          <li>The user's account status.</li>
          <li>Relevant legal obligations.</li>
          <li>Legitimate security and record-keeping requirements.</li>
        </UL>
        <P>Users may request deletion of their Nexora accounts through the account deletion mechanism made available by the platform.</P>
        <P>When an account deletion request is received, the company will process it according to its applicable deletion procedures.</P>
        <P>Certain information may need to be retained where required by law or necessary for legitimate legal or security purposes.</P>
        <P>Account deletion does not necessarily remove information that has already been independently received or retained by an employer, event organizer, or another recipient in accordance with applicable law.</P>

        <H2>11. User Privacy Rights</H2>
        <P>Subject to applicable law, users may have the right to:</P>
        <UL>
          <li>Request access to their personal information.</li>
          <li>Request correction of inaccurate information.</li>
          <li>Request deletion of eligible personal information.</li>
          <li>Ask how their personal information is being used.</li>
          <li>Withdraw consent where consent is the applicable legal basis for processing.</li>
          <li>Submit privacy-related complaints or concerns.</li>
        </UL>
        <P>Parents or legal guardians may also contact the company regarding privacy concerns involving minor users, subject to applicable legal requirements.</P>
        <P>To submit a privacy request, users may contact: <a href={`mailto:${EMAIL}`} className="text-[#00A3FF] hover:underline">{EMAIL}</a></P>
        <P>The company may request reasonable information to verify the identity and authority of the person making a request before processing it.</P>

        <H2>12. Third-Party Services and External Platforms</H2>
        <P>Nexora may use external technical services to support the operation of its existing features.</P>
        <P>Depending on the actual implementation, these services may relate to:</P>
        <UL>
          <li>Account authentication.</li>
          <li>Application hosting.</li>
          <li>Data storage.</li>
          <li>Image and media processing.</li>
          <li>AI-powered information processing.</li>
          <li>Other necessary technical operations.</li>
        </UL>
        <P>The use of a third-party service does not mean that all user information is automatically shared with that service.</P>
        <P>Only information required for the relevant technical function should be processed by the respective provider.</P>
        <P>External websites or services accessed through links within Nexora may have their own privacy policies and practices.</P>
        <P>Users should review the applicable privacy policies of external services before providing them with personal information.</P>

        <H2>13. International Data Processing</H2>
        <P>If any third-party service provider processes or stores Nexora user information outside Nepal, the applicable data transfers and processing arrangements must be handled in accordance with relevant legal requirements.</P>
        <P>The locations of relevant service providers and applicable international data-processing arrangements should be identified through the company's technical review.</P>

        <H2>14. Cookies and Similar Technologies</H2>
        <P>Where Nexora's website uses cookies or similar technologies, the relevant technologies may process technical information necessary for website functionality, security, or other disclosed purposes.</P>
        <P>The use of such technologies will depend on the actual website implementation.</P>
        <P>Details of cookies or tracking technologies will be disclosed where applicable.</P>

        <H2>15. Changes to This Privacy Policy</H2>
        <P>{COMPANY} may update this Privacy Policy when necessary to reflect changes in:</P>
        <UL>
          <li>Existing Nexora features.</li>
          <li>Actual data collection and processing practices.</li>
          <li>Technical infrastructure.</li>
          <li>Applicable legal requirements.</li>
          <li>Privacy and security practices.</li>
        </UL>
        <P>Material changes will be communicated through appropriate channels.</P>
        <P>The updated version will be published on the official Nexora website, together with the relevant revision information.</P>
        <P>Users are encouraged to review this policy periodically.</P>

        <H2>16. Contact Information and Privacy Complaints</H2>
        <P>For questions, requests, or complaints concerning this Privacy Policy or the processing of personal information through Nexora, users may contact:</P>
        <UL>
          <li><Strong>Company Name:</Strong> {COMPANY}</li>
          <li><Strong>Product:</Strong> Nexora</li>
          <li><Strong>Country:</Strong> Nepal</li>
          <li><Strong>Email:</Strong> <a href={`mailto:${EMAIL}`} className="text-[#00A3FF] hover:underline">{EMAIL}</a></li>
          <li><Strong>Website:</Strong> <a href={WEBSITE} className="text-[#00A3FF] hover:underline">{WEBSITE}</a></li>
        </UL>
        <P>Please use the subject line: <Strong>Nexora Privacy Request</Strong></P>
        <P>For matters specifically concerning child safety, users may use the subject line: <Strong>Nexora Child Safety Concern</Strong></P>

        <H2>17. Final Notice</H2>
        <P>This Privacy Policy describes the privacy principles applicable to Nexora and its currently available features.</P>
        <P>The company will process personal information according to the actual platform functionality, applicable technical arrangements, and relevant legal requirements.</P>
        <P>Nothing in this policy is intended to authorize the collection, use, or disclosure of personal information beyond what is necessary, lawful, and properly disclosed to users.</P>
      </>
    ),
  },

  // ============================================================
  // 3. COOKIES POLICY
  // ============================================================
  {
    slug: 'cookies-policy',
    title: 'Cookies Policy',
    icon: '🍪',
    short: 'What cookies we use, why we use them, and how you can control them.',
    content: (
      <>
        <DocHeader
          code="NXR-PRV-COOKIE-001"
          version="1.0"
          lastUpdated="5 December 2026"
          contactLabel="Privacy Contact"
          contactEmail={EMAIL}
        />

        <H2>1. Introduction</H2>
        <P>This Cookies Policy explains how Nexora, a digital platform operated by {COMPANY}, may use cookies and similar technologies when users visit or interact with its website and web-based services.</P>
        <P>Cookies and similar technologies may help websites function properly, maintain security, remember certain preferences, and understand how visitors interact with online services.</P>
        <P>This policy explains what cookies are, why they may be used, what types of cookies may be relevant to Nexora, and how users can manage their cookie preferences.</P>
        <P>This Cookies Policy should be read together with the Nexora Privacy Policy and Terms &amp; Conditions.</P>

        <H2>2. What Are Cookies?</H2>
        <P>Cookies are small text files that websites may store on a user's browser or device when the user visits a website.</P>
        <P>They allow a website to recognize a browser or remember certain information between visits or during a browsing session.</P>
        <P>Depending on their purpose, cookies may help a website:</P>
        <UL>
          <li>Maintain essential website functionality.</li>
          <li>Support secure access and authentication.</li>
          <li>Remember user preferences.</li>
          <li>Improve website performance.</li>
          <li>Understand website usage and visitor interactions.</li>
          <li>Support other disclosed website functions.</li>
        </UL>
        <P>Cookies do not all perform the same function. Their use depends on the website's actual technical implementation.</P>

        <H2>3. Similar Technologies</H2>
        <P>In addition to cookies, Nexora may use similar technologies where implemented and necessary for website functionality or other disclosed purposes.</P>
        <P>These technologies may include:</P>
        <UL>
          <li>Local storage.</li>
          <li>Session storage.</li>
          <li>Pixels or tracking technologies.</li>
          <li>Similar browser-based technologies.</li>
        </UL>
        <P>Such technologies may store or access information on a user's device or process information about website interactions.</P>
        <P>Their use will depend on the actual implementation and applicable legal requirements.</P>

        <H2>4. Types of Cookies</H2>
        <P>Depending on the technologies implemented on Nexora, the following categories may be relevant.</P>
        <H3>4.1 Strictly Necessary Cookies</H3>
        <P>These cookies are used where necessary to support essential website functions. They may help with:</P>
        <UL>
          <li>Website operation.</li>
          <li>Session management.</li>
          <li>Authentication and account access.</li>
          <li>Security and protection against unauthorized activities.</li>
          <li>Maintaining essential service functionality.</li>
        </UL>
        <P>Where strictly necessary cookies are exempt from consent requirements under applicable law, they may be used without optional cookie consent.</P>
        <H3>4.2 Functional or Preference Cookies</H3>
        <P>These cookies may remember certain user preferences and settings to provide a more convenient website experience. Depending on implementation, they may support:</P>
        <UL>
          <li>Remembering selected preferences.</li>
          <li>Maintaining certain interface settings.</li>
          <li>Improving consistency between website visits.</li>
        </UL>
        <H3>4.3 Analytics or Performance Cookies</H3>
        <P>If analytics technologies are implemented, these cookies may help understand how visitors interact with Nexora. They may be used to understand:</P>
        <UL>
          <li>Website traffic.</li>
          <li>Frequently visited pages.</li>
          <li>General navigation patterns.</li>
          <li>Website performance.</li>
          <li>Technical errors and usability issues.</li>
        </UL>
        <P>Analytics cookies will only be used where implemented and in accordance with applicable consent requirements.</P>
        <H3>4.4 Advertising or Marketing Cookies</H3>
        <P>If advertising or marketing technologies are introduced in the future, they may use cookies or similar technologies to support advertising-related functions.</P>
        <P>Such technologies may help measure advertising interactions or support relevant advertising activities.</P>
        <P>Nexora does not claim to use advertising or marketing cookies unless those technologies are actually implemented and appropriately disclosed.</P>

        <H2>5. How Nexora May Use Cookies</H2>
        <P>Depending on the actual website implementation, cookies and similar technologies may be used for the following purposes:</P>
        <UL>
          <li>Maintaining website functionality.</li>
          <li>Supporting secure user sessions.</li>
          <li>Supporting account authentication.</li>
          <li>Remembering applicable preferences.</li>
          <li>Improving website reliability and performance.</li>
          <li>Understanding website usage where analytics tools are implemented.</li>
          <li>Detecting technical problems and supporting website maintenance.</li>
          <li>Supporting other disclosed and legitimate website functions.</li>
        </UL>
        <P>Nexora will not use cookies for purposes beyond those disclosed and permitted under applicable law.</P>

        <H2>6. First-Party and Third-Party Cookies</H2>
        <H3>6.1 First-Party Cookies</H3>
        <P>First-party cookies are created or managed by the website being visited.</P>
        <P>Nexora may use first-party cookies where necessary for its own website functionality, security, session management, or other disclosed purposes.</P>
        <H3>6.2 Third-Party Cookies</H3>
        <P>Third-party cookies are created or managed by external service providers whose technologies may be integrated into a website.</P>
        <P>Depending on actual implementation, third-party technologies may relate to:</P>
        <UL>
          <li>Website analytics.</li>
          <li>Security services.</li>
          <li>Authentication services.</li>
          <li>Embedded external content.</li>
          <li>Other technical services.</li>
        </UL>
        <P>Third-party providers may process information according to their own privacy policies and applicable contractual arrangements.</P>
        <P>The identity of relevant third-party providers and the technologies they use should be disclosed when those services are actually implemented.</P>
        <P>Nexora does not claim that any particular third-party cookie provider is used unless confirmed by its technical implementation.</P>

        <H2>7. Session and Persistent Cookies</H2>
        <H3>7.1 Session Cookies</H3>
        <P>Session cookies are generally temporary and are removed when the relevant browser session ends, depending on the cookie's configuration.</P>
        <P>They may support functions such as session management and website navigation.</P>
        <H3>7.2 Persistent Cookies</H3>
        <P>Persistent cookies remain stored on a user's device for a specified period or until they are deleted.</P>
        <P>They may support functions such as remembering preferences or maintaining certain website settings.</P>
        <P>The duration of individual cookies depends on their actual configuration and purpose.</P>

        <H2>8. Cookie Consent and User Choices</H2>
        <P>Nexora will provide appropriate information and cookie choices where required by applicable law.</P>
        <P>Where consent is legally required for optional cookies or similar technologies, those technologies should not be activated before the required consent is obtained.</P>
        <P>Users should be able to make informed choices about optional cookie categories where applicable.</P>
        <P>Depending on the website's implemented cookie management functionality, users may be able to:</P>
        <UL>
          <li>Accept optional cookies.</li>
          <li>Reject optional cookies.</li>
          <li>Select specific cookie categories.</li>
          <li>Change previously selected preferences.</li>
          <li>Withdraw consent where consent is the applicable legal basis.</li>
        </UL>
        <P>Strictly necessary cookies may remain active where they are required for essential website functions and are permitted without consent under applicable law.</P>

        <H2>9. How to Manage or Disable Cookies</H2>
        <P>Users can manage or delete cookies through their web browser settings.</P>
        <P>Most modern browsers allow users to:</P>
        <UL>
          <li>View stored cookies.</li>
          <li>Delete existing cookies.</li>
          <li>Block all cookies.</li>
          <li>Block cookies from selected websites.</li>
          <li>Receive notifications when websites attempt to store cookies.</li>
          <li>Configure other privacy-related browser settings.</li>
        </UL>
        <P>The exact steps depend on the browser being used.</P>
        <P>Please note that disabling certain cookies may affect website functionality. For example, some essential features, account sessions, or saved preferences may not operate as intended.</P>
        <P>Changing browser settings does not necessarily remove all information collected through other technologies.</P>

        <H2>10. Cookie Retention</H2>
        <P>The retention period of cookies depends on their purpose, configuration, and the technology involved.</P>
        <P>Session cookies generally remain active for the relevant browsing session.</P>
        <P>Persistent cookies may remain on a device until their configured expiration date or until the user deletes them.</P>
        <P>Nexora will determine applicable retention periods based on the actual cookies and technologies used.</P>
        <P>The company will not claim a specific cookie expiration period without verifying the relevant technical configuration.</P>

        <H2>11. Personal Information and Cookies</H2>
        <P>Some cookies and similar technologies may collect or process information that relates to an identifiable user or device. Depending on their purpose, this information may include:</P>
        <UL>
          <li>Browser-related information.</li>
          <li>Device-related information.</li>
          <li>Session identifiers.</li>
          <li>Website interaction information.</li>
          <li>Technical information relating to website usage.</li>
          <li>Preferences stored through the website.</li>
        </UL>
        <P>Where such information constitutes personal information, it will be handled in accordance with the Nexora Privacy Policy and applicable data protection requirements.</P>
        <P>For additional information about personal information collection, use, disclosure, retention, and user rights, please refer to the Nexora Privacy Policy.</P>

        <H2>12. Data Security</H2>
        <P>{COMPANY} recognizes the importance of protecting information processed through Nexora.</P>
        <P>The company will take appropriate technical and organizational measures, based on the actual website implementation and operational requirements, to reduce the risks associated with unauthorized access, disclosure, alteration, or misuse of information.</P>
        <P>Users should also take reasonable precautions when accessing Nexora through shared or public devices.</P>
        <P>No internet-based system can guarantee absolute security.</P>

        <H2>13. Cookies on External Websites</H2>
        <P>Nexora may contain links to external websites or services.</P>
        <P>External websites may use their own cookies and similar technologies independently of Nexora.</P>
        <P>{COMPANY} does not control the independent cookie practices of external websites.</P>
        <P>Users should review the relevant privacy and cookies policies before interacting with external websites or providing personal information to them.</P>

        <H2>14. Changes to This Cookies Policy</H2>
        <P>{COMPANY} may update this Cookies Policy when necessary to reflect changes in:</P>
        <UL>
          <li>Nexora website functionality.</li>
          <li>Cookie and tracking technology implementation.</li>
          <li>Third-party service integrations.</li>
          <li>Data protection and privacy practices.</li>
          <li>Applicable legal requirements.</li>
        </UL>
        <P>Updated versions will be published through Nexora's official website.</P>
        <P>The document version and revision information will be updated where appropriate.</P>
        <P>Users are encouraged to review this policy periodically.</P>

        <H2>15. Contact Information</H2>
        <P>For questions, concerns, or requests relating to this Cookies Policy, users may contact:</P>
        <UL>
          <li><Strong>Company Name:</Strong> {COMPANY}</li>
          <li><Strong>Product:</Strong> Nexora</li>
          <li><Strong>Country:</Strong> Nepal</li>
          <li><Strong>Email:</Strong> <a href={`mailto:${EMAIL}`} className="text-[#00A3FF] hover:underline">{EMAIL}</a></li>
          <li><Strong>Website:</Strong> <a href={WEBSITE} className="text-[#00A3FF] hover:underline">{WEBSITE}</a></li>
        </UL>
        <P>Please use the subject line: <Strong>Nexora Cookies Policy Inquiry</Strong></P>

        <H2>16. Final Notice</H2>
        <P>This Cookies Policy describes the principles applicable to the use of cookies and similar technologies on Nexora.</P>
        <P>The actual cookies, their purposes, providers, retention periods, and consent requirements will depend on the technologies implemented on the website.</P>
        <P>{COMPANY} will maintain this policy in accordance with the actual website functionality, its privacy practices, and applicable legal requirements.</P>
        <P>Nothing in this policy should be interpreted as confirmation that a particular cookie, analytics service, advertising technology, or third-party tracking tool is currently active unless it has been verified.</P>
      </>
    ),
  },

  // ============================================================
  // 4–9. Remaining policies (placeholders — fill in as you author them)
  // ============================================================
  {
    slug: 'community-guidelines',
    title: 'Community Guidelines',
    icon: '🤝',
    short: 'The behaviour we expect from everyone to keep Nexora safe and respectful.',
    content: (
      <>
        <P>
          Our Community Guidelines are being finalized. In the meantime, the acceptable-use,
          harassment, and prohibited-activity rules in the <Strong>Terms &amp; Conditions</Strong>{' '}
          (Section 6) apply to every user. For urgent safety reports, contact{' '}
          <a href={`mailto:${EMAIL}`} className="text-[#00A3FF] hover:underline">{EMAIL}</a> with the
          subject <Strong>Nexora Child Safety Concern</Strong>.
        </P>
      </>
    ),
  },
  {
    slug: 'child-safety-standards',
    title: 'Child Safety Standards',
    icon: '🛡️',
    short: 'Our commitment to protecting minors and preventing child exploitation.',
    content: (
      <>
        <P>
          Nexora has a zero-tolerance policy for child sexual abuse and exploitation. Such content
          is removed immediately, accounts are terminated, and reports are escalated to the relevant
          authorities.
        </P>
        <P>
          Nexora permits users aged 12 and above. Users aged 12–17 are treated as minors and are
          subject to the additional safeguards described in the{' '}
          <Strong>Privacy Policy, Section 7 (Children's and Minor Users' Privacy)</Strong>.
        </P>
        <P>
          If you encounter content or behaviour that endangers a child, report it in-app or email{' '}
          <a href={`mailto:${EMAIL}`} className="text-[#00A3FF] hover:underline">{EMAIL}</a> with the
          subject <Strong>Nexora Child Safety Concern</Strong>. We cooperate fully with law
          enforcement and child-protection organizations.
        </P>
      </>
    ),
  },
  {
    slug: 'account-deletion-policy',
    title: 'Account Deletion Policy',
    icon: '🗑️',
    short: 'How to delete your account and what happens to your data afterwards.',
    content: (
      <>
        <P>
          You can request deletion of your Nexora account through the account deletion mechanism in
          the platform (Settings → Account → Delete Account).
        </P>
        <P>
          Once processed, your profile, posts, messages, and connections are removed from the
          Platform. Some information may be retained for a limited period to comply with legal
          obligations, resolve disputes, and prevent fraud, as described in the{' '}
          <Strong>Privacy Policy, Section 10 (Data Retention and Account Deletion)</Strong>.
        </P>
        <P>
          Account deletion is permanent and cannot be undone. Residual copies may remain in backup
          systems for a limited time, after which they are securely deleted.
        </P>
        <P>
          Note: information already received by an employer or event organizer before deletion may
          continue to be processed by that recipient under its own policies.
        </P>
      </>
    ),
  },
  {
    slug: 'reporting-and-moderation-policy',
    title: 'Reporting & Moderation Policy',
    icon: '🚩',
    short: 'How to report content and how our moderation team handles reports.',
    content: (
      <>
        <P>
          Use the "Report" option on any post, message, profile, or comment to flag content that may
          violate our Terms. Provide as much context as possible.
        </P>
        <P>
          Our moderation team reviews reports and may take enforcement action as described in{' '}
          <Strong>Terms &amp; Conditions, Section 17 (Reporting, Moderation, and Enforcement)</Strong>
          . Measures include warnings, content removal, feature restrictions, temporary suspension,
          permanent termination, and referral to authorities where legally required.
        </P>
        <P>
          If you believe a moderation decision was incorrect, you may request a review through the
          official contact channels using the subject line <Strong>Nexora User Complaint</Strong>.
        </P>
      </>
    ),
  },
  {
    slug: 'intellectual-property-policy',
    title: 'Intellectual Property Policy',
    icon: '©️',
    short: 'How we handle copyright, trademarks, and other IP on Nexora.',
    content: (
      <>
        <P>
          We respect intellectual property rights and expect users to do the same. Do not upload
          content that infringes copyright, trademarks, or other proprietary rights.
        </P>
        <P>
          If you believe your copyrighted work has been used without authorization, send a notice to{' '}
          <a href={`mailto:${EMAIL}`} className="text-[#00A3FF] hover:underline">{EMAIL}</a> with the
          subject <Strong>Nexora IP Complaint</Strong>, including a description of the work, the
          location of the allegedly infringing content, and your contact details.
        </P>
        <P>
          Accounts that repeatedly infringe intellectual property rights will be suspended or
          terminated. Nexora's own name, logo, and platform materials are owned by or licensed to{' '}
          {COMPANY} and may not be used without permission.
        </P>
      </>
    ),
  },
  {
    slug: 'ai-usage-disclaimer',
    title: 'AI Usage Disclaimer',
    icon: '🤖',
    short: 'Important information about AI-powered features on Nexora (e.g., Nexon AI).',
    content: (
      <>
        <P>
          Nexon AI is an AI-powered feature that provides general informational and educational
          assistance. AI-generated responses may contain inaccuracies, be incomplete, or be outdated.
        </P>
        <P>
          You should independently verify important information before relying on it. Nexon AI is
          not a substitute for qualified professional advice (medical, legal, financial, or other
          specialised advice).
        </P>
        <P>
          Do not submit passwords, identity documents, confidential records, financial information,
          or unnecessary sensitive personal information through Nexon AI. Requests and responses may
          be processed by the AI service provider used to operate the feature.
        </P>
        <P>
          Do not use Nexon AI to generate unlawful, harmful, abusive, or prohibited content. See{' '}
          <Strong>Terms &amp; Conditions, Section 12 (Nexon AI)</Strong> and{' '}
          <Strong>Privacy Policy, Section 8 (Nexon AI and Information Accuracy)</Strong> for the full
          rules.
        </P>
      </>
    ),
  },
];