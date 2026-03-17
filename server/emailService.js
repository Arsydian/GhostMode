import nodemailer from 'nodemailer';

// Configure the email transporter
// In a real scenario, this should use OAuth2 or App Passwords configured via .env
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'smtp.ethereal.email',
  port: process.env.SMTP_PORT || 587,
  auth: {
    user: process.env.SMTP_USER || 'ethereal.user@ethereal.email',
    pass: process.env.SMTP_PASS || 'password123'
  }
});

const generateEmailBody = (broker, profileData) => {
  const { firstName, lastName, address, city, state, zipCode, phone, aliases } = profileData;
  const fullName = `${firstName} ${lastName}`;
  
  return `
Subject: DO NOT SELL MY PERSONAL INFORMATION / OPT-OUT REQUEST

To the Privacy Officer at ${broker.name},

I am writing to formally request that you completely remove all of my personal information from your database and strictly opt me out of any sale or sharing of my data, pursuant to the California Consumer Privacy Act (CCPA), the General Data Protection Regulation (GDPR), and other applicable privacy laws.

Please locate and delete my records based on the following identifying information:
- Full Name: ${fullName}
- Aliases/Maiden Names: ${aliases || 'None'}
- Current Address: ${address}, ${city}, ${state} ${zipCode}
- Phone Number: ${phone || 'Not provided'}

I expect written confirmation within the legally required timeframe that my information has been removed and that I have been successfully opted out.

Thank you,

${fullName}
`;
};

const sendRemovalRequest = async (broker, profileData) => {
  const mailOptions = {
    from: profileData.email || 'user@example.com', // Should ideally match the authenticated user
    to: broker.emailDomain,
    subject: `Opt-out / Data Deletion Request - ${profileData.firstName} ${profileData.lastName}`,
    text: generateEmailBody(broker, profileData),
  };

  // For safety during development/V1, we will just simulate sending unless properly configured
  if (!process.env.SMTP_USER) {
    console.log(`[SIMULATION] Email would be sent to ${broker.emailDomain} for ${profileData.firstName}`);
    return { simulated: true, message: 'Email request simulated.' };
  }

  const info = await transporter.sendMail(mailOptions);
  console.log(`Email sent to ${broker.name}: ${info.messageId}`);
  return info;
};

export default {
  sendRemovalRequest
};
