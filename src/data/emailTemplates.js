export const emailTemplates = [
  {
    id: "welcome",
    name: "Welcome Onboarding",
    subject: "Welcome to our platform, {name}! 🎉",
    description: "Modern welcoming message with a prominent CTA button",
    html: `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f8fafc; margin: 0; padding: 24px; color: #1e293b; }
    .container { max-width: 580px; margin: 0 auto; background: #ffffff; border-radius: 16px; padding: 36px; border: 1px solid #e2e8f0; }
    .header { font-size: 24px; font-weight: 700; color: #0f172a; margin-bottom: 16px; }
    .body { font-size: 15px; line-height: 1.6; color: #475569; margin-bottom: 28px; }
    .button { display: inline-block; background-color: #0f172a; color: #ffffff !important; font-weight: 600; font-size: 14px; text-decoration: none; padding: 12px 28px; border-radius: 9999px; }
    .footer { margin-top: 32px; font-size: 12px; color: #94a3b8; border-top: 1px solid #f1f5f9; padding-top: 20px; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">Welcome aboard! 🚀</div>
    <div class="body">
      <p>We're thrilled to have you with us. Your account is ready, and you can now start exploring all features.</p>
      <p>Click the button below to get started and set up your workspace.</p>
    </div>
    <a href="https://example.com/dashboard" class="button">Go to Dashboard</a>
    <div class="footer">
      If you did not create this account, please ignore this email.
    </div>
  </div>
</body>
</html>`,
    text: "Welcome aboard! We are thrilled to have you with us. Visit https://example.com/dashboard to get started.",
  },
  {
    id: "otp",
    name: "OTP Verification Code",
    subject: "Your security verification code is 849201",
    description: "Clean security code banner with expiration warning",
    html: `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f8fafc; margin: 0; padding: 24px; color: #1e293b; }
    .container { max-width: 520px; margin: 0 auto; background: #ffffff; border-radius: 16px; padding: 36px; border: 1px solid #e2e8f0; text-align: center; }
    .title { font-size: 20px; font-weight: 700; color: #0f172a; margin-bottom: 8px; }
    .desc { font-size: 14px; color: #64748b; margin-bottom: 24px; }
    .code-box { display: inline-block; background: #f1f5f9; border: 2px dashed #cbd5e1; border-radius: 12px; padding: 14px 32px; font-size: 32px; font-weight: 800; letter-spacing: 6px; color: #0f172a; font-family: monospace; margin-bottom: 24px; }
    .notice { font-size: 13px; color: #94a3b8; }
  </style>
</head>
<body>
  <div class="container">
    <div class="title">Verification Code</div>
    <div class="desc">Use the one-time passcode below to complete your verification:</div>
    <div class="code-box">849201</div>
    <div class="notice">This code will expire in 10 minutes. Please do not share it with anyone.</div>
  </div>
</body>
</html>`,
    text: "Your one-time verification code is 849201. This code will expire in 10 minutes.",
  },
  {
    id: "invoice",
    name: "Payment Receipt",
    subject: "Receipt for Order #INV-2026-882",
    description: "Structured invoice breakdown with itemized receipt table",
    html: `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f8fafc; margin: 0; padding: 24px; color: #1e293b; }
    .container { max-width: 580px; margin: 0 auto; background: #ffffff; border-radius: 16px; padding: 36px; border: 1px solid #e2e8f0; }
    .header { display: flex; justify-content: space-between; border-bottom: 1px solid #e2e8f0; padding-bottom: 20px; margin-bottom: 20px; }
    .brand { font-size: 18px; font-weight: 800; color: #0f172a; }
    .status { color: #16a34a; font-weight: 600; font-size: 14px; }
    table { width: 100%; border-collapse: collapse; margin-top: 16px; margin-bottom: 24px; font-size: 14px; }
    th { text-align: left; padding: 10px 0; border-bottom: 1px solid #cbd5e1; color: #64748b; font-size: 12px; text-transform: uppercase; }
    td { padding: 12px 0; border-bottom: 1px solid #f1f5f9; }
    .total { font-size: 16px; font-weight: 700; color: #0f172a; text-align: right; margin-top: 12px; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <div class="brand">ACME Corp</div>
      <div class="status">PAID • $49.00</div>
    </div>
    <p style="font-size: 14px; color: #64748b;">Thanks for your payment! Here is a summary of your recent purchase:</p>
    <table>
      <thead>
        <tr>
          <th>Description</th>
          <th style="text-align: right;">Amount</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Developer Pro Plan (Monthly)</td>
          <td style="text-align: right;">$49.00</td>
        </tr>
      </tbody>
    </table>
    <div class="total">Total Paid: $49.00 USD</div>
  </div>
</body>
</html>`,
    text: "Thanks for your payment of $49.00 USD for Developer Pro Plan (Monthly). Receipt #INV-2026-882.",
  },
  {
    id: "notification",
    name: "System Notification",
    subject: "Security alert: New login detected",
    description: "Minimalist alert message for security or status updates",
    html: `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f8fafc; margin: 0; padding: 24px; color: #1e293b; }
    .container { max-width: 540px; margin: 0 auto; background: #ffffff; border-radius: 16px; padding: 32px; border: 1px solid #e2e8f0; }
    .badge { display: inline-block; background: #fef3c7; color: #b45309; padding: 4px 12px; border-radius: 999px; font-size: 12px; font-weight: 600; margin-bottom: 16px; }
    .title { font-size: 18px; font-weight: 700; color: #0f172a; margin-bottom: 12px; }
    .text { font-size: 14px; line-height: 1.5; color: #475569; }
    .info-list { background: #f8fafc; border-radius: 8px; padding: 14px 18px; font-size: 13px; color: #334155; margin: 16px 0; }
  </style>
</head>
<body>
  <div class="container">
    <div class="badge">Security Notice</div>
    <div class="title">New device signed in</div>
    <div class="text">We noticed a new sign-in to your account with the following details:</div>
    <div class="info-list">
      <div><strong>Location:</strong> San Francisco, CA, USA</div>
      <div><strong>Device:</strong> Chrome on macOS</div>
      <div><strong>Time:</strong> Just now</div>
    </div>
    <div class="text">If this was you, you can safely ignore this email. Otherwise, please reset your password immediately.</div>
  </div>
</body>
</html>`,
    text: "Security Alert: New sign-in detected from San Francisco, CA (Chrome on macOS). If this was not you, please reset your password.",
  },
];
