import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const NextJsIntegration = () => {
  const markdownFilePath = 'toolsAndTesting/Testing/framework/mocha/advanced/frameworkIntegrations/nextJsIntegration';

  return (
    <>
      <PageLayout>
        <PageTitle title="Next.js Integration" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default NextJsIntegration;
