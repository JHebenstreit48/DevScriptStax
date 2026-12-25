import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const VueSvelte = () => {
  const markdownFilePath = 'toolsAndTesting/Testing/framework/vitest/advanced/frameworkIntegrations/vueSvelte';

  return (
    <>
      <PageLayout>
        <PageTitle title="Vue/Svelte Integration" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default VueSvelte;
