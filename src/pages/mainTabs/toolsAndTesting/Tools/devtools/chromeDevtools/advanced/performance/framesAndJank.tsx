import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const FramesAndJank = () => {
  const markdownFilePath = 'toolsAndTesting/Tools/devtools/chromeDevtools/advanced/performance/framesAndJank';

  return (
    <>
      <PageLayout>
        <PageTitle title="Frames & Jank" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default FramesAndJank;
