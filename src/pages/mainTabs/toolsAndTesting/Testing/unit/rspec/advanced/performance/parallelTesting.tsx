import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const ParallelTesting = () => {
  const markdownFilePath = 'toolsAndTesting/Testing/unit/rspec/advanced/performance/parallelTesting';

  return (
    <>
      <PageLayout>
        <PageTitle title="Parallel Testing" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default ParallelTesting;
