const nodemailer = require('nodemailer');
const QRCode = require('qrcode');

const sendTicketEmail = async (booking, user, showtime) => {
  try {
    console.log(`Starting reference-based email process for: ${user.email}`);
    
    const transporter = nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 465,
      secure: true,
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    });

    const qrData = JSON.stringify({ bookingId: booking._id, movie: showtime.movie.title, seats: booking.seats });
    const qrCodeDataUrl = await QRCode.toDataURL(qrData, { margin: 1, width: 200 });

    const htmlContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <style>
          body { margin: 0; padding: 0; background-color: #f4f7f9; font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; }
        </style>
      </head>
      <body>
        <table width="100%" border="0" cellspacing="0" cellpadding="0" bgcolor="#f4f7f9" style="padding: 40px 0;">
          <tr>
            <td align="center">
              <table width="600" border="0" cellspacing="0" cellpadding="0" bgcolor="#ffffff" style="border: 1px solid #e1e8ed; border-radius: 8px; overflow: hidden;">
                
                <!-- Brand Header -->
                <tr>
                  <td bgcolor="#b91c1c" align="center" style="padding: 30px 40px;">
                    <h1 style="margin: 0; color: #ffffff; font-size: 28px; font-weight: bold; letter-spacing: 1px;">MovieMatrix</h1>
                    <p style="margin: 5px 0 0; color: #ffffff; font-size: 14px; opacity: 0.9;">Ticket Confirmation</p>
                  </td>
                </tr>

                <!-- Greeting -->
                <tr>
                  <td style="padding: 40px 40px 20px;">
                    <p style="margin: 0; font-size: 16px; color: #1a1a1a;">Hello <strong>${user.name}</strong>,</p>
                    <p style="margin: 15px 0 0; font-size: 14px; color: #4b5563; line-height: 1.5;">Your booking has been successfully confirmed. Here are your ticket details:</p>
                  </td>
                </tr>

                <!-- Ticket Card -->
                <tr>
                  <td style="padding: 0 40px 30px;">
                    <table width="100%" border="0" cellspacing="0" cellpadding="20" style="background-color: #ffffff; border: 1px solid #eef2f6; border-radius: 12px; box-shadow: 0 4px 6px rgba(0,0,0,0.02);">
                      <tr>
                        <td width="150" valign="top" style="padding: 20px;">
                          <img src="${showtime.movie.posterUrl || 'https://via.placeholder.com/300x450'}" width="140" style="border-radius: 8px; display: block;" alt="Poster" />
                        </td>
                        <td valign="top" style="padding: 20px 20px 20px 0;">
                          <h2 style="margin: 0 0 15px; color: #111827; font-size: 22px; font-weight: 800;">${showtime.movie.title}</h2>
                          
                          <table width="100%" border="0" cellspacing="0" cellpadding="0">
                            <tr>
                              <td width="100" style="padding-bottom: 10px; font-size: 13px; color: #6b7280;">Theater:</td>
                              <td style="padding-bottom: 10px; font-size: 13px; color: #111827; font-weight: bold;">${showtime.theater.name}</td>
                            </tr>
                            <tr>
                              <td style="padding-bottom: 10px; font-size: 13px; color: #6b7280;">Date & Time:</td>
                              <td style="padding-bottom: 10px; font-size: 13px; color: #111827; font-weight: bold;">${new Date(showtime.time).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })}</td>
                            </tr>
                            <tr>
                              <td style="padding-bottom: 10px; font-size: 13px; color: #6b7280;">Seats:</td>
                              <td style="padding-bottom: 10px; font-size: 13px; color: #b91c1c; font-weight: bold;">${booking.seats.join(', ')}</td>
                            </tr>
                            <tr>
                              <td style="padding-bottom: 10px; font-size: 13px; color: #6b7280;">Total Paid:</td>
                              <td style="padding-bottom: 10px; font-size: 16px; color: #059669; font-weight: bold;">₹${booking.totalAmount}</td>
                            </tr>
                          </table>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>

                <!-- QR Section -->
                <tr>
                  <td align="center" style="padding: 10px 40px 30px;">
                    <table border="0" cellspacing="0" cellpadding="0" style="border: 1px dashed #cbd5e1; border-radius: 12px; padding: 15px;">
                      <tr>
                        <td align="center">
                          <img src="cid:qrcode" width="140" style="display: block;" alt="QR" />
                          <p style="margin: 10px 0 0; font-size: 10px; color: #94a3b8; text-transform: uppercase; letter-spacing: 2px; font-weight: bold;">Hall Entry Pass</p>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>

                <!-- Instructions -->
                <tr>
                  <td align="center" style="padding: 0 40px 40px; border-top: 1px solid #f1f5f9;">
                    <div style="height: 30px;"></div>
                    <p style="margin: 0; font-size: 13px; color: #64748b;">Please present this email at the cinema entrance.</p>
                    <p style="margin: 10px 0 0; font-size: 14px; color: #b91c1c; font-weight: bold;">Enjoy your movie!</p>
                  </td>
                </tr>

              </table>
            </td>
          </tr>
        </table>
      </body>
      </html>
    `;

    await transporter.sendMail({
      from: '"MovieMatrix" <noreply@moviematrix.com>',
      to: user.email,
      subject: `🍿 Your Ticket: ${showtime.movie.title}`,
      html: htmlContent,
      attachments: [{ filename: 'qrcode.png', content: qrCodeDataUrl.split(',')[1], encoding: 'base64', cid: 'qrcode' }]
    });

    console.log(`Reference-based email sent to ${user.email}`);
  } catch (error) {
    console.error('Email Service Error:', error);
  }
};

const sendOTPEmail = async (user, otp) => {
  try {
    const transporter = nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 465,
      secure: true,
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    });

    const htmlContent = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 40px; background: #ffffff; border: 1px solid #e1e8ed; border-radius: 12px;">
        <h1 style="color: #b91c1c; font-size: 24px; font-weight: bold; margin-bottom: 20px;">Password Reset Request</h1>
        <p style="font-size: 16px; color: #1a1a1a;">Hello ${user.name},</p>
        <p style="font-size: 14px; color: #4b5563;">You requested to reset your password. Use the following 6-digit OTP to complete the process. This code is valid for 10 minutes.</p>
        <div style="background: #f4f7f9; padding: 30px; text-align: center; border-radius: 12px; margin: 30px 0;">
          <span style="font-size: 32px; font-weight: 800; letter-spacing: 10px; color: #111827;">${otp}</span>
        </div>
        <p style="font-size: 12px; color: #94a3b8;">If you did not request this, please ignore this email.</p>
      </div>
    `;

    await transporter.sendMail({
      from: '"MovieMatrix Security" <noreply@moviematrix.com>',
      to: user.email,
      subject: `🔑 Reset Password OTP: ${otp}`,
      html: htmlContent
    });
  } catch (error) {
    console.error('OTP Email Error:', error);
  }
};

module.exports = { sendTicketEmail, sendOTPEmail };
