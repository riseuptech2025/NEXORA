// src/data/policies/accountDeletion.jsx
import React from 'react';
import { FiTrash2 } from 'react-icons/fi';
import { DocHeader, H2, H3, P, UL, OL, Strong, COMPANY, WEBSITE, EMAIL } from './shared';

export default {
  slug: 'account-deletion-policy',
  title: 'Account Deletion Policy',
  icon: FiTrash2,
  short: 'How to delete your account and what happens to your data afterwards.',
  content: (
    <>
      <DocHeader
        code="NXR-ACC-DEL-001"
        version="1.0"
        effective="Date of Publication"
        contactLabel="Account Deletion Contact"
        contactEmail={EMAIL}
      />

      <H2>1. Introduction</H2>
      <P>Nexora respects every user's right to control their personal information and account.</P>
      <P>This Account Deletion Policy explains how users can request permanent deletion of their Nexora accounts and associated personal information.</P>
      <P>This policy applies to all Nexora users, including individual users, company accounts, employers, event organizers and other registered account holders.</P>
      <P>Nexora is operated by {COMPANY}.</P>

      <H2>2. Your Right to Delete Your Account</H2>
      <P>Users have the right to request permanent deletion of their Nexora accounts.</P>
      <P>Account deletion is permanent and may result in the loss of access to:</P>
      <UL>
        <li>User profiles and account information.</li>
        <li>Personal details associated with the account.</li>
        <li>Social posts and educational content published through the account.</li>
        <li>Comments, likes and other account-associated interactions.</li>
        <li>Saved jobs and internship information.</li>
        <li>Job and internship applications associated with the account.</li>
        <li>Events created or managed through the account.</li>
        <li>Nexon AI interaction history associated with the account, where stored.</li>
        <li>Other personal information associated with the account, subject to lawful retention requirements.</li>
      </UL>
      <P>Deleting an account is different from logging out, temporarily disabling an account or uninstalling the Nexora application.</P>

      <H2>3. How to Request Account Deletion</H2>
      <P>Users can request account deletion through either of the following methods.</P>

      <H3>Method 1: Through the Nexora Application</H3>
      <OL>
        <li>Open the Nexora application.</li>
        <li>Sign in to your account.</li>
        <li>Navigate to your Profile or Account Settings.</li>
        <li>Open the Account or Privacy Settings section.</li>
        <li>Select <Strong>Delete Account</Strong>.</li>
        <li>Review the deletion information and consequences.</li>
        <li>Complete the required identity confirmation.</li>
        <li>Submit your deletion request.</li>
      </OL>

      <H3>Method 2: Through the Official Website</H3>
      <P>Users who cannot access the Nexora application can request deletion through the official website.</P>
      <P><Strong>Account Deletion Website:</Strong><br />
        <a href="https://nexora.riseuptech.com.np/account-deletion" className="text-[#00A3FF] hover:underline">
          https://nexora.riseuptech.com.np/account-deletion
        </a>
      </P>
      <P>The deletion webpage will provide a method to submit an account deletion request without requiring the user to reinstall the application.</P>

      <H3>Method 3: Through Email</H3>
      <P>Users may also contact Nexora directly.</P>
      <UL>
        <li><Strong>Email:</Strong> <a href={`mailto:${EMAIL}`} className="text-[#00A3FF] hover:underline">{EMAIL}</a></li>
        <li><Strong>Subject:</Strong> Nexora Account Deletion Request</li>
      </UL>
      <P>The request should include the registered email address or username associated with the account.</P>
      <P>Users should not send passwords, verification codes or other login credentials through email.</P>

      <H2>4. Identity Verification</H2>
      <P>To protect accounts against unauthorized deletion, Nexora may request reasonable verification that the person submitting the request owns or is authorized to manage the account.</P>
      <P>Verification may include:</P>
      <UL>
        <li>Confirmation through the registered email address.</li>
        <li>An appropriate account authentication process.</li>
        <li>Additional reasonable verification for company or organization accounts.</li>
      </UL>
      <P>Nexora will not request a user's password through email.</P>

      <H2>5. What Happens After a Deletion Request?</H2>
      <P>After receiving a valid deletion request:</P>
      <OL>
        <li>Nexora will acknowledge the request through an appropriate communication channel.</li>
        <li>The request will be reviewed and verified.</li>
        <li>The account will be scheduled for permanent deletion.</li>
        <li>Associated personal information will be deleted or anonymized, subject to applicable legal exceptions.</li>
        <li>The user will be informed when the deletion process is completed, where a contact method is available.</li>
      </OL>
      <P>A temporary account restriction or deactivation alone does not constitute completed account deletion.</P>
      <P><Strong>Processing Time:</Strong> Nexora will aim to complete verified account deletion requests within 30 days, unless additional time is reasonably necessary or applicable law requires a different process. If additional time is needed, the user will be informed of the reason and expected timeframe.</P>

      <H2>6. Information That May Be Retained</H2>
      <P>In limited circumstances, Nexora may retain certain information after an account deletion request where necessary and legally permitted.</P>
      <P>Examples may include:</P>
      <UL>
        <li>Records required to comply with applicable laws or lawful government requests.</li>
        <li>Information necessary to investigate security incidents, fraud or abuse.</li>
        <li>Records required to establish, exercise or defend legal claims.</li>
        <li>Information that must be retained for legitimate legal or regulatory obligations.</li>
      </UL>
      <P>Any retained information will be limited to what is reasonably necessary for the relevant purpose and handled in accordance with applicable privacy requirements.</P>
      <P>Retaining limited information does not mean that Nexora will continue operating the deleted account.</P>

      <H2>7. Public Content and Interactions</H2>
      <P>Deleting an account may affect content and interactions associated with the user's account.</P>
      <P>Nexora will process account-associated personal information and content for deletion or anonymization as appropriate.</P>
      <P>Some information may remain visible or retained where it is legally necessary or where it has been independently shared, quoted or otherwise reproduced by another user or third party.</P>
      <P>Nexora cannot guarantee the removal of copies independently downloaded, captured or redistributed outside its control.</P>

      <H2>8. Company, Employer and Event Organizer Accounts</H2>
      <P>Users operating company, employer or event organizer accounts should understand that deleting an account may affect access to:</P>
      <UL>
        <li>Published job opportunities.</li>
        <li>Internship listings.</li>
        <li>Job and internship applications.</li>
        <li>Created or managed events.</li>
        <li>Associated organization profile information.</li>
      </UL>
      <P>Where an account represents an organization, the authorized representative should ensure that the organization has made appropriate arrangements before submitting a deletion request.</P>
      <P>Nexora may request confirmation of authority to delete an organization-managed account.</P>

      <H2>9. Deletion Requests for Minors</H2>
      <P>Nexora allows users aged 12 and above, subject to its age requirements and applicable legal safeguards.</P>
      <P>A minor may request account deletion. Where required by applicable law, Nexora may involve a parent or legal guardian to verify or process the request.</P>
      <P>Nexora will handle requests involving minors with particular care and protect their personal information during the process.</P>

      <H2>10. Can an Account Be Recovered?</H2>
      <P>Once permanent account deletion has been completed, the account may not be recoverable.</P>
      <P>Users may lose access to their previous profile, content, applications, saved information and other account-associated data.</P>
      <P>If users wish to use Nexora again, they may need to create a new account, subject to the platform's registration requirements.</P>
      <P>Nexora does not guarantee restoration of previously deleted information.</P>

      <H2>11. Deleting the Application Is Not Account Deletion</H2>
      <P>Uninstalling Nexora from a mobile device does not automatically delete the user's account or associated information.</P>
      <P>Users must submit an account deletion request through the application, official deletion webpage or authorized email channel.</P>

      <H2>12. Privacy and Data Protection</H2>
      <P>Account deletion requests will be handled in accordance with Nexora's Privacy Policy and applicable laws of Nepal, including the Privacy Act, 2075.</P>
      <P>Nexora will take appropriate measures to protect personal information during the deletion process and limit access to information retained for legitimate purposes.</P>

      <H2>13. Changes to This Policy</H2>
      <P>Nexora may update this policy to reflect changes in its services, technical procedures, legal requirements or data protection practices.</P>
      <P>The latest version will be available on Nexora's official website.</P>

      <H2>14. Contact Information</H2>
      <P>For account deletion requests and related questions:</P>
      <UL>
        <li><Strong>Platform:</Strong> Nexora</li>
        <li><Strong>Operated by:</Strong> {COMPANY}</li>
        <li><Strong>Website:</Strong> <a href={WEBSITE} className="text-[#00A3FF] hover:underline">{WEBSITE}</a></li>
        <li><Strong>Company Website:</Strong> <a href="https://riseuptech.com.np" className="text-[#00A3FF] hover:underline">https://riseuptech.com.np</a></li>
        <li><Strong>Email:</Strong> <a href={`mailto:${EMAIL}`} className="text-[#00A3FF] hover:underline">{EMAIL}</a></li>
        <li><Strong>Email Subject:</Strong> Nexora Account Deletion Request</li>
      </UL>

      <div className="mt-10 rounded-2xl border border-[#00A3FF]/20 bg-gradient-to-br from-[#00A3FF]/5 to-[#5AC8FA]/5 p-6 text-center">
        <p className="text-lg font-bold text-gray-900">
          Your Account. Your Data. Your Choice.
        </p>
        <p className="mt-3 text-sm text-gray-700 max-w-xl mx-auto">
          Nexora respects your decision to leave the platform and is committed to providing a
          transparent and accessible account deletion process.
        </p>
        <p className="mt-3 text-sm font-semibold text-gray-900">
          Nexora — Learn Together. Respect Everyone. Grow Together.
        </p>
      </div>

      <P>
        <em>Document Status: Draft – Subject to Legal Review and Technical Implementation.</em>
      </P>
    </>
  ),
};