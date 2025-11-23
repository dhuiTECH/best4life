import { Metadata } from 'next';
import Communities from '@/components/Communities';

export const metadata: Metadata = {
  title: 'Communities',
  description: 'Communities page - Access and manage your content',
};

export default function CommunitiesPage() {
  return <Communities />;
}