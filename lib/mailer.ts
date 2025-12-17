import nodemailer from 'nodemailer';

// 创建邮件发送器
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: parseInt(process.env.SMTP_PORT || '465'),
  secure: process.env.SMTP_SECURE === 'true',
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

// 发送购买意向通知邮件
export async function sendContactNotification(data: {
  name: string;
  phone: string;
  email?: string;
  region?: string;
  message?: string;
}) {
  const mailOptions = {
    from: `"金丝黄菊官网" <${process.env.SMTP_USER}>`,
    to: process.env.NOTIFY_EMAIL,
    subject: '🌼 新的购买意向表单提交',
    html: `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background: linear-gradient(135deg, #FFF9E6 0%, #FFFBF0 100%);">
        <div style="background: white; border-radius: 16px; padding: 40px; box-shadow: 0 4px 20px rgba(218, 165, 32, 0.1);">
          <h1 style="color: #DAA520; margin-bottom: 30px; font-size: 28px; border-bottom: 3px solid #F4D03F; padding-bottom: 15px;">
            🌼 金丝黄菊 - 新的购买意向
          </h1>
          
          <div style="background: #FFFBF0; border-left: 4px solid #DAA520; padding: 20px; margin-bottom: 20px; border-radius: 8px;">
            <h2 style="color: #8B6914; margin-top: 0; font-size: 18px;">客户信息</h2>
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 12px 0; color: #666; font-weight: 600; width: 100px;">姓名：</td>
                <td style="padding: 12px 0; color: #333; font-size: 16px;">${data.name}</td>
              </tr>
              <tr>
                <td style="padding: 12px 0; color: #666; font-weight: 600;">电话：</td>
                <td style="padding: 12px 0; color: #333; font-size: 16px;">${data.phone}</td>
              </tr>
              ${data.email ? `
              <tr>
                <td style="padding: 12px 0; color: #666; font-weight: 600;">邮箱：</td>
                <td style="padding: 12px 0; color: #333; font-size: 16px;">${data.email}</td>
              </tr>
              ` : ''}
              ${data.region ? `
              <tr>
                <td style="padding: 12px 0; color: #666; font-weight: 600;">地区：</td>
                <td style="padding: 12px 0; color: #333; font-size: 16px;">${data.region}</td>
              </tr>
              ` : ''}
            </table>
          </div>
          
          ${data.message ? `
          <div style="background: white; border: 2px solid #F4D03F; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
            <h3 style="color: #8B6914; margin-top: 0; font-size: 16px;">留言内容：</h3>
            <p style="color: #555; line-height: 1.8; margin: 0; font-size: 15px;">${data.message}</p>
          </div>
          ` : ''}
          
          <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #F4D03F; color: #999; font-size: 13px; text-align: center;">
            <p style="margin: 5px 0;">此邮件由金丝黄菊官网自动发送</p>
            <p style="margin: 5px 0;">收到时间：${new Date().toLocaleString('zh-CN', { timeZone: 'Asia/Shanghai' })}</p>
          </div>
        </div>
      </div>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log('邮件发送成功');
  } catch (error) {
    console.error('邮件发送失败:', error);
    throw error;
  }
}
