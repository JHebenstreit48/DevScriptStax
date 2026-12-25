import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const HeapAndLeaks = () => {
  const markdownFilePath = 'toolsAndTesting/Tools/devtools/chromeDevtools/advanced/memory/heapAndLeaks';

  return (
    <>
      <PageLayout>
        <PageTitle title="Heap & Leaks" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default HeapAndLeaks;
