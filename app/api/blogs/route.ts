import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/supabase';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const limit = searchParams.get('limit');

    if (limit) {
      const { data, error } = await db.blogs.getRecent(parseInt(limit));
      if (error) throw error;
      return NextResponse.json({ success: true, data });
    }

    const { data, error } = await db.blogs.getAll();
    if (error) throw error;

    return NextResponse.json({
      success: true,
      data,
    });
  } catch (error) {
    console.error('Blogs API error:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to fetch blogs' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    // TODO: Add authentication check
    const body = await request.json();

    // TODO: Implement blog creation in database
    // const { data, error } = await supabaseAdmin
    //   .from('blogs')
    //   .insert([body])
    //   .select();

    return NextResponse.json(
      { success: true, message: 'Blog created' },
      { status: 201 }
    );
  } catch (error) {
    console.error('Blogs API error:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to create blog' },
      { status: 500 }
    );
  }
}
