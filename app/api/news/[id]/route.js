import newsData from "@/lib/data.json";
import { NextResponse } from "next/server";

let updatedNewsData = [...newsData];

export async function GET(_request, { params }) {
  const id = params?.id;
  const news = updatedNewsData.find((n) => n.article_id === id);
  if (!news) {
    return NextResponse.json({ message: "News not found" }, { status: 404 });
  }
  return NextResponse.json(news);
}

export async function PATCH(request, { params }) {
  const id = params?.id;
  const updatedNews = await request.json();
  const newsIndex = updatedNewsData.findIndex((n) => n.article_id === id);
  if (newsIndex === -1) {
    return NextResponse.json({ message: "News not found" }, { status: 404 });
  }

  const allowedFields = ["title", "description"];
  const invalidFields = Object.keys(updatedNews).filter(
    (key) => !allowedFields.includes(key)
  );

  if (invalidFields.length > 0) {
    return NextResponse.json(
      { message: `Cannot update fields: ${invalidFields.join(", ")}` },
      { status: 400 }
    );
  }

  updatedNewsData[newsIndex] = {
    ...updatedNewsData[newsIndex],
    ...updatedNews,
  };
  return NextResponse.json(updatedNewsData[newsIndex]);
}

export async function DELETE(_request, { params }) {
  const id = params?.id;
  const newsIndex = updatedNewsData.findIndex((n) => n.article_id === id);
  if (newsIndex === -1) {
    return NextResponse.json({ message: "News not found" }, { status: 404 });
  }

  updatedNewsData.splice(newsIndex, 1);
  return NextResponse.json({ message: "News deleted successfully" });
}
