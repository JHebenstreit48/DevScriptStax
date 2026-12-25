import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const Snapshots = () => {
  const markdownFilePath = 'toolsAndTesting/Testing/framework/vitest/advanced/coverageSnapshots/snapshots';

  return (
    <>
      <PageLayout>
        <PageTitle title="Snapshots" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default Snapshots;
