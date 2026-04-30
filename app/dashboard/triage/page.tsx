'use client';

import { PageWrapper } from '@/components/ui/PageWrapper';
import { TriageForm } from '@/components/ui/TriageForm';

export default function TriagePage() {
  return (
    <PageWrapper
      title="Triage Assessment"
      subtitle="New patient intake and urgency classification"
    >
      <TriageForm />
    </PageWrapper>
  );
}
