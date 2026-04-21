import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const body = await req.json();

  const { productSlug } = body;

  try {
    const res = await fetch(
      `${process.env.BACKEND_API_URL}/reviews?productSlug=${productSlug}&isApproved=true`,
    );
    if (!res.ok) {
      return NextResponse.json(
        { message: "No reviews found" },
        { status: 200 },
      );
    }
    const reviews = await res.json();

    if (!Array.isArray(reviews) || reviews.length === 0) {
      return NextResponse.json(
        { message: "No reviews found" },
        { status: 200 },
      );
    }

    return NextResponse.json({ review: reviews }, { status: 200 });
  } catch (err) {
    console.error(err);

    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 },
    );
  }
}
