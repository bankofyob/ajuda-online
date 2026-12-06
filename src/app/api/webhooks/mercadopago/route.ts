import { NextResponse } from "next/server";
import crypto from "crypto";
import { getPayment } from "@/lib/mercadopago";
import { prisma } from "@/lib/prisma";
export async function POST(req:Request){
  const url=new URL(req.url);const dataId=url.searchParams.get("data.id")||url.searchParams.get("id");const xSignature=req.headers.get("x-signature")||"";const xRequestId=req.headers.get("x-request-id")||"";
  const secret=process.env.MERCADO_PAGO_WEBHOOK_SECRET;
  if(!secret)return NextResponse.json({error:"Segredo do webhook não configurado."},{status:503});
  if(dataId){const parts=Object.fromEntries(xSignature.split(",").map(v=>v.trim().split("=")));const ts=parts.ts;const hash=parts.v1;const manifest=`id:${dataId};request-id:${xRequestId};ts:${ts};`;const expected=crypto.createHmac("sha256",secret).update(manifest).digest("hex");if(!hash||!ts||hash.length!==expected.length||!crypto.timingSafeEqual(Buffer.from(hash),Buffer.from(expected)))return NextResponse.json({error:"Assinatura inválida."},{status:401});}
  try{if(!dataId)return NextResponse.json({ok:true});const payment=await getPayment(dataId);const token=payment.external_reference;if(token){const status=payment.status==="approved"?"approved":payment.status==="rejected"?"rejected":payment.status==="cancelled"?"rejected":"pending";await prisma.charge.updateMany({where:{token,mercadoPagoId:String(payment.id)},data:{status}});}return NextResponse.json({ok:true});}
  catch{return NextResponse.json({error:"Falha ao processar notificação."},{status:500});}
}
