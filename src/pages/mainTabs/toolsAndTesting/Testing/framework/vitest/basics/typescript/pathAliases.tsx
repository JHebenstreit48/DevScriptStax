import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const PathAliases = () => {
  const markdownFilePath = 'toolsAndTesting/Testing/framework/vitest/basics/typescript/pathAliases';

  return (
    <>
      <PageLayout>
        <PageTitle title="Path Aliases" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default PathAliases;
