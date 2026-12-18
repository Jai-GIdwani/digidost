export interface DailyTip {
  day: string;
  tip: string;
  reason: string;
}

export const DAILY_TIPS: DailyTip[] = [
  {
    day: 'Sunday',
    tip: "If a message says 'act now', that is exactly when you should pause.",
    reason: 'Real banks and government offices never force you to decide in 10 minutes.',
  },
  {
    day: 'Monday',
    tip: 'Entering a UPI PIN always means paying. Receiving money never needs one.',
    reason: 'If someone sends a QR code or asks for your PIN to send you money, stop right away.',
  },
  {
    day: 'Tuesday',
    tip: 'Never share your 6-digit OTP with anyone — not even a polite bank caller.',
    reason: 'An OTP is the key to your locked front door. Only you should ever use it.',
  },
  {
    day: 'Wednesday',
    tip: 'No police officer or judge will ever arrest you on a WhatsApp video call.',
    reason: '"Digital Arrest" is a fake trick. Hang up calmly and call a family member.',
  },
  {
    day: 'Thursday',
    tip: 'If a relative texts from a "new number" asking for money, call their old number first.',
    reason: 'Scammers copy family photos on WhatsApp. Hearing their real voice keeps you safe.',
  },
  {
    day: 'Friday',
    tip: 'A lottery, gift, or cashback you never entered is 100% fake.',
    reason: 'You never have to pay a "processing fee" or "tax" to receive a genuine prize.',
  },
  {
    day: 'Saturday',
    tip: 'Save 1930 in your phone today — it is India’s free 24/7 cybercrime helpline.',
    reason: 'Reporting within the first hour gives banks the best chance to freeze stolen money.',
  },
];

export interface ScamCardItem {
  id: string;
  number: string;
  title: string;
  channel: string;
  exampleMessage: string;
  howItLooks: string;
  goldenRule: string;
}

export const SCAM_CARDS: ScamCardItem[] = [
  {
    id: 'fake-kyc',
    number: '01',
    title: 'Fake KYC / "Bank Account Blocked"',
    channel: 'SMS & Phone Call',
    exampleMessage:
      'URGENT: Your bank account will be blocked at 5 PM today. Update KYC immediately at sbi-kyc-alert.xyz or lose access.',
    howItLooks:
      'You receive a scary text claiming your bank account, PAN card, or SIM card will stop working within hours unless you tap a strange link like sbi-kyc-alert.xyz and enter your details or OTP.',
    goldenRule:
      'Banks never update KYC through SMS links. Real bank messages never threaten to close your account in a few hours. Delete the message and visit your bank branch or use the official app.',
  },
  {
    id: 'upi-pin',
    number: '02',
    title: 'UPI QR / "Receive Money" PIN Scam',
    channel: 'Online Selling & WhatsApp',
    exampleMessage:
      'Hello ji, I am sending ₹5,000 advance for your sofa. Just scan this QR code and enter your UPI PIN so the money enters your account.',
    howItLooks:
      'A friendly buyer on OLX or Facebook sends a QR code or "Collect Request" on Google Pay or PhonePe, saying you must enter your UPI PIN to receive ₹5,000.',
    goldenRule:
      'Entering a UPI PIN ALWAYS sends money out of your account — receiving money NEVER needs a PIN or scanning a QR code. Close the screen immediately.',
  },
  {
    id: 'digital-arrest',
    number: '03',
    title: 'Fake Courier, Electricity Bill & "Digital Arrest"',
    channel: 'WhatsApp Video & Voice Calls',
    exampleMessage:
      'Your electricity will be cut tonight at 9 PM, or your parcel has illegal items. Stay on this video call with CBI officer or face arrest.',
    howItLooks:
      'Someone dressed in a uniform on a video call claims a courier in your name has illegal items or your electricity bill is unpaid, and warns you not to tell your family while demanding money.',
    goldenRule:
      'Hang up right away. Real police, CBI, or courts NEVER conduct "digital arrests" over WhatsApp or Skype video calls, and never ask you to transfer money to clear your name.',
  },
  {
    id: 'whatsapp-lottery',
    number: '04',
    title: 'WhatsApp Unknown Links & Lottery Messages',
    channel: 'WhatsApp Chats & Groups',
    exampleMessage:
      'Congratulations! You won ₹25 Lakh in the KBC Lucky Draw. Send ₹8,500 processing fee first, or click this wedding card file to view.',
    howItLooks:
      'A stranger promises a ₹25 lakh KBC prize if you pay a small fee, sends a suspicious ".apk" file pretending to be a wedding invite, or messages from an unknown number pretending to be your child in trouble.',
    goldenRule:
      'If a relative messages from a new number asking for money, call their saved old number first. Real prizes never ask for a fee, and never tap unknown files sent by strangers.',
  },
];

