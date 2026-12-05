// src/data/policies/intellectualProperty.jsx
import React from 'react';
import { FiAward } from 'react-icons/fi';
import { DocHeader, H2, P, UL, Strong, COMPANY, WEBSITE, EMAIL } from './shared';

export default {
  slug: 'intellectual-property-policy',
  title: 'Intellectual Property Policy',
  icon: FiAward,
  short: 'How we handle copyright, trademarks, and other IP on Nexora.',
  content: (
    <>
      <DocHeader
        version="1.0"
        effective="5 December 2026"
        contactLabel="IP Support Contact"
        contactEmail={EMAIL}
      />

      <H2>1. Introduction</H2>
      <P>Welcome to Nexora, Nepal's all-in-one digital ecosystem.</P>
      <P>Nexora respects intellectual property rights and is committed to protecting the original work, creativity, innovations, and ownership rights of individuals, businesses, organizations, and other content creators.</P>
      <P>This Intellectual Property Policy explains how intellectual property is protected on Nexora, how users may use content available on the platform, and how intellectual property violations can be reported and addressed.</P>
      <P>This policy applies to all Nexora users, including individuals, students, creators, businesses, organizations, event organizers, and other platform participants.</P>

      <H2>2. Intellectual Property Rights</H2>
      <P>Intellectual property refers to original creations of the mind, including but not limited to:</P>
      <UL>
        <li>Copyrighted works, including articles, books, photographs, videos, graphics, music, and software.</li>
        <li>Trademarks, brand names, logos, symbols, and business identities.</li>
        <li>Patents, inventions, and technological innovations.</li>
        <li>Designs, illustrations, creative materials, and digital assets.</li>
        <li>Educational materials, research papers, presentations, and original academic content.</li>
        <li>Source code, applications, software interfaces, and other technical creations.</li>
        <li>Other legally protected intellectual property.</li>
      </UL>
      <P>Nexora recognizes the rights of intellectual property owners and expects all users to respect those rights.</P>

      <H2>3. Ownership of Nexora Platform and Its Content</H2>
      <P>Unless otherwise stated, Nexora and its original platform materials are owned by or lawfully licensed to {COMPANY}.</P>
      <P>This includes:</P>
      <UL>
        <li>Nexora's name, logo, branding, and visual identity.</li>
        <li>Platform design, user interface, and original graphical elements.</li>
        <li>Software, source code, architecture, and technical infrastructure.</li>
        <li>Original platform documentation and promotional materials.</li>
        <li>Proprietary features, tools, and platform-related assets.</li>
      </UL>
      <P>No individual or organization may copy, reproduce, modify, distribute, commercially exploit, or claim ownership of Nexora's intellectual property without prior written permission from the appropriate rights holder, except where permitted by applicable law.</P>

      <H2>4. Ownership of User-Generated Content</H2>
      <P>Users retain ownership of the original content they create and publish on Nexora, subject to applicable laws and third-party rights.</P>
      <P>This may include:</P>
      <UL>
        <li>Posts, articles, and written materials.</li>
        <li>Photographs, videos, and creative media.</li>
        <li>Educational content and learning materials.</li>
        <li>Projects, presentations, and research work.</li>
        <li>Business materials and original designs.</li>
        <li>Other content independently created by users.</li>
      </UL>
      <P>Nexora does not automatically become the owner of user-generated content simply because it is uploaded or published on the platform.</P>
      <P>Users are responsible for ensuring that they have the necessary rights, permissions, and legal authority to upload and share their content.</P>

      <H2>5. License Granted to Nexora</H2>
      <P>By uploading, publishing, or sharing content on Nexora, users grant Nexora a non-exclusive, worldwide, royalty-free license to host, store, reproduce, display, distribute, transmit, and technically adapt that content solely as reasonably necessary to operate, maintain, secure, improve, and provide the platform's services.</P>
      <P>This license includes activities such as:</P>
      <UL>
        <li>Displaying content in feeds, profiles, and relevant platform sections.</li>
        <li>Making content accessible to the intended audience according to user privacy settings.</li>
        <li>Generating thumbnails, previews, and optimized media formats.</li>
        <li>Backing up and storing content for service continuity.</li>
        <li>Enabling sharing and other features selected by the user.</li>
      </UL>
      <P>This license does not transfer ownership of the content to Nexora.</P>
      <P>The license generally continues while the content remains on the platform and for a reasonable technical period afterward where necessary for backups, security, legal compliance, or dispute resolution.</P>

      <H2>6. Prohibited Intellectual Property Violations</H2>
      <P>Users must not:</P>
      <UL>
        <li>Upload or distribute copyrighted content without authorization or a valid legal basis.</li>
        <li>Copy another person's photographs, videos, articles, graphics, or creative work and claim them as their own.</li>
        <li>Use another organization's trademark or logo in a misleading or unauthorized manner.</li>
        <li>Distribute pirated software, applications, books, or other protected materials.</li>
        <li>Share stolen source code, proprietary documents, or confidential business materials.</li>
        <li>Reproduce or commercially exploit Nexora's protected assets without authorization.</li>
        <li>Impersonate creators, businesses, brands, or intellectual property owners.</li>
        <li>Remove copyright notices, ownership information, or attribution without permission.</li>
        <li>Use Nexora to facilitate the unauthorized sale or distribution of protected intellectual property.</li>
      </UL>

      <H2>7. Copyright and Trademark Complaints</H2>
      <P>Nexora provides a reporting mechanism for individuals and organizations who believe their intellectual property rights have been violated on the platform.</P>
      <P>Rights holders or their authorized representatives may submit a complaint through Nexora's reporting system or the official contact channels provided by Riseup-Tech.</P>
      <P>A complaint should include:</P>
      <UL>
        <li>The complainant's full name and contact information.</li>
        <li>Identification of the copyrighted work, trademark, or other protected material.</li>
        <li>The specific Nexora content or account allegedly violating the rights.</li>
        <li>The URL or relevant location of the reported material, where available.</li>
        <li>An explanation of the alleged infringement.</li>
        <li>Evidence of ownership or authorization to represent the rights holder.</li>
        <li>A statement confirming that the information provided is accurate and submitted in good faith.</li>
      </UL>
      <P>Nexora may request additional information or documentation before taking action.</P>

      <H2>8. Review and Enforcement Process</H2>
      <P>After receiving an intellectual property complaint, Nexora may:</P>
      <UL>
        <li>Review the submitted complaint and supporting information.</li>
        <li>Request additional evidence or clarification.</li>
        <li>Temporarily restrict access to the reported content when appropriate.</li>
        <li>Notify the affected user when appropriate.</li>
        <li>Evaluate any response or counter-notice submitted by the user.</li>
        <li>Restore, restrict, or permanently remove the content based on the findings and applicable law.</li>
      </UL>
      <P>Nexora may also take action independently when it identifies potential intellectual property violations.</P>

      <H2>9. Repeat Infringers</H2>
      <P>Nexora does not permit repeated or deliberate intellectual property violations.</P>
      <P>Depending on the seriousness, frequency, and circumstances of the violation, Nexora may:</P>
      <UL>
        <li>Issue warnings.</li>
        <li>Remove or restrict reported content.</li>
        <li>Temporarily suspend account privileges.</li>
        <li>Restrict access to specific platform features.</li>
        <li>Permanently suspend or terminate accounts.</li>
        <li>Take further action where required by applicable law.</li>
      </UL>
      <P>Serious violations may result in immediate action without prior warning where appropriate.</P>

      <H2>10. Counter-Notices and Disputes</H2>
      <P>If a user believes their content was incorrectly reported, restricted, or removed, they may contact Nexora through the official reporting or support channels.</P>
      <P>The user should provide:</P>
      <UL>
        <li>Their account information.</li>
        <li>Identification of the affected content.</li>
        <li>An explanation of why the action was incorrect.</li>
        <li>Relevant ownership, licensing, or authorization evidence.</li>
      </UL>
      <P>Nexora may review the response and reconsider its decision where appropriate.</P>
      <P>Submission of a counter-notice does not guarantee restoration of the content.</P>

      <H2>11. Third-Party Content and Services</H2>
      <P>Nexora may contain links, integrations, embedded materials, or references to third-party websites, services, applications, and content.</P>
      <P>Such materials may be owned by their respective creators or rights holders.</P>
      <P>Nexora does not claim ownership of third-party intellectual property merely because it is accessible through the platform.</P>
      <P>Users must comply with the applicable intellectual property terms and licenses when accessing or using third-party materials.</P>

      <H2>12. Educational and Creative Content</H2>
      <P>Nexora supports learning, research, innovation, and creativity.</P>
      <P>Students, educators, researchers, and creators are encouraged to share their original work and educational materials.</P>
      <P>However, educational or non-commercial purposes do not automatically authorize the use of copyrighted materials.</P>
      <P>Users must obtain appropriate permissions or rely on a valid legal exception, where applicable, before using third-party protected content.</P>
      <P>Proper attribution should be provided whenever required by the applicable license or law.</P>

      <H2>13. Reporting False or Misleading Claims</H2>
      <P>Users must not submit false, misleading, fraudulent, or abusive intellectual property complaints.</P>
      <P>Knowingly submitting false claims may result in restrictions or other action against the responsible account, subject to applicable law.</P>
      <P>Nexora reserves the right to reject complaints that lack sufficient information or appear to be submitted in bad faith.</P>

      <H2>14. Policy Updates</H2>
      <P>Nexora may update this Intellectual Property Policy from time to time to reflect changes in platform features, business operations, applicable laws, or intellectual property practices.</P>
      <P>Updated versions will be published on the official Nexora platform.</P>
      <P>Continued use of Nexora after an updated policy becomes effective constitutes acknowledgment of the updated policy, subject to applicable law.</P>

      <H2>15. Contact Information</H2>
      <P>For intellectual property complaints, copyright concerns, trademark issues, or other questions regarding this policy, please contact:</P>
      <UL>
        <li><Strong>Nexora – Intellectual Property Support</Strong></li>
        <li><Strong>Company:</Strong> {COMPANY}</li>
        <li><Strong>Email:</Strong> <a href={`mailto:${EMAIL}`} className="text-[#00A3FF] hover:underline">{EMAIL}</a></li>
        <li><Strong>Website:</Strong> <a href="https://www.riseuptech.com.np" className="text-[#00A3FF] hover:underline">https://www.riseuptech.com.np</a></li>
        <li><Strong>Platform:</Strong> Nexora</li>
      </UL>

      <H2>16. Legal Disclaimer</H2>
      <P>This policy is intended to establish Nexora's intellectual property standards and procedures. It does not replace applicable copyright, trademark, patent, or other intellectual property laws.</P>
      <P>All intellectual property matters will be handled in accordance with applicable laws and regulations.</P>

      <div className="mt-10 rounded-2xl border border-[#00A3FF]/20 bg-gradient-to-br from-[#00A3FF]/5 to-[#5AC8FA]/5 p-6 text-center">
        <p className="text-sm text-gray-700 max-w-xl mx-auto">
          Nexora respects the original work, creativity, and ownership rights of individuals,
          businesses, organizations, and content creators.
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