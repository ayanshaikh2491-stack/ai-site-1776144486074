import { NextResponse } from 'next/server';
const { createClient } = require('@supabase/supabase-js');
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL || '',
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.SUPABASE_ANON_KEY || ''
);
export async function GET(request) {
  try {
    const { data, error } = await supabase.from('messages').select('*');
    if (error) throw new Error(error.message);
    return NextResponse.json({ data }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
export async function POST(request) {
  try {
    const { name, email, message } = await request.json();
    if (!name || !email || !message) throw new Error('Invalid request body');
    const { data, error } = await supabase.from('messages').insert([{ name, email, message }]);
    if (error) throw new Error(error.message);
    return NextResponse.json({ data }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
export async function PUT(request) {
  try {
    const { id, name, email, message } = await request.json();
    if (!id || (!name && !email && !message)) throw new Error('Invalid request body');
    const { data, error } = await supabase.from('messages').update({ id: id, name: name, email: email, message: message });
    if (error) throw new Error(error.message);
    return NextResponse.json({ data }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
export async function DELETE(request) {
  try {
    const { id } = await request.json();
    if (!id) throw new Error('Invalid request body');
    const { data, error } = await supabase.from('messages').delete().eq('id', id);
    if (error) throw new Error(error.message);
    return NextResponse.json({ data }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}