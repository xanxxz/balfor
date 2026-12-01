import { redirect } from 'next/navigation';
import { withBasePath } from '@/lib/public-path';
export default function Page(){redirect(withBasePath('/about/#production-process'));}