export interface QuizQuestion {
  id: number;
  senderLabel: string;
  message: string;
  answer: 'safe' | 'scam';
  explanation: string;
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    senderLabel: 'Official Bank SMS Alert',
    message:
      'Dear Customer, ₹1,250.00 was spent on your Debit Card ending 4821 at Apollo Pharmacy on 14 Dec. If you did not make this payment, call 1930 or your bank helpline on the back of your card.',
    answer: 'safe',
    explanation:
      'This is safe. It is a normal spending alert with NO clickable web link, no threat to block your account, and it rightly reminds you to call 1930 or the number on your card if unauthorized.',
  },
  {
    id: 2,
    senderLabel: 'Unknown SMS Sender (+91-98XXX)',
    message:
      'ALERT: Your bank account will be permanently blocked today at 5:00 PM due to expired PAN KYC. Click sbi-kyc-alert.xyz right now to verify and avoid penalty.',
    answer: 'scam',
    explanation:
      'This is a scam. Look at the fake website address (sbi-kyc-alert.xyz) and the 5 PM panic deadline. Banks never ask you to update KYC through an SMS link.',
  },
  {
    id: 3,
    senderLabel: 'WhatsApp Buyer',
    message:
      'Namaste uncle, I want to buy your dining table for ₹8,000. I have sent a payment link on PhonePe — just tap Accept and enter your 4-digit UPI PIN so ₹8,000 reaches your bank.',
    answer: 'scam',
    explanation:
      'This is a scam. Entering your UPI PIN always takes money OUT of your account. You never need to enter a PIN or approve a request to receive money.',
  },
];

export interface ChecklistStep {
  id: string;
  title: string;
  hint: string;
}

export interface ChecklistGroup {
  id: string;
  letter: string;
  title: string;
  subtitle: string;
  steps: ChecklistStep[];
}

export const CHECKLIST_GROUPS: ChecklistGroup[] = [
  {
    id: 'whatsapp',
    letter: 'a',
    title: 'WhatsApp safety',
    subtitle: 'Protect your chats and block unknown callers from disturbing you.',
    steps: [
      {
        id: 'wa-1',
        title: 'Open WhatsApp Settings',
        hint: 'Tap the three dots at the top right (Android) or the Settings gear at the bottom right (iPhone).',
      },
      {
        id: 'wa-2',
        title: 'Turn on Two-step verification',
        hint: 'Go to Account -> Two-step verification -> Turn on. This stops anyone from stealing your WhatsApp on another phone.',
      },
      {
        id: 'wa-3',
        title: 'Write your 6-digit PIN safely at home',
        hint: 'Choose 6 numbers you remember, add your email for recovery, and write the PIN in your home diary — never on your phone.',
      },
      {
        id: 'wa-4',
        title: 'Silence unknown callers',
        hint: 'Go to Privacy -> Calls -> turn on "Silence unknown callers". Unknown scam calls will not ring aloud, though they still show in your call list.',
      },
    ],
  },
  {
    id: 'upi',
    letter: 'b',
    title: 'Set daily UPI transaction limits',
    subtitle: 'Keep a small daily spending limit so a single mistake can never empty your savings.',
    steps: [
      {
        id: 'upi-1',
        title: 'Open GPay, PhonePe, or BHIM',
        hint: 'Open the payment app you use most often and tap your round profile photo in the top corner.',
      },
      {
        id: 'upi-2',
        title: 'Go to Payment or Bank Account settings',
        hint: 'Look for "Bank accounts" or "UPI limits / Manage UPI" inside your app or your bank’s mobile banking app.',
      },
      {
        id: 'upi-3',
        title: 'Set a ₹5,000 daily limit',
        hint: 'Lower your daily UPI limit to ₹5,000 (or whatever small amount suits your daily groceries). You can always change it later with your family.',
      },
      {
        id: 'upi-4',
        title: 'Turn on app lock for payments',
        hint: 'In app Privacy/Security settings, switch on Screen Lock or Fingerprint Lock so nobody else can open your payment app.',
      },
    ],
  },
  {
    id: 'spam',
    letter: 'c',
    title: 'Block & report spam numbers',
    subtitle: 'Clean up nuisance callers and keep emergency numbers handy.',
    steps: [
      {
        id: 'spam-1',
        title: 'Open Phone Recents and tap an unknown spam number',
        hint: 'Open your green Phone app, tap "Recents", and tap the info ("i") or arrow beside any suspicious caller.',
      },
      {
        id: 'spam-2',
        title: 'Tap Block & report spam',
        hint: 'Choose "Block number" and tick "Report as spam" so they can never call or text you again.',
      },
      {
        id: 'spam-3',
        title: 'Report unwanted spam SMS to 1909',
        hint: 'Forward pesky telemarketing or loan texts to 1909 (India’s DND service), or ask family to turn on DND in your telecom app.',
      },
      {
        id: 'spam-4',
        title: 'Save 1930 in your contacts as "Cyber Helpline"',
        hint: 'If money is ever lost or an OTP is shared by mistake, call 1930 immediately — day or night.',
      },
    ],
  },
];

