'use server';
import {cookies} from 'next/headers';
import {redirect} from 'next/navigation';
import {createAuthClient} from '@/lib/supabase/server';
import {startAdminSession} from '@/lib/admin/session';
import {adminBasePath,adminConfigured} from '@/lib/admin/config';
export interface LoginState {error:string|null}
export async function signIn(_prev:LoginState,formData:FormData):Promise<LoginState> {
 if(!adminConfigured()) return {error:'Admin access is unavailable.'};
 const email=String(formData.get('email')??'').trim();const password=String(formData.get('password')??'');
 if(!email||!password) return {error:'Enter your email and password.'};
 const store=await cookies();
 for(const c of store.getAll()) if(c.name.startsWith('sb-')) store.set(c.name,'',{path:'/',maxAge:0});
 const client=await createAuthClient();
 const {data,error}=await client.auth.signInWithPassword({email,password});
 if(error || data.user?.id!==process.env.ADMIN_USER_ID){await client.auth.signOut({scope:'local'});return {error:'Wrong email or password.'};}
 try {await startAdminSession(client);}catch {await client.auth.signOut({scope:'local'});return {error:'Unable to start admin session. Check server configuration.'};}
 redirect(adminBasePath());
}
