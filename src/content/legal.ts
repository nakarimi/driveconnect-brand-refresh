// Source: DriverConnect legal Google Doc.
export type LegalSection = { id: string; heading: string; paragraphs: string[] };
export type LegalDoc = { title: string; sections: LegalSection[] };
export const legal: Record<"terms" | "privacy" | "disclaimer", LegalDoc> = {
 "terms": {
  "title": "Terms of Service and Acceptable Use Policy",
  "sections": [
   {
    "id": "s-1",
    "heading": "1. Introduction",
    "paragraphs": [
     "Welcome to DriverConnect.",
     "DriverConnect is an online platform that helps adults discover driving instructors and accompanying drivers, view availability and communicate through one-to-one messages.",
     "These Terms of Service and Acceptable Use Policy (\"Terms\") govern your access to and use of DriverConnect.",
     "The service is operated by DriverConnect. Contact: support@driverconnectapp.com.",
     "By creating an account or using DriverConnect, you agree to these Terms. If you do not agree, you must not use the platform.",
     "You must be at least 18 years old to register. A learner permit held by someone under 18 does not make them eligible. DriverConnect does not check age against an identity document. You confirm that you are 18 or older."
    ]
   },
   {
    "id": "s-2",
    "heading": "2. Role of DriverConnect",
    "paragraphs": [
     "DriverConnect operates as an intermediary marketplace. It connects three kinds of adult users: learners, driving instructors and accompanying drivers.",
     "Unless expressly stated otherwise:",
     "DriverConnect does not itself provide driving lessons, supervised practice or driving instruction.",
     "DriverConnect does not employ instructors or accompanying drivers and does not supervise meetings or journeys.",
     "DriverConnect provides profiles, availability information and one-to-one messaging.",
     "DriverConnect does not currently process payments, hold deposits or collect lesson or practice fees through the platform.",
     "Lessons, practice sessions and related arrangements are agreed directly between users, outside DriverConnect's control.",
     "Displayed availability is not a confirmed booking.",
     "An account, a profile photograph, a vehicle registration number, a rating or an email check is not proof of identity, qualifications, Road Safety Authority approval, insurance or good character.",
     "Users remain responsible for checking relevant information and for their own decisions, including decisions to message someone, share an address, meet in person, get into a vehicle or pay money."
    ]
   },
   {
    "id": "s-2a",
    "heading": "2A. This version of the service",
    "paragraphs": [
     "This section describes the current version. By creating an account or continuing to use DriverConnect, you accept these limits. They are part of the service you are choosing to use. They are not a promise that a later version will add checks, encryption, blocking or a staffed review desk.",
     "Email only. DriverConnect checks that you can open an email address. It does not check identity documents, age, RSA approval, ADI registration, a full licence, insurance, driving history or trustworthiness. Words on an onboarding screen, including \"RSA-approved\" or \"trusted\", describe the sort of person the service is aimed at. They are not a check DriverConnect has carried out. You must not rely on them. Checking the other person is your responsibility.",
     "Profiles can be seen without an account. In this version, discover profiles can be opened without logging in. A profile may include the street address, Eircode, age, gender and vehicle registration number you saved and, for a learner, theory-test information you saved. DriverConnect does not, in this version, hide those fields or require an account before they are shown. If you do not want a stranger to see a detail, do not enter it.",
     "Age is what you type. You must be 18 or older. A learner permit at 17 does not make you eligible. This version does not check an identity document or your age. You are responsible for staying off the service if you are under 18.",
     "Chat is stored as ordinary text. Messages are not end-to-end encrypted. This version does not include encryption of that kind. Do not send anything in chat that you would not want stored on the server in readable form.",
     "There is no block control. This version has no button to block or mute another user. To stop contact, stop replying. You may also ask for account deletion under the Privacy Policy.",
     "A report is a saved note. The report control stores a reason on that message. In this version that is the whole feature. Sending a report does not email staff, open a case, or suspend the other person. DriverConnect does not undertake, in this version, to watch reports, reply, or remove someone because a report was sent. If you are in danger, or you believe a crime has occurred, contact An Garda Síochána yourself. In an emergency in Ireland, call 112 or 999.",
     "Sign-up and login can be refused by an automatic check. Google reCAPTCHA Enterprise may block an attempt when its score is low. This version does not include a review of blocked attempts. Writing to support does not require DriverConnect to let the attempt through."
    ]
   },
   {
    "id": "s-3",
    "heading": "3. Account registration",
    "paragraphs": [
     "You must provide accurate and current information when creating your account.",
     "You must not:",
     "Create an account using false information.",
     "Impersonate another person or organisation.",
     "Use another person's email address without authorisation.",
     "Create accounts for fraudulent or deceptive purposes.",
     "Share, sell or transfer your account to another person.",
     "Attempt to access another user's account.",
     "Misrepresent your identity, qualifications, professional status or experience.",
     "You are responsible for maintaining the security of your account credentials and for notifying DriverConnect if you suspect unauthorized access.",
     "DriverConnect currently uses email verification. Email verification confirms access to an email address; it does not verify a person's identity, professional qualifications, driving-instructor authorisation, insurance or background."
    ]
   },
   {
    "id": "s-4",
    "heading": "4. Instructor responsibilities",
    "paragraphs": [
     "Instructors using DriverConnect must:",
     "Provide accurate profile information and availability.",
     "Hold the qualifications, licences, authorisations and insurance required by applicable law.",
     "Comply with relevant Irish or other applicable driving-instruction regulations.",
     "Describe their services and experience honestly.",
     "Communicate relevant lesson prices, cancellation terms and arrangements clearly.",
     "Respect learners' privacy, dignity and personal boundaries.",
     "Correct information that becomes inaccurate or misleading.",
     "Avoid offering services they are not legally authorised to provide.",
     "Do not describe yourself as RSA-approved, ADI-registered or insured unless that is true and you can show it if asked.",
     "DriverConnect does not independently verify instructor qualifications merely because an account has been registered or an email address has been verified."
    ]
   },
   {
    "id": "s-4a",
    "heading": "4A. Accompanying drivers",
    "paragraphs": [
     "An accompanying driver profile is not a driving-instructor profile.",
     "Accompanying drivers use DriverConnect to offer supervised practice support. They must not provide, or charge for, professional driving instruction unless they are legally authorised to do so.",
     "Accompanying drivers must:",
     "Meet the legal requirements to accompany a learner driver in Ireland or in the country where the session takes place, including the required full licence and the minimum period that licence must have been held.",
     "Use a vehicle that is legally insured for a learner driver, and tell the learner whose vehicle will be used.",
     "Follow road-traffic rules that apply to learner drivers, including required plates and supervision.",
     "Describe experience honestly and not claim to be an instructor, an RSA-approved instructor or a representative of DriverConnect.",
     "DriverConnect does not check licences, insurance, driving history or identity for accompanying drivers."
    ]
   },
   {
    "id": "s-5",
    "heading": "5. Learner responsibilities",
    "paragraphs": [
     "Learners must use DriverConnect lawfully and respectfully.",
     "Before arranging a lesson, learners should independently verify the instructor's identity, relevant qualifications, authorisation and insurance.",
     "Before arranging practice with an accompanying driver, learners should independently confirm that the person may legally accompany a learner, that the vehicle is insured for that use, and that the session is practice support rather than paid professional instruction.",
     "Learners should confirm the date, time, meeting place, price if any, duration, whose vehicle will be used and cancellation arrangements directly with the other person.",
     "Learners must not assume that an available time, profile, message, rating or email verification guarantees that another user is genuine, qualified, insured, trustworthy or available.",
     "Learners choose whether to share a precise address, meet, enter a vehicle or pay. Those choices are the learner's own risk."
    ]
   },
   {
    "id": "s-6",
    "heading": "6. Acceptable use",
    "paragraphs": [
     "DriverConnect may be used only for legitimate purposes related to finding, offering or arranging driving instruction.",
     "You must not use DriverConnect to:",
     "Commit, facilitate or encourage fraud, theft, identity theft or other unlawful activity.",
     "Impersonate an instructor, learner, business, government body or DriverConnect representative.",
     "Create fake instructor profiles, false credentials, fabricated reviews or misleading testimonials.",
     "Send phishing messages, deceptive links, malicious attachments or requests for passwords and authentication codes.",
     "Solicit money through fraudulent claims or misleading payment requests.",
     "Send spam, unsolicited bulk messages or repeated unwanted contact.",
     "Harass, threaten, intimidate, stalk, discriminate against or exploit other users.",
     "Send unsolicited sexual content, sexual harassment or non-consensual intimate material.",
     "Share another person's private information without an appropriate lawful basis or required permission.",
     "Infringe intellectual property, confidentiality or other third-party rights.",
     "Use DriverConnect to facilitate violence, exploitation, blackmail or criminal activity.",
     "Attempt unauthorized access to DriverConnect systems or other users' information.",
     "Interfere with platform security, availability or normal operation.",
     "Scrape, collect or use personal data from the platform in ways prohibited by law or these Terms."
    ]
   },
   {
    "id": "s-7",
    "heading": "7. Fraud prevention and suspicious messages",
    "paragraphs": [
     "Users must remain alert when communicating with people they have not met.",
     "Prohibited or suspicious conduct includes:",
     "Claiming to be a qualified instructor without the required qualifications.",
     "Pretending to represent DriverConnect, a bank or a public authority.",
     "Requesting advance payments through deceptive claims or pressure tactics.",
     "Asking for passwords, one-time verification codes, banking credentials or unnecessary identity documents.",
     "Directing users to fake websites or malicious links.",
     "Asking users to install unfamiliar applications or grant remote access to their devices.",
     "Making threats, blackmailing users or demanding money through deception.",
     "Using driving lessons or practice sessions as a pretext for unrelated fraudulent activities.",
     "Asking to continue on WhatsApp, SMS, email, social media or another app in order to avoid a report or to pressure a payment.",
     "Never share your password, one-time authentication code, PPS number, bank login, card details or copies of identity documents with another user.",
     "Independently verify the identity of the person you are dealing with before sharing a home address, meeting, entering a vehicle or making any payment.",
     "If you suspect a scam, stop communicating where appropriate, preserve relevant evidence and report the matter to support@driverconnectapp.com or with the in-app message report control.",
     "If you believe a crime has occurred, contact the appropriate authorities, including An Garda Síochána. In an emergency in Ireland, call 112 or 999."
    ]
   },
   {
    "id": "s-7a",
    "heading": "7A. Meetings, vehicles, addresses and your own risk",
    "paragraphs": [
     "DriverConnect does not track your phone's live location. Location in the app is address and area information that users type, including street lines, town, county, country and Eircode.",
     "You decide what address to put on your profile and in messages. Do not publish a home address, workplace address or Eircode unless you accept that other users may see it and that a stranger could use it to find you.",
     "Meeting another user, sharing a car, or letting someone collect you from home is an in-person risk that DriverConnect does not supervise. You should:",
     "Prefer a public meeting place until you are satisfied the other person is genuine.",
     "Tell a trusted person where you are going, who you are meeting and when you expect to be back.",
     "Check the vehicle, insurance and the other person's licence yourself.",
     "Refuse a session, leave, or stop messaging if you feel unsafe. You do not need DriverConnect's permission to do that.",
     "Not send money, gift cards, cryptocurrency or a Revolut, bank or cash transfer because of pressure, a story about fees, or a request to move the conversation off DriverConnect.",
     "Payments and meetings arranged between users are at the users' own risk. DriverConnect is not a party to those arrangements, does not hold money in escrow and does not insure lessons, practice sessions, vehicles or users.",
     "Nothing in this section removes a liability that Irish or EU law does not allow DriverConnect to exclude."
    ]
   },
   {
    "id": "s-8",
    "heading": "8. Messaging and user-generated content",
    "paragraphs": [
     "Users are responsible for the content they send, upload or share.",
     "One-to-one chat is private between the participants only in the sense that other ordinary users are not intended to read it. Messages are stored on DriverConnect's servers in readable form. They are not end-to-end encrypted. Authorised personnel can access them when needed for support, a report, security, enforcement of these Terms or a legal obligation.",
     "DriverConnect blocks many messages that contain links. That filter is not a guarantee. It can miss disguised addresses, and it does not stop phone numbers, payment requests, threats or scam text that contains no link.",
     "This version does not provide a block button. If you do not want further contact, stop replying. Section 2A explains the report control.",
     "Messages must not contain unlawful content, threats, harassment, fraudulent requests, malicious links or other prohibited material.",
     "A report stores a reason on the message. In this version it does not remove the sender or recover money or data you have already shared.",
     "DriverConnect does not undertake to detect every harmful message, image or fraudulent request."
    ]
   },
   {
    "id": "s-9",
    "heading": "9. Reporting and moderation",
    "paragraphs": [
     "You may email support@driverconnectapp.com or use the report control on a message. As section 2A says, the in-app control only stores a reason. It does not create a case, email staff or suspend the other account. DriverConnect does not undertake, in this version, to monitor or answer reports.",
     "A notice about illegal content should describe the profile or message, explain why you believe it is illegal, and include a way to contact you. Coimisiún na Meán is the Irish Digital Services Coordinator.",
     "This version does not include a staffed moderation desk or a promised review time.",
     "If DriverConnect later chooses to act, it may:",
     "Review the report and request additional information.",
     "Remove or restrict content where lawful and appropriate.",
     "Issue a warning.",
     "Restrict messaging or other account features.",
     "Temporarily suspend an account.",
     "Terminate an account for serious or repeated violations.",
     "Preserve relevant information where there is a lawful basis.",
     "Refer a matter to an appropriate authority where legally required or otherwise lawful.",
     "This version does not include a promise to assess a report, a response time or a particular outcome.",
     "Where applicable law requires a reasoned explanation, complaint mechanism or other form of redress for a restriction or moderation decision, DriverConnect will provide the required process."
    ]
   },
   {
    "id": "s-10",
    "heading": "10. Account suspension and termination",
    "paragraphs": [
     "DriverConnect may restrict, suspend or terminate an account where reasonably necessary to enforce these Terms, address credible safety risks, investigate suspected abuse or comply with law.",
     "Where appropriate and legally permissible, DriverConnect will inform the affected user of significant restrictions and explain how to raise an objection.",
     "Users may stop using DriverConnect at any time and request account deletion as described in the Privacy Policy.",
     "Account termination does not automatically erase all information held by DriverConnect. Personal data will be handled under the Privacy Policy and applicable data protection law."
    ]
   },
   {
    "id": "s-11",
    "heading": "11. Independent arrangements and disputes",
    "paragraphs": [
     "Driving lessons and practice sessions are arranged directly between users unless DriverConnect expressly states otherwise.",
     "Users are responsible for agreeing arrangements and for resolving disputes about price, cancellation, conduct, vehicles, insurance and sessions they arranged themselves.",
     "DriverConnect does not guarantee the quality, safety, legality, availability or performance of independently arranged lessons or practice.",
     "Users use profiles, messages, addresses and off-platform payments at their own risk in relation to other users' conduct. This does not exclude any rights or remedies that users have under applicable law, and it does not apply to liability that cannot legally be limited."
    ]
   },
   {
    "id": "s-12",
    "heading": "12. Intellectual property",
    "paragraphs": [
     "DriverConnect's software, branding, design and original platform materials may be protected by intellectual property laws.",
     "Users must not copy, distribute or commercially exploit protected material without permission or a lawful basis.",
     "Users retain rights they hold in content they submit. By submitting content, users grant DriverConnect a limited, non-exclusive permission to host, display and process it as reasonably necessary to operate the service, address reports and enforce these Terms, subject to applicable law and the Privacy Policy."
    ]
   },
   {
    "id": "s-13",
    "heading": "13. Availability and changes",
    "paragraphs": [
     "DriverConnect aims to provide a useful and secure service but does not guarantee uninterrupted operation, error-free functionality or permanent availability of every feature.",
     "We may change, suspend or discontinue features for legitimate operational, security, legal or business reasons.",
     "We will communicate material changes to these Terms as required by applicable law and obtain any necessary agreement or consent."
    ]
   },
   {
    "id": "s-14",
    "heading": "14. Liability and statutory rights",
    "paragraphs": [
     "Nothing in these Terms excludes or limits liability where exclusion or limitation is prohibited by law.",
     "Nothing in these Terms removes mandatory consumer rights, data protection rights or remedies for fraud.",
     "Subject to applicable law, DriverConnect is not responsible for independent user conduct, inaccurate user-provided information or the performance of agreements arranged independently between users, except to the extent DriverConnect is legally responsible."
    ]
   },
   {
    "id": "s-15",
    "heading": "15. Governing law",
    "paragraphs": [
     "These Terms are governed by Irish law, subject to mandatory protections and jurisdictional rights available under applicable EU and national law.",
     "Nothing in this section deprives a consumer of mandatory rights that cannot lawfully be excluded."
    ]
   }
  ]
 },
 "privacy": {
  "title": "GDPR Privacy Policy",
  "sections": [
   {
    "id": "s-1",
    "heading": "1. Introduction",
    "paragraphs": [
     "This Privacy Policy explains how DriverConnect collects, uses, stores, shares and protects personal data when users register, maintain profiles, discover other users, exchange one-to-one messages or contact support.",
     "DriverConnect processes personal data in accordance with the EU General Data Protection Regulation (GDPR), the Irish Data Protection Act 2018 and other applicable data protection legislation."
    ]
   },
   {
    "id": "s-2",
    "heading": "2. Who controls your personal data?",
    "paragraphs": [
     "The data controller is DriverConnect.",
     "Privacy contact: support@driverconnectapp.com."
    ]
   },
   {
    "id": "s-3",
    "heading": "3. Personal data we collect",
    "paragraphs": [
     "Depending on how you use DriverConnect, we process the following information.",
     "3.1 Account information",
     "Full name.",
     "Email address.",
     "Phone number, if you provide one.",
     "A password, stored only as a cryptographic hash, plus short-lived verification and password-reset tokens.",
     "Account role: learner, instructor, accompanying driver, or a combination you set up.",
     "Account identifiers, email-verified status and account timestamps.",
     "3.2 Profile information",
     "Profile photograph, if you upload one.",
     "Business name, biography or about text, gender and age, if you provide them.",
     "For learners: transmission preference, hourly budget, experience level, lesson count, test count, last theory-test date and preferred times.",
     "For instructors and accompanying drivers: hourly rate, years of experience, transmission, availability, driving categories, car model and vehicle registration number, if provided.",
     "Ratings and review counts stored on a profile, where that feature is shown. A number on a profile is not an independent background check.",
     "3.3 Location and availability",
     "DriverConnect does not collect live GPS from your phone.",
     "Users may enter a location label, address line 1, address line 2, town or city, county, country and Eircode, plus availability or preferred times.",
     "Those fields can be returned with discover profiles. Treat a street address and Eircode as information other people may see. Do not enter a precise home address if you do not want it used to find you.",
     "3.4 Messages and support communications",
     "One-to-one messages, stored as readable text, with sender and time.",
     "A report reason, if you report a message.",
     "Emails you send to support.",
     "Information needed to investigate complaints or security incidents.",
     "3.5 Technical and security information",
     "IP addresses, device or app information, security logs and access records where the app or its providers collect them.",
     "Google reCAPTCHA Enterprise data used on sign-up and login, including the check result. A score below the configured threshold can block that sign-up or login attempt. This is a security check, not a decision about your driving ability. This version does not include a review of blocked attempts."
    ]
   },
   {
    "id": "s-4",
    "heading": "4. Why we process personal data",
    "paragraphs": [
     "DriverConnect processes personal data for the following purposes under Article 6 GDPR.",
     "Account creation and administration. Purpose: to register you and run your account. Legal basis: steps before a contract and performance of the contract.",
     "Profiles, discovery and availability. Purpose: to show profiles you choose to publish so learners, instructors and accompanying drivers can find each other. Legal basis: performance of the contract. Publishing a precise street address or vehicle registration number is not required for an account to exist. If you add those fields, you do so because you want other users to be able to see them.",
     "Messaging. Purpose: to deliver one-to-one messages and store them so the conversation remains available. Legal basis: performance of the contract.",
     "Support and complaints. Purpose: to answer you and handle reports. Legal basis: performance of the contract, or legitimate interests in running a safe service where the request is not itself a contract matter.",
     "Fraud prevention, reports and security, including reCAPTCHA and link filtering in chat. Purpose: to reduce fake accounts, phishing links and abuse. Legal basis: legitimate interests in protecting users and the service. Where a report or incident also requires us to keep information for a legal claim or a legal duty, the basis is that claim or duty.",
     "Legal compliance. Purpose: to meet a legal obligation, where one applies.",
     "The legitimate interests above are the security of accounts, the safety of people using a stranger-to-stranger marketplace, and the ability to investigate reports. We do not use this basis for optional marketing. There is no marketing list at present.",
     "If we later introduce optional marketing, analytics or other processing that needs consent, we will ask first and explain how to withdraw consent."
    ]
   },
   {
    "id": "s-5",
    "heading": "5. Information you must provide",
    "paragraphs": [
     "Name, email address, password and role are needed to register. Sign-up also requires the reCAPTCHA check.",
     "Phone number, photograph, street address, Eircode, age, gender, vehicle registration, theory-test date and free-text biography are not all required for every account. If a screen marks a field as required, the account or that profile cannot be saved without it.",
     "Do not put PPS numbers, passport or licence images, bank details, passwords, one-time codes, or health information into your profile or messages. DriverConnect does not need them."
    ]
   },
   {
    "id": "s-6",
    "heading": "6. Who can access your personal data?",
    "paragraphs": [
     "Other users can see discoverable profile fields, which can include your name, photo, role, area, street address, Eircode, biography, age, gender, availability, prices, car model and vehicle registration number, and, for learners, experience and theory-test information you saved.",
     "The other person in a one-to-one conversation can read that conversation.",
     "Your phone number and email address are used for your account and for messages we send you. They are not intended to be placed on the public discover card. You may still type them into a chat message, and the other user will then have them.",
     "Profile photographs are stored as files that can be loaded by URL.",
     "Authorised DriverConnect personnel may access accounts, profiles and messages when necessary for support, moderation, security or legal compliance.",
     "Service providers listed below process data to run the service.",
     "An Garda Síochána, the Data Protection Commission, Coimisiún na Meán, courts or other authorities may receive information where required or permitted by law.",
     "We do not sell personal data."
    ]
   },
   {
    "id": "s-7",
    "heading": "7. Service providers",
    "paragraphs": [
     "Current providers include:",
     "Email delivery: Resend, to send verification, password-reset and support email.",
     "Abuse checks on sign-up and login: Google reCAPTCHA Enterprise.",
     "Hosting, database and file storage: the providers DriverConnect uses to run the app.",
     "DriverConnect does not use a payment provider because it does not take lesson or practice payments."
    ]
   },
   {
    "id": "s-8",
    "heading": "8. International data transfers",
    "paragraphs": [
     "Google and Resend may process personal data outside the European Economic Area, including in the United States."
    ]
   },
   {
    "id": "s-9",
    "heading": "9. Data retention",
    "paragraphs": [
     "DriverConnect retains personal data only for as long as necessary for the purposes for which it was collected, subject to applicable legal obligations and other lawful grounds for retention.",
     "The retention schedule must be defined and implemented for each category of information.",
     "The intended approach is:",
     "Account and profile information: Retained while the account is active and then deleted or anonymised within a defined operational period, unless continued retention is justified.",
     "Messages: Retained for a defined period necessary to provide messaging and address legitimate safety, security or legal needs.",
     "Safety reports: Retained for a documented period proportionate to the investigation and any relevant legal claims.",
     "Technical and security logs: Retained for a documented period based on security needs and applicable requirements.",
     "Backups: Managed under a documented backup rotation and deletion schedule.",
     "DriverConnect will not retain personal data indefinitely merely because automated deletion has not been implemented."
    ]
   },
   {
    "id": "s-10",
    "heading": "10. Account deletion and personal-data erasure",
    "paragraphs": [
     "DriverConnect does not currently offer fully automated account and personal-data deletion.",
     "Until an automated process is implemented, you can request deletion by emailing: support@driverconnectapp.com",
     "Suggested subject: DriverConnect Account Deletion and Personal-Data Request",
     "Include the email address associated with your account and sufficient information for us to locate it. We may request proportionate information to verify your identity. Do not send your password or one-time authentication codes.",
     "When we receive a request, we will:",
     "Record the request and its receipt date.",
     "Verify the requester's identity where reasonably necessary.",
     "Assess which personal data can lawfully be erased.",
     "Delete or anonymise eligible data from active systems and arrange applicable deletion by service providers.",
     "Handle backup deletion under our documented backup procedures.",
     "Retain only information for which a valid legal basis remains.",
     "Inform you of the outcome and explain any applicable limitations.",
     "We will respond without undue delay and normally within one month of receiving a GDPR rights request. Where GDPR permits an extension due to the complexity or number of requests, we may extend the period by up to two additional months. We will inform you of the extension and the reasons within the initial month.",
     "Sending an email does not guarantee immediate deletion. However, the lack of an automated feature does not remove DriverConnect's legal obligations to process requests within the applicable deadlines.",
     "Where we cannot erase certain information, we will explain the relevant reason and categories of information, subject to legal restrictions.",
     "Some information may need to be retained to comply with a legal obligation or establish, exercise or defend legal claims. Any continued retention must be limited to what is justified and necessary."
    ]
   },
   {
    "id": "s-11",
    "heading": "11. Your rights under GDPR",
    "paragraphs": [
     "Subject to applicable legal conditions and exceptions, you may have the right to:",
     "Access: Request a copy of your personal data.",
     "Rectification: Correct inaccurate or incomplete information.",
     "Erasure: Request deletion where the legal conditions are met.",
     "Restriction: Request restriction of certain processing.",
     "Objection: Object to processing based on legitimate interests on grounds relating to your particular situation.",
     "Data portability: Receive certain personal data in a structured, commonly used, machine-readable format where the legal conditions apply.",
     "Withdraw consent: Withdraw consent where processing is based on consent.",
     "Complain: Lodge a complaint with a competent data protection supervisory authority.",
     "These rights are subject to applicable conditions and are not absolute in every circumstance.",
     "To exercise your rights, contact support@driverconnectapp.com."
    ]
   },
   {
    "id": "s-12",
    "heading": "12. Complaints to the Data Protection Commission",
    "paragraphs": [
     "If you have concerns about our handling of personal data, you may contact DriverConnect using the details above.",
     "You also have the right to complain to the Irish Data Protection Commission (DPC), where it is the competent authority, or another competent supervisory authority under GDPR.",
     "Official website: https://www.dataprotection.ie/"
    ]
   },
   {
    "id": "s-13",
    "heading": "13. Security and personal-data breaches",
    "paragraphs": [
     "Passwords are stored as hashes, and sign-up and login use a reCAPTCHA check. This version does not include a breach-tracking system, a security team, or an incident desk that watches for personal-data breaches.",
     "No online service can guarantee absolute security.",
     "This section does not mean DriverConnect is monitoring for a breach. If DriverConnect actually becomes aware of one, GDPR can still require notice to the Data Protection Commission and, where the breach is likely to result in a high risk, notice to the people affected. That possibility comes from the law. It is not a tracking or alert service this version provides."
    ]
   },
   {
    "id": "s-14",
    "heading": "14. Automated decisions and profiling",
    "paragraphs": [
     "Safety reports are reviewed manually. There is no automated score that decides whether you are a fit instructor, learner or accompanying driver.",
     "Google reCAPTCHA Enterprise runs on sign-up and login. If the score is below the threshold we configure, that attempt can be refused automatically. This version does not include a person reviewing that refusal.",
     "Chat link-filtering refuses messages that look like links. It does not decide who you are."
    ]
   },
   {
    "id": "s-15",
    "heading": "15. Minimum age",
    "paragraphs": [
     "DriverConnect requires users to be at least 18 years old.",
     "The service is not intended for people under 18, including 17-year-old learner-permit holders. If we learn that an account was created contrary to this rule, we may restrict it and delete the personal data where the law requires."
    ]
   },
   {
    "id": "s-16",
    "heading": "16. Cookies, app checks and similar technologies",
    "paragraphs": [
     "The mobile app uses local storage needed to keep you signed in. That storage is part of providing the account you asked for.",
     "Sign-up and login load Google reCAPTCHA Enterprise. Google receives technical information about the device and the request in order to score abuse risk. Google's own privacy terms describe Google's processing.",
     "We do not currently use a separate advertising or analytics cookie. If we add analytics, advertising cookies or extra SDKs, we will update this Policy first and ask for consent where Irish and EU e-privacy rules require it."
    ]
   },
   {
    "id": "s-17",
    "heading": "17. Changes to this Policy",
    "paragraphs": [
     "We may update this Privacy Policy to reflect changes in our service, providers, processing activities or applicable law.",
     "Where required, we will notify users of material changes and obtain any necessary consent before beginning processing that requires it."
    ]
   }
  ]
 },
 "disclaimer": {
  "title": "Legal Disclaimer and Safety Notice",
  "sections": [
   {
    "id": "s-1",
    "heading": "1. Purpose of DriverConnect",
    "paragraphs": [
     "DriverConnect is an online marketplace that helps adults discover driving instructors and accompanying drivers, view availability and communicate through one-to-one messaging.",
     "Unless expressly stated otherwise, DriverConnect does not itself provide driving instruction or supervised practice, does not supervise journeys, does not employ users and does not guarantee that any user is qualified, insured, available or trustworthy.",
     "The platform facilitates profiles and messages. It does not replace independent checks, a driving licence, motor insurance or the Road Safety Authority rules."
    ]
   },
   {
    "id": "s-2",
    "heading": "2. What we do not verify",
    "paragraphs": [
     "DriverConnect currently checks that a person can access an email address. That is the verification in the product today.",
     "An email-verified profile does not establish that the user:",
     "Is the person they claim to be.",
     "Holds an RSA approval, ADI registration or any other instructor authorisation.",
     "Is legally allowed to accompany a learner driver.",
     "Has appropriate motor insurance for a learner.",
     "Has undergone a criminal-record or background check.",
     "Has a suitable driving record.",
     "Is available or suitable for a particular person.",
     "A profile badge, onboarding sentence, photograph, vehicle registration number, age or rating does not change this. Phrases such as \"RSA-approved\" or \"trusted\" on an onboarding screen are not a check DriverConnect has done. In this version DriverConnect does not undertake to verify them. Checking the other person is your responsibility.",
     "Before a lesson, check the instructor's identity, authorisation and insurance yourself.",
     "Before practice with an accompanying driver, check that they may legally supervise a learner and that the car is insured for a learner. Accompanying-driver profiles are not professional instruction."
    ]
   },
   {
    "id": "s-3",
    "heading": "3. Availability, meetings and addresses",
    "paragraphs": [
     "Availability may be incomplete, outdated or inaccurate.",
     "Viewing an available time does not book a lesson or a practice session.",
     "The app does not follow your live GPS location. It stores addresses and Eircodes that users type. In this version, discover profiles, including street address, Eircode, age, gender, vehicle registration number and learner theory-test information, can be opened without an account. DriverConnect does not undertake to hide those fields in this version. Do not enter a detail you do not want a stranger to see.",
     "Agree the date, time, public meeting place, price, duration, whose car will be used and the insurance position directly with the other person before you attend.",
     "Getting into a car with someone you met online is your own decision and your own risk. DriverConnect is not there, does not supervise the journey and does not guarantee that the session will happen or that either person will do what they promised."
    ]
   },
   {
    "id": "s-4",
    "heading": "4. Fraud and scams",
    "paragraphs": [
     "Online communications may be used to deceive, impersonate or exploit users.",
     "DriverConnect cannot guarantee that every fraudulent account, message, link or request will be identified before harm occurs.",
     "Be cautious of:",
     "Requests for advance payments involving pressure or unverifiable claims.",
     "Requests for passwords, one-time codes, banking credentials or unnecessary identity documents.",
     "Websites imitating DriverConnect, banks or public authorities.",
     "Claims of instructor certification that cannot be independently verified.",
     "Requests for unexpected fees or money for unrelated services.",
     "Requests to install unfamiliar applications or provide remote access to your device.",
     "Threats, blackmail, extortion or suspicious requests to move a conversation elsewhere.",
     "Never assume that a user is trustworthy solely because they have a DriverConnect account, a profile photograph or a verified email address.",
     "Do not provide sensitive information or make a payment until you have independently established the identity of the other party and the legitimacy of the arrangement."
    ]
   },
   {
    "id": "s-5",
    "heading": "5. Messaging safety",
    "paragraphs": [
     "Users are responsible for the messages and information they send.",
     "One-to-one messages are stored on DriverConnect's servers as ordinary readable text. They are not end-to-end encrypted. This version does not include that encryption. The other participant can read the conversation.",
     "Many links are blocked in chat. Phone numbers, Revolut requests and scam text without a link are not blocked by that filter.",
     "There is no block or mute button in this version. DriverConnect does not undertake to add one. Stop replying if you want the conversation to end.",
     "DriverConnect prohibits fraudulent, threatening, harassing, exploitative and otherwise unlawful conduct under its Terms of Service.",
     "Using the report control saves a note on the message. This version does not include a promise that staff will read it or remove the sender. Harmful content may not be detected at all."
    ]
   },
   {
    "id": "s-6",
    "heading": "6. Reporting suspicious activity",
    "paragraphs": [
     "If you receive a suspicious message or encounter an unsafe profile:",
     "Stop responding if continued contact could put you at risk.",
     "Do not click suspicious links or provide passwords, authentication codes, PPS numbers or financial credentials.",
     "Do not move the conversation to WhatsApp or another app because someone pressures you to do so.",
     "Preserve relevant messages or screenshots where safe and lawful.",
     "You may save a report on the message or email support@driverconnectapp.com. In this version a report is a stored note. It does not oblige DriverConnect to read it, reply, or suspend anyone.",
     "Contact An Garda Síochána if you believe a crime has occurred. In an emergency in Ireland, call 112 or 999. Do not wait for DriverConnect.",
     "A report does not suspend an account, set a response time, or recover money or information."
    ]
   },
   {
    "id": "s-7",
    "heading": "7. Independent arrangements and payments",
    "paragraphs": [
     "DriverConnect does not currently process lesson or practice payments through the platform.",
     "Cash, bank transfer, Revolut and any other payment agreed between users happens outside DriverConnect.",
     "DriverConnect does not act as an escrow service and does not guarantee a refund if the other person disappears or was not who they claimed to be.",
     "Users should verify the recipient before paying. Sending money because of a chat message is at the sender's own risk.",
     "Nothing in this section excludes any legal duty or liability that applies to DriverConnect."
    ]
   },
   {
    "id": "s-8",
    "heading": "8. Platform security and availability",
    "paragraphs": [
     "DriverConnect takes safety seriously and may use reporting, moderation, account restrictions and security measures to protect users.",
     "However, no online service can guarantee that every user is genuine, all profile information is accurate, every scam is detected or all harmful conduct is prevented.",
     "The platform may experience downtime, technical errors, delays or temporary feature restrictions.",
     "To the extent permitted by law, DriverConnect does not warrant that user-generated information is complete, accurate, current or reliable."
    ]
   },
   {
    "id": "s-9",
    "heading": "9. Limitation of liability",
    "paragraphs": [
     "This Notice must be interpreted consistently with DriverConnect's Terms of Service and applicable Irish and EU law.",
     "Nothing in this Notice excludes or limits liability where exclusion or limitation is prohibited by law, including applicable mandatory consumer rights and statutory obligations.",
     "Subject to those restrictions, DriverConnect is not responsible for independent user conduct, inaccurate user-provided claims or the performance of independently arranged lessons except to the extent DriverConnect is legally responsible.",
     "This Notice does not remove rights or remedies that users have under applicable law."
    ]
   },
   {
    "id": "s-10",
    "heading": "10. Privacy and account deletion",
    "paragraphs": [
     "DriverConnect's processing of personal data is described in its Privacy Policy.",
     "Users may request account deletion and personal-data erasure by contacting support@driverconnectapp.com.",
     "DriverConnect does not currently provide fully automated deletion. Requests will be handled manually, without undue delay and within applicable legal deadlines.",
     "Some information may need to be retained where there is a valid legal basis, such as compliance with a legal obligation or the establishment, exercise or defence of legal claims.",
     "Continued retention must be limited to what is justified and necessary."
    ]
   }
  ]
 }
};
