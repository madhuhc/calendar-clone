import LoadingSkeleton from '@/components/common/LoadingSkeleton';

export default function Loading() {
  return (
    <div className="h-screen flex flex-col">
      <div className="h-16 bg-white border-b border-gray-200 animate-pulse" />
      <LoadingSkeleton view="month" />
    </div>
  );
}
