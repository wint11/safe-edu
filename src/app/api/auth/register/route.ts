import { NextRequest, NextResponse } from 'next/server';
import { getDb } from '@/lib/db';

export async function POST(request: NextRequest) {
  try {
    const { studentId, name, password, email, phone, department, grade } = await request.json();

    // 基本验证
    if (!studentId || !name || !password || !email || !phone || !department || !grade) {
      return NextResponse.json({
        success: false,
        message: '请填写所有必填字段'
      }, { status: 400 });
    }

    const db = getDb();

    // 检查学号是否已存在
    const existingUser = await db.execute({
      sql: 'SELECT id FROM users WHERE student_id = ?',
      args: [studentId]
    });

    if (existingUser.rows.length > 0) {
      return NextResponse.json({
        success: false,
        message: '该学号已注册'
      }, { status: 409 });
    }

    // 插入新用户（故意使用明文存储密码用于教学）
    await db.execute({
      sql: `INSERT INTO users (student_id, name, password, email, phone, department, grade, role) 
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      args: [studentId, name, password, email, phone, department, grade, 'student']
    });

    return NextResponse.json({
      success: true,
      message: '注册成功'
    });

  } catch (error) {
    console.error('注册错误:', error);
    return NextResponse.json({
      success: false,
      message: '注册失败，请稍后重试'
    }, { status: 500 });
  }
}
