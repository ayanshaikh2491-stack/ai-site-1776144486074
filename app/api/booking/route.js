import { NextResponse } from 'next/server';
const { createClient } = require('@supabase/supabase-js');
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL || '',
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.SUPABASE_ANON_KEY || ''
);
export async function GET(request) {
  try {
    const { data, error } = await supabase
      .from('bookings')
      .select('id, room_id, customer_id, start_date, end_date');
    if (error) throw new Error(error.message);
    return NextResponse.json({ data, error: null }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ data: null, error: 'Failed to fetch bookings' }, { status: 500 });
  }
}
export async function POST(request) {
  try {
    const { room_id, customer_id, start_date, end_date } = await request.json();
    if (!room_id || !customer_id || !start_date || !end_date) {
      return NextResponse.json({ data: null, error: 'Validation failed' }, { status: 400 });
    }
    const { data, error } = await supabase
      .from('bookings')
      .insert([{ room_id, customer_id, start_date, end_date }]);
    if (error) throw new Error(error.message);
    return NextResponse.json({ data, error: null }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ data: null, error: 'Failed to create booking' }, { status: 500 });
  }
}
export async function PUT(request) {
  try {
    const { id, room_id, customer_id, start_date, end_date } = await request.json();
    if (!id || !room_id || !customer_id || !start_date || !end_date) {
      return NextResponse.json({ data: null, error: 'Validation failed' }, { status: 400 });
    }
    const { data, error } = await supabase
      .from('bookings')
      .update({ id: id, room_id: room_id, customer_id: customer_id, start_date: start_date, end_date: end_date });
    if (error) throw new Error(error.message);
    return NextResponse.json({ data, error: null }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ data: null, error: 'Failed to update booking' }, { status: 500 });
  }
}
export async function DELETE(request) {
  try {
    const { id } = await request.json();
    if (!id) {
      return NextResponse.json({ data: null, error: 'Validation failed' }, { status: 400 });
    }
    const { data, error } = await supabase
      .from('bookings')
      .delete({ id: id });
    if (error) throw new Error(error.message);
    return NextResponse.json({ data, error: null }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ data: null, error: 'Failed to delete booking' }, { status: 500 });
  }
}