import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const React = () => {
  const markdownFilePath = 'toolsAndTesting/Testing/framework/vitest/advanced/frameworkIntegrations/react';

  return (
    <>
      <PageLayout>
        <PageTitle title="React Integration" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default React;
