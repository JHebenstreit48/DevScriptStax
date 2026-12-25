import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const Topologies = () => {
  const markdownFilePath = 'BackEnd/Databases/MySQL/Advanced/replicationHA/topologies';

  return (
    <>
      <PageLayout>
        <PageTitle title="Topologies" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default Topologies;
