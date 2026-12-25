import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const AssertionsExpectations = () => {
  const markdownFilePath = 'toolsAndTesting/Testing/unit/phpunit/basics/authoring/assertionsExpectations';

  return (
    <>
      <PageLayout>
        <PageTitle title="Assertions & Expectations" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default AssertionsExpectations;
