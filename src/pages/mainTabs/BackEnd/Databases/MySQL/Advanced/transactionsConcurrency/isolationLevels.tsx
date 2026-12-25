import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const IsolationLevels = () => {
  const markdownFilePath = 'BackEnd/Databases/MySQL/Advanced/transactionsConcurrency/isolationLevels';

  return (
    <>
      <PageLayout>
        <PageTitle title="Isolation Levels" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default IsolationLevels;
