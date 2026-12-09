// Privacy Policy draft. Every statement about data must match the code. Re-check these when they change:
// apps/medsophia/{server.ts, leads.ts, firestore.rules, index.html, public/sw.js},
// src/hooks/*, src/components/{AuthModal, SophiaScreen, CareCircleScreen, CareTeamModal, BotScreen, BetaNote}.tsx
// and apps/web/src/content/en/contact.ts. Decision D7: processors are named here and not on marketing pages.
import type { LegalDoc } from '.';

export const privacy: LegalDoc = {
  title: 'Privacy Policy',
  summary: [
    'The website collects what you type into its forms.',
    'The app saves your account and what you add to it, including health information.',
    'Questions for Sophia and summary requests are sent to an AI company.',
    'What you enter on the MaterniBot screen is not private. Other app users may see it.',
    'You cannot delete your account yourself yet. You have to ask us.',
  ],
  sections: [
    {
      id: 'who-we-are',
      title: 'Who we are',
      blocks: [
        {
          type: 'p',
          text: 'Maa42 is a team based in Dhaka, Bangladesh. This policy covers the Maa42 website and the MedSophia Maa42 app, which is in beta.',
        },
        {
          type: 'list',
          items: [
            'Organisation responsible for your data: [Legal entity name]',
            'Address: [Registered address in Dhaka]',
            'Privacy contact: [Privacy contact email]',
          ],
        },
      ],
    },
    {
      id: 'website',
      title: 'What the website collects',
      blocks: [
        { type: 'p', text: 'We collect only what you type into a form, with the date, time and your consent.' },
        {
          type: 'list',
          items: [
            'Early access: your email, whether you are expecting, a new mother, a partner or a family member, your country, your preferred language, your MaterniBot waitlist choice and, if you give it, your name.',
            'Partner enquiries: your name, organisation, role, email and message.',
            'General, press or safety messages: your name, email, topic and message.',
          ],
        },
        {
          type: 'p',
          text: 'Choosing “Expecting” or “A new mother” tells us something about your health. Please don’t share other medical details in these forms.',
        },
        {
          type: 'p',
          text: 'Our server passes each form to [Service that receives form messages] and does not save its own copy. To limit spam, it holds your IP address and the times you sent a form in memory. This is cleared when the server restarts.',
        },
        {
          type: 'p',
          text: 'The website sets no cookies, saves nothing in your browser and uses no analytics tool today.',
        },
      ],
    },
    {
      id: 'app',
      title: 'What the app collects',
      blocks: [
        {
          type: 'list',
          items: [
            'Account: your name, email and password. The sign-in service holds your password. Our database does not.',
            'Stage: whether you are pregnant or after birth, your due date, week, trimester or day after birth.',
            'Your Maa42 ID.',
            'What you add: mood check-ins and notes, baby kick sessions, vitals logs (blood pressure, weight change and symptoms) and care contacts (such as name, role, place, next appointment and picture link).',
            'Community: connection requests, connections, blocks, messages and notifications.',
            'MaterniBot screen: your due date, language, reminders (which can name a medicine and dose) and symptom notes. The screen also shows readings from the MaterniBot service.',
          ],
        },
        {
          type: 'p',
          text: 'The app does not save your Sophia chat to your account. A summary PDF is made on your own device.',
        },
      ],
    },
    {
      id: 'health',
      title: 'Health information and AI',
      blocks: [
        {
          type: 'p',
          text: 'Much of what you add is health information, which is sensitive. The app uses it to show your stage, keep your logs, answer your questions and draft a summary when you ask.',
        },
        {
          type: 'p',
          text: 'Legal basis for using health information, and how your consent is recorded: [Legal basis and consent method]',
        },
        {
          type: 'list',
          items: [
            'A question to Sophia is sent with your name and stage to our server and then to an AI company, Groq.',
            'A check for some urgent English words runs first. When it matches, the app answers on your device and does not send that message.',
            'A summary request sends your latest vitals entry and your stage to the same company. Your name is not added to it.',
            'How long the AI company keeps this text and whether it uses it for training: [AI provider data terms]',
          ],
        },
        { type: 'p', text: 'The app has no advertising or analytics tools.' },
        { type: 'p', text: 'Selling or sharing data for other purposes: [Statement on selling or sharing data]' },
      ],
    },
    {
      id: 'who-can-see',
      title: 'Who can see your information',
      blocks: [
        {
          type: 'list',
          items: [
            'Database rules limit your private profile, care contacts and vitals logs to your signed-in account.',
            'Messages are limited to the people in the chat. We do not check messages before they are sent.',
            'Other signed-in members can find your name and Maa42 ID. That searchable profile holds no health data.',
            'When you send a message, the other person also gets a notification with up to the first 80 characters.',
            'MaterniBot entries are not tied to your account, and other app users may see them.',
          ],
        },
        {
          type: 'p',
          text: 'The database rules apply to app users, not to whoever manages the database. People at Maa42 with access: [Who can access the database]',
        },
        { type: 'p', text: 'Nothing is sent to your care contacts automatically.' },
      ],
    },
    {
      id: 'processors',
      title: 'Companies that process data for us',
      blocks: [
        {
          type: 'table',
          caption: 'Services that receive data from the website or app',
          columns: ['Service', 'What it is for', 'What it receives'],
          rows: [
            [
              'Google (Firebase Authentication and Cloud Firestore)',
              'Sign-in, password reset emails and the app database',
              'Your account details and what is saved in your account',
            ],
            [
              'Groq',
              'The AI model behind Sophia and the summaries',
              'Your question, name and stage, or your latest vitals entry and stage',
            ],
            [
              'MaterniBot service, run on [MaterniBot hosting provider]',
              'Prototype reminders, symptom notes and readings',
              'What you enter on the MaterniBot screen',
            ],
            [
              'DiceBear',
              'Makes a picture from initials for a care contact without a picture link',
              'The contact’s name and your IP address',
            ],
            ['Google Fonts', 'Fonts in the app (not the website)', 'Your IP address and browser details'],
            [
              '[Hosting provider]',
              'Runs the website and the app server',
              'Web requests, including your IP address, form messages and AI requests',
            ],
            ['[Service that receives form messages]', 'Receives website form messages', 'What you typed into the form'],
            [
              '[Email provider]',
              'Email between you and the Maa42 team (password resets are sent by Firebase)',
              'Your email address and message',
            ],
            ['Analytics: none today', 'Not used', 'Nothing'],
          ],
        },
        {
          type: 'p',
          text: 'If you add your own picture link for a care contact, the site that hosts the picture receives your IP address.',
        },
      ],
    },
    {
      id: 'transfers',
      title: 'Where data is processed',
      blocks: [
        { type: 'p', text: 'Some of these companies may process data outside Bangladesh.' },
        {
          type: 'list',
          items: [
            'Where the app database is stored: [Database region]',
            'Protection for data sent abroad: [Transfer safeguards]',
          ],
        },
      ],
    },
    {
      id: 'retention',
      title: 'How long we keep it',
      blocks: [
        { type: 'p', text: 'The app does not delete account data automatically today.' },
        {
          type: 'list',
          items: [
            'Account data: [Retention period for account data]',
            'Website form messages: [Retention period for form messages]',
            'Server logs: [Retention period for server logs]',
          ],
        },
      ],
    },
    {
      id: 'deletion',
      title: 'Deleting your data',
      blocks: [
        {
          type: 'p',
          text: 'There is no delete-account button yet, and saved vitals logs cannot be edited or deleted in the app.',
        },
        {
          type: 'list',
          items: [
            'To ask for deletion, use the “Request data deletion” link in the app if you see it. You can also write to [Privacy contact email] or use our contact page.',
            'You can delete a care contact yourself.',
            'You can delete a message you sent for everyone. The short preview already in the other person’s notifications is not removed by this.',
            'Who handles requests, how we check it is you and how long it takes: [Deletion process and response time]',
            'Removing MaterniBot entries, which are not tied to an account: [MaterniBot deletion process]',
          ],
        },
        { type: 'link', label: 'Go to the contact page', to: '/contact' },
      ],
    },
    {
      id: 'your-device',
      title: 'What stays on your device',
      blocks: [
        {
          type: 'p',
          text: 'The app uses your browser’s storage to keep you signed in until you sign out. The “Remember me” box does not change this yet. It also saves app files so it can open quickly. It does not save server replies or database records in that file cache.',
        },
        { type: 'p', text: 'Sign out when you use a shared phone or computer.' },
      ],
    },
    {
      id: 'rights',
      title: 'Your rights',
      blocks: [
        { type: 'p', text: 'You can change your name and stage in your app profile. You can also ask us to:' },
        {
          type: 'list',
          items: [
            'tell you what data we hold about you and give you a copy',
            'correct it',
            'delete it',
            'stop using it, by withdrawing your consent',
          ],
        },
        {
          type: 'p',
          text: 'Rights, time limits and how to complain under the Personal Data Protection Act, 2026: [Counsel wording on legal rights and complaints]',
        },
      ],
    },
    {
      id: 'age',
      title: 'Age',
      blocks: [
        { type: 'p', text: 'The app does not check your age today.' },
        { type: 'p', text: 'Minimum age, and consent for anyone under 18: [Age and parental consent rule]' },
      ],
    },
    {
      id: 'security',
      title: 'Security',
      blocks: [
        { type: 'p', text: 'No online service is completely safe, and this one is still in beta.' },
        {
          type: 'p',
          text: 'How data is protected, and what we do after a data breach: [Security and breach statement]',
        },
      ],
    },
    {
      id: 'changes',
      title: 'Changes and contact',
      blocks: [
        {
          type: 'p',
          text: 'We will change the version and date on this page when the policy changes. How we tell you about important changes: [Notice of changes]',
        },
        { type: 'p', text: 'Questions about your data: [Privacy contact email]' },
      ],
    },
  ],
  history: [{ version: '0.1', date: '2026-12-08', dateLabel: '8 December 2026', note: 'First draft for counsel.' }],
};
