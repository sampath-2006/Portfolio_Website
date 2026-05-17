import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/supabase';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const featured = searchParams.get('featured');

    if (featured === 'true') {
      const { data, error } = await db.projects.getFeatured();
      if (error) throw error;
      return NextResponse.json({ success: true, data });
    }

    const { data, error } = await db.projects.getAll();
    if (error) throw error;

    return NextResponse.json({
      success: true,
      data,
    });
  } catch (error) {
    console.error('Projects API error:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to fetch projects' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    // This endpoint should only be accessible by authenticated admins
    const body = await request.json();

    // TODO: Add authentication check
    // const session = await getServerSession(authOptions);
    // if (!session || session.user.role !== 'admin') {
    //   return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    // }

    // TODO: Implement project creation in database
    // const { data, error } = await supabaseAdmin
    //   .from('projects')
    //   .insert([body])
    //   .select();

    return NextResponse.json(
      { success: true, message: 'Project created' },
      { status: 201 }
    );
  } catch (error) {
    console.error('Projects API error:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to create project' },
      { status: 500 }
    );
  }
}
