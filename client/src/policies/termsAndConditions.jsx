// src/data/policies/termsAndConditions.jsx
import React from 'react';
import { FiFileText } from 'react-icons/fi';
import { DocHeader, H2, H3, P, UL, OL, Strong, COMPANY, WEBSITE, EMAIL } from './shared';

export default {
  slug: 'terms-and-conditions',
  title: 'Terms & Conditions',
  icon: FiFileText,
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
      <P>Nexora is a digital ecosystem owned and operated by {COMPANY}, Nepal.</P>
      <P>Nexora is designed to connect individuals, students, job seekers, companies, and event organizers through a unified digital platform.</P>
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
      <P>These Terms &amp; Conditions ("Terms") govern your access to and use of Nexora, including its website, mobile applications, and associated services.</P>
      <P>By registering, accessing, or using Nexora, you agree to comply with these Terms and the applicable policies published by {COMPANY}.</P>
      <P>If you do not agree with these Terms, you must not create an account or continue using the platform.</P>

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
      <OL>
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
      </OL>
      <P>For users who are legally required to obtain parental or guardian consent, the necessary consent or authorization must be obtained separately.</P>
    </>
  ),
};