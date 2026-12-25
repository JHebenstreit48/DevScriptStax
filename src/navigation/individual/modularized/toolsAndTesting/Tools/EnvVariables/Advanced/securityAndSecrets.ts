import type { Subpage } from '@/types/navigation';

const SecurityAndSecrets: Subpage = {
  name: 'Security & Secrets',
  subpages: [
    {
      name: 'Secrets Storage',
      path: '/environment/advanced/security-and-secrets/secrets-storage',
    },
    {
      name: 'Rotation & Exposure',
      path: '/environment/advanced/security-and-secrets/rotation-and-exposure',
    },
  ],
};

export default SecurityAndSecrets;
