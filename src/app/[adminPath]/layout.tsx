import {notFound} from 'next/navigation';
import {adminBasePath,adminConfigured} from '@/lib/admin/config';
export default async function AdminRoot({children,params}:{children:React.ReactNode;params:Promise<{adminPath:string}>}) {
 if(!adminConfigured() || '/'+(await params).adminPath!==adminBasePath()) notFound();
 return children;
}
