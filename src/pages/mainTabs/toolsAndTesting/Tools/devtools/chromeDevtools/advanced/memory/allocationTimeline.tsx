import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const AllocationTimeline = () => {
  const markdownFilePath = 'toolsAndTesting/Tools/devtools/chromeDevtools/advanced/memory/allocationTimeline';

  return (
    <>
      <PageLayout>
        <PageTitle title="Allocation Timeline" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default AllocationTimeline;
