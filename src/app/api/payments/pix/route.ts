import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { createPixPayment } from "@/lib/mercadopago";
const schema=z.object({email:z.string().email()});
export async function POST(req:Request){
  try{
    const token=req.headers.get("x-charge-token");if(!token)return NextResponse.json({error:"Cobrança inválida."},{status:400});
    const parsed=schema.safeParse(await req.json());if(!parsed.success)return NextResponse.json({error:"Informe um e-mail válido."},{status:400});
    const charge=await prisma.charge.findUnique({where:{token}});if(!charge)return NextResponse.json({error:"Cobrança não encontrada."},{status:404});
    if(charge.status==="approved")return NextResponse.json({error:"Esta cobrança já foi paga."},{status:409});
    if(charge.mercadoPagoId&&charge.pixQrCode)return NextResponse.json({qrCode:charge.pixQrCode,qrCodeBase64:charge.pixQrCodeBase64,ticketUrl:charge.pixTicketUrl,status:charge.status});
    const payment=await createPixPayment({amount:charge.amountCents/100,description:charge.description,token,payerEmail:parsed.data.email});
    const tx=payment.point_of_interaction?.transaction_data;
    await prisma.charge.update({where:{id:charge.id},data:{mercadoPagoId:String(payment.id),pixQrCode:tx?.qr_code||null,pixQrCodeBase64:tx?.qr_code_base64||null,pixTicketUrl:tx?.ticket_url||null,payerEmail:parsed.data.email,status:payment.status==="approved"?"approved":"pending"}});
    return NextResponse.json({qrCode:tx?.qr_code,qrCodeBase64:tx?.qr_code_base64,ticketUrl:tx?.ticket_url,status:payment.status});
  }catch(e){return NextResponse.json({error:e instanceof Error?e.message:"Erro ao gerar Pix."},{status:502});}
}
