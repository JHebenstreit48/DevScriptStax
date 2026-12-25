import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const ParallelXdist = () => {
  const markdownFilePath = 'toolsAndTesting/Testing/unit/pytest/advanced/performanceAndParallel/parallelXdist';

  return (
    <>
      <PageLayout>
        <PageTitle title="Parallel (xdist)" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default ParallelXdist;
