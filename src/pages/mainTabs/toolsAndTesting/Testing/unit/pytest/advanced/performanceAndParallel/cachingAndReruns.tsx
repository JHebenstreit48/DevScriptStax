import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const CachingAndReruns = () => {
  const markdownFilePath = 'toolsAndTesting/Testing/unit/pytest/advanced/performanceAndParallel/cachingAndReruns';

  return (
    <>
      <PageLayout>
        <PageTitle title="Caching & Reruns" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default CachingAndReruns;
