import { NextResponse } from 'next/server';
const { createClient } = require('@supabase/supabase-js');
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL || '',
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.SUPABASE_ANON_KEY || ''
);
export async function GET(request) {
  try {
    const { data, error } = await supabase
      .from('rooms')
      .select('id, name, capacity');
    if (error) throw new Error(error.message);
    return NextResponse.json({ data, error: null }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ data: null, error: 'Failed to retrieve rooms' }, { status: 500 });
  }
}
export async function POST(request) {
  try {
    const { name, capacity } = await request.json();
    if (!name || !capacity) {
      return NextResponse.json({ data: null, error: 'Name and capacity are required' }, { status: 400 });
    }
    const { data, error } = await supabase
      .from('rooms')
      .insert([{ name, capacity }]);
    if (error) throw new Error(error.message);
    return NextResponse.json({ data, error: null }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ data: null, error: 'Failed to create room' }, { status: 500 });
  }
}
export async function PUT(request) {
  try {
    const { id, name, capacity } = await request.json();
    if (!id || !name || !capacity) {
      return NextResponse.json({ data: null, error: 'Id, name, and capacity are required' }, { status: 400 });
    }
    const { data, error } = await supabase
      .from('rooms')
      .update({ id: id, name: name, capacity: capacity });
    if (error) throw new Error(error.message);
    return NextResponse.json({ data, error: null }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ data: null, error: 'Failed to update room' }, { status: 500 });
  }
}
export async function DELETE(request) {
  try {
    const { id } = await request.json();
    if (!id) {
      return NextResponse.json({ data: null, error: 'Id is required' }, { status: 400 });
    }
    const { data, error } = await supabase
      .from('rooms')
      .delete({ id: id });
    if (error) throw new Error(error.message);
    return NextResponse.json({ data, error: null }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ data: null, error: 'Failed to delete room' }, { status: 500 });
  }
}