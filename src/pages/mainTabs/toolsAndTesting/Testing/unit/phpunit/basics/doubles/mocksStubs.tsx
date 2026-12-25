import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const MocksStubs = () => {
  const markdownFilePath = 'toolsAndTesting/Testing/unit/phpunit/basics/doubles/mocksStubs';

  return (
    <>
      <PageLayout>
        <PageTitle title="Mocks & Stubs" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default MocksStubs;
