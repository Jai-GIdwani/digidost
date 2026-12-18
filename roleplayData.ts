export type SafetyRating = 'safe' | 'caution' | 'risky';

export interface RoleplayChoice {
  id: string;
  text: string;
  rating: SafetyRating;
  points: number;
  feedbackTitle: string;
  feedbackBody: string;
  protectsInfo: string;
}

export interface RoleplayTurn {
  id: string;
  callerLine: string;
  choices: RoleplayChoice[];
}

export interface RoleplayScenario {
  id: string;
  tabLabel: string;
  callerName: string;
  callerRole: string;
  context: string;
  turns: RoleplayTurn[];
  summaryTip: string;
}

export const ROLEPLAY_SCENARIOS: RoleplayScenario[] = [
  {
    id: 'bank-manager',
    tabLabel: 'Fake Bank Manager',
    callerName: 'Mr. Rajesh Sharma (Caller)',
    callerRole: 'Claims to be Senior Bank Manager · KYC Desk',
    context:
      'Your phone rings at 11:15 AM. A polite man speaks Hindi and English cleanly and knows your name.',
    summaryTip:
      'Real bank managers never call to ask for your debit card number, CVV, or 6-digit OTP to complete KYC.',
    turns: [
      {
        id: 'bm-1',
        callerLine:
          'Namaste ji, I am Rajesh Sharma calling from your bank’s head office. Your PAN KYC expired today. If we do not update it in 15 minutes, your pension account will be blocked. Can I help you fix it right now?',
        choices: [
          {
            id: 'bm-1-safe',
            text: '“Thank you for telling me, I will visit my bank branch or ask my family before doing anything on the phone.”',
            rating: 'safe',
            points: 2,
            feedbackTitle: 'Wonderful! You refused the fake urgency.',
            feedbackBody:
              'Scammers create panic ("blocked in 15 minutes") so you stop thinking. Saying you will visit the branch or ask family takes away their power immediately.',
            protectsInfo: 'Account & identity kept private',
          },
          {
            id: 'bm-1-caution',
            text: '“Oh dear! Why will it be blocked? Tell me your employee ID first so I know you are genuine.”',
            rating: 'caution',
            points: 1,
            feedbackTitle: 'Good instinct to question, but scammers fake IDs.',
            feedbackBody:
              'Asking for proof is smart, yet scammers easily read out fake employee numbers or branch codes. Staying on the call lets them pressure you further.',
            protectsInfo: 'No details shared yet, but call stayed open',
          },
          {
            id: 'bm-1-risky',
            text: '“Yes please, I need my pension! Tell me what details you need to keep my account open.”',
            rating: 'risky',
            points: 0,
            feedbackTitle: 'Careful — never rush because of a threat.',
            feedbackBody:
              'Real banks always send written notices or show reminders inside their official app, and never threaten to freeze your pension in 15 minutes over a phone call.',
            protectsInfo: 'Urgency trap accepted — stay alert on next step',
          },
        ],
      },
      {
        id: 'bm-2',
        callerLine:
          'Ma’am/Sir, do not worry, I am sitting right in the Gurugram main branch. Just read me the 16 digits on the front of your ATM debit card and your date of birth so I can open your KYC form.',
        choices: [
          {
            id: 'bm-2-safe',
            text: '“I never read my bank card number or date of birth on an incoming call. I am hanging up now.”',
            rating: 'safe',
            points: 2,
            feedbackTitle: 'Excellent boundary! You protected your card.',
            feedbackBody:
              'Your 16-digit debit card number and date of birth are private banking details. Real bank staff already have your KYC records on their system and never ask you to read card numbers.',
            protectsInfo: 'Debit card & birth date protected',
          },
          {
            id: 'bm-2-caution',
            text: '“I can tell you my date of birth, but I do not have my ATM card near me right now.”',
            rating: 'caution',
            points: 1,
            feedbackTitle: 'Smart to withhold the card, keep your birth date private too.',
            feedbackBody:
              'Keeping your card hidden saved your money, though even sharing your date of birth helps scammers guess passwords or pretend to be you.',
            protectsInfo: 'Card safe; date of birth should stay private',
          },
          {
            id: 'bm-2-risky',
            text: '“Wait a second, let me get my wallet… my card starts with 4592 and my birth date is…”',
            rating: 'risky',
            points: 0,
            feedbackTitle: 'Stop right here! Never read card numbers on a call.',
            feedbackBody:
              'Once a scammer has your 16-digit card number and expiry date, they try to make an online payment which triggers an OTP on your phone next.',
            protectsInfo: 'Card details exposed — freeze card if real',
          },
        ],
      },
      {
        id: 'bm-3',
        callerLine:
          'Look, a 6-digit verification code has just arrived on your SMS. Read those 6 digits to me right now before the computer shuts down your account!',
        choices: [
          {
            id: 'bm-3-safe',
            text: '“An OTP is only for me. I will never share it with anyone. Goodbye.” (Disconnect call)',
            rating: 'safe',
            points: 2,
            feedbackTitle: 'Perfect! You stopped the scam completely.',
            feedbackBody:
              'That 6-digit SMS is actually a payment approval OTP. By refusing to share it and ending the call, zero money can leave your bank account.',
            protectsInfo: '6-digit OTP and bank balance 100% safe',
          },
          {
            id: 'bm-3-caution',
            text: '“Wait, the SMS says DO NOT SHARE THIS OTP and mentions ₹25,000! Why does it say payment?”',
            rating: 'caution',
            points: 1,
            feedbackTitle: 'Great catch reading the SMS carefully!',
            feedbackBody:
              'Reading the full SMS saved you! Scammers will lie and say "that is just a computer error". Hang up immediately whenever an SMS says DO NOT SHARE.',
            protectsInfo: 'OTP spotted and kept secret',
          },
          {
            id: 'bm-3-risky',
            text: '“Okay, the code is 482910. Please finish my KYC quickly!”',
            rating: 'risky',
            points: 0,
            feedbackTitle: 'Danger! Sharing an OTP hands over your money.',
            feedbackBody:
              'Never read a 6-digit OTP aloud — not even to someone claiming to be a bank manager. If this ever happens in real life, turn off data, call your bank to freeze the account, and call 1930.',
            protectsInfo: 'OTP shared — emergency 1930 steps needed',
          },
        ],
      },
    ],
  },
  {
    id: 'kyc-electricity',
    tabLabel: 'Fake KYC / Bill Officer',
    callerName: 'Mr. Vikram Verma (Caller)',
    callerRole: 'Claims to be Electricity Board Officer',
    context:
      'You get a message and follow-up call saying your electricity connection will be cut tonight at 9:30 PM.',
    summaryTip:
      'Electricity companies never ask you to install remote screen apps (like AnyDesk) or pay ₹10 to "update KYC".',
    turns: [
      {
        id: 'kyc-1',
        callerLine:
          'Hello, calling from the Electricity Department. Your previous bill did not update in our computer. Power to your flat will be disconnected at 9:30 PM tonight unless you verify right now.',
        choices: [
          {
            id: 'kyc-1-safe',
            text: '“I will check my official electricity app or call my society office / family first.”',
            rating: 'safe',
            points: 2,
            feedbackTitle: 'Calm and wise! You checked an official source.',
            feedbackBody:
              'Genuine electricity boards never disconnect power at 9:30 PM over an urgent phone threat. Checking your own bill receipt or society office always reveals the truth.',
            protectsInfo: 'Refused panic pressure',
          },
          {
            id: 'kyc-1-caution',
            text: '“I already paid my bill last week! How can it not show up?”',
            rating: 'caution',
            points: 1,
            feedbackTitle: 'True, you paid — don’t let them confuse you.',
            feedbackBody:
              'Scammers expect you to argue so they can say "just pay ₹10 to refresh the computer". Once you see it is a threat, ending the call is best.',
            protectsInfo: 'No information shared yet',
          },
          {
            id: 'kyc-1-risky',
            text: '“Please do not cut the power, I live alone! Tell me how to fix it fast.”',
            rating: 'risky',
            points: 0,
            feedbackTitle: 'Careful — scammers look for fear of power cuts.',
            feedbackBody:
              'This exact fear is why scammers threaten nighttime disconnection. Always pause for 5 minutes and check with a neighbour or family member.',
            protectsInfo: 'Fear used against you — pause next time',
          },
        ],
      },
      {
        id: 'kyc-2',
        callerLine:
          'No problem, just go to the Play Store and download "AnyDesk Quick Support" so I can see your phone screen and fix the bill status for you in two minutes.',
        choices: [
          {
            id: 'kyc-2-safe',
            text: '“I will never install screen-sharing apps for a stranger. Goodbye.”',
            rating: 'safe',
            points: 2,
            feedbackTitle: 'Brilliant! Screen-sharing apps give total control.',
            feedbackBody:
              'Apps like AnyDesk or TeamViewer let a stranger watch everything on your phone — including your banking apps, passwords, and OTP messages.',
            protectsInfo: 'Phone screen & apps fully protected',
          },
          {
            id: 'kyc-2-caution',
            text: '“Why do you need to see my phone screen? Can’t you check from your office?”',
            rating: 'caution',
            points: 1,
            feedbackTitle: 'Right question — offices never need your phone screen.',
            feedbackBody:
              'You caught the contradiction! An electricity office checks meters on their own computers, never by looking inside your personal smartphone.',
            protectsInfo: 'App not installed',
          },
          {
            id: 'kyc-2-risky',
            text: '“Okay, I am downloading AnyDesk now. Here is the 9-digit code on my screen.”',
            rating: 'risky',
            points: 0,
            feedbackTitle: 'Stop! Never share a screen-sharing code.',
            feedbackBody:
              'Giving an AnyDesk code lets the caller control your phone remotely and read your OTPs silently. Uninstall the app immediately and call 1930 if installed.',
            protectsInfo: 'Remote access exposed',
          },
        ],
      },
      {
        id: 'kyc-3',
        callerLine:
          'Just tap the link I sent on WhatsApp and pay ₹10 using your UPI PIN so our system marks your flat as active.',
        choices: [
          {
            id: 'kyc-3-safe',
            text: '“I never tap unknown payment links or enter my UPI PIN for callers. I am blocking this number.”',
            rating: 'safe',
            points: 2,
            feedbackTitle: 'Well done! You blocked the trap.',
            feedbackBody:
              'That ₹10 link is fake — it either steals your UPI PIN on a lookalike page or hides a much bigger payment request. Blocking and reporting spam keeps you safe.',
            protectsInfo: 'UPI PIN & bank balance safe',
          },
          {
            id: 'kyc-3-caution',
            text: '“Let me forward this link to my son/daughter first before touching anything.”',
            rating: 'caution',
            points: 1,
            feedbackTitle: 'Good pause — just don’t tap the link yourself.',
            feedbackBody:
              'Asking your family first is the Family Pause Rule in action! Simply ask them by phone instead of tapping the link.',
            protectsInfo: 'Link avoided and family consulted',
          },
          {
            id: 'kyc-3-risky',
            text: '“It is only ₹10, let me click the link and enter my UPI PIN quickly.”',
            rating: 'risky',
            points: 0,
            feedbackTitle: 'Watch out — ₹10 links steal much larger sums!',
            feedbackBody:
              'Fake ₹10 payment links are designed to capture your banking details or trick you into approving a ₹50,000 request. Never enter your UPI PIN on an unknown link.',
            protectsInfo: 'UPI PIN put at risk',
          },
        ],
      },
    ],
  },
  {
    id: 'digital-arrest',
    tabLabel: 'Fake Police / "Digital Arrest"',
    callerName: 'Fake "Inspector Deshmukh"',
    callerRole: 'Claims to be Cyber Police / CBI Officer',
    context:
      'An unknown number calls claiming a FedEx parcel in your name contained illegal passports and warns you to stay on video call.',
    summaryTip:
      'Indian police, CBI, and courts NEVER arrest or interrogate anyone over WhatsApp or Skype video calls, and never ask for money to clear your name.',
    turns: [
      {
        id: 'da-1',
        callerLine:
          'This is Inspector Deshmukh. A parcel sent in your Aadhaar name to Mumbai has illegal items! You are under "Digital Arrest". Lock your door, do not tell your family, and stay on this call!',
        choices: [
          {
            id: 'da-1-safe',
            text: '“There is no such thing as a Digital Arrest on the phone. I am hanging up and telling my family.”',
            rating: 'safe',
            points: 2,
            feedbackTitle: 'Spot on! You saw right through the lie.',
            feedbackBody:
              'Scammers tell you "do not tell your family" because they know your family will spot the fraud in ten seconds. Real police never order "Digital Arrest".',
            protectsInfo: 'Refused isolation & fear',
          },
          {
            id: 'da-1-caution',
            text: '“I never sent any parcel! Wait, let me call my daughter into the room to hear this.”',
            rating: 'caution',
            points: 1,
            feedbackTitle: 'Bringing family in is great — hanging up is even better.',
            feedbackBody:
              'Never stay alone on a threatening call. Calling your daughter into the room immediately breaks the scammer’s spell.',
            protectsInfo: 'Refused secrecy',
          },
          {
            id: 'da-1-risky',
            text: '“Oh God, I am an honest citizen! Please don’t arrest me, I will stay on the line alone.”',
            rating: 'risky',
            points: 0,
            feedbackTitle: 'Take a deep breath — this is 100% fake.',
            feedbackBody:
              'Honest citizens get frightened by police uniforms on video. Remember: real law enforcement sends physical notices and never isolates you on a phone call.',
            protectsInfo: 'Isolation tactic worked — break the call',
          },
        ],
      },
      {
        id: 'da-2',
        callerLine:
          'To prove you are innocent, read your Aadhaar number and tell me how much money is kept in your bank fixed deposits right now.',
        choices: [
          {
            id: 'da-2-safe',
            text: '“I will not share my Aadhaar or bank savings over a call. Do not call again.” (Hang up)',
            rating: 'safe',
            points: 2,
            feedbackTitle: 'Strong protection! Your savings stayed private.',
            feedbackBody:
              'Scammers ask how much money you have in FDs only to decide how large a ransom to demand next. Never share bank balances with any caller.',
            protectsInfo: 'Aadhaar & savings balance safe',
          },
          {
            id: 'da-2-caution',
            text: '“Why do you need to know my bank balance if this is about a courier parcel?”',
            rating: 'caution',
            points: 1,
            feedbackTitle: 'Exactly! A courier parcel has nothing to do with your FDs.',
            feedbackBody:
              'You spotted the lie. Now press the red hang-up button and talk to your family or call 1930 to report the number.',
            protectsInfo: 'Financial details withheld',
          },
          {
            id: 'da-2-risky',
            text: '“My Aadhaar ends in 7391 and I have about ₹4 lakh in my savings account…”',
            rating: 'risky',
            points: 0,
            feedbackTitle: 'Never share Aadhaar or bank balances on a call.',
            feedbackBody:
              'Knowing your savings amount lets scammers demand that exact sum in the next step. Hang up right away.',
            protectsInfo: 'Personal & financial info exposed',
          },
        ],
      },
      {
        id: 'da-3',
        callerLine:
          'The judge says you can avoid jail today if you transfer ₹1,00,000 to this "Supreme Court Safety Account" for verification. It will be refunded in 2 hours!',
        choices: [
          {
            id: 'da-3-safe',
            text: '“Courts never ask for money by UPI or bank transfer. I am disconnecting and calling 1930.”',
            rating: 'safe',
            points: 2,
            feedbackTitle: 'Heroic! You shut down the scam completely.',
            feedbackBody:
              'There is no such thing as a "RBI or Supreme Court Safety Account" for phone transfers. Hanging up and reporting the caller to 1930 helps protect other seniors too.',
            protectsInfo: '₹1,00,000 and dignity protected',
          },
          {
            id: 'da-3-caution',
            text: '“Let me speak to my family first and go to the local Gurugram police station in person.”',
            rating: 'caution',
            points: 1,
            feedbackTitle: 'Very smart — real police work at local stations, not WhatsApp.',
            feedbackBody:
              'Scammers panic the moment you mention visiting a real police station or talking to family. Hang up immediately.',
            protectsInfo: 'Money kept safe',
          },
          {
            id: 'da-3-risky',
            text: '“If it will be refunded in 2 hours and saves my family name, I will transfer it now.”',
            rating: 'risky',
            points: 0,
            feedbackTitle: 'Stop! Money transferred to scammers is never refunded.',
            feedbackBody:
              'No judge or police officer ever takes "verification deposits". If anyone you know ever transfers money under a Digital Arrest threat, call 1930 immediately.',
            protectsInfo: 'Savings at extreme risk — call 1930',
          },
        ],
      },
    ],
  },
];
