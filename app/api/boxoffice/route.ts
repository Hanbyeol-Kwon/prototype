import { NextResponse } from 'next/server';

export async function GET() {
  try {
    // TODO: Implement boxoffice API logic
    return NextResponse.json({ message: 'Boxoffice API' });
  } catch (error) {
    return NextResponse.json(
      { error: 'Internal Server Error' },
      { status: 500 }
    );
  }
}
