import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const ViteConfig = () => {
  const markdownFilePath = 'toolsAndTesting/Testing/framework/vitest/advanced/viteModules/viteConfig';

  return (
    <>
      <PageLayout>
        <PageTitle title="Vite Config" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default ViteConfig;
