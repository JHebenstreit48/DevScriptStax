import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const SharedContexts = () => {
  const markdownFilePath = 'toolsAndTesting/Testing/unit/rspec/advanced/sharedBehaviour/sharedContexts';

  return (
    <>
      <PageLayout>
        <PageTitle title="Shared Contexts" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default SharedContexts;
