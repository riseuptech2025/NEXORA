// src/data/policies/childSafetyStandards.jsx
import React from 'react';
import { FiShield } from 'react-icons/fi';
import { DocHeader, H2, P, UL, OL, Strong, COMPANY, WEBSITE, EMAIL } from './shared';

export default {
  slug: 'child-safety-standards',
  title: 'Child Safety Standards',
  icon: FiShield,
  short: 'Our commitment to protecting minors and preventing child exploitation.',
  content: (
    <>
      <DocHeader
        code="NXR-SAF-001"
        version="1.0"
        effective="Date of Publication"
        minAge="12 years"
        contactLabel="Child Safety Contact"
        contactEmail={EMAIL}
      />

      <H2>1. Our Commitment to Child Safety</H2>
      <P>Nexora is committed to providing a safe, respectful and responsible digital environment for all users, especially children and young people.</P>
      <P>Nexora does not tolerate child sexual abuse or exploitation, grooming, sexual harassment, trafficking, or any activity that puts a child at risk.</P>
      <P>These Child Safety Standards apply to all users, including individual users, companies, event organizers, employers, content creators and anyone accessing or using Nexora.</P>
      <P>Our commitment is to prevent child exploitation, respond responsibly to safety concerns, protect the privacy and dignity of children, and take appropriate action when violations are identified.</P>

      <H2>2. Age Requirements</H2>
      <UL>
        <li>Users must be at least <Strong>12 years old</Strong> to create or use a Nexora account.</li>
        <li>Users under 18 are considered minors for the purposes of these standards.</li>
        <li>Where required by applicable law or platform rules, parental or legal guardian consent and involvement must be obtained.</li>
        <li>Users must provide accurate age information and must not misrepresent their age.</li>
        <li>Nexora may restrict, suspend or terminate accounts where there is credible evidence that a user does not meet the minimum age requirement.</li>
      </UL>
      <P>Meeting the minimum age requirement does not give users permission to access, publish or engage with inappropriate content.</P>

      <H2>3. Zero Tolerance for Child Sexual Abuse and Exploitation</H2>
      <P>Nexora strictly prohibits Child Sexual Abuse and Exploitation (CSAE).</P>
      <P>The following activities are prohibited:</P>
      <UL>
        <li>Creating, uploading, sharing, requesting, possessing or distributing Child Sexual Abuse Material (CSAM).</li>
        <li>Sexualizing, exploiting or abusing a child in any form.</li>
        <li>Grooming or attempting to build trust with a child for sexual purposes.</li>
        <li>Asking a child for sexual images, videos, personal information or inappropriate interactions.</li>
        <li>Encouraging, arranging or facilitating sexual activity involving a child.</li>
        <li>Promoting child trafficking, exploitation or abuse.</li>
        <li>Threatening, blackmailing or coercing a child using private images, information or communications.</li>
        <li>Sharing links, instructions or other material intended to facilitate child exploitation.</li>
      </UL>
      <P>Claims that content is fictional, educational, humorous or consensual do not make prohibited child sexual exploitation acceptable.</P>

      <H2>4. Grooming, Harassment and Inappropriate Contact</H2>
      <P>Users must not use Nexora to manipulate, intimidate, threaten or exploit children.</P>
      <P>Prohibited conduct includes:</P>
      <UL>
        <li>Pretending to be a child, parent, guardian or trusted professional to gain a child's confidence for harmful purposes.</li>
        <li>Pressuring children to keep inappropriate interactions secret.</li>
        <li>Requesting a child's home address, school location, phone number, passwords or private photographs for exploitative purposes.</li>
        <li>Offering gifts, money, employment or other benefits in exchange for inappropriate contact or images.</li>
        <li>Repeated unwanted attention, sexual comments, intimidation or harassment.</li>
        <li>Attempting to move interactions with a child to another platform for exploitation or abuse.</li>
      </UL>
      <P>Users must maintain appropriate boundaries when interacting with minors.</P>

      <H2>5. Content Safety</H2>
      <P>All content published on Nexora must respect children's safety, dignity and rights.</P>
      <P>The following content is prohibited:</P>
      <UL>
        <li>Sexual or sexually suggestive content involving minors.</li>
        <li>Nudity or imagery that sexualizes or exploits children.</li>
        <li>Violent, abusive or degrading content targeting children.</li>
        <li>Content that encourages self-harm, dangerous challenges or harmful activities involving children.</li>
        <li>Content that exposes a child's identity, private information or location in a way that may put them at risk.</li>
        <li>Content that promotes child abuse, exploitation, trafficking or discrimination.</li>
        <li>Any material that attempts to normalize or encourage sexual activity involving children.</li>
      </UL>
      <P>Educational, medical and professional posts must be presented responsibly and must not exploit, expose or endanger minors.</P>

      <H2>6. Protection of Children's Personal Information</H2>
      <P>Nexora respects the privacy and personal information of children.</P>
      <P>Users must not publish or request a child's:</P>
      <UL>
        <li>Home address or precise location.</li>
        <li>Personal phone number or private email address.</li>
        <li>School, classroom or daily travel details where disclosure may create risk.</li>
        <li>Private photographs, videos or documents without appropriate authority.</li>
        <li>Passwords, account credentials or other confidential information.</li>
      </UL>
      <P>Nexora will handle child-safety complaints and related personal information with appropriate confidentiality and access restrictions, subject to applicable legal requirements.</P>
      <P>Users must not share identifying information about a child who is a victim, witness or subject of a sensitive incident.</P>

      <H2>7. Safety Across Nexora Features</H2>
      <P>These standards apply throughout Nexora, including:</P>
      <UL>
        <li><Strong>Social Posts and Profiles:</Strong> Users must not publish exploitative content, target minors with harmful behaviour or expose children's private information.</li>
        <li><Strong>Comments and Reactions:</Strong> Harassment, sexual remarks, threats, grooming attempts and abusive interactions involving minors are prohibited.</li>
        <li><Strong>Jobs and Internships:</Strong> Employers must provide genuine opportunities, accurate requirements and professional communication. They must not use job or internship listings to target, exploit, solicit or deceive minors.</li>
        <li><Strong>Events:</Strong> Organizers must ensure that event descriptions, activities, participation requirements and communications do not expose children to exploitation, harassment or unsafe situations.</li>
        <li><Strong>Nexon AI:</Strong> Users must not use Nexon AI to create, obtain or promote sexual content involving minors, grooming instructions, exploitation methods or other material that facilitates child abuse.</li>
      </UL>

      <H2>8. Reporting Child Safety Concerns</H2>
      <P>Users are encouraged to report suspected child exploitation, abuse, grooming, inappropriate content or other child-safety concerns.</P>
      <P>Reports may be submitted through Nexora's available reporting or support mechanism. Users may also contact:</P>
      <UL>
        <li><Strong>Child Safety Contact Email:</Strong> <a href={`mailto:${EMAIL}`} className="text-[#00A3FF] hover:underline">{EMAIL}</a></li>
        <li><Strong>Email Subject:</Strong> Nexora Child Safety Concern</li>
      </UL>
      <P>When reporting, users should provide relevant information such as:</P>
      <UL>
        <li>A description of the concern.</li>
        <li>The relevant account, post, comment, job listing or event, if known.</li>
        <li>The approximate date of the incident.</li>
        <li>Relevant links or other information that can help locate the concern.</li>
      </UL>
      <P><Strong>Do not download, forward or redistribute suspected CSAM as evidence.</Strong> Provide relevant links or identifying information instead.</P>
      <P>Reports involving an immediate risk to a child's safety should also be brought to the attention of appropriate local authorities or emergency services.</P>

      <H2>9. How Nexora Responds to Reports</H2>
      <P>Nexora will establish and maintain a process for handling child-safety reports.</P>
      <P>Depending on the nature and seriousness of the concern, the response may include:</P>
      <OL>
        <li>Receiving and recording the report securely.</li>
        <li>Assessing the urgency and potential risk to the child.</li>
        <li>Restricting access to reported content where appropriate.</li>
        <li>Reviewing the reported account or activity.</li>
        <li>Removing confirmed prohibited content.</li>
        <li>Restricting, suspending or terminating accounts involved in violations.</li>
        <li>Preserving relevant information where legally appropriate.</li>
        <li>Escalating suspected criminal activity to appropriate authorities where required by law.</li>
        <li>Taking further measures to reduce the risk of repeated harm.</li>
      </OL>
      <P>Reports involving suspected child sexual abuse or exploitation must receive priority handling.</P>
      <P>Nexora will not require a user to publicly disclose sensitive details about a child to make a report.</P>

      <H2>10. Enforcement and Account Actions</H2>
      <P>Violations of these standards may result in one or more of the following actions:</P>
      <UL>
        <li>Removal or restriction of content.</li>
        <li>Removal of access to specific platform features.</li>
        <li>Temporary account suspension.</li>
        <li>Permanent account termination.</li>
        <li>Restrictions on company, employer or event-organizer accounts.</li>
        <li>Referral to appropriate authorities where required or legally appropriate.</li>
      </UL>
      <P>Serious child sexual abuse and exploitation violations may result in immediate account termination without a prior warning.</P>
      <P>Nexora may take action based on credible information even when a report has not been submitted directly by the affected child.</P>

      <H2>11. Child Safety Point of Contact</H2>
      <P>Nexora will designate a responsible representative within {COMPANY} to handle child-safety matters and communications relating to CSAE and CSAM prevention.</P>
      <P>The designated representative must be able to:</P>
      <UL>
        <li>Receive and review child-safety concerns.</li>
        <li>Explain Nexora's child-safety standards and response procedures.</li>
        <li>Coordinate appropriate enforcement actions.</li>
        <li>Respond to relevant platform and regulatory inquiries.</li>
        <li>Coordinate with appropriate authorities where legally required.</li>
      </UL>
      <P><Strong>Official Contact:</Strong> <a href={`mailto:${EMAIL}`} className="text-[#00A3FF] hover:underline">{EMAIL}</a></P>
      <P>The company will ensure that a responsible individual is formally assigned to this role and that the contact channel is monitored.</P>

      <H2>12. Cooperation with Authorities</H2>
      <P>Nexora will cooperate with appropriate law-enforcement agencies and child-protection authorities when required by applicable law.</P>
      <P>Where legally required, Nexora will take appropriate steps to report confirmed CSAM or suspected child exploitation to the relevant authority.</P>
      <P>Nexora will handle requests for user information and records in accordance with applicable law and its Privacy Policy.</P>

      <H2>13. User Responsibilities</H2>
      <P>Every Nexora user is responsible for maintaining a safe digital environment.</P>
      <P>Users must:</P>
      <UL>
        <li>Respect children's rights, dignity and privacy.</li>
        <li>Avoid inappropriate interactions with minors.</li>
        <li>Report suspected child exploitation and abuse.</li>
        <li>Never create, request, share or promote CSAM.</li>
        <li>Follow Nexora's Terms &amp; Conditions and Community Guidelines.</li>
        <li>Cooperate with legitimate safety reviews and enforcement actions.</li>
      </UL>
      <P>Users must not retaliate against anyone who makes a genuine child-safety report.</P>

      <H2>14. Updates to These Standards</H2>
      <P>Nexora may update these Child Safety Standards to reflect changes in platform features, safety practices, applicable laws and regulatory requirements.</P>
      <P>The latest version will be made publicly accessible through Nexora's official website.</P>
      <P>Continued use of Nexora is subject to the applicable platform policies and standards.</P>

      <H2>15. Official Contact</H2>
      <UL>
        <li><Strong>Platform:</Strong> Nexora</li>
        <li><Strong>Operated by:</Strong> {COMPANY}</li>
        <li><Strong>Website:</Strong> <a href={WEBSITE} className="text-[#00A3FF] hover:underline">{WEBSITE}</a></li>
        <li><Strong>Company Website:</Strong> <a href="https://riseuptech.com.np" className="text-[#00A3FF] hover:underline">https://riseuptech.com.np</a></li>
        <li><Strong>Email:</Strong> <a href={`mailto:${EMAIL}`} className="text-[#00A3FF] hover:underline">{EMAIL}</a></li>
        <li><Strong>Child Safety Email Subject:</Strong> Nexora Child Safety Concern</li>
      </UL>

      <div className="mt-10 rounded-2xl border border-[#00A3FF]/20 bg-gradient-to-br from-[#00A3FF]/5 to-[#5AC8FA]/5 p-6 text-center">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#0077CC] mb-2">
          Our Commitment
        </p>
        <p className="text-lg font-bold text-gray-900">
          Every Child Deserves Safety, Respect and Protection.
        </p>
        <p className="mt-3 text-sm text-gray-700 max-w-xl mx-auto">
          Nexora is committed to building a digital environment where young people can learn, share
          knowledge and grow without fear of exploitation or abuse.
        </p>
        <p className="mt-3 text-sm font-semibold text-gray-900">
          Nexora — Learn Together. Respect Everyone. Grow Together.
        </p>
      </div>

      <P>
        <em>Document Status: Draft – This document must be reviewed by a qualified legal professional and supported by operational child-safety procedures before publication.</em>
      </P>
    </>
  ),
};