import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const AliasesESM = () => {
  const markdownFilePath = 'toolsAndTesting/Testing/framework/vitest/advanced/viteModules/aliasesESM';

  return (
    <>
      <PageLayout>
        <PageTitle title="Aliases & ESM" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default AliasesESM;
