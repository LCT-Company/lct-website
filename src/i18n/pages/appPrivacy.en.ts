import type { AppPrivacyPage } from '../legal';

// Privacy policy of the Expenses Tracker app. Keep the same structure in both languages.
// It describes what the app does: change it here when the app's data handling changes.
const appPrivacy: AppPrivacyPage = {
  "home": "Home",
  "app": "Expenses Tracker",
  "privacyPolicy": "Privacy policy",
  "heading": "Expenses Tracker privacy policy",
  "lead": "In short: the app has no server of its own. What you record goes to a Google Sheet in your own Google Drive and stays on your phone. We do not receive it, sell it or use it for advertising.",
  "onThisPage": "On this page",
  "updated": "Last updated: 24 December 2026",
  "sections": [
    {
      "id": "a1",
      "title": "Who we are",
      "blocks": [
        {
          "kind": "p",
          "text": "This policy covers the Expenses Tracker app for Android, published by LCT for digital solutions, Cairo, Egypt (“we”)."
        }
      ]
    },
    {
      "id": "a2",
      "title": "Google user data",
      "blocks": [
        {
          "kind": "p",
          "text": "When you sign in with Google, the app uses:"
        },
        {
          "kind": "ol",
          "items": [
            {
              "label": "Your name and email address:",
              "text": "to show which account is signed in and to remember which sheet belongs to it. They stay on your phone."
            },
            {
              "label": "Permission to your Google Sheets:",
              "text": "to make your expenses sheet, or open the one you choose from your Google Drive, and to read and update that sheet. Google’s permission covers only the files the app made and the ones you chose for it, not the rest of your Drive."
            }
          ]
        },
        {
          "kind": "p",
          "text": "The app’s use and transfer of information received from Google APIs adheres to the [Google API Services User Data Policy](https://developers.google.com/terms/api-services-user-data-policy), including the Limited Use requirements. We do not transfer this information to others, use it for advertising, let people read it, or use it to train AI models."
        }
      ]
    },
    {
      "id": "a3",
      "title": "What you record",
      "blocks": [
        {
          "kind": "p",
          "text": "Expenses, income, accounts and balances, budgets, debts, instalments and assets are saved in your Google Sheet. The phone keeps a copy so the app opens quickly, and keeps new entries until they reach the sheet."
        }
      ]
    },
    {
      "id": "a4",
      "title": "Text messages (SMS), only if you allow it",
      "blocks": [
        {
          "kind": "ol",
          "items": [
            {
              "text": "The app works without this permission. You can take it back at any time in your phone’s settings."
            },
            {
              "text": "It looks for messages about money from banks, wallets and other companies. It ignores messages sent from people’s phone numbers."
            },
            {
              "text": "It reads such messages as they arrive, also when the app is closed. To recognise a monthly subscription, it also looks at bank messages from about the last two and a half months."
            },
            {
              "text": "From a message it takes the amount, the shop or person named, the date, the kind of transaction and which of your accounts it belongs to. These are saved on your phone, and in your Google Sheet when the transaction is recorded."
            },
            {
              "text": "The text of the message is never saved and never leaves your phone. One-time codes, full card or account numbers, and the balance in the message are not saved."
            },
            {
              "text": "If you type your name in the message settings, it stays on your phone. It is used to recognise transfers between your own accounts."
            }
          ]
        }
      ]
    },
    {
      "id": "a5",
      "title": "Notifications",
      "blocks": [
        {
          "kind": "p",
          "text": "Questions about transactions and the daily summary are made on your phone. We do not send them from a server."
        }
      ]
    },
    {
      "id": "a6",
      "title": "Other services",
      "blocks": [
        {
          "kind": "ol",
          "items": [
            {
              "label": "Google:",
              "text": "sign-in, Google Sheets and Google Drive, under [Google’s privacy policy](https://policies.google.com/privacy). Google Play may give us general statistics and crash reports, depending on your phone’s settings."
            },
            {
              "label": "xaus.com:",
              "text": "only when you tap to get the world gold price. The request carries nothing about you or your money, but like any website it can see your internet address."
            }
          ]
        },
        {
          "kind": "p",
          "text": "The app has no advertising and no analytics or tracking tools."
        }
      ]
    },
    {
      "id": "a7",
      "title": "Storage and security",
      "blocks": [
        {
          "kind": "p",
          "text": "Data travels to Google over an encrypted connection. On the phone, it is kept in the app’s private storage. If your phone’s Android backup is on, a copy of the app’s data may be included in the backup in your Google account."
        }
      ]
    },
    {
      "id": "a8",
      "title": "Keeping and deleting your data",
      "blocks": [
        {
          "kind": "p",
          "text": "We hold no copy of your data, so you control how long it is kept."
        },
        {
          "kind": "ol",
          "items": [
            {
              "label": "On the phone:",
              "text": "open Settings in the app and choose “Delete my data”. This deletes everything the app keeps on the phone, takes back its access to your Google account and stops it reading bank messages. Without opening the app: uninstall it, or clear its data in the phone’s settings. Signing out removes the phone’s copy of the sheet, but not bank messages waiting for an answer, entries not sent yet, or what the app has learned about shops."
            },
            {
              "label": "In Google Drive:",
              "text": "delete the expenses sheet from your Drive, then empty the Drive bin."
            },
            {
              "label": "Access to your Google account:",
              "text": "remove Expenses Tracker at [myaccount.google.com/connections](https://myaccount.google.com/connections)."
            }
          ]
        },
        {
          "kind": "p",
          "text": "The app does not create an account with us. For help, write to info@lct-eg.com. If you email us, we use your message only to answer you."
        }
      ]
    },
    {
      "id": "a9",
      "title": "Children",
      "blocks": [
        {
          "kind": "p",
          "text": "The app is not aimed at children."
        }
      ]
    },
    {
      "id": "a10",
      "title": "Changes and contact",
      "blocks": [
        {
          "kind": "p",
          "text": "If this policy changes, the new version is published here with a new date. Questions and requests: info@lct-eg.com, LCT for digital solutions, 4 El Obour Buildings, Office B1, 7th Floor, Apt. 5, Salah Salem, Heliopolis, Cairo, Egypt."
        }
      ]
    }
  ]
};

export default appPrivacy;
