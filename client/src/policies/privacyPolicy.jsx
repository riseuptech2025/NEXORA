// src/data/policies/privacyPolicy.jsx
import React from 'react';
import { FiLock } from 'react-icons/fi';
import { DocHeader, H2, H3, P, UL, Strong, COMPANY, WEBSITE, EMAIL } from './shared';

export default {
  slug: 'privacy-policy',
  title: 'Privacy Policy',
  icon: FiLock,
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
};