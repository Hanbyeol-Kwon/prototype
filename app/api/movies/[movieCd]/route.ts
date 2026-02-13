import { NextRequest, NextResponse } from 'next/server';

export async function GET(
  request: NextRequest,
  { params }: { params: { movieCd: string } }
) {
  try {
    // TODO: Implement movie details API logic
    return NextResponse.json({ movieCd: params.movieCd });
  } catch (error) {
    return NextResponse.json(
      { error: 'Internal Server Error' },
      { status: 500 }
    );
  }
}
