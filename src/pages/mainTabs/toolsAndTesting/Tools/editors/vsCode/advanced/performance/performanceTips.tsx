import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const PerformanceTips = () => {
  const markdownFilePath = 'toolsAndTesting/Tools/editors/vsCode/advanced/performance/performanceTips';

  return (
    <>
      <PageLayout>
        <PageTitle title="Performance Tips" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default PerformanceTips;
