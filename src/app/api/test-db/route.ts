import clientPromise from "@/lib/mongodb";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const client = await clientPromise;

    await client.db("ecommerce").command({
      ping: 1,
    });

    return NextResponse.json({
      success: true,
      message: "MongoDB Connected",
    });
  } catch (error) {
    return NextResponse.json({
      success: false,
      error,
    });
  }
}