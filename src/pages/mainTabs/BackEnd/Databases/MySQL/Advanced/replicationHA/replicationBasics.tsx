import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const ReplicationBasics = () => {
  const markdownFilePath = 'BackEnd/Databases/MySQL/Advanced/replicationHA/replicationBasics';

  return (
    <>
      <PageLayout>
        <PageTitle title="Replication Basics" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default ReplicationBasics;
