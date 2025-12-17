import type { NextApiRequest, NextApiResponse } from 'next';
import { saveContactForm, initDatabase } from '@/lib/db';
import { sendContactNotification } from '@/lib/mailer';

type ResponseData = {
  message: string;
  success: boolean;
};

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<ResponseData>
) {
  // 只允许 POST 请求
  if (req.method !== 'POST') {
    return res.status(405).json({ message: '仅支持 POST 请求', success: false });
  }

  try {
    const { name, phone, email, region, message } = req.body;

    // 验证必填字段
    if (!name || !phone) {
      return res.status(400).json({ message: '姓名和电话为必填项', success: false });
    }

    // 验证姓名长度
    if (name.trim().length < 2 || name.trim().length > 50) {
      return res.status(400).json({ message: '姓名长度应在 2-50 个字符之间', success: false });
    }

    // 验证手机号格式
    const phoneRegex = /^1[3-9]\d{9}$/;
    if (!phoneRegex.test(phone.replace(/\s+/g, ''))) {
      return res.status(400).json({ message: '请输入正确的手机号码', success: false });
    }

    // 验证邮箱格式（如果提供）
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ message: '请输入正确的邮箱地址', success: false });
    }

    // 初始化数据库（如果表不存在则创建）
    await initDatabase();

    // 保存到数据库
    await saveContactForm({
      name,
      phone,
      email,
      region,
      message,
    });

    // 发送邮件通知
    try {
      await sendContactNotification({
        name,
        phone,
        email,
        region,
        message,
      });
    } catch (emailError) {
      console.error('邮件发送失败（但数据已保存）:', emailError);
      // 即使邮件发送失败，也返回成功（因为数据已保存）
    }

    return res.status(200).json({ message: '提交成功，感谢您的关注！', success: true });
  } catch (error) {
    console.error('处理表单失败:', error);
    
    // 区分不同类型的错误
    if (error instanceof Error) {
      if (error.message.includes('ECONNREFUSED')) {
        return res.status(500).json({ message: '数据库连接失败，请稍后重试', success: false });
      }
      if (error.message.includes('SMTP')) {
        return res.status(500).json({ message: '邮件发送失败，但数据已保存', success: false });
      }
    }
    
    return res.status(500).json({ message: '服务器错误，请稍后重试', success: false });
  }
}
