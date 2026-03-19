import { NextResponse } from 'next/server';
import { getDb } from '@/lib/db';

export async function GET() {
  try {
    const db = getDb();
    
    // 获取所有任务
    const result = await db.execute({
      sql: 'SELECT id, title, description, category, difficulty, hints, flag FROM tasks ORDER BY order_index ASC'
    });

    const tasks = result.rows.map(row => ({
      id: row.id,
      title: row.title,
      description: row.description,
      category: row.category,
      difficulty: row.difficulty,
      hints: JSON.parse(row.hints as string || '[]'),
      isCompleted: false // 简化处理，实际应该查询用户进度
    }));

    return NextResponse.json({
      success: true,
      tasks
    });

  } catch (error) {
    console.error('获取任务失败:', error);
    return NextResponse.json({
      success: false,
      message: '获取任务失败'
    }, { status: 500 });
  }
}
