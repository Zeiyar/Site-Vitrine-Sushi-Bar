import {connectDB} from "@/db";
import {MenuItem} from "@/models/MenuItem";
import {NextResponse} from "next/server";

export async function GET(request) {
    await connectDB();

    const { searchParams } = new URL(request.url);
    const category = searchParams.get("category");
    const filter = category ? {category} : {};

    const items = await MenuItem.find(filter);
    return NextResponse.json(items, {status:200});
}

export async function POST(request) {
    await connectDB();

    const data = await request.json();
    const newItem = new MenuItem(data);
    await newItem.save();

    return NextResponse.json(newItem ,{status:201});
}