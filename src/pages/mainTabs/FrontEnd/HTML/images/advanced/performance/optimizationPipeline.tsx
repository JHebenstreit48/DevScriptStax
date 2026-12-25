import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const OptimizationPipeline = () => {
  const markdownFilePath = 'FrontEnd/HTML/images/advanced/performance/optimizationPipeline';

  return (
    <>
      <PageLayout>
        <PageTitle title="Optimization Pipeline" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default OptimizationPipeline;
