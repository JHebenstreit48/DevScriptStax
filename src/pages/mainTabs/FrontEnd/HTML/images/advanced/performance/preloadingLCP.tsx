import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const PreloadingLCP = () => {
  const markdownFilePath = 'FrontEnd/HTML/images/advanced/performance/preloadingLCP';

  return (
    <>
      <PageLayout>
        <PageTitle title="Preloading LCP Images" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default PreloadingLCP;
