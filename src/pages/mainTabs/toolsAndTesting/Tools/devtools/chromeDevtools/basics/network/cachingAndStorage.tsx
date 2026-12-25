import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const CachingAndStorage = () => {
  const markdownFilePath = 'toolsAndTesting/Tools/devtools/chromeDevtools/basics/network/cachingAndStorage';

  return (
    <>
      <PageLayout>
        <PageTitle title="Caching & Storage" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default CachingAndStorage;
