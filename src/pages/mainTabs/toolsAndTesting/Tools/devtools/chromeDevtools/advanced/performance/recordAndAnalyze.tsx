import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const RecordAndAnalyze = () => {
  const markdownFilePath = 'toolsAndTesting/Tools/devtools/chromeDevtools/advanced/performance/recordAndAnalyze';

  return (
    <>
      <PageLayout>
        <PageTitle title="Record & Analyze" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default RecordAndAnalyze;
