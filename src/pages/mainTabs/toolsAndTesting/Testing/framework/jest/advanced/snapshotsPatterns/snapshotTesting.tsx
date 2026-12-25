import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const SnapshotTesting = () => {
  const markdownFilePath = 'toolsAndTesting/Testing/framework/jest/advanced/snapshotsPatterns/snapshotTesting';

  return (
    <>
      <PageLayout>
        <PageTitle title="Snapshot Testing" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default SnapshotTesting;
