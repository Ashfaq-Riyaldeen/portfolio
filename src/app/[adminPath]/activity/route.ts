import {adminBasePath} from '@/lib/admin/config';
import {NextResponse, type NextRequest} from 'next/server';
import {requireAdminSession,endAdminSession} from '@/lib/admin/session';
export async function POST(request:NextRequest) {
 if(request.nextUrl.pathname!==adminBasePath()+'/activity')return new NextResponse(null,{status:404});
 if(request.headers.get('origin')!==request.nextUrl.origin) return new NextResponse(null,{status:403});
 try {await requireAdminSession(true);return new NextResponse(null,{status:204,headers:{'Cache-Control':'no-store'}});}
 catch {try{await endAdminSession();}catch{} return new NextResponse(null,{status:401,headers:{'Cache-Control':'no-store'}});}
}
