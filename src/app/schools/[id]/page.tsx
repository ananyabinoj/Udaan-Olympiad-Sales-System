import SchoolDetail from '@/components/stitch/SchoolDetail';

export const metadata = {
  title: 'School Profile | Sales Management System',
};

export default async function SchoolPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <SchoolDetail schoolId={id} />;
}
