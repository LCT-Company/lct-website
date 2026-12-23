import type { PrivacyPage } from '../legal';

// Privacy policy text, as approved by the founder on 2026-12-10.
// Keep the same structure as the Arabic file (tests/i18n.test.ts checks the keys match).
const privacy: PrivacyPage = {
  "home": "Home",
  "privacyPolicy": "Privacy policy",
  "inShortThisWebsite": "In short: this website uses no cookies and no tracking, and collects nothing from you except what you choose to send us by email.",
  "onThisPage": "On this page",
  "updated": "Effective date and last updated: 11 December 2026",
  "sections": [
    {
      "id": "p1",
      "title": "Definitions",
      "blocks": [
        {
          "kind": "p",
          "text": "The following words and expressions have the meanings set out below wherever they appear in this Policy:"
        },
        {
          "kind": "ol",
          "items": [
            {
              "label": "Law:",
              "text": "the Personal Data Protection Law issued by Law No. 151 of 2020, and its Executive Regulations."
            },
            {
              "label": "Centre:",
              "text": "the Personal Data Protection Centre established under the Law."
            },
            {
              "label": "Personal Data:",
              "text": "any data relating to an identified natural person, or one who can be identified directly or indirectly."
            },
            {
              "label": "Processing:",
              "text": "any operation performed on Personal Data, such as collection, recording, storage, use, disclosure, transfer or erasure."
            },
            {
              "label": "Company, Website and User:",
              "text": "the Company is LCT for digital solutions, whose details are set out in section 2; the Website is lct-eg.com and its Arabic version; and a User is anyone who visits the Website or writes to the Company through it."
            }
          ]
        }
      ]
    },
    {
      "id": "p2",
      "title": "Controller and contact details",
      "blocks": [
        {
          "kind": "p",
          "text": "The controller of the Personal Data covered by this Policy is LCT for digital solutions, an Egyptian limited liability company registered in the Commercial Register under No. 314319 at the Cairo Investment Commercial Register Office, with its head office at 4 El Obour Buildings, Office B1, 7th Floor, Apt. 5, Salah Salem, Heliopolis, Cairo, Arab Republic of Egypt. All requests and enquiries about Personal Data should be sent to info@lct-eg.com."
        }
      ]
    },
    {
      "id": "p3",
      "title": "Scope",
      "blocks": [
        {
          "kind": "ol",
          "items": [
            {
              "text": "This Policy applies to the Website and to correspondence that Users send to the Company through it."
            },
            {
              "text": "This Policy does not apply to:",
              "sub": [
                "The apps and sites of brands owned by the Company, such as Saloony, each of which is governed by its own privacy policy published within it.",
                "Data that the Company processes on behalf of its clients in the course of providing its services, which is governed by the contract concluded with each client."
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "p4",
      "title": "Data processed by the Company",
      "blocks": [
        {
          "kind": "p",
          "label": "First: technical data.",
          "text": "The Company's hosting provider (Vercel) automatically records standard technical data about each request made to the Website, such as IP address, browser and device type, the page requested, the time of the request and the referring site. Its firewall inspects these requests to block intrusion attempts and harmful automated traffic. The Company does not use this data to identify Users or to build profiles of them."
        },
        {
          "kind": "p",
          "label": "Second: correspondence data.",
          "text": "When a User emails the Company, the Company receives the sender's name, email address, the content of the message and any attachments, and any other details the sender chooses to include, such as employer, job title or phone number."
        },
        {
          "kind": "p",
          "label": "Third: data the Company does not process.",
          "text": "The Website uses no cookies or similar technologies, no analytics tools such as Google Analytics, no advertising pixels such as those of Meta or TikTok, and no registration forms or accounts. Fonts and images are served from the Website's own domain, and the office map is a static image. Clicking the \"Get directions\" link takes the User to Google Maps, where Google's privacy policy applies."
        },
        {
          "kind": "p",
          "label": "Fourth: sensitive data.",
          "text": "Users must not send sensitive Personal Data, such as health or financial data or data relating to children, by email."
        }
      ]
    },
    {
      "id": "p5",
      "title": "Purposes and legal bases of Processing",
      "blocks": [
        {
          "kind": "table",
          "head": [
            "Purpose",
            "Data",
            "Legal basis"
          ],
          "rows": [
            [
              "Operating the Website and securing it against intrusion and misuse",
              "Technical data",
              "The Company's legitimate interest in securing the Website"
            ],
            [
              "Replying to correspondence and handling requests",
              "Correspondence data",
              "The data subject's request and steps taken at their request before entering into a contract, and the Company's legitimate interest in replying to its correspondence"
            ],
            [
              "Performing a contract if the User becomes a client",
              "Correspondence data",
              "Performance of the contract"
            ],
            [
              "Complying with legal and tax obligations and with requests from competent authorities",
              "Only what is required",
              "Legal obligation"
            ]
          ]
        },
        {
          "kind": "p",
          "text": "The Company does not sell Personal Data, does not use it for marketing without the data subject's consent, and does not take decisions about any person based solely on automated Processing."
        }
      ]
    },
    {
      "id": "p6",
      "title": "Disclosure of data",
      "blocks": [
        {
          "kind": "p",
          "text": "The Company discloses Personal Data only to the following, and only to the extent necessary:"
        },
        {
          "kind": "ol",
          "items": [
            {
              "label": "Service providers processing data on the Company's behalf:",
              "text": "Vercel Inc. (website hosting and security) and Google (email through Google Workspace), which process it on the Company's instructions and under their contracts with the Company."
            },
            {
              "label": "Competent authorities:",
              "text": "where required by law, a court order or an official request from a competent authority."
            },
            {
              "label": "The Company's professional advisers:",
              "text": "such as its lawyer and auditor, only as necessary and subject to a duty of confidentiality."
            },
            {
              "label": "In a restructuring:",
              "text": "or a sale of all or part of the Company's business, provided that the new party is bound by this Policy."
            }
          ]
        }
      ]
    },
    {
      "id": "p7",
      "title": "Transfers outside the Arab Republic of Egypt",
      "blocks": [
        {
          "kind": "p",
          "text": "The servers of Vercel and Google are located outside the Arab Republic of Egypt, so Personal Data may be transferred to or stored outside Egypt. The Company complies with the Law in doing so and works with providers that apply an appropriate level of protection."
        }
      ]
    },
    {
      "id": "p8",
      "title": "Retention",
      "blocks": [
        {
          "kind": "ol",
          "items": [
            {
              "label": "Technical data:",
              "text": "kept by the hosting provider for a short period set by its systems, then erased automatically."
            },
            {
              "label": "Correspondence that does not lead to a contract:",
              "text": "kept by the Company for 24 months from the date of the last message, then erased, unless the law requires a longer period or the data is needed for an existing dispute."
            },
            {
              "label": "Client correspondence:",
              "text": "kept for the term of the contract and for 5 years after it ends, or for any longer period the law requires."
            }
          ]
        }
      ]
    },
    {
      "id": "p9",
      "title": "Data security",
      "blocks": [
        {
          "kind": "p",
          "text": "The Company takes appropriate technical and organisational measures to protect Personal Data, including encrypted connections to the Website (HTTPS), a firewall that blocks intrusion attempts, two-step verification on Company accounts, and access to email limited to Company staff who need it. However, no method of transmission or storage over the internet is 100% secure. If a breach affects Personal Data, the Company will notify the Centre and the data subject within the time limits set by the Law."
        }
      ]
    },
    {
      "id": "p10",
      "title": "Your rights",
      "blocks": [
        {
          "kind": "ol",
          "items": [
            {
              "text": "Under the Law, the data subject has the right to:",
              "sub": [
                "Know about, access and obtain the Personal Data the Company holds about them.",
                "Withdraw any prior consent to its Processing.",
                "Have it corrected, amended, erased or updated.",
                "Restrict Processing to a defined scope, and object to Processing.",
                "Be informed of any breach of their Personal Data.",
                "Lodge a complaint with the Centre."
              ]
            },
            {
              "text": "These rights may be exercised by a request sent to info@lct-eg.com. The Company will respond within the period set by the Law and its Executive Regulations and may ask for proof of the requester's identity before acting on it."
            },
            {
              "text": "Residents of the European Union or the United Kingdom also have the rights granted by their local law, including the right to data portability and the right to lodge a complaint with the competent data protection authority."
            }
          ]
        }
      ]
    },
    {
      "id": "p11",
      "title": "Children's data",
      "blocks": [
        {
          "kind": "p",
          "text": "The Website is intended for businesses and adults, not for children under 18. The Company does not knowingly collect children's data and will erase any data of a child it learns it has received without a guardian's consent."
        }
      ]
    },
    {
      "id": "p12",
      "title": "Cookies",
      "blocks": [
        {
          "kind": "p",
          "text": "The Website uses no cookies or similar technologies. If any are used in future, this Policy will be updated and the User's consent will be requested where the law requires it."
        }
      ]
    },
    {
      "id": "p13",
      "title": "Changes to this Policy",
      "blocks": [
        {
          "kind": "p",
          "text": "The Company may amend this Policy from time to time. The amended version will be published on this page with its effective date, and any material change will be highlighted at the top of the page."
        }
      ]
    },
    {
      "id": "p14",
      "title": "Language",
      "blocks": [
        {
          "kind": "p",
          "text": "This Policy is drawn up in Arabic and English. In the event of any discrepancy or conflict between the two texts, the Arabic text prevails."
        }
      ]
    },
    {
      "id": "p15",
      "title": "Contact",
      "blocks": [
        {
          "kind": "p",
          "text": "Any enquiries or requests about Personal Data may be sent to info@lct-eg.com, or by post to the Company's head office stated in section 2."
        }
      ]
    }
  ]
};

export default privacy;
