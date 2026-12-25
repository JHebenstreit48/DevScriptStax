import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const Setup = () => {
  const markdownFilePath = 'toolsAndTesting/Testing/framework/vitest/basics/typescript/setup';

  return (
    <>
      <PageLayout>
        <PageTitle title="TypeScript Integration - Setup" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default Setup;
