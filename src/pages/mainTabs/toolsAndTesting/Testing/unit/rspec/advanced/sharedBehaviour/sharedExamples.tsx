import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const SharedExamples = () => {
  const markdownFilePath = 'toolsAndTesting/Testing/unit/rspec/advanced/sharedBehaviour/sharedExamples';

  return (
    <>
      <PageLayout>
        <PageTitle title="Shared Examples" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default SharedExamples;