export interface FamilyGuideItem {
  number: string;
  title: string;
  description: string;
}

export const FAMILY_SUPPORT_WAYS: FamilyGuideItem[] = [
  {
    number: '01',
    title: 'Ask, don’t take over',
    description:
      'Instead of snatching the phone to fix something fast, ask: "Would you like me to show you step by step, or do you want me to set this up while you watch?"',
  },
  {
    number: '02',
    title: 'Teach one thing per visit',
    description:
      'Ten settings in one afternoon feel overwhelming. Pick just one calm habit — like silencing unknown WhatsApp callers — and let it settle.',
  },
  {
    number: '03',
    title: 'Sit beside, not behind',
    description:
      'Sit next to your parent or grandparent at the same eye level so they hold the phone and tap the buttons themselves. Muscle memory beats watching.',
  },
  {
    number: '04',
    title: 'Save your number as "Trusted Family"',
    description:
      'Save your name and another close relative’s number clearly with a star or "Trusted Family" label, plus save 1930 right at the top of their favourites.',
  },
  {
    number: '05',
    title: 'Practise together playfully',
    description:
      'Spend five minutes over chai playing our 3-question "Spot the Scam" game together. Laughing over silly scam messages takes away fear.',
  },
  {
    number: '06',
    title: 'Never shame a mistake',
    description:
      'Scammers are trained professionals who trick young people too. If an elder clicks a bad link, calm reassurance gets them to tell you fast — shame makes people hide.',
  },
];

export const FAMILY_PAUSE_PROMISES = [
  'We promise never to rush any money transfer, KYC update, or OTP decision — even if a caller sounds urgent or angry.',
  'Before clicking any unfamiliar link or paying someone new, we take a 5-minute pause and check with a trusted family member.',
  'We remember that receiving money NEVER needs a UPI PIN, and real police NEVER call for "digital arrest" on video.',
  'If a mistake ever happens, we tell each other immediately without blame, disconnect internet, freeze the bank card, and call 1930.',
];

export const POSTER_GOLDEN_RULES = [
  {
    number: '1',
    title: 'Pause & Breathe',
    detail: 'Scammers create fake urgency ("account blocked by 5 PM!"). Stop for 5 minutes — urgency is the biggest clue.',
  },
  {
    number: '2',
    title: 'Never Share Your OTP or PIN',
    detail: 'No real bank, government office, or courier ever needs your 6-digit OTP. Entering a UPI PIN only sends money out.',
  },
  {
    number: '3',
    title: 'Hang Up on "Digital Arrest" Video Calls',
    detail: 'Police, CBI, and courts never arrest or question people over WhatsApp video calls. Disconnect right away.',
  },
  {
    number: '4',
    title: 'Verify "New Number" Family Messages',
    detail: 'If a child or friend texts from an unknown number asking for money, call their saved old number first to hear their voice.',
  },
  {
    number: '5',
    title: 'Check With Family Before Clicking Links',
    detail: 'Never tap unknown ".apk" files, lottery wins, or strange web links. Ask your Trusted Family member first.',
  },
];
