import React from 'react';
import ComingSoon from '@/components/admin/ComingSoon';
import { Calendar } from 'lucide-react';

const AdminSchedulePage = () => {
  return (
    <ComingSoon
      icon={Calendar}
      title="جدول الأوقات"
      description="تعديل أوقات عمل المتجر لكل يوم من الأسبوع."
    />
  );
};

export default AdminSchedulePage;
