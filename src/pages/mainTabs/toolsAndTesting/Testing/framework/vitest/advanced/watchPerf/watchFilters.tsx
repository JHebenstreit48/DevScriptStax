import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const WatchFilters = () => {
  const markdownFilePath = 'toolsAndTesting/Testing/framework/vitest/advanced/watchPerf/watchFilters';

  return (
    <>
      <PageLayout>
        <PageTitle title="Watch Filters" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default WatchFilters;
