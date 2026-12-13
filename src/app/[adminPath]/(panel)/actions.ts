'use server';
import {redirect} from 'next/navigation';
import {endAdminSession} from '@/lib/admin/session';
import {adminBasePath} from '@/lib/admin/config';
export async function signOut(){await endAdminSession();redirect(adminBasePath()+'/login');}
