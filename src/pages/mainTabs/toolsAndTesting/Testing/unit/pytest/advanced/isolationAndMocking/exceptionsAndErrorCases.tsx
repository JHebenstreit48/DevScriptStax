import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const ExceptionsAndErrorCases = () => {
  const markdownFilePath = 'toolsAndTesting/Testing/unit/pytest/advanced/isolationAndMocking/exceptionsAndErrorCases';

  return (
    <>
      <PageLayout>
        <PageTitle title="Exceptions & Error Cases" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default ExceptionsAndErrorCases;
