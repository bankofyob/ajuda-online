import { NextResponse } from "next/server";
import { z } from "zod";
import { isAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { randomBytes } from "crypto";
const schema=z.object({amount:z.number().positive().max(1000000),description:z.string().trim().min(2).max(180)});
export async function GET(){if(!await isAdmin())return NextResponse.json({error:"Não autorizado."},{status:401});const charges=await prisma.charge.findMany({orderBy:{createdAt:"desc"}});return NextResponse.json(charges);}
export async function POST(req:Request){if(!await isAdmin())return NextResponse.json({error:"Não autorizado."},{status:401});const parsed=schema.safeParse(await req.json());if(!parsed.success)return NextResponse.json({error:"Informe um valor e uma descrição válidos."},{status:400});const token=randomBytes(18).toString("hex");const charge=await prisma.charge.create({data:{token,amountCents:Math.round(parsed.data.amount*100),description:parsed.data.description}});return NextResponse.json({...charge,link:`${process.env.NEXT_PUBLIC_APP_URL}/pagar/${token}`});}
