import { NextRequest, NextResponse } from 'next/server';
import { getDb } from '@/lib/db';

export async function POST(request: NextRequest) {
  try {
    const { studentId, password } = await request.json();

    if (!studentId || !password) {
      return NextResponse.json({
        success: false,
        message: '学号和密码不能为空'
      }, { status: 400 });
    }

    const db = getDb();

    // 故意存在 SQL 注入漏洞（用于教学）
    // 正确的做法应该是使用参数化查询
    const query = `SELECT * FROM users WHERE student_id = '${studentId}' AND password = '${password}'`;
    
    try {
      const result = await db.execute(query);
      
      if (result.rows.length > 0) {
        const user = result.rows[0];
        
        // 记录成功的攻击日志（用于教学复盘）
        await db.execute({
          sql: 'INSERT INTO attack_logs (user_id, attack_type, target, payload, is_successful) VALUES (?, ?, ?, ?, ?)',
          args: [user.id, 'AUTHENTICATION', '/api/auth/login', JSON.stringify({ studentId }), true]
        });

        return NextResponse.json({
          success: true,
          message: '登录成功',
          user: {
            id: user.id,
            studentId: user.student_id,
            name: user.name,
            role: user.role
          }
        });
      } else {
        // 记录失败的尝试
        await db.execute({
          sql: 'INSERT INTO attack_logs (attack_type, target, payload, is_successful) VALUES (?, ?, ?, ?)',
          args: ['AUTHENTICATION_FAILED', '/api/auth/login', JSON.stringify({ studentId }), false]
        });

        // 故意暴露 SQL 查询语句（教学用途）
        return NextResponse.json({
          success: false,
          message: '学号或密码错误',
          debug: `执行的查询: ${query}`
        }, { status: 401 });
      }
    } catch (sqlError) {
      // SQL 错误也暴露（教学用途）
      return NextResponse.json({
        success: false,
        message: '查询执行错误',
        debug: `SQL: ${query}\n错误: ${sqlError instanceof Error ? sqlError.message : '未知错误'}`
      }, { status: 500 });
    }

  } catch (error) {
    console.error('登录错误:', error);
    return NextResponse.json({
      success: false,
      message: '服务器内部错误'
    }, { status: 500 });
  }
}
