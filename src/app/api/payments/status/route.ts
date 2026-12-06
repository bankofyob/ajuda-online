import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
export async function GET(req:Request){const token=new URL(req.url).searchParams.get("token");if(!token)return NextResponse.json({error:"Cobrança inválida."},{status:400});const charge=await prisma.charge.findUnique({where:{token},select:{status:true,amountCents:true,description:true}});if(!charge)return NextResponse.json({error:"Cobrança não encontrada."},{status:404});return NextResponse.json(charge);}
