import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const NodeJsdom = () => {
  const markdownFilePath = 'toolsAndTesting/Testing/framework/vitest/basics/environments/nodeJsdom';

  return (
    <>
      <PageLayout>
        <PageTitle title="node & jsdom" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default NodeJsdom;
