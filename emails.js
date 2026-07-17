/* Email pool for Mailbox Cleanup — Outlook phishing practice */
window.MAILBOX_EMAILS = [
  {
    id: 1,
    subject: "Your Order #TSX-78492 is Ready for Shipping",
    preview: "Good news! Your 200 meters of premium Thai silk have been packed and will ship tomorrow from Bangkok.",
    time: "8:22 AM",
    isPhishing: false,
    sender: {
      displayName: "Thai Silk Exporters",
      fromAddress: "orders@thaisilkexport.co.th",
      replyTo: null,
      spoofTechnique: null
    },
    links: [
      { displayText: "Track shipment now", href: "https://thaisilkexport.co.th/track/78492", isMalicious: false, technique: null }
    ],
    attachments: [],
    bodyHTML: `<p>Dear Valued Customer,</p><p>We are happy to confirm that your recent order has been processed and is ready for dispatch from our Bangkok warehouse.</p><p>Expected delivery in Phuket: 5 working days.</p><p><span class="interactive" data-link-idx="0">Track shipment now</span></p>`,
    teachBack: {
      correctWhy: "Sender domain matches the company, and the link goes to the same website.",
      missedSignals: ["From address uses thaisilkexport.co.th", "Link host matches the sender domain"]
    }
  },
  {
    id: 2,
    subject: "URGENT: Tax Invoice #TH-2026-3341 Due Today",
    preview: "Your Q1 2026 tax invoice is overdue. Click to pay immediately or face penalties.",
    time: "9:05 AM",
    isPhishing: true,
    sender: {
      displayName: "Revenue Department",
      fromAddress: "noreply@rd-thailand.com",
      replyTo: "support@rd-thailand.com",
      spoofTechnique: "cousin_domain"
    },
    links: [
      { displayText: "Pay Tax Now", href: "https://rd-thailand.com/pay?ref=3341", isMalicious: true, technique: "lookalike_host" }
    ],
    attachments: [],
    bodyHTML: `<p>Dear Business Partner,</p><p>This is a final notice regarding your outstanding tax obligation.</p><p>Please settle immediately to avoid penalties.</p><p><span class="interactive" data-link-idx="0">Pay Tax Now</span></p>`,
    teachBack: {
      correctWhy: "The display name looks official, but the real domain is rd-thailand.com — not the government site.",
      missedSignals: ["Cousin domain (rd-thailand.com)", "Urgent payment pressure", "Link goes to the same lookalike host"]
    }
  },
  {
    id: 3,
    subject: "Booking Confirmation - Villa 12, 3 nights in March",
    preview: "Thank you for choosing us! Your booking is confirmed with full payment received.",
    time: "10:15 AM",
    isPhishing: false,
    sender: {
      displayName: "Phuket Resort Group",
      fromAddress: "bookings@phuketresortgroup.com",
      replyTo: null,
      spoofTechnique: null
    },
    links: [],
    attachments: [
      { displayName: "booking-confirmation.pdf", realName: "Phuket_Resort_Booking_Confirmation_Mar2026.pdf", extension: "pdf", isMalicious: false, technique: null }
    ],
    bodyHTML: `<p>Krabi, Thailand — March 2026</p><p>Your luxury villa booking is confirmed. We look forward to welcoming you.</p><p>Please keep the attached confirmation for check-in.</p>`,
    teachBack: {
      correctWhy: "Known resort sender and a normal PDF confirmation attachment.",
      missedSignals: ["Legitimate .pdf attachment", "Sender domain matches the resort brand"]
    }
  },
  {
    id: 4,
    subject: "Air Waybill Update - Shipment BKK-SIN-987654",
    preview: "Your cargo has cleared customs and is now on board flight TG-456.",
    time: "11:40 AM",
    isPhishing: false,
    sender: {
      displayName: "Thai Airways Cargo",
      fromAddress: "cargo@thaiairways.com",
      replyTo: null,
      spoofTechnique: null
    },
    links: [
      { displayText: "View Air Waybill", href: "https://thaiairways.com/awb/987654", isMalicious: false, technique: null }
    ],
    attachments: [],
    bodyHTML: `<p>Dear Freight Forwarder,</p><p>Your shipment has been loaded. Real-time tracking is available below.</p><p><span class="interactive" data-link-idx="0">View Air Waybill</span></p>`,
    teachBack: {
      correctWhy: "Airline domain and link both point to thaiairways.com.",
      missedSignals: ["From @thaiairways.com", "Link host matches"]
    }
  },
  {
    id: 5,
    subject: "Security Alert: Unusual Login Detected",
    preview: "We noticed a login from an unknown device in Chiang Mai. Verify your account now.",
    time: "12:03 PM",
    isPhishing: true,
    sender: {
      displayName: "Krungthai Bank",
      fromAddress: "alerts@krungthai-secure.net",
      replyTo: "helpdesk@krungthai-secure.net",
      spoofTechnique: "lookalike"
    },
    links: [
      { displayText: "Verify Account", href: "https://krungthai-secure.net/verify?session=x91", isMalicious: true, technique: "lookalike_host" }
    ],
    attachments: [],
    bodyHTML: `<p>Dear Customer,</p><p>We detected a sign-in from an unrecognized device in Chiang Mai.</p><p>Protect your account by verifying your identity immediately.</p><p><span class="interactive" data-link-idx="0">Verify Account</span></p>`,
    teachBack: {
      correctWhy: "Real Krungthai mail comes from krungthai.com / ktb.co.th — not krungthai-secure.net.",
      missedSignals: ["Lookalike domain (krungthai-secure.net)", "Fear-based ‘verify now’ link"]
    }
  },
  {
    id: 6,
    subject: "Invoice #CM-2026-112 for March Delivery",
    preview: "Please find attached your invoice for 500kg of premium Arabica beans.",
    time: "1:30 PM",
    isPhishing: false,
    sender: {
      displayName: "Chiang Mai Coffee Suppliers",
      fromAddress: "invoices@cmcoffee.co.th",
      replyTo: null,
      spoofTechnique: null
    },
    links: [],
    attachments: [
      { displayName: "invoice.pdf", realName: "CMCoffee_Invoice_2026-112.pdf", extension: "pdf", isMalicious: false, technique: null }
    ],
    bodyHTML: `<p>Thank you for your continued partnership.</p><p>Payment due in 14 days. Bank details are included in the attached invoice.</p>`,
    teachBack: {
      correctWhy: "Expected supplier invoice with a standard PDF.",
      missedSignals: ["Attachment ends in .pdf only", "Sender matches known supplier"]
    }
  },
  {
    id: 7,
    subject: "Special Offer: 30% off Pattaya Conference Packages",
    preview: "Book your corporate event before 31 March and enjoy exclusive rates.",
    time: "2:45 PM",
    isPhishing: false,
    sender: {
      displayName: "Tourism Authority of Thailand",
      fromAddress: "promo@tourismthailand.org",
      replyTo: null,
      spoofTechnique: null
    },
    links: [
      { displayText: "View Packages", href: "https://tourismthailand.org/pattaya-corporate", isMalicious: false, technique: null }
    ],
    attachments: [],
    bodyHTML: `<p>Dear Corporate Client,</p><p>We are pleased to offer special rates for events in Pattaya.</p><p><span class="interactive" data-link-idx="0">View Packages</span></p>`,
    teachBack: {
      correctWhy: "Official tourism domain and matching link.",
      missedSignals: ["@tourismthailand.org", "Link stays on tourismthailand.org"]
    }
  },
  {
    id: 8,
    subject: "Account Suspension Warning - Action Required",
    preview: "Your SCB business account will be suspended in 24 hours unless verified.",
    time: "3:10 PM",
    isPhishing: true,
    sender: {
      displayName: "Siam Commercial Bank",
      fromAddress: "noreply@scb-online-support.com",
      replyTo: "verify@scb-online-support.com",
      spoofTechnique: "display_name"
    },
    links: [
      { displayText: "scb.co.th/verify", href: "https://scb-online-support.com/verify-account", isMalicious: true, technique: "misleading_text" }
    ],
    attachments: [],
    bodyHTML: `<p>Dear Valued Client,</p><p>Due to unusual activity, your business account may be suspended within 24 hours.</p><p>Please re-verify to keep access:</p><p><span class="interactive" data-link-idx="0">scb.co.th/verify</span></p>`,
    teachBack: {
      correctWhy: "The blue text looks like scb.co.th, but the real link goes to scb-online-support.com.",
      missedSignals: ["Display name says SCB, From is scb-online-support.com", "Link text does not match real URL"]
    }
  },
  {
    id: 9,
    subject: "Delivery Update: Container THA-7781 arrived at Laem Chabang",
    preview: "Your container has been unloaded. Customs clearance in progress.",
    time: "4:55 PM",
    isPhishing: false,
    sender: {
      displayName: "Ayutthaya Logistics",
      fromAddress: "support@ayulogistics.co.th",
      replyTo: null,
      spoofTechnique: null
    },
    links: [],
    attachments: [
      { displayName: "clearance.pdf", realName: "Container_THA-7781_Clearance_Docs.pdf", extension: "pdf", isMalicious: false, technique: null }
    ],
    bodyHTML: `<p>Good afternoon,</p><p>Your shipment has safely arrived. Please see the attached clearance documents.</p>`,
    teachBack: {
      correctWhy: "Logistics partner you expect, with a normal PDF.",
      missedSignals: ["Safe .pdf attachment", "Consistent .co.th company domain"]
    }
  },
  {
    id: 10,
    subject: "Outstanding payment — please process Invoice INV-8841",
    preview: "Attached is the overdue invoice. Kindly settle at your earliest convenience.",
    time: "5:20 PM",
    isPhishing: true,
    sender: {
      displayName: "Accounts Payable",
      fromAddress: "billing@siamtrading-group.com",
      replyTo: null,
      spoofTechnique: null
    },
    links: [],
    attachments: [
      {
        displayName: "Invoice_INV-8841.pdf",
        realName: "Invoice_INV-8841.pdf.exe",
        extension: "exe",
        isMalicious: true,
        technique: "double_extension"
      }
    ],
    bodyHTML: `<p>Hello,</p><p>Please find our outstanding invoice attached. Kindly process payment this week.</p><p>Regards,<br>Accounts team</p>`,
    teachBack: {
      correctWhy: "The attachment looks like a PDF, but the real filename ends in .exe — that can run a program.",
      missedSignals: ["Double extension (.pdf.exe)", "Unexpected executable from ‘billing’"]
    }
  },
  {
    id: 11,
    subject: "Gate Pass Approved - Shipment ESB-77841",
    preview: "Your factory gate pass for container ESB-77841 has been approved.",
    time: "7:55 AM",
    isPhishing: false,
    sender: {
      displayName: "Eastern Seaboard Logistics",
      fromAddress: "ops@esip-logistics.co.th",
      replyTo: null,
      spoofTechnique: null
    },
    links: [
      { displayText: "View Gate Pass", href: "https://esip-logistics.co.th/gatepass/77841", isMalicious: false, technique: null }
    ],
    attachments: [],
    bodyHTML: `<p>Dear Partner,</p><p>Your gate pass has been approved. Please present the QR code at gate 3.</p><p><span class="interactive" data-link-idx="0">View Gate Pass</span></p>`,
    teachBack: {
      correctWhy: "Operational mail from a known logistics domain with a matching link.",
      missedSignals: ["Sender and link share esip-logistics.co.th"]
    }
  },
  {
    id: 12,
    subject: "URGENT: Additional Duty Payment - Container TH-44512",
    preview: "Your container has been held. Please pay THB 87,450 immediately.",
    time: "9:12 AM",
    isPhishing: true,
    sender: {
      displayName: "Thai Customs",
      fromAddress: "clearance@laemchabang-port.net",
      replyTo: "pay@laemchabang-port.net",
      spoofTechnique: "cousin_domain"
    },
    links: [
      { displayText: "Pay Customs Duty", href: "http://laemchabang-port.net/pay/TH-44512", isMalicious: true, technique: "http_downgrade" }
    ],
    attachments: [],
    bodyHTML: `<p>Dear Importer,</p><p>Your shipment is held at Laem Chabang due to unpaid duties of THB 87,450.</p><p>Pay within 4 hours to avoid auction.</p><p><span class="interactive" data-link-idx="0">Pay Customs Duty</span></p>`,
    teachBack: {
      correctWhy: "Customs does not collect duties via random .net sites over http.",
      missedSignals: ["Cousin domain (laemchabang-port.net)", "http:// (not https)", "Extreme urgency"]
    }
  },
  {
    id: 13,
    subject: "Monthly Account Statement - March 2026",
    preview: "Your March 2026 statement is now available.",
    time: "10:30 AM",
    isPhishing: false,
    sender: {
      displayName: "SCB Corporate",
      fromAddress: "corporate.statements@scb.co.th",
      replyTo: null,
      spoofTechnique: null
    },
    links: [],
    attachments: [
      { displayName: "statement.pdf", realName: "SCB_Statement_Mar2026_Account_XXXX1234.pdf", extension: "pdf", isMalicious: false, technique: null }
    ],
    bodyHTML: `<p>Please find your latest corporate statement attached.</p><p>This message was sent from SCB Corporate Banking.</p>`,
    teachBack: {
      correctWhy: "Official @scb.co.th address and a normal PDF statement.",
      missedSignals: ["From scb.co.th", "Safe .pdf only"]
    }
  },
  {
    id: 14,
    subject: "Large Transaction Detected - Action Required",
    preview: "A transfer of ฿125,000 was attempted from your wallet.",
    time: "11:05 AM",
    isPhishing: true,
    sender: {
      displayName: "TrueMoney",
      fromAddress: "security@truemoney-th.com",
      replyTo: "noreply@truemoney-th.com",
      spoofTechnique: "lookalike"
    },
    links: [
      { displayText: "Review transaction", href: "https://truemoney-th.com/secure/review", isMalicious: true, technique: "lookalike_host" }
    ],
    attachments: [],
    bodyHTML: `<p>We detected a transfer of ฿125,000 from your wallet.</p><p>If this was not you, review the transaction now.</p><p><span class="interactive" data-link-idx="0">Review transaction</span></p>`,
    teachBack: {
      correctWhy: "TrueMoney’s real domain is different — truemoney-th.com is a lookalike used to steal logins.",
      missedSignals: ["Lookalike domain", "Scare tactic about money transfer"]
    }
  },
  {
    id: 15,
    subject: "PO #TU-PO-20260389 - Confirmed",
    preview: "Your purchase order for tuna cans has been confirmed.",
    time: "1:40 PM",
    isPhishing: false,
    sender: {
      displayName: "Thai Union Procurement",
      fromAddress: "procurement@thaiunion.com",
      replyTo: null,
      spoofTechnique: null
    },
    links: [],
    attachments: [
      { displayName: "PO-20260389.pdf", realName: "ThaiUnion_PO_20260389.pdf", extension: "pdf", isMalicious: false, technique: null }
    ],
    bodyHTML: `<p>Thank you for your order. Delivery is scheduled for next week.</p><p>The purchase order PDF is attached for your records.</p>`,
    teachBack: {
      correctWhy: "Expected PO from thaiunion.com with a PDF.",
      missedSignals: ["Known company domain", "Normal PDF"]
    }
  },
  {
    id: 16,
    subject: "VAT Refund Approved - ฿248,000",
    preview: "Your VAT refund has been approved. Open the form to claim.",
    time: "2:15 PM",
    isPhishing: true,
    sender: {
      displayName: "Revenue Department",
      fromAddress: "refunds@rd.go.th.services",
      replyTo: "claims@rd.go.th.services",
      spoofTechnique: "lookalike"
    },
    links: [],
    attachments: [
      {
        displayName: "VAT_Refund_Form.html",
        realName: "VAT_Refund_Form.html",
        extension: "html",
        isMalicious: true,
        technique: "html_attachment"
      }
    ],
    bodyHTML: `<p>Congratulations! Your VAT refund of ฿248,000 has been approved.</p><p>Open the attached form to enter your bank details and claim the refund.</p>`,
    teachBack: {
      correctWhy: "Government refunds rarely arrive as HTML files asking for bank details — and the From domain is not a real .go.th address.",
      missedSignals: ["HTML attachment (can open a fake login page)", "Odd From domain (rd.go.th.services)"]
    }
  },
  {
    id: 17,
    subject: "Confirmed: 3 nights - Executive Suite (March 28-31)",
    preview: "Your booking at Grand Hyatt Bangkok has been confirmed.",
    time: "3:50 PM",
    isPhishing: false,
    sender: {
      displayName: "Grand Hyatt Erawan",
      fromAddress: "reservations@hyatt.com",
      replyTo: null,
      spoofTechnique: null
    },
    links: [
      { displayText: "Manage Booking", href: "https://hyatt.com/manage/booking/GHB-3921", isMalicious: false, technique: null }
    ],
    attachments: [],
    bodyHTML: `<p>We look forward to welcoming you to Bangkok.</p><p><span class="interactive" data-link-idx="0">Manage Booking</span></p>`,
    teachBack: {
      correctWhy: "Hotel confirmation from hyatt.com with a matching link.",
      missedSignals: ["@hyatt.com", "Link on hyatt.com"]
    }
  },
  {
    id: 18,
    subject: "New Login Detected from Chiang Mai",
    preview: "We noticed a new login. Please confirm this was you.",
    time: "4:22 PM",
    isPhishing: true,
    sender: {
      displayName: "KBank Security",
      fromAddress: "alerts@kasikornbank.com",
      replyTo: "security@kbank-login-check.com",
      spoofTechnique: "display_name"
    },
    links: [
      { displayText: "Review Activity", href: "https://kbank-login-check.com/activity", isMalicious: true, technique: "misleading_text" }
    ],
    attachments: [],
    bodyHTML: `<p>Security Alert: A new device signed in from Chiang Mai.</p><p>If this was not you, review the activity below.</p><p><span class="interactive" data-link-idx="0">Review Activity</span></p>`,
    teachBack: {
      correctWhy: "From looks plausible, but Reply-To and the link both go to kbank-login-check.com — a different site.",
      missedSignals: ["Reply-To mismatch", "Link host is not the bank"]
    }
  },
  {
    id: 19,
    subject: "Shipment Status Update - AWB 717-984567",
    preview: "Your cargo has departed Suvarnabhumi Airport.",
    time: "5:10 PM",
    isPhishing: false,
    sender: {
      displayName: "Bangkok Airways Cargo",
      fromAddress: "cargo@bangkokair.com",
      replyTo: null,
      spoofTechnique: null
    },
    links: [
      { displayText: "Track Cargo", href: "https://bangkokair.com/cargo/track/717-984567", isMalicious: false, technique: null }
    ],
    attachments: [],
    bodyHTML: `<p>Your shipment is now en route to Singapore.</p><p><span class="interactive" data-link-idx="0">Track Cargo</span></p>`,
    teachBack: {
      correctWhy: "Cargo update from bangkokair.com with a matching track link.",
      missedSignals: ["Consistent airline domain on From and link"]
    }
  },
  {
    id: 20,
    subject: "Re: Signed contract for Q2 logistics — please confirm",
    preview: "Please open the attached signed copy and confirm receipt today.",
    time: "6:05 PM",
    isPhishing: true,
    sender: {
      displayName: "Somchai W. (Procurement)",
      fromAddress: "somchai.w@partner-logistics.co.th",
      replyTo: null,
      spoofTechnique: null
    },
    links: [],
    attachments: [
      {
        displayName: "Q2_Contract_Signed.docm",
        realName: "Q2_Contract_Signed.docm",
        extension: "docm",
        isMalicious: true,
        technique: "macro_doc"
      },
      {
        displayName: "Scan_Shipping_Docs_LaemChabang_Terminal_B_Container_THA7781_Final_Release…",
        realName: "Scan_Shipping_Docs_LaemChabang_Terminal_B_Container_THA7781_Final_Release.exe",
        extension: "exe",
        isMalicious: true,
        technique: "truncated"
      }
    ],
    bodyHTML: `<p>Hi,</p><p>As discussed, attached is the signed Q2 contract plus the scanned shipping docs.</p><p>Please confirm once you have opened them.</p>`,
    teachBack: {
      correctWhy: "Macro-enabled Word (.docm) and a truncated name that actually ends in .exe are classic malware tricks.",
      missedSignals: [".docm can run macros", "Long truncated name hides .exe"]
    }
  }
];
