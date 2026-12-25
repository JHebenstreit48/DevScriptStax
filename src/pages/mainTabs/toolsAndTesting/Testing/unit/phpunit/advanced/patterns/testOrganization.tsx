import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const TestOrganization = () => {
  const markdownFilePath = 'toolsAndTesting/Testing/unit/phpunit/advanced/patterns/testOrganization';

  return (
    <>
      <PageLayout>
        <PageTitle title="Test Organization" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default TestOrganization;
