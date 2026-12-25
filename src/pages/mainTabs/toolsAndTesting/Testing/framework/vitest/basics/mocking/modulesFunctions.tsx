import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const ModulesFunctions = () => {
  const markdownFilePath = 'toolsAndTesting/Testing/framework/vitest/basics/mocking/modulesFunctions';

  return (
    <>
      <PageLayout>
        <PageTitle title="Modules & Functions" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default ModulesFunctions;
