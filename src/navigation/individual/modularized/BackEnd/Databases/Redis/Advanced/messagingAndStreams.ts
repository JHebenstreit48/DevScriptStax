import type { Subpage } from '@/types/navigation';

const MessagingAndStreams: Subpage = {
  name: 'Messaging & Streams',
  subpages: [
    {
      name: 'Pub/Sub Patterns',
      path: '/redis/advanced/messaging-and-streams/pubsub-patterns',
    },
    {
      name: 'Streams & Consumers',
      path: '/redis/advanced/messaging-and-streams/streams-and-consumers',
    },
  ],
};

export default MessagingAndStreams;
