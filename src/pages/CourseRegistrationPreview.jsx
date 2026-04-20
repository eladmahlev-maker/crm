import { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import RegistrationPagePreview from '@/components/courses/RegistrationPagePreview';

export default function CourseRegistrationPreview() {
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);

  const urlParams = new URLSearchParams(window.location.search);
  const courseId = urlParams.get('id');

  useEffect(() => {
    if (!courseId) { setLoading(false); return; }
    base44.entities.Course.filter({ id: courseId }).then(data => {
      if (data[0]) setCourse(data[0]);
      setLoading(false);
    });
  }, [courseId]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-950">
        <div className="w-8 h-8 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
      </div>
    );
  }

  if (!course || !(course.registration_page_blocks || []).length) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-950 text-white" dir="rtl">
        <div className="text-center">
          <p className="text-xl font-bold mb-2">דף ההרשמה לא נמצא</p>
          <p className="text-gray-400 text-sm">ייתכן שדף ההרשמה טרם נוצר</p>
        </div>
      </div>
    );
  }

  return (
    <div dir="rtl" style={{ fontFamily: 'Heebo, sans-serif' }}>
      <RegistrationPagePreview
        blocks={course.registration_page_blocks}
        design={course.registration_page_design}
        course={course}
        fullPage
      />
    </div>
  );
}