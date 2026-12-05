(() => {
  document.documentElement.classList.add('js');

  const LANG_KEY = 'apaf-language';

  const translations = {
    en: {
      title: 'APAF - Faith, Service & Unity',
      meta: 'All Pakistan Ahl-e-Hadees Federation connects communities through faith, education, welfare and coordinated service.',
      navOpen: 'Open navigation',
      navClose: 'Close navigation',
      items: {
        '.skip-link': 'Skip to hero content',
        '.brand-text strong': 'All Pakistan Ahl-e-Hadees Federation',
        '.mobile-nav-head span': 'Navigation',
        '.nav-links a:nth-child(1)': 'Home',
        '.nav-links a:nth-child(2)': 'About',
        '.nav-links a:nth-child(3)': 'Membership',
        '.nav-links a:nth-child(4)': 'Fatwa',
        '.nav-links a:nth-child(5)': 'Activities & Events',
        '.nav-links a:nth-child(6)': 'Contact',
        '.nav-cta': 'Become a member ',
        '.mobile-nav-note': 'Faith · Service · Unity',
        '.arabic small': "Qur'an 5:2",
        '.identity': 'All Pakistan Ahl-e-Hadees Federation',
        '.line:nth-child(1) > span': 'Building communities through',
        '.line:nth-child(2) > span em': 'service & unity.',
        '.intro': 'Connecting communities, strengthening institutions, and creating meaningful opportunities to serve-together.',
        '.hero-actions .button-primary': 'Donate now ',
        '.hero-actions .button-secondary': 'Explore our work ',
        '.scroll-cue span': 'Continue to About APAF',
        '.strip-group:nth-child(1) span:nth-of-type(1), .strip-group:nth-child(2) span:nth-of-type(1)': 'United Community',
        '.strip-group:nth-child(1) span:nth-of-type(2), .strip-group:nth-child(2) span:nth-of-type(2)': 'Education & Development',
        '.strip-group:nth-child(1) span:nth-of-type(3), .strip-group:nth-child(2) span:nth-of-type(3)': 'Welfare & Support',
        '.strip-group:nth-child(1) span:nth-of-type(4), .strip-group:nth-child(2) span:nth-of-type(4)': 'National Network',
        '.who-copy .section-eyebrow': '01 - About APAF',
        '.who-section-title': 'About APAF',
        '.who-title-line:nth-child(1) > span': 'One trusted platform',
        '.who-title-line:nth-child(2) > span': 'For a connected community.',
        '.who-description p:nth-child(1)': 'All Pakistan Ahl-e-Hadees Federation (APAF) is a religious, non-political and non-profit organisation bringing Ahl-e-Hadees individuals and institutions in Pakistan and abroad onto one trusted platform.',
        '.who-description p:nth-child(2)': "It connects people around the Qur'an and Sunnah, shared guidance and coordinated welfare-so communities can learn, serve and progress together.",
        '.quran-translation p': 'And hold firmly to the rope of Allah all together and do not become divided.',
        '.quran-translation cite': 'Surah Aal-e-Imran · 3:103',
        '.who-button': 'Discover our story ',
        '.network-caption span:nth-child(1)': 'Six areas',
        '.network-caption span:nth-child(2)': 'One connected platform',
        '.network-note': 'Every connection strengthens the whole.',
        '.challenge-image-heading .section-eyebrow': '02 - Community challenges',
        '#challenges-title': 'Challenges Faced by the Ahl-e-Hadees Community',
        '.challenge-image-intro span:nth-child(1)': 'Across cities and professions, the Ahl-e-Hadees community faces gaps in connection, coordination and access.',
        '.challenge-image-intro span:nth-child(2)': "These four challenges limit collective progress and the community's ability to serve effectively.",
        '.challenge-overlay-item:nth-child(1) h3': 'Communication',
        '.challenge-overlay-item:nth-child(1) p': 'Community members across different cities and professions lack one consistent channel for sharing information, concerns and opportunities.',
        '.challenge-overlay-item:nth-child(2) h3': 'Collaboration',
        '.challenge-overlay-item:nth-child(2) p': 'Welfare and educational efforts often remain isolated, reducing the reach, continuity and collective impact of valuable community initiatives.',
        '.challenge-overlay-item:nth-child(3) h3': 'Youth Pathways',
        '.challenge-overlay-item:nth-child(3) p': 'Young people need clearer professional guidance, mentorship and access to opportunities that support confident long-term development.',
        '.challenge-overlay-item:nth-child(4) h3': 'Networking',
        '.challenge-overlay-item:nth-child(4) p': 'Business owners, employees and skilled workers have limited ways to connect, collaborate and strengthen one another professionally.',
        '.establishment-copy .section-eyebrow': '03 - Establishment of APAF',
        '#establishment-title': 'The Establishment of APAF',
        '.establishment-subheading': 'One united platform.|For a connected community.',
        '.establishment-description': "Pakistan's Ahl-e-Hadees community extends across cities and professions, yet without a shared platform, common challenges and opportunities remain difficult to coordinate. APAF was established to connect the community through one trusted and active federation.",
        '.establishment-card:nth-child(1) h3': 'Unite the Community',
        '.establishment-card:nth-child(1) p': 'Bring together Ahl-e-Hadees businessmen, employees, students, laborers, and families under one umbrella.',
        '.establishment-card:nth-child(2) h3': 'Promote Collaboration',
        '.establishment-card:nth-child(2) p': 'Build a network where members can support each other socially, professionally, and economically.',
        '.establishment-card:nth-child(3) h3': 'Strengthen the Community',
        '.establishment-card:nth-child(3) p': 'Encourage education, welfare projects, and mutual cooperation to build a strong and progressive society.',
        '.quote-kicker': "04 - A Qur'anic reminder on unity",
        '.quote-english .quote-reveal-line:nth-child(1) > span': '“The believers are but one brotherhood, so make peace between your brothers.',
        '.quote-english .quote-reveal-line:nth-child(2) > span': 'And be mindful of Allah so you may be shown mercy.”',
        '.quote-source': 'Surah Al-Hujurat · 49:10',
        '.departments-editorial .section-eyebrow': '05 - Departments',
        '#departments-title': 'Departments',
        '.departments-subheading': 'Working across the areas|That shape community life.',
        '.departments-intro': 'Six focused departments bring people, knowledge and service together around the priorities of everyday community life.',
        '.department-row:nth-child(1) .department-block:nth-child(1) .department-card-label h3, .department-row:nth-child(1) .department-block:nth-child(1) .department-block-copy h3': 'Education & Training',
        '.department-row:nth-child(1) .department-block:nth-child(1) .department-block-copy small': '01 · Learning & capability',
        '.department-row:nth-child(1) .department-block:nth-child(1) .department-block-copy p': 'Developing knowledge, practical skills and mentorship opportunities that help members progress with confidence.',
        '.department-row:nth-child(1) .department-block:nth-child(2) .department-card-label h3, .department-row:nth-child(1) .department-block:nth-child(2) .department-block-copy h3': 'Health',
        '.department-row:nth-child(1) .department-block:nth-child(2) .department-block-copy small': '02 · Care & prevention',
        '.department-row:nth-child(1) .department-block:nth-child(2) .department-block-copy p': 'Encouraging health awareness, preventive care and accessible community support for better wellbeing.',
        '.department-row:nth-child(1) .department-block:nth-child(3) .department-card-label h3, .department-row:nth-child(1) .department-block:nth-child(3) .department-block-copy h3': 'Economic Development',
        '.department-row:nth-child(1) .department-block:nth-child(3) .department-block-copy small': '03 · Opportunity & enterprise',
        '.department-row:nth-child(1) .department-block:nth-child(3) .department-block-copy p': 'Connecting professionals, workers and entrepreneurs with networks that encourage responsible economic progress.',
        '.department-row:nth-child(2) .department-block:nth-child(1) .department-card-label h3, .department-row:nth-child(2) .department-block:nth-child(1) .department-block-copy h3': 'Women & Family Welfare',
        '.department-row:nth-child(2) .department-block:nth-child(1) .department-block-copy small': '04 · Family & wellbeing',
        '.department-row:nth-child(2) .department-block:nth-child(1) .department-block-copy p': 'Strengthening women and families through relevant guidance, welfare connections and development programs.',
        '.department-row:nth-child(2) .department-block:nth-child(2) .department-card-label h3, .department-row:nth-child(2) .department-block:nth-child(2) .department-block-copy h3': 'Youth & Sports',
        '.department-row:nth-child(2) .department-block:nth-child(2) .department-block-copy small': '05 · Energy & leadership',
        '.department-row:nth-child(2) .department-block:nth-child(2) .department-block-copy p': 'Creating constructive spaces for sports, mentorship, leadership and meaningful youth participation.',
        '.department-row:nth-child(2) .department-block:nth-child(3) .department-card-label h3, .department-row:nth-child(2) .department-block:nth-child(3) .department-block-copy h3': 'Social & Welfare Services',
        '.department-row:nth-child(2) .department-block:nth-child(3) .department-block-copy small': '06 · Service & relief',
        '.department-row:nth-child(2) .department-block:nth-child(3) .department-block-copy p': 'Coordinating welfare initiatives, relief efforts and volunteers to provide dignified community support.',
        '.department-card-label span': 'View department →',
        '.department-explore': 'Explore ',
        '.donation-hero-title': 'Donation',
        '.contact-hero[aria-labelledby="donation-title"] > p': 'Help Strengthen Community Welfare',
        '#give .head h2': 'Ways to Give',
        '#give .head p': 'Choose the form of giving that speaks to you.',
        '#give .card:nth-child(1) h3': 'Zakat',
        '#give .card:nth-child(1) p': 'A mandatory form of charity for eligible Muslims who meet the required wealth threshold and conditions. It supports those in need as prescribed in Islam.',
        '#give .card:nth-child(2) h3': 'Sadaqa',
        '#give .card:nth-child(2) p': 'Voluntary charity given for the sake of Allah. It can be given at any time and in any amount to help individuals and worthy causes.',
        '#give .card:nth-child(3) h3': 'Fitra',
        '#give .card:nth-child(3) p': 'A charity given at the end of Ramadan before Eid prayer, intended to help those in need participate in Eid with dignity.',
        '#give .card:nth-child(4) h3': 'Fi Sabil Allah',
        '#give .card:nth-child(4) p': 'Giving in the way of Allah for legitimate causes that bring benefit to the community and help establish goodness and guidance.',
        '.support2 .head2 h2': 'Ways to Support',
        '.support2 .head2 p': 'Simple and flexible ways to give.',
        '.support2 .supportcard2:nth-child(1) h3': 'Give Online',
        '.support2 .supportcard2:nth-child(1) p': 'Make a one-time online donation',
        '.support2 .supportcard2:nth-child(2) h3': 'Schedule A Pickup',
        '.support2 .supportcard2:nth-child(2) p': 'For doorstep collection of cash, cheque or bank draft.',
        '.support2 .supportcard2:nth-child(2) .tel': 'Call: +92 334 3389 339',
        '.support2 .supportcard2:nth-child(3) h3': 'Donate Via Mobile Apps',
        '.support2 .supportcard2:nth-child(3) p': 'Easy Paisa, JazzCash, Upaisa, Bank Islami, HBL, Meezan, Habib Metro',
        '.support2 .supportcard2:nth-child(4) h3': 'Bank Transfer',
        '.support2 .supportcard2:nth-child(4) p': 'Transfer your Zakat and Sadqa in our selected banks.',
        '.formsec .eyebrow': 'Make Your Contribution',
        '.formsec h2': "Your support can change someone's future.",
        '.point:nth-child(1) strong': 'Welfare',
        '.point:nth-child(1) span': 'Supporting individuals and families in need.',
        '.point:nth-child(2) strong': 'Education',
        '.point:nth-child(2) span': 'Empowering people through quality education.',
        '.point:nth-child(3) strong': 'Community',
        '.point:nth-child(3) span': 'Building stronger communities.',
        '.point:nth-child(4) strong': 'Guidance',
        '.point:nth-child(4) span': 'Spreading knowledge and right guidance.',
        '#donationForm > strong:nth-of-type(1)': 'I want to give:',
        '#donationForm > strong:nth-of-type(2)': 'Select Amount (PKR)',
        '#donationForm .types button:nth-child(1)': 'Zakat',
        '#donationForm .types button:nth-child(2)': 'Sadaqa',
        '#donationForm .types button:nth-child(3)': 'Fitra',
        '#donationForm .types button:nth-child(4)': 'Fi Sabil Allah',
        '#donationForm .submit': 'DONATE NOW ',
        '.donation-section .section-eyebrow': '06 - Support the Mission',
        '.donation-section #donation-title': 'Help Strengthen Community Welfare',
        '.donation-section .donation-copy > p:not(.section-eyebrow)': 'Your contribution helps APAF support welfare, education, guidance, and community service initiatives through a trusted platform.',
        '.donation-section .donation-button': 'Donate now ',
        '.donation-section .home-cta-button': 'Become our member ',
        '.donation-copy .section-eyebrow': '06 - Support the Mission',
        '#donation-title': 'Help Strengthen Community Welfare',
        '.donation-copy > p:not(.section-eyebrow)': 'Your contribution helps APAF support welfare, education, guidance, and community service initiatives through a trusted platform.',
        '.donation-copy blockquote p': '“Whatever good you spend is for yourselves.”',
        '.donation-copy blockquote cite': "Qur'an 2:272",
        '.donation-button': 'Donate now ',
        '.donation-visual-frame span': 'Image placeholder',
        '.donation-account-card small': 'Donation Account',
        '.donation-account-card strong': 'Account details will be added here',
        '#home-cta-title': 'Join Hands for a Stronger Ahl-e-Hadees Community',
        '#about-cta-title': 'Join Hands for a Stronger Ahl-e-Hadees Community',
        '.home-cta-button': 'Become our member ',
        '#about-hero-title': 'About APAF',
        '.about-hero p': 'Unity, Guidance, and Social Welfare',
        '.about-purpose .section-eyebrow': '01 - Our Purpose',
        '#purpose-title': 'Why APAF Was Established',
        '.about-purpose .about-subheading': 'Bringing Ahl-e-Hadees together for a stronger tomorrow.',
        '.about-purpose .about-body p:nth-child(1)': 'The Ahl-e-Hadees community in Pakistan is large, active and spread across different cities, professions and social backgrounds. Without a central platform, it becomes difficult to address shared challenges, build opportunities and work together for community development.',
        '.about-purpose .about-body p:nth-child(2)': 'APAF was established to provide one strong and reliable platform where people can unite around guidance, cooperation, welfare and progress. Its purpose is to help the community move with clarity, structure and collective responsibility.',
        '.about-role .section-eyebrow': '02 - Our Role',
        '#role-title': 'How APAF Serves the Community',
        '.about-role .about-subheading': 'Connecting people, skills, and resources for meaningful service.',
        '.about-role .about-body p:nth-child(1)': "APAF is a religious, non-political and non-profit federation working in the light of the Qur'an and Hadith. It is not attached to any political party or separate faction; every person from the Ahl-e-Hadees community can be part of this shared platform.",
        '.about-role .about-body p:nth-child(2)': 'The federation aims to guide youth, connect professionals and business people, organize skilled individuals, and support deserving families through responsible community resources. In this way, knowledge, skills and assistance can reach the people who need them most.',
        '.approach-heading .section-eyebrow': 'This is how we serve our community with integrity and commitment.',
        '#approaches-title': 'Our Approach to Serving the Community',
        '.approach-panel-feature > span': 'Approach 1',
        '.approach-panel-feature > p': "Our work is rooted in the Qur'an and authentic Hadith, ensuring that every initiative reflects sincerity, clarity, and adherence to true Islamic principles. We aim to guide, support, and empower individuals and institutions to achieve meaningful spiritual, educational, and social outcomes in light of the Sunnah.",
        '.approach-panel-soft > span': 'Approach 2',
        '.approach-panel-soft > p': "APAF emphasizes outreach and engagement with the community. Through educational programs, seminars, awareness initiatives, and practical collaboration, we work to spread authentic knowledge of the Qur'an and Sunnah while fostering a supportive environment for learning and growth.",
        '#membership-title': 'Membership',
        '.membership-hero-copy > p': 'Become a Member of APAF',
        '.membership-section-head .section-eyebrow': '01 - Eligibility Criteria',
        '#criteria-title': 'Membership Eligibility',
        '.membership-section-head > p': "APAF membership is open to men and women who follow the Ahl-e-Hadees school of thought and are willing to uphold the federation's values, discipline and community purpose.",
        '.criteria-card:nth-child(1) h3': 'Faith & Belief',
        '.criteria-card:nth-child(1) li:nth-child(1)': 'Membership is open to all men and women who follow the Ahl-e-Hadees school of thought.',
        '.criteria-card:nth-child(1) li:nth-child(2)': "Must have complete faith in Tawheed (Oneness of Allah) and be free from Shirk (polytheism) and Bid'ah (innovations in religion).",
        '.criteria-card:nth-child(1) li:nth-child(3)': 'Must believe that Prophet Muhammad ﷺ is the Final Messenger.',
        '.criteria-card:nth-child(1) li:nth-child(4)': 'Must love the Companions (Sahaba) of the Prophet ﷺ (رضوان اللہ علیہم اجمعین) and disassociate from those who hate them.',
        '.criteria-card:nth-child(2) h3': 'Character & Conduct',
        '.criteria-card:nth-child(2) li:nth-child(1)': 'Must have good character and not be involved in any illegal, immoral, or socially harmful activities.',
        '.criteria-card:nth-child(2) li:nth-child(2)': 'Must not be involved in sectarianism, violence, or incitement to unrest.',
        '.criteria-card:nth-child(2) li:nth-child(3)': 'Must maintain the dignity and reputation of the federation through positive conduct.',
        '.criteria-card:nth-child(2) li:nth-child(4)': 'Must treat others with respect and good manners.',
        '.criteria-card:nth-child(2) li:nth-child(5)': 'Must avoid spreading sectarianism, hatred, or division.',
        '.criteria-card:nth-child(3) h3': 'Community Participation',
        '.criteria-card:nth-child(3) li:nth-child(1)': 'Can belong to any profession — businessman, employee, student, laborer, scholar, or politician — provided they are committed to the mission and objectives of All Pakistan Ahl-e-Hadees Federation (APAF).',
        '.criteria-card:nth-child(3) li:nth-child(2)': 'Should strive to attend meetings and community programs regularly.',
        '.criteria-card:nth-child(3) li:nth-child(3)': 'Should contribute skills, knowledge and time voluntarily for the benefit of the community.',
        '.criteria-card:nth-child(4) h3': 'Federation Responsibility',
        '.criteria-card:nth-child(4) li:nth-child(1)': 'Must adhere to the constitution and bylaws of the Federation.',
        '.criteria-card:nth-child(4) li:nth-child(2)': 'Must pay membership fees and dues on time.',
        '.criteria-card:nth-child(4) li:nth-child(3)': 'Must not use the platform of the Federation for any political, religious (partisan), or personal agenda.',
        '.criteria-card:nth-child(4) li:nth-child(4)': 'In case of any action against the objectives of the Federation, disciplinary action may be taken against the member, which may include suspension or termination of membership.',
        '.membership-agree-button': 'I agree ',
        '#fatwa-title': 'Fatwa',
        '.fatwa-page .membership-hero-copy > p': 'Religious guidance content will be added here.',
        '#fatwa-placeholder-title': 'Fatwa Section',
        '.fatwa-placeholder-section .membership-section-head > p': 'This page is prepared as a dedicated space for future fatwa-related content, guidance, and structured information.',
        '#contact-title': 'Contact APAF',
        '.contact-hero > p': 'Get in touch with us',
        '.contact-circle-copy .section-eyebrow': 'Contact Us',
        '#contact-form-title': 'We are here to listen, guide, and connect.',
        '.contact-circle-copy > p:nth-of-type(2)': 'For membership guidance, community coordination, welfare support, events, or general questions, share your message with the federation.',
        '.circle-form-head span': 'Send a message',
        '.circle-form-head h3': 'Contact Us',
        '.circle-contact-form label:nth-child(1) span': 'First name',
        '.circle-contact-form label:nth-child(2) span': 'Last name',
        '.circle-contact-form label:nth-child(3) span': 'Email address',
        '.circle-contact-form label:nth-child(4) span': 'Phone number',
        '.circle-contact-form label:nth-child(5) span': 'Your message',
        '.circle-form-submit': 'Submit message ',
        '.footer-brand h2': 'All Pakistan Ahl-e-Hadees Federation',
        '.footer-brand p': 'A trusted national platform connecting the Ahl-e-Hadees community through welfare, education, guidance and responsible cooperation.',
        '.footer-column[aria-label="Quick links"] h3': 'Quick Links',
        '.footer-column[aria-label="Quick links"] a:nth-of-type(1)': 'Home',
        '.footer-column[aria-label="Quick links"] a:nth-of-type(2)': 'About',
        '.footer-column[aria-label="Quick links"] a:nth-of-type(3)': 'Membership',
        '.footer-column[aria-label="Quick links"] a:nth-of-type(4)': 'Donation',
        '.footer-column[aria-label="Quick links"] a:nth-of-type(5)': 'Fatwa',
        '.footer-column[aria-label="Quick links"] a:nth-of-type(6)': 'Contact',
        '.footer-column[aria-label="Our services"] h3': 'Our Services',
        '.footer-column[aria-label="Our services"] a:nth-of-type(1)': 'Activities & Events',
        '.footer-column[aria-label="Our services"] a:nth-of-type(2)': 'Welfare',
        '.footer-column[aria-label="Our services"] a:nth-of-type(3)': 'Education',
        '.footer-column[aria-label="Our services"] a:nth-of-type(4)': 'Guidance',
        '.footer-column[aria-label="Our services"] a:nth-of-type(5)': 'Community Services',
        '.footer-contact h3': 'Get in Touch',
        '.footer-bottom a': 'Back to top ',

        '.footer-column[aria-label="Explore"] h3': 'Explore',
        '.footer-column[aria-label="Explore"] a:nth-of-type(1)': 'Home',
        '.footer-column[aria-label="Explore"] a:nth-of-type(2)': 'About',
        '.footer-column[aria-label="Explore"] a:nth-of-type(3)': 'Activities & Events',
        '.footer-column[aria-label="Explore"] a:nth-of-type(4)': 'Departments',
        '.footer-column[aria-label="Get involved"] h3': 'Get involved',
        '.footer-column[aria-label="Get involved"] a:nth-of-type(1)': 'Membership',
        '.footer-column[aria-label="Get involved"] a:nth-of-type(2)': 'Contact APAF',
        '.footer-column[aria-label="Get involved"] a:nth-of-type(3)': 'Community initiatives',
        '.footer-contact h3': 'Contact',
        '.footer-bottom p': '© 2026 All Pakistan Ahl-e-Hadees Federation.',
        '.footer-bottom a': 'Back to top '
      },
      attrs: {
        '.circle-contact-form input[name="first-name"]': { placeholder: 'Your first name' },
        '.circle-contact-form input[name="last-name"]': { placeholder: 'Your last name' },
        '.circle-contact-form input[name="email"]': { placeholder: 'your@email.com' },
        '.circle-contact-form input[name="phone"]': { placeholder: '+92' },
        '.circle-contact-form textarea[name="message"]': { placeholder: 'Write your message' }
      }
    },
    ur: {
      title: 'اے پی اے ایف - ایمان، خدمت اور اتحاد',
      meta: 'آل پاکستان اہل حدیث فیڈریشن ایمان، تعلیم، فلاح اور منظم خدمت کے ذریعے کمیونٹی کو جوڑتی ہے۔',
      navOpen: 'نیویگیشن کھولیں',
      navClose: 'نیویگیشن بند کریں',
      items: {
        '.skip-link': 'ہیرو مواد پر جائیں',
        '.brand-text strong': 'آل پاکستان اہل حدیث فیڈریشن',
        '.mobile-nav-head span': 'نیویگیشن',
        '.nav-links a:nth-child(1)': 'ہوم',
        '.nav-links a:nth-child(2)': 'تعارف',
        '.nav-links a:nth-child(3)': 'ممبرشپ',
        '.nav-links a:nth-child(4)': 'فتویٰ',
        '.nav-links a:nth-child(5)': 'سرگرمیاں اور تقریبات',
        '.nav-links a:nth-child(6)': 'رابطہ',
        '.nav-links a:nth-child(7)': 'عطیہ',
        '.nav-cta': 'ممبر بنیں ',
        '.mobile-nav-note': 'ایمان · خدمت · اتحاد',
        '.arabic small': 'القرآن 5:2',
        '.identity': 'آل پاکستان اہل حدیث فیڈریشن',
        '.line:nth-child(1) > span': 'ایمان کی بنیاد پر',
        '.line:nth-child(2) > span em': 'خدمت اور اتحاد.',
        '.intro': 'کمیونٹیز کو جوڑنا، اداروں کو مضبوط بنانا، اور مل کر خدمت کے بامعنی مواقع پیدا کرنا۔',
        '.hero-actions .button-primary': 'عطیہ دیں ',
        '.hero-actions .button-secondary': 'ہمارا کام دیکھیں ',
        '.scroll-cue span': 'تعارف کی طرف جائیں',
        '.strip-group:nth-child(1) span:nth-of-type(1), .strip-group:nth-child(2) span:nth-of-type(1)': 'متحد کمیونٹی',
        '.strip-group:nth-child(1) span:nth-of-type(2), .strip-group:nth-child(2) span:nth-of-type(2)': 'تعلیم اور ترقی',
        '.strip-group:nth-child(1) span:nth-of-type(3), .strip-group:nth-child(2) span:nth-of-type(3)': 'فلاح اور تعاون',
        '.strip-group:nth-child(1) span:nth-of-type(4), .strip-group:nth-child(2) span:nth-of-type(4)': 'قومی نیٹ ورک',
        '.who-copy .section-eyebrow': '01 - تعارف',
        '.who-section-title': 'تعارف اے پی اے ایف',
        '.who-title-line:nth-child(1) > span': 'ایک قابل اعتماد پلیٹ فارم',
        '.who-title-line:nth-child(2) > span': 'ایک مربوط کمیونٹی کے لیے۔',
        '.who-description p:nth-child(1)': 'آل پاکستان اہل حدیث فیڈریشن ایک دینی، غیر سیاسی اور غیر منافع بخش تنظیم ہے جو پاکستان اور بیرون ملک اہل حدیث افراد اور اداروں کو ایک قابل اعتماد پلیٹ فارم پر جمع کرتی ہے۔',
        '.who-description p:nth-child(2)': 'یہ قرآن و سنت، مشترکہ رہنمائی اور منظم فلاحی تعاون کے گرد لوگوں کو جوڑتی ہے تاکہ کمیونٹیز سیکھیں، خدمت کریں اور مل کر آگے بڑھیں۔',
        '.quran-translation p': 'اور اللہ کی رسی کو سب مل کر مضبوطی سے تھام لو اور تفرقہ نہ ڈالو۔',
        '.quran-translation cite': 'سورہ آل عمران · 3:103',
        '.who-button': 'ہماری کہانی دیکھیں ',
        '.network-caption span:nth-child(1)': 'چھ شعبے',
        '.network-caption span:nth-child(2)': 'ایک مربوط پلیٹ فارم',
        '.network-note': 'ہر تعلق پورے نظام کو مضبوط بناتا ہے۔',
        '.challenge-image-heading .section-eyebrow': '02 - کمیونٹی چیلنجز',
        '#challenges-title': 'اہل حدیث کمیونٹی کو درپیش چیلنجز',
        '.challenge-image-intro span:nth-child(1)': 'مختلف شہروں اور پیشوں میں پھیلی اہل حدیث کمیونٹی کو رابطے، نظم اور رسائی کے خلا کا سامنا ہے۔',
        '.challenge-image-intro span:nth-child(2)': 'یہ چار چیلنجز اجتماعی ترقی اور موثر خدمت کی صلاحیت کو محدود کرتے ہیں۔',
        '.challenge-overlay-item:nth-child(1) h3': 'رابطہ',
        '.challenge-overlay-item:nth-child(1) p': 'مختلف شہروں اور شعبوں میں موجود افراد کے پاس معلومات، مسائل اور مواقع شیئر کرنے کے لیے ایک مستقل نظام موجود نہیں۔',
        '.challenge-overlay-item:nth-child(2) h3': 'تعاون',
        '.challenge-overlay-item:nth-child(2) p': 'فلاحی اور تعلیمی کوششیں اکثر الگ الگ رہتی ہیں، جس سے ان کا تسلسل، دائرہ کار اور اجتماعی اثر کم ہو جاتا ہے۔',
        '.challenge-overlay-item:nth-child(3) h3': 'نوجوان',
        '.challenge-overlay-item:nth-child(3) p': 'نوجوانوں کو پیشہ ورانہ رہنمائی، mentorship اور ایسے مواقع کی ضرورت ہے جو ان کی مضبوط ترقی میں مدد دیں۔',
        '.challenge-overlay-item:nth-child(4) h3': 'نیٹ ورک',
        '.challenge-overlay-item:nth-child(4) p': 'کاروباری افراد، ملازمین اور ہنرمند کارکنوں کے درمیان رابطے اور باہمی تعاون کے مواقع محدود ہیں۔',
        '.establishment-copy .section-eyebrow': '03 - قیام اے پی اے ایف',
        '#establishment-title': 'اے پی اے ایف کا قیام',
        '.establishment-subheading': 'ایک متحد پلیٹ فارم۔|ایک مربوط کمیونٹی کے لیے۔',
        '.establishment-description': 'پاکستان کی اہل حدیث کمیونٹی مختلف شہروں اور شعبوں میں پھیلی ہوئی ہے، مگر مشترکہ پلیٹ فارم کے بغیر مسائل اور مواقع کو منظم کرنا مشکل رہتا ہے۔ اے پی اے ایف اسی ضرورت کے تحت ایک فعال اور قابل اعتماد فیڈریشن کے طور پر قائم کی گئی۔',
        '.establishment-card:nth-child(1) h3': 'کمیونٹی کو متحد کرنا',
        '.establishment-card:nth-child(1) p': 'اہل حدیث کاروباری افراد، ملازمین، طلبہ، مزدوروں اور خاندانوں کو ایک مشترکہ چھتری کے نیچے جمع کرنا۔',
        '.establishment-card:nth-child(2) h3': 'تعاون کو فروغ دینا',
        '.establishment-card:nth-child(2) p': 'ایسا نیٹ ورک بنانا جہاں اراکین سماجی، پیشہ ورانہ اور معاشی طور پر ایک دوسرے کا ساتھ دے سکیں۔',
        '.establishment-card:nth-child(3) h3': 'کمیونٹی کو مضبوط بنانا',
        '.establishment-card:nth-child(3) p': 'تعلیم، فلاحی منصوبوں اور باہمی تعاون کے ذریعے ایک مضبوط اور ترقی پسند معاشرہ بنانا۔',
        '.quote-kicker': '04 - اتحاد پر قرآنی یاد دہانی',
        '.quote-english .quote-reveal-line:nth-child(1) > span': 'بے شک مومن آپس میں بھائی بھائی ہیں،',
        '.quote-english .quote-reveal-line:nth-child(2) > span': 'پس اپنے بھائیوں کے درمیان صلح کرا دو اور اللہ سے ڈرو تاکہ تم پر رحم کیا جائے۔',
        '.quote-source': 'سورہ الحجرات · 49:10',
        '.departments-editorial .section-eyebrow': '05 - شعبہ جات',
        '#departments-title': 'شعبہ جات',
        '.departments-subheading': 'کمیونٹی زندگی کو سنوارنے والے|اہم شعبے',
        '.departments-intro': 'چھ مرکزی شعبے لوگوں، علم اور خدمت کو روزمرہ کمیونٹی ضروریات کے گرد منظم کرتے ہیں۔',
        '.department-row:nth-child(1) .department-block:nth-child(1) .department-card-label h3, .department-row:nth-child(1) .department-block:nth-child(1) .department-block-copy h3': 'تعلیم و تربیت',
        '.department-row:nth-child(1) .department-block:nth-child(1) .department-block-copy small': '01 · علم اور صلاحیت',
        '.department-row:nth-child(1) .department-block:nth-child(1) .department-block-copy p': 'علم، عملی مہارت اور رہنمائی کے مواقع پیدا کرنا تاکہ اراکین اعتماد کے ساتھ آگے بڑھ سکیں۔',
        '.department-row:nth-child(1) .department-block:nth-child(2) .department-card-label h3, .department-row:nth-child(1) .department-block:nth-child(2) .department-block-copy h3': 'صحت',
        '.department-row:nth-child(1) .department-block:nth-child(2) .department-block-copy small': '02 · دیکھ بھال اور آگاہی',
        '.department-row:nth-child(1) .department-block:nth-child(2) .department-block-copy p': 'صحت سے متعلق آگاہی، احتیاطی دیکھ بھال اور قابل رسائی کمیونٹی سپورٹ کو فروغ دینا۔',
        '.department-row:nth-child(1) .department-block:nth-child(3) .department-card-label h3, .department-row:nth-child(1) .department-block:nth-child(3) .department-block-copy h3': 'معاشی ترقی',
        '.department-row:nth-child(1) .department-block:nth-child(3) .department-block-copy small': '03 · مواقع اور روزگار',
        '.department-row:nth-child(1) .department-block:nth-child(3) .department-block-copy p': 'پیشہ ور افراد، کارکنوں اور کاروباری لوگوں کو ایسے نیٹ ورکس سے جوڑنا جو ذمہ دار معاشی ترقی کو فروغ دیں۔',
        '.department-row:nth-child(2) .department-block:nth-child(1) .department-card-label h3, .department-row:nth-child(2) .department-block:nth-child(1) .department-block-copy h3': 'خواتین و خاندانی فلاح',
        '.department-row:nth-child(2) .department-block:nth-child(1) .department-block-copy small': '04 · خاندان اور بہتری',
        '.department-row:nth-child(2) .department-block:nth-child(1) .department-block-copy p': 'رہنمائی، فلاحی رابطوں اور ترقیاتی پروگراموں کے ذریعے خواتین اور خاندانوں کو مضبوط بنانا۔',
        '.department-row:nth-child(2) .department-block:nth-child(2) .department-card-label h3, .department-row:nth-child(2) .department-block:nth-child(2) .department-block-copy h3': 'نوجوان و کھیل',
        '.department-row:nth-child(2) .department-block:nth-child(2) .department-block-copy small': '05 · توانائی اور قیادت',
        '.department-row:nth-child(2) .department-block:nth-child(2) .department-block-copy p': 'کھیل، mentorship، قیادت اور نوجوانوں کی مثبت شمولیت کے لیے تعمیری مواقع پیدا کرنا۔',
        '.department-row:nth-child(2) .department-block:nth-child(3) .department-card-label h3, .department-row:nth-child(2) .department-block:nth-child(3) .department-block-copy h3': 'سماجی و فلاحی خدمات',
        '.department-row:nth-child(2) .department-block:nth-child(3) .department-block-copy small': '06 · خدمت اور ریلیف',
        '.department-row:nth-child(2) .department-block:nth-child(3) .department-block-copy p': 'فلاحی اقدامات، ریلیف کاموں اور رضاکاروں کو منظم کر کے باوقار کمیونٹی سپورٹ فراہم کرنا۔',
        '.department-card-label span': 'شعبہ دیکھیں ←',
        '.department-explore': 'دیکھیں ',
        '.donation-hero-title': 'عطیہ',
        '.contact-hero[aria-labelledby="donation-title"] > p': 'کمیونٹی کی فلاح کو مضبوط بنائیں',
        '#give .head h2': 'عطیہ دینے کے طریقے',
        '#give .head p': 'اپنی پسند کے مطابق عطیہ دینے کا طریقہ منتخب کریں۔',
        '#give .card:nth-child(1) h3': 'زکوٰۃ',
        '#give .card:nth-child(1) p': 'اہل مسلمانوں پر مقررہ شرائط اور نصاب پورا ہونے کی صورت میں لازم صدقہ۔ یہ اسلام کی مقرر کردہ ہدایات کے مطابق ضرورت مندوں کی مدد کے لیے استعمال ہوتا ہے۔',
        '#give .card:nth-child(2) h3': 'صدقہ',
        '#give .card:nth-child(2) p': 'اللہ کی رضا کے لیے دیا جانے والا نفلی صدقہ، جو کسی بھی وقت اور کسی بھی مقدار میں ضرورت مند افراد اور مستحق کاموں کے لیے دیا جا سکتا ہے۔',
        '#give .card:nth-child(3) h3': 'فطرانہ',
        '#give .card:nth-child(3) p': 'رمضان کے اختتام پر عید کی نماز سے پہلے دیا جانے والا صدقہ، تاکہ ضرورت مند افراد بھی عزت کے ساتھ عید میں شریک ہو سکیں۔',
        '#give .card:nth-child(4) h3': 'فی سبیل اللہ',
        '#give .card:nth-child(4) p': 'اللہ کی راہ میں جائز اور مفید کاموں کے لیے دیا جانے والا عطیہ جو کمیونٹی کے فائدے اور بھلائی کو فروغ دے۔',
        '.support2 .head2 h2': 'مدد کے طریقے',
        '.support2 .head2 p': 'عطیہ دینے کے آسان اور لچکدار طریقے۔',
        '.support2 .supportcard2:nth-child(1) h3': 'آن لائن عطیہ',
        '.support2 .supportcard2:nth-child(1) p': 'ایک مرتبہ آن لائن عطیہ دیں',
        '.support2 .supportcard2:nth-child(2) h3': 'گھر سے عطیہ وصولی',
        '.support2 .supportcard2:nth-child(2) p': 'نقد رقم، چیک یا بینک ڈرافٹ گھر سے وصول کرنے کی سہولت۔',
        '.support2 .supportcard2:nth-child(2) .tel': 'رابطہ: +92 334 3389 339',
        '.support2 .supportcard2:nth-child(3) h3': 'موبائل ایپس کے ذریعے عطیہ',
        '.support2 .supportcard2:nth-child(3) p': 'ایزی پیسہ، جاز کیش، یو پیسہ، بینک اسلامی، ایچ بی ایل، میزان، حبیب میٹرو',
        '.support2 .supportcard2:nth-child(4) h3': 'بینک ٹرانسفر',
        '.support2 .supportcard2:nth-child(4) p': 'اپنی زکوٰۃ اور صدقہ منتخب بینکوں کے ذریعے منتقل کریں۔',
        '.formsec .eyebrow': 'اپنا تعاون پیش کریں',
        '.formsec h2': 'آپ کا تعاون کسی کے مستقبل کو بدل سکتا ہے۔',
        '.point:nth-child(1) strong': 'فلاح',
        '.point:nth-child(1) span': 'ضرورت مند افراد اور خاندانوں کی مدد۔',
        '.point:nth-child(2) strong': 'تعلیم',
        '.point:nth-child(2) span': 'معیاری تعلیم کے ذریعے لوگوں کو بااختیار بنانا۔',
        '.point:nth-child(3) strong': 'کمیونٹی',
        '.point:nth-child(3) span': 'زیادہ مضبوط کمیونٹیز کی تعمیر۔',
        '.point:nth-child(4) strong': 'رہنمائی',
        '.point:nth-child(4) span': 'علم اور درست رہنمائی کو عام کرنا۔',
        '#donationForm > strong:nth-of-type(1)': 'میں دینا چاہتا/چاہتی ہوں:',
        '#donationForm > strong:nth-of-type(2)': 'رقم منتخب کریں (روپے)',
        '#donationForm .types button:nth-child(1)': 'زکوٰۃ',
        '#donationForm .types button:nth-child(2)': 'صدقہ',
        '#donationForm .types button:nth-child(3)': 'فطرانہ',
        '#donationForm .types button:nth-child(4)': 'فی سبیل اللہ',
        '#donationForm .submit': 'ابھی عطیہ دیں ',
        '.donation-section .section-eyebrow': '06 - مشن کا ساتھ دیں',
        '.donation-section #donation-title': 'کمیونٹی فلاح کو مضبوط بنائیں',
        '.donation-section .donation-copy > p:not(.section-eyebrow)': 'آپ کا تعاون اے پی اے ایف کو فلاح، تعلیم، رہنمائی اور کمیونٹی خدمت کے اقدامات ایک قابل اعتماد پلیٹ فارم کے ذریعے آگے بڑھانے میں مدد دیتا ہے۔',
        '.donation-section .donation-button': 'عطیہ دیں ',
        '.donation-section .home-cta-button': 'ممبر بنیں ',
        '.donation-copy .section-eyebrow': '06 - مشن کا ساتھ دیں',
        '#donation-title': 'کمیونٹی فلاح کو مضبوط بنائیں',
        '.donation-copy > p:not(.section-eyebrow)': 'آپ کا تعاون اے پی اے ایف کو فلاح، تعلیم، رہنمائی اور کمیونٹی خدمت کے اقدامات ایک قابل اعتماد پلیٹ فارم کے ذریعے آگے بڑھانے میں مدد دیتا ہے۔',
        '.donation-copy blockquote p': '“تم جو بھی بھلائی خرچ کرتے ہو وہ تمہارے اپنے ہی فائدے کے لیے ہے۔”',
        '.donation-copy blockquote cite': 'القرآن 2:272',
        '.donation-button': 'عطیہ دیں ',
        '.donation-visual-frame span': 'تصویر کی جگہ',
        '.donation-account-card small': 'عطیہ اکاؤنٹ',
        '.donation-account-card strong': 'اکاؤنٹ کی تفصیلات یہاں شامل کی جائیں گی',
        '#home-cta-title': 'ایک مضبوط اہل حدیث کمیونٹی کے لیے ساتھ دیں',
        '#about-cta-title': 'ایک مضبوط اہل حدیث کمیونٹی کے لیے ساتھ دیں',
        '.home-cta-button': 'ممبر بنیں ',
        '#about-hero-title': 'تعارف اے پی اے ایف',
        '.about-hero p': 'اتحاد، رہنمائی اور سماجی فلاح',
        '.about-purpose .section-eyebrow': '01 - ہمارا مقصد',
        '#purpose-title': 'اے پی اے ایف کیوں قائم کی گئی',
        '.about-purpose .about-subheading': 'اہل حدیث کو ایک مضبوط کل کے لیے جمع کرنا۔',
        '.about-purpose .about-body p:nth-child(1)': 'پاکستان میں اہل حدیث کمیونٹی وسیع، فعال اور مختلف شہروں، پیشوں اور سماجی پس منظروں میں پھیلی ہوئی ہے۔ مرکزی پلیٹ فارم کے بغیر مشترکہ مسائل، مواقع اور کمیونٹی ترقی کے کام کو منظم کرنا مشکل ہو جاتا ہے۔',
        '.about-purpose .about-body p:nth-child(2)': 'اے پی اے ایف اس لیے قائم کی گئی کہ ایک مضبوط اور قابل اعتماد پلیٹ فارم فراہم کیا جائے جہاں لوگ رہنمائی، تعاون، فلاح اور ترقی کے گرد متحد ہو سکیں۔ اس کا مقصد کمیونٹی کو وضاحت، نظم اور اجتماعی ذمہ داری کے ساتھ آگے بڑھانا ہے۔',
        '.about-role .section-eyebrow': '02 - ہمارا کردار',
        '#role-title': 'اے پی اے ایف کمیونٹی کی خدمت کیسے کرتی ہے',
        '.about-role .about-subheading': 'لوگوں، صلاحیتوں اور وسائل کو بامعنی خدمت کے لیے جوڑنا۔',
        '.about-role .about-body p:nth-child(1)': 'اے پی اے ایف ایک دینی، غیر سیاسی اور غیر منافع بخش فیڈریشن ہے جو قرآن و حدیث کی روشنی میں کام کرتی ہے۔ یہ کسی سیاسی جماعت یا الگ گروہ سے منسلک نہیں؛ اہل حدیث کمیونٹی کا ہر فرد اس مشترکہ پلیٹ فارم کا حصہ بن سکتا ہے۔',
        '.about-role .about-body p:nth-child(2)': 'فیڈریشن نوجوانوں کی رہنمائی، پیشہ ور افراد اور کاروباری لوگوں کو جوڑنے، ہنرمند افراد کو منظم کرنے، اور مستحق خاندانوں تک ذمہ دارانہ کمیونٹی وسائل پہنچانے کی کوشش کرتی ہے۔ اس طرح علم، صلاحیت اور مدد ضرورت مند لوگوں تک پہنچ سکتی ہے۔',
        '.approach-heading .section-eyebrow': 'ہم اپنی کمیونٹی کی خدمت دیانت اور عزم کے ساتھ کرتے ہیں۔',
        '#approaches-title': 'کمیونٹی کی خدمت کے لیے ہمارا طریقہ کار',
        '.approach-panel-feature > span': 'طریقہ 1',
        '.approach-panel-feature > p': 'ہمارا کام قرآن اور صحیح حدیث کی بنیاد پر ہے تاکہ ہر اقدام اخلاص، وضاحت اور حقیقی اسلامی اصولوں کی پیروی کو ظاہر کرے۔ ہم افراد اور اداروں کو سنت کی روشنی میں دینی، تعلیمی اور سماجی بہتری کے لیے رہنمائی، تعاون اور قوت فراہم کرنا چاہتے ہیں۔',
        '.approach-panel-soft > span': 'طریقہ 2',
        '.approach-panel-soft > p': 'اے پی اے ایف کمیونٹی سے رابطے اور عملی شمولیت پر زور دیتی ہے۔ تعلیمی پروگرامز، سیمینارز، آگاہی اقدامات اور باہمی تعاون کے ذریعے ہم قرآن و سنت کا مستند علم پھیلانے اور سیکھنے و ترقی کے لیے معاون ماحول پیدا کرنے کی کوشش کرتے ہیں۔',
        '#membership-title': 'ممبرشپ',
        '.membership-hero-copy > p': 'اے پی اے ایف کے ممبر بنیں',
        '.membership-section-head .section-eyebrow': '01 - اہلیت کا معیار',
        '#criteria-title': 'ممبرشپ اہلیت',
        '.membership-section-head > p': 'اے پی اے ایف کی ممبرشپ ان مرد و خواتین کے لیے ہے جو اہل حدیث مکتب فکر سے تعلق رکھتے ہیں اور فیڈریشن کی اقدار، نظم اور کمیونٹی مقصد کو برقرار رکھنے کے لیے تیار ہیں۔',
        '.criteria-card:nth-child(1) h3': 'ایمان و عقیدہ',
        '.criteria-card:nth-child(1) li:nth-child(1)': 'ممبرشپ ہر اس مرد اور عورت کے لیے کھلی ہے جو اہل حدیث مکتب فکر سے تعلق رکھتا ہو۔',
        '.criteria-card:nth-child(1) li:nth-child(2)': 'توحید پر مکمل ایمان رکھتا ہو اور شرک و بدعت سے پاک ہو۔',
        '.criteria-card:nth-child(1) li:nth-child(3)': 'نبی کریم محمد ﷺ کو آخری رسول مانتا ہو۔',
        '.criteria-card:nth-child(1) li:nth-child(4)': 'صحابہ کرام رضوان اللہ علیہم اجمعین سے محبت رکھتا ہو اور ان سے نفرت کرنے والوں سے براءت رکھتا ہو۔',
        '.criteria-card:nth-child(2) h3': 'کردار و اخلاق',
        '.criteria-card:nth-child(2) li:nth-child(1)': 'اچھے کردار کا حامل ہو اور کسی غیر قانونی، غیر اخلاقی یا معاشرتی نقصان دہ سرگرمی میں شامل نہ ہو۔',
        '.criteria-card:nth-child(2) li:nth-child(2)': 'فرقہ واریت، تشدد یا بدامنی پھیلانے والی سرگرمیوں میں ملوث نہ ہو۔',
        '.criteria-card:nth-child(2) li:nth-child(3)': 'مثبت طرز عمل کے ذریعے فیڈریشن کی عزت اور ساکھ کو برقرار رکھے۔',
        '.criteria-card:nth-child(2) li:nth-child(4)': 'دوسروں کے ساتھ احترام اور خوش اخلاقی سے پیش آئے۔',
        '.criteria-card:nth-child(2) li:nth-child(5)': 'فرقہ واریت، نفرت یا تقسیم پھیلانے سے بچے۔',
        '.criteria-card:nth-child(3) h3': 'کمیونٹی شمولیت',
        '.criteria-card:nth-child(3) li:nth-child(1)': 'ممبر کسی بھی پیشے سے تعلق رکھ سکتا ہے — کاروباری، ملازم، طالب علم، مزدور، عالم یا سیاست دان — بشرطیکہ وہ آل پاکستان اہل حدیث فیڈریشن کے مقصد اور مشن سے وابستہ ہو۔',
        '.criteria-card:nth-child(3) li:nth-child(2)': 'باقاعدگی سے meetings اور کمیونٹی پروگرامز میں شرکت کی کوشش کرے۔',
        '.criteria-card:nth-child(3) li:nth-child(3)': 'کمیونٹی کے فائدے کے لیے اپنی مہارت، علم اور وقت رضاکارانہ طور پر دے۔',
        '.criteria-card:nth-child(4) h3': 'فیڈریشن ذمہ داری',
        '.criteria-card:nth-child(4) li:nth-child(1)': 'فیڈریشن کے آئین اور ضوابط کی پابندی کرے۔',
        '.criteria-card:nth-child(4) li:nth-child(2)': 'ممبرشپ فیس اور واجبات وقت پر ادا کرے۔',
        '.criteria-card:nth-child(4) li:nth-child(3)': 'فیڈریشن کے پلیٹ فارم کو کسی سیاسی، مذہبی جماعتی یا ذاتی مقصد کے لیے استعمال نہ کرے۔',
        '.criteria-card:nth-child(4) li:nth-child(4)': 'فیڈریشن کے مقاصد کے خلاف کسی عمل کی صورت میں تادیبی کارروائی ہو سکتی ہے، جس میں ممبرشپ معطل یا ختم کرنا بھی شامل ہو سکتا ہے۔',
        '.membership-agree-button': 'میں متفق ہوں ',
        '#fatwa-title': 'فتویٰ',
        '.fatwa-page .membership-hero-copy > p': 'دینی رہنمائی کا مواد یہاں شامل کیا جائے گا۔',
        '#fatwa-placeholder-title': 'فتویٰ سیکشن',
        '.fatwa-placeholder-section .membership-section-head > p': 'یہ صفحہ مستقبل کے فتویٰ سے متعلق مواد، رہنمائی اور منظم معلومات کے لیے تیار کیا گیا ہے۔',
        '#contact-title': 'اے پی اے ایف سے رابطہ',
        '.contact-hero > p': 'ہم سے رابطہ کریں',
        '.contact-circle-copy .section-eyebrow': 'رابطہ کریں',
        '#contact-form-title': 'ہم سننے، رہنمائی کرنے اور جوڑنے کے لیے حاضر ہیں۔',
        '.contact-circle-copy > p:nth-of-type(2)': 'ممبرشپ رہنمائی، کمیونٹی coordination، فلاحی تعاون، events یا عمومی سوالات کے لیے اپنا پیغام فیڈریشن کو بھیجیں۔',
        '.circle-form-head span': 'پیغام بھیجیں',
        '.circle-form-head h3': 'رابطہ کریں',
        '.circle-contact-form label:nth-child(1) span': 'پہلا نام',
        '.circle-contact-form label:nth-child(2) span': 'آخری نام',
        '.circle-contact-form label:nth-child(3) span': 'ای میل ایڈریس',
        '.circle-contact-form label:nth-child(4) span': 'فون نمبر',
        '.circle-contact-form label:nth-child(5) span': 'آپ کا پیغام',
        '.circle-form-submit': 'پیغام جمع کریں ',
        '.footer-brand h2': 'آل پاکستان اہل حدیث فیڈریشن',
        '.footer-brand p': 'ایمان، رہنمائی، فلاح اور ذمہ دارانہ تعاون کے ذریعے اہل حدیث کمیونٹی کو جوڑنے والا ایک قابل اعتماد قومی پلیٹ فارم۔',
        '.footer-column[aria-label="Explore"] h3': 'دیکھیں',
        '.footer-column[aria-label="Explore"] a:nth-of-type(1)': 'ہوم',
        '.footer-column[aria-label="Explore"] a:nth-of-type(2)': 'تعارف',
        '.footer-column[aria-label="Explore"] a:nth-of-type(3)': 'سرگرمیاں اور تقریبات',
        '.footer-column[aria-label="Explore"] a:nth-of-type(4)': 'شعبہ جات',
        '.footer-column[aria-label="Get involved"] h3': 'شامل ہوں',
        '.footer-column[aria-label="Get involved"] a:nth-of-type(1)': 'ممبرشپ',
        '.footer-column[aria-label="Get involved"] a:nth-of-type(2)': 'اے پی اے ایف سے رابطہ',
        '.footer-column[aria-label="Get involved"] a:nth-of-type(3)': 'کمیونٹی اقدامات',
        '.footer-column[aria-label="Quick links"] h3': 'فوری روابط',
        '.footer-column[aria-label="Quick links"] a:nth-of-type(1)': 'ہوم',
        '.footer-column[aria-label="Quick links"] a:nth-of-type(2)': 'تعارف',
        '.footer-column[aria-label="Quick links"] a:nth-of-type(3)': 'ممبرشپ',
        '.footer-column[aria-label="Quick links"] a:nth-of-type(4)': 'عطیہ',
        '.footer-column[aria-label="Quick links"] a:nth-of-type(5)': 'فتویٰ',
        '.footer-column[aria-label="Quick links"] a:nth-of-type(6)': 'رابطہ',
        '.footer-column[aria-label="Our services"] h3': 'ہماری خدمات',
        '.footer-column[aria-label="Our services"] a:nth-of-type(1)': 'سرگرمیاں اور تقریبات',
        '.footer-column[aria-label="Our services"] a:nth-of-type(2)': 'فلاح',
        '.footer-column[aria-label="Our services"] a:nth-of-type(3)': 'تعلیم',
        '.footer-column[aria-label="Our services"] a:nth-of-type(4)': 'رہنمائی',
        '.footer-column[aria-label="Our services"] a:nth-of-type(5)': 'کمیونٹی خدمات',
        '.footer-contact h3': 'رابطہ کریں',
        '.footer-bottom a': 'اوپر جائیں ',
        '.footer-contact h3': 'رابطہ',
        '.footer-bottom p': '© 2026 آل پاکستان اہل حدیث فیڈریشن۔',
        '.footer-bottom a': 'اوپر واپس جائیں '
      },
      attrs: {
        '.circle-contact-form input[name="first-name"]': { placeholder: 'اپنا پہلا نام لکھیں' },
        '.circle-contact-form input[name="last-name"]': { placeholder: 'اپنا آخری نام لکھیں' },
        '.circle-contact-form input[name="email"]': { placeholder: 'آپ کا ای میل' },
        '.circle-contact-form input[name="phone"]': { placeholder: '+92' },
        '.circle-contact-form textarea[name="message"]': { placeholder: 'اپنا پیغام لکھیں' }
      }
    }
  };

  const withTrailingIcon = (element, label) => {
    if (!element) return;
    if (element.classList.contains('section-eyebrow')) {
      const line = element.querySelector('span[aria-hidden="true"]') || document.createElement('span');
      line.setAttribute('aria-hidden', 'true');
      element.textContent = '';
      element.append(line, ` ${label}`);
      return;
    }
    if (element.classList.contains('quote-kicker')) {
      const left = document.createElement('span');
      const right = document.createElement('span');
      element.textContent = '';
      element.append(left, ` ${label} `, right);
      return;
    }
    if (element.classList.contains('establishment-subheading') || element.classList.contains('departments-subheading')) {
      const [first, second] = label.split('|');
      element.textContent = first || label;
      if (second) {
        const span = document.createElement('span');
        span.textContent = second;
        element.append(span);
      }
      return;
    }
    const icon = element.querySelector('[aria-hidden="true"]');
    element.textContent = label;
    if (icon) element.append(icon);
  };

  const setLanguage = (language) => {
    const config = translations[language] || translations.en;
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ur' ? 'rtl' : 'ltr';
    document.documentElement.dataset.language = language;
    document.title = config.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', config.meta);

    Object.entries(config.items).forEach(([selector, label]) => {
      document.querySelectorAll(selector).forEach((element) => withTrailingIcon(element, label));
    });

    Object.entries(config.attrs || {}).forEach(([selector, attrs]) => {
      document.querySelectorAll(selector).forEach((element) => {
        Object.entries(attrs).forEach(([name, value]) => element.setAttribute(name, value));
      });
    });

    const toggle = document.querySelector('.language-toggle');
    toggle?.setAttribute('aria-pressed', language === 'ur' ? 'true' : 'false');
    toggle?.setAttribute('aria-label', language === 'ur' ? 'Switch language to English' : 'زبان اردو میں تبدیل کریں');
  };

  const getPreferredLanguage = () => {
    const fixedLanguage = document.body?.dataset.staticLanguage;
    if (fixedLanguage && translations[fixedLanguage]) return fixedLanguage;
    try {
      return localStorage.getItem(LANG_KEY) === 'ur' ? 'ur' : 'en';
    } catch {
      return 'en';
    }
  };

  const initLanguageToggle = () => {
    if (document.body?.dataset.staticLanguage) return;
    const toggle = document.querySelector('.language-toggle');
    toggle?.addEventListener('click', () => {
      const nextLanguage = getPreferredLanguage() === 'ur' ? 'en' : 'ur';
      try {
        localStorage.setItem(LANG_KEY, nextLanguage);
      } catch {
        document.documentElement.dataset.language = nextLanguage;
      }
      window.location.reload();
    });
  };

  const initNavigation = (reducedMotion) => {
    const header = document.querySelector('[data-header]');
    const menuButton = document.querySelector('.menu-toggle');
    const navigation = document.querySelector('.site-nav');
    const closeButton = document.querySelector('.nav-close');
    const backdrop = document.querySelector('.nav-backdrop');
    const navSentinel = document.querySelector('.nav-sentinel');
    let lastFocusedElement = null;

    if (navSentinel && 'IntersectionObserver' in window) {
      const headerObserver = new IntersectionObserver(
        ([entry]) => header?.classList.toggle('is-scrolled', !entry.isIntersecting),
        { threshold: 0 }
      );
      headerObserver.observe(navSentinel);
    }

    const getFocusableElements = () => [...(navigation?.querySelectorAll('a[href], button:not([disabled])') || [])]
      .filter((element) => element.getAttribute('tabindex') !== '-1');

    const closeMenu = ({ restoreFocus = true } = {}) => {
      if (!menuButton || !navigation || !backdrop) return;
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', translations[getPreferredLanguage()].navOpen);
      navigation.classList.remove('is-open');
      backdrop.classList.remove('is-visible');
      backdrop.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('nav-open');
      if (restoreFocus) window.setTimeout(() => lastFocusedElement?.focus(), reducedMotion ? 0 : 80);
    };

    const openMenu = () => {
      if (!menuButton || !navigation || !backdrop) return;
      lastFocusedElement = document.activeElement;
      menuButton.setAttribute('aria-expanded', 'true');
      menuButton.setAttribute('aria-label', translations[getPreferredLanguage()].navClose);
      navigation.classList.add('is-open');
      backdrop.classList.add('is-visible');
      backdrop.setAttribute('aria-hidden', 'false');
      document.body.classList.add('nav-open');
      window.setTimeout(() => closeButton?.focus(), reducedMotion ? 0 : 180);
    };

    menuButton?.addEventListener('click', () => {
      if (menuButton.getAttribute('aria-expanded') === 'true') closeMenu();
      else openMenu();
    });
    closeButton?.addEventListener('click', () => closeMenu());
    backdrop?.addEventListener('click', () => closeMenu());
    navigation?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => closeMenu({ restoreFocus: false })));

    document.addEventListener('keydown', (event) => {
      if (!navigation?.classList.contains('is-open')) return;
      if (event.key === 'Escape') {
        event.preventDefault();
        closeMenu();
        return;
      }
      if (event.key !== 'Tab') return;
      const focusable = getFocusableElements();
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });

    window.matchMedia('(max-width: 780px)').addEventListener?.('change', (event) => {
      if (!event.matches) closeMenu({ restoreFocus: false });
    });
  };

  const initAnimations = (reducedMotion) => {
    const pluginsReady = window.gsap && window.ScrollTrigger && window.SplitText && window.DrawSVGPlugin && window.MotionPathPlugin && window.MorphSVGPlugin;
    const unlockMotion = () => document.documentElement.classList.add('apaf-motion-ready');
    if (reducedMotion || !pluginsReady) {
      unlockMotion();
      return;
    }

    gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin, MotionPathPlugin, MorphSVGPlugin);
    ScrollTrigger.config({ limitCallbacks: false });
    gsap.set([
      '.site-header',
      '.hero-copy > *',
      '.scroll-cue',
      '.strip-group > *',
      '.who-copy > *',
      '.network-stage',
      '.challenge-image-heading > *',
      '.challenge-image-intro',
      '.challenge-overlay-item',
      '.establishment-copy > *',
      '.establishment-viewport',
      '.quote-inner > *',
      '.departments-editorial-header > *',
      '.department-block',
      '.home-cta-shell',
      '.home-cta-copy > *',
      '.footer-grid > *',
      '.footer-bottom',
      '.membership-hero > *',
      '.membership-section-head > *',
      '.criteria-card',
      '.contact-hero > *',
      '.contact-circle-copy > *',
      '.circle-contact-form'
    ].join(','), { visibility: 'visible' });
    unlockMotion();

    const revealDonationSection = () => {
      const donationSection = document.querySelector('.donation-section');
      if (!donationSection) return;

      const donationLines = gsap.utils.toArray('.donation-copy .section-eyebrow, .donation-copy h2, .donation-copy > p, .donation-copy blockquote, .donation-button, .donation-account-card, .donation-membership-cta h3, .donation-membership-cta .home-cta-button')
        .filter((item) => item && item.textContent.trim())
        .flatMap((item) => SplitText.create(item, {
          type: 'lines',
          linesClass: 'apaf-split-line',
          mask: 'lines',
          aria: 'auto'
        }).lines);

      if (donationLines.length) {
        gsap.from(donationLines, {
          immediateRender: false,
          scrollTrigger: {
            trigger: donationSection,
            start: 'top 72%',
            toggleActions: 'play reverse play reverse',
            invalidateOnRefresh: true
          },
          yPercent: 112,
          autoAlpha: 0,
          stagger: .045,
          duration: .86,
          ease: 'power3.out'
        });
      }

      const donationFrame = donationSection.querySelector('.donation-visual-frame');
      if (donationFrame) {
        gsap.from(donationFrame, {
          scrollTrigger: {
            trigger: donationSection,
            start: 'top 75%',
            toggleActions: 'play none none reverse'
          },
          yPercent: 22,
          duration: 3,
          ease: 'power2.out'
        });
      }
    };

    if (document.body.classList.contains('about-page')) {
      gsap.timeline({ defaults: { ease: 'power3.out' } })
        .from('.brand, .nav-links > a, .nav-cta', { y: -14, autoAlpha: 0, stagger: .035, duration: .4 })
        .from('.about-hero .section-eyebrow', { y: 16, autoAlpha: 0, duration: .34 }, .12)
        .from('.about-hero h1', { y: 28, autoAlpha: 0, duration: .58 }, .2)
        .from('.about-hero p:last-child', { y: 22, autoAlpha: 0, duration: .42 }, .34);

      gsap.utils.toArray('.about-split').forEach((section) => {
        const textElements = section.querySelectorAll('.about-split-copy > .section-eyebrow, .about-split-copy > h2, .about-split-copy > .about-subheading, .about-body p');
        const image = section.querySelector('.about-image-placeholder');
        const imageMask = section.querySelector('.about-image-mask');

        gsap.timeline({
          defaults: { immediateRender: false, ease: 'power3.out' },
          scrollTrigger: {
            trigger: section,
            start: 'top 64%',
            toggleActions: 'play reverse play reverse',
            invalidateOnRefresh: true
          }
        })
          .from(textElements, {
            x: -44,
            autoAlpha: 0,
            stagger: .045,
            duration: .58
          }, 0)
          .from(image, { '--about-reveal-x': '100%', duration: .72, ease: 'power3.inOut' }, .08)
          .to(imageMask, { scaleX: 0, duration: .72, ease: 'power3.inOut' }, .08)
          .from(image?.querySelector('.about-image-content'), { x: -28, autoAlpha: 0, duration: .5 }, .28);
      });

      const approachSection = document.querySelector('.about-approaches-shell');
      if (approachSection) {
        gsap.timeline({
          defaults: { immediateRender: false, ease: 'power3.out' },
          scrollTrigger: {
            trigger: approachSection,
            start: 'top 66%',
            toggleActions: 'play reverse play reverse',
            invalidateOnRefresh: true
          }
        })
          .from('.approach-heading .section-eyebrow', { y: 18, autoAlpha: 0, duration: .36 }, 0)
          .from('.approach-heading h2', { x: -42, autoAlpha: 0, duration: .62 }, .08)
          .from('.approach-panel-feature', { '--approach-panel-reveal': '100%', x: -18, duration: .78, ease: 'power3.inOut' }, .18)
          .to('.approach-panel-feature .approach-mask', { scaleX: 0, duration: .78, ease: 'power3.inOut' }, .18)
          .from('.approach-panel-feature span, .approach-panel-feature p', { x: -26, autoAlpha: 0, stagger: .08, duration: .48 }, .42)
          .from('.approach-panel-soft', { '--approach-panel-reveal': '100%', x: 18, duration: .78, ease: 'power3.inOut' }, .28)
          .to('.approach-panel-soft .approach-mask', { scaleX: 0, duration: .78, ease: 'power3.inOut' }, .28)
          .from('.approach-panel-soft span, .approach-panel-soft p', { x: 26, autoAlpha: 0, stagger: .08, duration: .48 }, .52);
      }

      if (document.querySelector('.about-closing-cta')) {
        gsap.timeline({
          defaults: { immediateRender: false, ease: 'power3.out' },
          scrollTrigger: {
            trigger: '.about-closing-cta',
            start: 'top 74%',
            toggleActions: 'play reverse play reverse',
            invalidateOnRefresh: true
          }
        })
          .from('.about-closing-cta .home-cta-shell', { y: 24, scale: .99, autoAlpha: 0, duration: .9 }, 0)
          .from('.about-closing-cta .home-cta-copy > *', { y: 12, autoAlpha: 0, stagger: .08, duration: .62 }, .18);
      }

      gsap.from('.footer-grid > *, .footer-bottom', {
        immediateRender: false,
        scrollTrigger: {
          trigger: '.site-footer',
          start: 'top 88%',
          toggleActions: 'play reverse play reverse',
          invalidateOnRefresh: true
        },
        y: 24,
        autoAlpha: 0,
        stagger: .06,
        duration: .48,
        ease: 'power2.out'
      });

      revealDonationSection();

      window.setTimeout(() => {
        ScrollTrigger.refresh();
        ScrollTrigger.update();
      }, 280);
      return;
    }

    if (document.body.classList.contains('membership-page')) {
      gsap.timeline({ defaults: { ease: 'power3.out' } })
        .from('.brand, .nav-links > a, .nav-cta', { y: -14, autoAlpha: 0, stagger: .035, duration: .4 })
        .from('.membership-hero-copy > *', { y: 24, autoAlpha: 0, stagger: .07, duration: .52 }, .12);

      gsap.timeline({
        defaults: { immediateRender: false, ease: 'power3.out' },
        scrollTrigger: {
          trigger: '.membership-criteria',
          start: 'top 70%',
          toggleActions: 'play reverse play reverse',
          invalidateOnRefresh: true
        }
      })
        .from('.membership-section-head h2', {
          x: -96,
          autoAlpha: 0,
          duration: 1.35,
          ease: 'power3.out'
        }, 0)
        .from('.membership-section-head > p', {
          x: 96,
          autoAlpha: 0,
          duration: 1.35,
          ease: 'power3.out'
        }, .06);

      gsap.from('.criteria-card:nth-child(-n+2)', {
        immediateRender: false,
        scrollTrigger: {
          trigger: '.criteria-card:nth-child(1)',
          start: 'top 78%',
          toggleActions: 'play reverse play reverse',
          invalidateOnRefresh: true
        },
        y: 76,
        stagger: .16,
        duration: 1.6,
        ease: 'power2.out'
      });

      gsap.from('.criteria-card:nth-child(n+3)', {
        immediateRender: false,
        scrollTrigger: {
          trigger: '.criteria-card:nth-child(3)',
          start: 'top 78%',
          toggleActions: 'play reverse play reverse',
          invalidateOnRefresh: true
        },
        y: 76,
        stagger: .16,
        duration: 1.6,
        ease: 'power2.out'
      });

      gsap.from('.footer-grid > *, .footer-bottom', {
        immediateRender: false,
        scrollTrigger: {
          trigger: '.site-footer',
          start: 'top 88%',
          toggleActions: 'play reverse play reverse',
          invalidateOnRefresh: true
        },
        y: 24,
        autoAlpha: 0,
        stagger: .06,
        duration: .48,
        ease: 'power2.out'
      });

      revealDonationSection();

      window.setTimeout(() => {
        ScrollTrigger.refresh();
        ScrollTrigger.update();
      }, 280);
      return;
    }

    if (document.body.classList.contains('contact-page')) {
      gsap.timeline({ defaults: { ease: 'power3.out' } })
        .from('.brand, .nav-links > a, .nav-cta', { y: -14, autoAlpha: 0, stagger: .035, duration: .4 })
        .from('.contact-hero h1', { y: 30, autoAlpha: 0, duration: .62 }, .16)
        .from('.contact-hero p', { y: 18, autoAlpha: 0, duration: .42 }, .28);

      gsap.timeline({
        defaults: { immediateRender: false, ease: 'power2.out' },
        scrollTrigger: {
          trigger: '.contact-circle-section',
          start: 'top 68%',
          toggleActions: 'play reverse play reverse',
          invalidateOnRefresh: true
        }
      })
        .from('.contact-circle-copy', { x: -110, duration: 1.45 }, 0)
        .from('.circle-contact-form', { x: 120, duration: 1.55 }, .04);

      gsap.from('.footer-grid > *, .footer-bottom', {
        immediateRender: false,
        scrollTrigger: {
          trigger: '.site-footer',
          start: 'top 88%',
          toggleActions: 'play reverse play reverse',
          invalidateOnRefresh: true
        },
        y: 24,
        autoAlpha: 0,
        stagger: .06,
        duration: .48,
        ease: 'power2.out'
      });

      revealDonationSection();

      window.setTimeout(() => {
        ScrollTrigger.refresh();
        ScrollTrigger.update();
      }, 280);
      return;
    }

    gsap.set('.network-traveler', { autoAlpha: 1 });

    const heroStoryMedia = gsap.matchMedia();
    heroStoryMedia.add({
      isMobile: '(max-width: 780px)',
      isDesktop: '(min-width: 781px)'
    }, (context) => {
      const isMobile = context.conditions.isMobile;
      const heroStoryTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: '.story-hero',
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
          invalidateOnRefresh: true
        }
      });

      heroStoryTimeline
        .to('.hero-copy', { yPercent: -12, autoAlpha: 0, duration: .3, ease: 'power1.in' }, 0)
        .to('.scroll-cue', { autoAlpha: 0, duration: .14 }, 0)
        .to('.hero-picture img', {
          scale: isMobile ? 1.045 : 1.075,
          xPercent: isMobile ? -1 : -2,
          yPercent: -1.5,
          duration: .72,
          ease: 'power1.inOut'
        }, 0)
        .to('.image-shade', { opacity: .2, duration: .72, ease: 'power1.out' }, .05);
    });

    gsap.set('.network-path', { drawSVG: '100%' });
    gsap.set('.network-traveler', { autoAlpha: 0 });

    const createLineReveal = ({ trigger, items, start = 'top 72%' }) => {
      const lines = gsap.utils.toArray(items)
        .filter((item) => item && item.textContent.trim())
        .flatMap((item) => SplitText.create(item, {
          type: 'lines',
          linesClass: 'apaf-split-line',
          mask: 'lines',
          aria: 'auto'
        }).lines);

      if (!lines.length) return;

      gsap.from(lines, {
        immediateRender: false,
        scrollTrigger: {
          trigger,
          start,
          toggleActions: 'play reverse play reverse',
          invalidateOnRefresh: true
        },
        yPercent: 112,
        autoAlpha: 0,
        stagger: .045,
        duration: .86,
        ease: 'power3.out'
      });
    };

    [
      {
        trigger: '.story-hero',
        start: 'top 82%',
        items: '.arabic, .identity, .line > span, .intro, .hero-actions .button, .scroll-cue span'
      },
      {
        trigger: '.who-section',
        items: '.who-copy .section-eyebrow, .who-section-title, .who-subheading, .who-description p, .quran-translation p, .quran-translation cite, .who-button'
      },
      {
        trigger: '.challenge-image-panel',
        items: '.challenge-image-heading .section-eyebrow, .challenge-image-heading h2, .challenge-image-intro span, .challenge-overlay-item h3, .challenge-overlay-item p'
      },
      {
        trigger: '.establishment-section',
        items: '.establishment-copy .section-eyebrow, .establishment-copy h2, .establishment-subheading, .establishment-description, .establishment-card-copy h3, .establishment-card-copy p'
      },
      {
        trigger: '.faith-quote',
        items: '.quote-kicker, .quote-arabic, .quote-english, .quote-source'
      },
      {
        trigger: '.departments-editorial',
        items: '.departments-editorial-header .section-eyebrow, .departments-heading-group h2, .departments-subheading, .departments-intro, .department-card-label h3, .department-card-label span, .department-block-copy small, .department-block-copy h3, .department-block-copy p, .department-explore'
      },
      {
        trigger: '.donation-section',
        items: '.donation-copy .section-eyebrow, .donation-copy h2, .donation-copy > p, .donation-copy blockquote, .donation-button, .donation-account-card, .donation-membership-cta h3, .donation-membership-cta .home-cta-button'
      }
    ].forEach(createLineReveal);

    const donationFrame = document.querySelector('.donation-visual-frame');
    if (donationFrame) {
      gsap.from(donationFrame, {
        scrollTrigger: {
          trigger: '.donation-section',
          start: 'top 75%',
          toggleActions: 'play none none reverse'
        },
        yPercent: 22,
        duration: 3,
        ease: 'power2.out'
      });
    }

    const networkOrbit = document.querySelector('.network-orbit');
    const nodeFaces = gsap.utils.toArray('.node-face');
    if (networkOrbit && nodeFaces.length) {
      gsap.set(networkOrbit, { svgOrigin: '310 310' });
      gsap.set(nodeFaces, { svgOrigin: '0 0' });

      const orbitSpin = gsap.timeline({ paused: true, repeat: -1 })
        .to(networkOrbit, { rotation: 360, duration: 28, ease: 'none' }, 0)
        .to(nodeFaces, { rotation: -360, duration: 28, ease: 'none' }, 0);

      ScrollTrigger.create({
        trigger: '.who-section',
        start: () => window.matchMedia('(max-width: 780px)').matches ? 'top 52%' : 'top 42%',
        end: 'bottom top',
        onEnter: () => orbitSpin.play(),
        onEnterBack: () => orbitSpin.play(),
        onLeave: () => orbitSpin.pause(),
        onLeaveBack: () => orbitSpin.pause()
      });
    }

    const challengeMedia = gsap.matchMedia();
    challengeMedia.add('(min-width: 781px)', () => {
      const backgroundDrift = gsap.to('.challenge-image-panel', {
        backgroundPosition: '50% 58%',
        ease: 'none',
        scrollTrigger: {
          trigger: '.challenge-image-panel',
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
          invalidateOnRefresh: true
        }
      });

      return () => backgroundDrift.kill();
    });

    const establishmentCards = gsap.utils.toArray('.establishment-card');
    const establishmentLabels = gsap.utils.toArray('.establishment-progress span');
    const establishmentTrack = document.querySelector('.establishment-track');
    const setEstablishmentActive = (activeIndex) => {
      establishmentCards.forEach((card, index) => card.classList.toggle('active', index === activeIndex));
      establishmentLabels.forEach((label, index) => label.classList.toggle('active', index === activeIndex));
    };

    setEstablishmentActive(0);

    const establishmentMedia = gsap.matchMedia();
    establishmentMedia.add('(min-width: 901px)', () => {
      const getStep = () => establishmentCards.length > 1
        ? establishmentCards[1].offsetTop - establishmentCards[0].offsetTop
        : 0;

      const trackTween = gsap.to(establishmentTrack, {
        y: () => -getStep() * (establishmentCards.length - 1),
        ease: 'none',
        scrollTrigger: {
          trigger: '.establishment-section',
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => setEstablishmentActive(Math.round(self.progress * (establishmentCards.length - 1)))
        }
      });

      return () => {
        trackTween.scrollTrigger?.kill();
        trackTween.kill();
        gsap.set(establishmentTrack, { clearProps: 'transform' });
      };
    });

    gsap.timeline({
      defaults: { immediateRender: false, ease: 'power3.out' },
      scrollTrigger: {
        trigger: '.department-blocks',
        start: 'top 72%',
        toggleActions: 'play reverse play reverse',
        invalidateOnRefresh: true
      }
    })
      .from('.department-block', {
        y: 42,
        autoAlpha: 0,
        stagger: .11,
        duration: .9
      }, 0)
      .fromTo('.department-media-mask',
        { scaleX: 1 },
        { scaleX: 0, stagger: .11, duration: 1.08, ease: 'power2.inOut' },
        .08
      )
      .from('.department-card-label', {
        y: 12,
        autoAlpha: 0,
        stagger: .1,
        duration: .58,
        ease: 'power2.out'
      },
        .42
      );

    // Recalculate after fonts, media and an optional URL hash have settled.
    // This keeps direct section refreshes and back/forward navigation in sync.
    window.setTimeout(() => {
      ScrollTrigger.refresh();
      ScrollTrigger.update();
    }, 280);
  };

  const initDepartmentCards = () => {
    const cards = [...document.querySelectorAll('.department-block')];
    if (!cards.length || !window.matchMedia('(hover: none), (pointer: coarse)').matches) return;

    cards.forEach((card) => {
      card.addEventListener('click', (event) => {
        if (event.target.closest('a')) return;
        const willOpen = !card.classList.contains('is-active');
        cards.forEach((item) => item.classList.remove('is-active'));
        if (willOpen) card.classList.add('is-active');
      });
    });
  };

  const initSite = () => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (document.body?.dataset.staticLanguage) {
      document.documentElement.lang = document.body.dataset.staticLanguage;
      document.documentElement.dir = 'ltr';
    } else {
      setLanguage(getPreferredLanguage());
      initLanguageToggle();
    }
    initNavigation(reducedMotion);
    initDepartmentCards();
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => initAnimations(reducedMotion));
    } else {
      initAnimations(reducedMotion);
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSite, { once: true });
  } else {
    initSite();
  }
})();
