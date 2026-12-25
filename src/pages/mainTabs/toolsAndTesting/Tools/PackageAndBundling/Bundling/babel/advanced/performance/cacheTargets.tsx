import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const CacheTargets = () => {
  const markdownFilePath = 'toolsAndTesting/Tools/PackageAndBundling/Bundling/babel/advanced/performance/cacheTargets';

  return (
    <>
      <PageLayout>
        <PageTitle title="Cache & Targets" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default CacheTargets;
