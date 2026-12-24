import type { Subpage } from '@/types/navigation';

const StorageAndJournaling: Subpage = {
  name: 'Storage & Journaling',
  subpages: [
    {
      name: 'File Format',
      path: '/sqlite/advanced/storage-and-journaling/file-format',
    },
    {
      name: 'Journals & WAL',
      path: '/sqlite/advanced/storage-and-journaling/journals-and-wal',
    },
    {
      name: 'Transactions & Locking',
      path: '/sqlite/advanced/storage-and-journaling/transactions-and-locking',
    },
  ],
};

export default StorageAndJournaling;
