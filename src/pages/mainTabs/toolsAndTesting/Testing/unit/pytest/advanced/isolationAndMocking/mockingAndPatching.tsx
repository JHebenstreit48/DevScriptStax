import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const MockingAndPatching = () => {
  const markdownFilePath = 'toolsAndTesting/Testing/unit/pytest/advanced/isolationAndMocking/mockingAndPatching';

  return (
    <>
      <PageLayout>
        <PageTitle title="Mocking & Patching" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default MockingAndPatching;
