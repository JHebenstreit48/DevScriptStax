import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const CI = () => {
  const markdownFilePath = 'BackEnd/Databases/MongoDB/testing/strategies/ci';

  return (
    <>
      <PageLayout>
        <PageTitle title="CI Strategies" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default CI;
