import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { createSession } from "@/lib/auth";
export async function POST(req: Request) {
  const { email, password } = await req.json();
  const expectedEmail = process.env.ADMIN_EMAIL;
  const expectedPassword = process.env.ADMIN_PASSWORD;
  if (!expectedEmail || !expectedPassword || email !== expectedEmail) return NextResponse.json({error:"E-mail ou senha inválidos."},{status:401});
  const valid = expectedPassword.startsWith("$2") ? await bcrypt.compare(password, expectedPassword) : password === expectedPassword;
  if (!valid) return NextResponse.json({error:"E-mail ou senha inválidos."},{status:401});
  await createSession();
  return NextResponse.json({ok:true});
}
