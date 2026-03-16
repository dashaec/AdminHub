import { NextResponse } from "next/server";
import {
  searchHSCodes,
  getHSCodesByChapter,
  BAHAMAS_DUTY_SCHEDULE,
} from "@/lib/trade/duty-rates";

const MAX_RESULTS = 20;

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const q = searchParams.get("q");
    const chapter = searchParams.get("chapter");

    let results;

    if (q) {
      results = searchHSCodes(q, MAX_RESULTS);
    } else if (chapter) {
      const chapterNum = parseInt(chapter, 10);
      if (isNaN(chapterNum) || chapterNum < 1 || chapterNum > 99) {
        return NextResponse.json(
          { error: "Chapter must be a number between 1 and 99" },
          { status: 400 }
        );
      }
      results = getHSCodesByChapter(chapterNum).slice(0, MAX_RESULTS);
    } else {
      results = BAHAMAS_DUTY_SCHEDULE.slice(0, MAX_RESULTS);
    }

    return NextResponse.json(results);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "An unexpected error occurred";
    return NextResponse.json(
      { error: "Failed to search HS codes", message },
      { status: 500 }
    );
  }
}
