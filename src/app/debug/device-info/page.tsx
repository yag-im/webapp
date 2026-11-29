import { DeviceInfoDebug } from '@/analytics/device-info-debug';
import { Container } from '@mui/material';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Device info debug',
  robots: { index: false, follow: false },
};

export default function DeviceInfoDebugPage() {
  return (
    <Container component="main" maxWidth="md" style={{ marginTop: '2rem' }}>
      <DeviceInfoDebug />
    </Container>
  );
}
