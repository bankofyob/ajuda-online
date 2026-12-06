import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/auth";
import Dashboard from "./dashboard";
export default async function AdminPage(){if(!await isAdmin())redirect("/admin/login");return <Dashboard/>}
