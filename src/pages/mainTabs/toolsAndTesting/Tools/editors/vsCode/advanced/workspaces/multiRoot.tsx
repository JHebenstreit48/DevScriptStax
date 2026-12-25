import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const MultiRoot = () => {
  const markdownFilePath = 'toolsAndTesting/Tools/editors/vsCode/advanced/workspaces/multiRoot';

  return (
    <>
      <PageLayout>
        <PageTitle title="Multi-root" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default MultiRoot;
