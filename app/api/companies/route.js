

import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import company from "@/lib/company";

export async function GET() {
    await connnectDB();
    const items = await Company.find();
    return NextResponse.json(items);
}

export async function POST (req){
    await connectDB();
    const body = await req.json();
    const created = await company.create({
        name: body.name,
        size: Number(body.size),
        industry: Number(body.budget)
    });
    return NextResponse.json(created,{status: 201});
    
}

export async function DELETE(req) {
    await connectDB();
    const{id}= await req.json();
    await Company.find.ByIdAndDelete(id);
    return NextResponse.json({ok:true});
}